import {Canvas,useFrame} from '@react-three/fiber'
import {useGLTF,useTexture} from '@react-three/drei'
import {useEffect,useMemo,useRef,Suspense,type RefObject} from 'react'
import * as T from 'three'

type Props={id:number,rotation:RefObject<number>,hero:boolean,ready:()=>void}
function Flow(){
 const ref=useRef<T.Points>(null!)
 const paths=useMemo(()=>[
 [[.11,.44,.04],[.1,.355,.09],[-.035,.306,.13],[-.11,.23,.13],[-.127,.09,.18]],
 [[-.18,.0,.21],[-.064,.032,.26],[.06,.086,.249],[.135,-.07,.25],[.162,-.255,.218],[.25,-.387,.12]],
 [[-.05,.026,.27],[-.118,-.02,.245],[-.204,-.078,.22],[-.246,-.176,.156]]
 ].map(pts=>new T.CatmullRomCurve3(pts.map(([x,y,z])=>new T.Vector3(x,y,z)))),[])
 const positions=useMemo(()=>new Float32Array(36*3),[])
 useFrame(({clock})=>{
 const t=clock.elapsedTime
 for(let i=0;i<36;i++)paths[i%3].getPoint((i*.271+t*.26)%1).toArray(positions,i*3)
 ref.current.geometry.attributes.position.needsUpdate=true
 })
 return <points ref={ref} frustumCulled={false}><bufferGeometry><bufferAttribute attach="attributes-position" args={[positions,3]}/></bufferGeometry><pointsMaterial color="#b9ffff" size={.006} transparent opacity={.9} depthWrite={false} blending={T.AdditiveBlending}/></points>
}
function Organ({id,rotation,hero,ready}:Props){
 const group=useRef<T.Group>(null!)
 const {scene}=useGLTF('/organ'+id+'.glb')
 const texture=useTexture('/organ'+id+'.webp')
 texture.colorSpace=T.SRGBColorSpace
 const time=useRef(0)
 const mouse=useRef([0,0])
 useEffect(()=>{
 const move=(e:PointerEvent)=>{mouse.current=[e.clientX/innerWidth-.5,e.clientY/innerHeight-.5]}
 window.addEventListener('pointermove',move)
 return ()=>window.removeEventListener('pointermove',move)
 },[])
 const material=useMemo(()=>new T.ShaderMaterial({
 uniforms:{surface:{value:texture}},
 vertexShader:`varying vec2 vUv; varying vec3 n;
 void main(){ vUv=uv; n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec2 vUv;varying vec3 n;uniform sampler2D surface;
 void main(){
 vec3 c=texture2D(surface,vUv).rgb;
 float fresnel=pow(1.-abs(normalize(n).z),3.);
 float light=pow(max(0.,dot(normalize(n),normalize(vec3(.5,.65,.7)))),12.);
 vec3 glow=vec3(.02,.67,1.)*(fresnel*.16+light*.025);
 vec3 jade=vec3(c.r*1.08,c.g*.63+c.b*.19,c.g*.39+c.b*.17);
 gl_FragColor=vec4(jade+glow.rbg*.65,smoothstep(.001,.044,c.b));
 #include <colorspace_fragment>
 }`,transparent:true
 }),[texture])
 useFrame(({camera},dt)=>{
 const first=time.current===0;const t=time.current+=Math.min(dt,.08)
 if(first)ready()
 const scroll=hero?Math.min(1,window.scrollY/innerHeight):0
 camera.position.z=2.52+Math.exp(-6*t)*.42-scroll*.28
 const r=group.current.rotation
 const [x,y]=mouse.current
 r.y=T.MathUtils.damp(r.y,rotation.current+x*.19+Math.sin(t*.67)*.048+scroll*.6,6,dt)
 r.x=T.MathUtils.damp(r.x,y*.19,4,dt)
 const phase=(t*1.04)%1
 const beat=id===0?Math.exp(-(((phase-.21)*18)**2))*.022+Math.exp(-(((phase-.39)*15)**2))*.012:0
 group.current.scale.set(1+beat,1+beat*.75,1+beat*2)
 })
 return <group ref={group}><mesh geometry={(scene.children[0] as T.Mesh).geometry} material={material}/>{!id&&<Flow/>}</group>
}
export default function Scene(props:Props){
 return <Canvas dpr={[1,1.6]} gl={{alpha:true,antialias:true,powerPreference:'low-power'}} camera={{position:[0,0,2.52],fov:25}}><Suspense fallback={null}><Organ key={props.id} {...props}/></Suspense></Canvas>
}

