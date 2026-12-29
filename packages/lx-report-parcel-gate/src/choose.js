// Native selection is local to the host. No command argument can nominate a filesystem path.
import {spawn} from 'node:child_process'
import {join,dirname} from 'node:path'
const program=join(process.env.SystemRoot||'C:\\Windows','System32','WindowsPowerShell','v1.0','powershell.exe')
export async function pick(kind,title,filter='All files|*.*'){
 if(process.platform!=='win32')throw Error('windows')
 const script=`
 $ErrorActionPreference='Stop'
 Add-Type -AssemblyName System.Windows.Forms
 if($env:LX_KIND -eq 'folder'){
  $dialog=New-Object System.Windows.Forms.FolderBrowserDialog
  $dialog.Description=$env:LX_TITLE
  if($dialog.ShowDialog() -eq 'OK'){$values=@($dialog.SelectedPath)}
 }else{
  $dialog=New-Object System.Windows.Forms.OpenFileDialog
  $dialog.Multiselect=($env:LX_KIND -eq 'multi')
  $dialog.Title=$env:LX_TITLE
  $dialog.Filter=$env:LX_FILTER
  if($dialog.ShowDialog() -eq 'OK'){$values=@($dialog.FileNames)}
 }
 foreach($v in $values){[Console]::WriteLine([Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes($v)))}
 $dialog.Dispose()
 `
 return new Promise((resolve,reject)=>{
  const child=spawn(program,['-NoLogo','-NoProfile','-NonInteractive','-STA','-Command',script],{cwd:dirname(program),env:{...process.env,LX_KIND:kind,LX_TITLE:title,LX_FILTER:filter},windowsHide:true,stdio:['ignore','pipe','ignore']})
  let result=''
  child.stdout.on('data',v=>{result+=v})
  child.on('error',reject)
  child.on('close',code=>code===0?resolve(result.trim().split(/\s+/).filter(Boolean).map(x=>Buffer.from(x,'base64').toString('utf8'))):reject(Error('dialog')))
 })
}
