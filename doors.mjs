import * as T from 'three'
import {classic} from './places.mjs'
import {interiorKit} from './interiorKit.mjs'

// A shared, sliding landing door, anchored on the right of the cross aisle.
export function landing(surface){
 const {root,box,sign,disc,pieces,batch}=interiorKit('landing',surface)
 const panels=[]
 for(const s of [-1,1]){
  const panel=new T.Group()
  box(s*.423,1.31,0,.834,2.59,.097,0x597781)
  box(s*.423,1.31,.059,.71,2.49,.045,0x334a54)
  box(s*.423,1.51,.091,.47,1.39,.031,0x729295)
  box(s*.069,1.31,.103,.054,2.54,.044,0xf6c66c)
  batch(pieces.splice(0),panel)
  panels.push(panel);root.add(panel)
 }
 box(0,1.603,-.11,2.14,3.206,.14,0x112434)
 for(let s of [-1,1])box(s*.959,1.383,.023,.163,2.74,.19,0xbf8846)
 box(0,2.74,.02,2.092,.147,.175,0xe3aa64)
 sign(0,3.013,.018,1.927,.36,'ACCÈS    /    ÉTAGES',0x153847,0xffdb94)
 disc(.954,1.24,.148,.113,.083,0x77edc8,true)
 for(let i=0;i<3;i++)for(let s of [-1,1])box(.25*s,.018,.387+i*.232,.07,.026,.64,0xffda73,true).rotation.y=-s*1.02
 batch(pieces,root)
 root.rotation.y=-Math.PI/2
 return {root,update(id,open){
  root.position.set(classic(id)?5.327:6.148,0,.63)
  panels[0].position.x=-open*.789;panels[1].position.x=open*.789
 }}
}
