import assert from 'node:assert/strict'
import {bout,tick,input,record,warning} from './boxing.mjs'
import {fresh,valid} from './game.mjs'
import {snapshot,vehicleState,resumable} from './drive.mjs'
for(const fps of [24,30,60,120]){
 const step=(b,d)=>{for(let n=0;n<Math.round(d*fps);n++)tick(b,1/fps)}
 const s=fresh(),b=bout(true)
 input(b,'guard');step(b,2);assert.equal(b.lesson,1)
 input(b,'release');step(b,2);assert(warning(b));input(b,'slip');step(b,.6)
 assert.equal(b.lesson,2)
 for(let key of ['jab','jab','hook']){input(b,key);step(b,.43)}
 assert.equal(b.end,'Entraînement réussi');record(s,b);assert(s.boxLesson)
 const r=bout()
 step(r,20);assert.equal(r.hp,0);record(s,r);record(s,r);assert.equal(s.fights,1)
 const d=bout();input(d,'guard');step(d,46);assert.equal(d.end,'Match nul')
 const win=bout()
 for(let n=0;n<fps*46&&!win.end;n++){
  if(warning(win))input(win,'guard')
  else{input(win,'release');if(win.counter||win.next-win.time>.85)input(win,win.combo===2?'hook':'jab')}
  tick(win,1/fps)
 }
 assert(win.end.startsWith('Victoire'),win.end)
 record(s,win);record(s,win)
 const copy=JSON.parse(JSON.stringify(snapshot(s,vehicleState(s))))
 assert(valid(copy)&&resumable(copy)&&copy.wins===1&&copy.fights===2&&copy.boxLesson)
 const tired=bout();tired.energy=4;input(tired,'hook');assert(!tired.punch)
 console.log(fps,win.end,win.hp,win.foe)
}
const buffered=bout()
input(buffered,'jab');tick(buffered,.12);input(buffered,'jab');tick(buffered,.4);input(buffered,'hook');tick(buffered,.42)
assert.equal(buffered.landed,3)
assert.equal(buffered.foe,67)
