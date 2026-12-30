import * as T from 'three'

// Tile-local grain and micro-relief. The red channel also perturbs reflected light.
export function flooring(wood,own){
 const n=128,bytes=new Uint8Array(n*n*4)
 let seed=8146
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const i=4*(y*n+x),u=x*Math.PI*2/n,v=y*Math.PI*2/n
  seed=(Math.imul(seed,1664525)+1013904223)>>>0
  const dust=seed/4294967296-.5
  const flow=v*13+1.6*Math.sin(u+v*3)+.4*Math.cos(u*2-v*6)
  const vein=u*3+v*2+Math.sin(v*4+u)+.37*Math.sin(u*6-v*3)
  const value=wood?.53+.19*Math.sin(flow)+.095*Math.cos(flow*3)+dust*.32:
   .64-.33*Math.pow(.5+.5*Math.sin(vein),12)+dust*.31+.09*Math.sin(u+v)
  bytes.set([255*value,145+97*value,220,255],i)
 }
 const map=own(new T.DataTexture(bytes,n,n))
 map.generateMipmaps=true;map.minFilter=T.LinearMipmapLinearFilter;map.magFilter=T.LinearFilter;map.needsUpdate=true
 const mat=own(new T.MeshStandardMaterial({roughness:wood?.57:.40,roughnessMap:map,bumpMap:map,bumpScale:wood?.018:.009}))
 const reflection={value:null},vp={value:new T.Matrix4()},amount={value:0}
 mat.userData.mirror={reflection,vp,amount,polish:wood?.115:.225}
 mat.customProgramCacheKey=()=> 'polished-floor'
 mat.onBeforeCompile=shader=>{
  Object.assign(shader.uniforms,{reflection,vp,amount})
  shader.vertexShader='varying vec3 floorP;\n'+shader.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   floorP=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;`)
  shader.fragmentShader='varying vec3 floorP;uniform sampler2D reflection;uniform mat4 vp;uniform float amount;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
   float grain=texture2D(roughnessMap,vRoughnessMapUv).r;
   outgoingLight*=.79+.33*grain;
   if(amount>0.){
    vec4 projected=vp*vec4(floorP,1.);
    vec2 sampleAt=.5+.5*projected.xy/projected.w;
    sampleAt.y+=(grain-.55)*.046;
    vec3 shine=texture2D(reflection,clamp(sampleAt,.002,.998)).rgb;
    float grazing=1.-clamp(normalize(cameraPosition-floorP).y,0.,1.);
    outgoingLight=mix(outgoingLight,shine,amount*(.36+grazing)*(.54+grain));
   }
   #include <opaque_fragment>`)
 }
 return mat
}
