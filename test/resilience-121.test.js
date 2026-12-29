import test from 'node:test'
import assert from 'node:assert/strict'
import { inspect, install } from '../packages/lx-scope-quarantine/src/feature.js'
test('PowerShell parser never evaluates the source', async()=>{
 for (const cmd of ["$home='temp'; Remove-Item $home -Recurse","rm ./temp","del -Path *","[IO.File]::Delete($path)",'& $task $path',"rmdir .\\stale","$a='x'; Microsoft.PowerShell.Management\\Remove-Item $a","Remove-`Item x","Remove-Item -Path $env:USERPROFILE", "if ($ok){ri .}"]) {
  const check=await inspect(cmd); assert.equal(check.blocked,true,cmd)
 }
 for(const cmd of ["Write-Output 'Remove-Item test'",'Get-ChildItem . # rm $x','git status','Get-Date']) assert.equal((await inspect(cmd)).blocked,false,cmd)
})
test('dispatch requires a safe decision, freezes the permission boundary',async()=>{
 let hook, guard, called=0
 const ctx={on(k,f){if(k==='tools/pre-execute')hook=f},tools:{guard(f){guard=f;return ()=>{}}},effect(f){f()}}
 const api=install(ctx)
 const exec={name:'pwsh',arguments:{command:'del a'},agent:{},token:{}}
 assert.ok(guard(exec))
 assert.equal((await hook(exec,async()=>++called)).kind,'deny')
 assert.equal(called,0)
 const read={...exec,token:{},arguments:{command:'Get-Date'}}
 assert.equal((await hook(read,async()=>({kind:'allow'}))).kind,'allow')
 assert.equal(guard(read),undefined)
 assert.equal(guard({...exec,name:'read'}),undefined)
 assert.equal((await api.run({type:'scan',value:'rm a'},exec.agent)).state,'blocked')
})

test('121 reject module-qualified and versioned shell cleanup',async()=>{
 for(const src of ['Microsoft.PowerShell.Management\\Remove-Item -WhatIf a','pwsh.exe -File build.ps1','Move-Item -Force a b','[IO.File]::Move($a,$b,$true)'])assert.equal((await inspect(src)).blocked,true,src)
})
