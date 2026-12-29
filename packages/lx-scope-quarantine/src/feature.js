import { spawn } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
const shell = path.win32.join(process.env.SystemRoot || 'C:\\Windows','System32','WindowsPowerShell','v1.0','powershell.exe')
// The only input is a base64-encoded string on stdin. Never run, expand or
// resolve any part of the proposed command, even to work out its target.
const program = String.raw`
$ErrorActionPreference='Stop'
$src=[Text.Encoding]::UTF8.GetString([Convert]::FromBase64String([Console]::In.ReadToEnd()))
$errors=$null
$tree=[Management.Automation.Language.Parser]::ParseInput($src,[ref]$null,[ref]$errors)
$list=@()
if ($errors.Count -gt 0) { $list+='syntax' }
foreach ($a in $tree.FindAll({param($e) $e -is [Management.Automation.Language.CommandAst] -or $e -is [Management.Automation.Language.InvokeMemberExpressionAst] -or $e -is [Management.Automation.Language.AssignmentStatementAst]},$true)) {
 if ($a -is [Management.Automation.Language.CommandAst]) {
   $n=$a.GetCommandName()
   if(!$n){$list+='dynamic';continue}
   $n=($n -split '[\\/]')[-1] -replace '\.(exe|cmd|com)$',''
   if ($n -match '^(remove-item|rm|ri|rd|rmdir|del|erase|clear-content|clc|remove-itemproperty|erase-item|move-item|mi|mv|move|rename-item|rni|ren|format-volume|clear-disk|format|remove-partition)$') {$list+='remove'}
   if ($n -match '^(iex|invoke-expression|cmd|pwsh|powershell|powershell_ise|start-process|saps|start|invoke-command|icm|invoke-item|ii)$') {$list+='dynamic'}
 } elseif ($a -is [Management.Automation.Language.AssignmentStatementAst]) {
   if ($a.Left.Extent.Text -match '(?i)\bhome\b' -and $a.Left -is [Management.Automation.Language.VariableExpressionAst] -and $a.Left.VariablePath.UserPath -match '(^|:)home$') {$list+='home'}
 } else {
   if (!$a.Member.Value -or $a.Member.Value -match '^(move|replace|delete|deletefile|deletedirectory|empty|invoke|invokereturnasis|start)$') {$list+='dynamic'}
 }
}
[Console]::Write(($list -join ','))
`
const probe = Buffer.from(program,'utf16le').toString('base64')
export async function inspect(text) {
  if (typeof text!=='string'||!text.trim()||text.length>32768||text.includes('\0')||process.platform!=='win32') return {blocked:true,reasons:['invalid']}
  const result=await new Promise(resolve=>{
    const child=spawn(shell,['-NoProfile','-NoLogo','-NonInteractive','-EncodedCommand',probe],{
      windowsHide:true, timeout:7500, stdio:['pipe','pipe','ignore'],cwd:path.dirname(shell)
    })
    let value=''
    child.stdout.on('data',v=>{value+=v})
    child.on('error',()=>resolve('invalid'))
    child.stdin.on('error',()=>{})
    child.on('close',code=>resolve(code===0?value.trim():'invalid'))
    child.stdin.end(Buffer.from(text).toString('base64'))
  })
  return {blocked:!!result,reasons:result?[...new Set(result.split(','))]:[]}
}
const targets=e=>!e.host && ['pwsh','powershell'].includes(e.name) && process.platform==='win32'
const stop='LXScopeQuarantine blocked this cleanup. Use /lxguard to review it.'
const ui=fileURLToPath(new URL('./Hold.cs',import.meta.url))
let open=false
function hold(restore,zh) {
  if (open||process.platform!=='win32') return {state:'unavailable'}
  open=true
  const child=spawn(shell,['-NoLogo','-NoProfile','-STA','-NonInteractive','-Command', '$ErrorActionPreference="Stop"; Add-Type -Path $env:LX_TRANSFER -ReferencedAssemblies System.Windows.Forms,System.Drawing; exit [LX.Scope.Transfer]::Show([bool]'+Number(restore)+',[bool]'+Number(zh)+')'],{windowsHide:true,stdio:'ignore',env:{...process.env,LX_TRANSFER:ui},cwd:path.dirname(shell)})
  return new Promise(res=>{
    const done=state=>{open=false;res({state})}
    child.on('error',()=>done('unavailable'))
    child.on('close',code=>done(code===0?'done':code===2?'cancelled':'declined'))
  })
}
export function install(ctx){
  const admitted=new WeakSet(), last=new WeakMap()
  ctx.tools.guard(e=>targets(e)&&!admitted.has(e.token)?stop:undefined)
  ctx.on('tools/pre-execute',async(e,next)=>{
    if(!targets(e)) return next()
    const check=await inspect(e.arguments?.command)
    if(check.blocked){
      if(e.agent)last.set(e.agent,check.reasons)
      return {kind:'deny',reason:stop}
    }
    if(e.token)admitted.add(e.token)
    return next()
  },{prepend:true})
  return {async run({type,value,zh},agent){
    if(type==='scan'){
      const v=await inspect(value)
      return {state:v.blocked?'blocked':'clear',items:v.reasons}
    }
    if(type==='hold'||type==='restore')return hold(type==='restore',zh)
    return {state:process.platform==='win32'?'active':'unavailable',items:last.get(agent)||[]}
  }}
}
