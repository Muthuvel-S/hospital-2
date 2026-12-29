// Run with a directory containing the four generated PNGs.
import sharp from 'sharp'
import {readdirSync,writeFileSync} from 'node:fs'
import * as THREE from 'three'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
const dir=process.argv[2]
function source(prefix){return sharp(dir+'/'+readdirSync(dir).find(x=>x.startsWith('exec-'+prefix)))}
for(let i=0;i<9;i++){
 for(const [prefix,name] of [['eea2','doctor'],['418f','photo']]){
 await source(prefix).extract({left:i%3*418+3,top:Math.floor(i/3)*418+3,width:412,height:412}).webp({quality:89}).toFile('public/'+name+i+'.webp')
 }
}
global.FileReader=class {
 async readAsArrayBuffer(blob){this.result=await blob.arrayBuffer();this.onloadend()}
}
// Ellipsoid fields in normalized image space define the main anatomical volumes.
// A Euclidean distance transform rounds secondary branches, ribs and contours.
const fields=[
 [[.47,.57,.335,.31,.25],[.6,.705,.238,.273,.207,-.52],[.3,.42,.17,.205,.115],[.48,.22,.162,.14,.109],[.575,.37,.09,.23,.105,.72],[.68,.4,.1,.17,.09]],
 [[.5,.38,.436,.326,.331],[.65,.593,.235,.18,.163],[.57,.71,.07,.16,.057,-.5]],
 [[.29,.535,.18,.35,.174,.24],[.72,.52,.176,.34,.168,-.26]],
 [[.5,.09,.04,.052,.046],[.5,.238,.103,.092,.068],[.5,.398,.07,.06,.045]],
 [[.25,.503,.184,.304,.15,.23],[.754,.503,.183,.304,.15,-.23]],
 [[.5,.5,.396,.398,.399]],
 [[.5,.603,.307,.297,.125],[.383,.24,.207,.113,.126,.46],[.65,.23,.106,.2,.096,-.29]]
]
for(let k=0;k<7;k++){
 const img=k===0?source('c5db'):source('e46d').extract({left:((k-1)%3)*512,top:k<=3?0:495,width:512,height:k<=3?475:529})
 const size=k===0?1200:512
 const buf=await img.resize(size,size,{fit:'contain',background:'black'}).webp({quality:93}).toBuffer()
 writeFileSync('public/organ'+k+'.webp',buf)
 const n=k===0?166:120
 const pixels=await sharp(buf).resize(n,n).removeAlpha().raw().toBuffer()
 const dist=Float32Array.from({length:n*n},(_,i)=>i>=n&&i<n*n-n&&pixels[i*3+2]>48?999:0)
 for(const sign of [1,-1])for(let j=n+1;j<n*n-n-1;j++){
 const i=sign===1?j:n*n-1-j
 if(i%n===0||i%n===n-1){dist[i]=0;continue} dist[i]=Math.min(dist[i],dist[i-sign]+1,dist[i-sign*n]+1,dist[i-sign*n-1]+1.414,dist[i-sign*n+1]+1.414)
 }
 const pos=[],uv=[],idx=[],verts=new Map()
 function point(i,side){
 const key=i*(dist[i]===0?1:side)
 if(verts.has(key))return verts.get(key)
 const x=(i%n+.5)/n,y=(Math.floor(i/n)+.5)/n
 const d=dist[i]/n
 let depth=0
 for(const [cx,cy,rx,ry,rz,a=0] of fields[k]){
 const u=x-cx,v=y-cy,s=Math.sin(a),c=Math.cos(a)
 const r=((u*c-v*s)/rx)**2+((u*s+v*c)/ry)**2
 depth=Math.max(depth,rz*Math.sqrt(Math.max(0,1-r)))
 }
 const z=Math.max(depth*Math.min(1,Math.sqrt(d*18)),Math.sqrt(d*(k===3?.024:.084))) + (d?pixels[i*3+1]*.00006:0)
 verts.set(key,pos.length/3)
 pos.push(x-.5,.5-y,side*z)
 uv.push(x,1-y)
 return pos.length/3-1
 }
 for(let i=0;i<n*n-n-1;i++){
 if(i%n===n-1)continue
 for(const tri of [[i,i+n,i+1],[i+1,i+n,i+n+1]]){
 if(tri.some(v=>dist[v])){
 idx.push(...tri.map(j=>point(j,1)),...tri.reverse().map(j=>point(j,-1)))
 }
 }
 }
 const g=new THREE.BufferGeometry()
 g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3))
 g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2))
 g.setIndex(idx)
 g.computeVertexNormals()
 const mesh=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:0x34cfff,metalness:.4,roughness:.24}))
 mesh.name=['Heart','Brain','Lungs','Skeleton','Kidneys','Eye','Digestive system'][k]
 const glb=await new GLTFExporter().parseAsync(mesh,{binary:true})
 writeFileSync('public/organ'+k+'.glb',Buffer.from(glb))
}

