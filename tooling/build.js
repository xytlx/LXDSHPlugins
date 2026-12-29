import { prepareAll } from './prepare.js'
await prepareAll()
await import('./workshop/build.js')
