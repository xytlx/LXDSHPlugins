import {test} from 'node:test'
import assert from 'node:assert/strict'
import panels from '../tooling/panels.json' with {type:'json'}
import workshop from '../tooling/workshop/tools.json' with {type:'json'}
import current from '../tooling/resilience/suite.json' with {type:'json'}
test('125 independent DSH slash commands',()=>{
 const commands=[...panels,...workshop,...current].map(p=>p.command)
 assert.equal(commands.length,125)
 assert.equal(new Set(commands).size,125)
})
