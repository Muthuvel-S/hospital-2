import {Component,lazy,Suspense,useEffect,useRef,useState,type ReactNode} from 'react'
import {useReducedMotion} from 'framer-motion'
import {Rotate3d} from 'lucide-react'
import {departments} from './data'
const Scene=lazy(()=>import('./Scene'))
class SafeCanvas extends Component<{children:ReactNode,onFail:()=>void}>{
 state={failed:false}
 static getDerivedStateFromError(){return {failed:true}}
 componentDidCatch(){this.props.onFail()}
 render(){return this.state.failed?null:this.props.children}
}
let supported:boolean|undefined
function available(){
 if(supported===undefined){
 const gl=document.createElement('canvas').getContext('webgl2')
 supported=!!gl
 gl?.getExtension('WEBGL_lose_context')?.loseContext()
 }
 return supported
}
export function Visual({id,hero=false}:{id:number,hero?:boolean}){
 const container=useRef<HTMLDivElement>(null)
 const rotation=useRef(0)
 const start=useRef<number|null>(null)
 const [active,setActive]=useState(false)
 const [failed,setFailed]=useState(false)
 const [loaded,setLoaded]=useState(-1)
 const reduce=useReducedMotion()
 const [small,setSmall]=useState(innerWidth<680)
 useEffect(()=>{
 const resize=()=>setSmall(innerWidth<680)
 window.addEventListener('resize',resize)
 const io=new IntersectionObserver(([entry])=>setActive(entry.isIntersecting))
 io.observe(container.current!)
 return ()=>{io.disconnect();window.removeEventListener('resize',resize)}
 },[])
 useEffect(()=>{rotation.current=0;container.current?.classList.remove("turned")},[id])
 const live=!failed&&active&&!reduce&&!(small&&hero)&&available()
 const ready=live&&loaded===id
 const d=departments[id]
 const turn=(delta:number)=>{rotation.current+=delta;container.current?.classList.toggle("turned",Math.cos(rotation.current)<.97)}
 return <div className="visual" data-organ={id} data-live={live} ref={container}>
 <div className="orbit"><i/><i/><i/><i/></div>
 <div className="model" role="img" tabIndex={live?0:undefined} aria-label={d.organ+(live?' model. Drag or use arrow keys to rotate.':' illustration')}
 onKeyDown={e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();turn(e.key==='ArrowLeft'?-.18:.18)}}}
 onPointerDown={e=>{if(!live)return;e.currentTarget.setPointerCapture(e.pointerId);start.current=e.clientX}}
 onPointerMove={e=>{if(start.current!==null){turn((e.clientX-start.current)*.009);start.current=e.clientX}}}
 onLostPointerCapture={()=>start.current=null}>
 <img key={id} src={'/organ'+id+'.webp'} alt="" draggable={false} style={{opacity:ready?0:1}}/>
 {live&&<div className="render" style={{opacity:ready?1:0}}><SafeCanvas onFail={()=>setFailed(true)}><Suspense fallback={null}><Scene rotation={rotation} id={id} hero={hero} ready={()=>setLoaded(id)}/></Suspense></SafeCanvas></div>}
 </div>
 {hero&&<div className="annotations" key={id}>
 <div className="note upper"><span/>{d.top}</div>
 <div className="note lower"><span/>{d.bottom}</div></div>}
 {ready&&<div className="drag"><Rotate3d size={18}/>Drag to rotate</div>}
 </div>
}
export function ECG(){
 return <svg className="ecg" viewBox="0 0 1500 220" preserveAspectRatio="none" aria-hidden>
 <defs><linearGradient id="pulse"><stop stopColor="#00987a" stopOpacity=".34"/><stop offset=".15" stopColor="#00987a" stopOpacity="0"/><stop offset=".39" stopColor="#00987a" stopOpacity=".02"/><stop offset=".5" stopColor="#00a484"/><stop offset=".67" stopColor="#008471" stopOpacity=".3"/><stop offset="1" stopColor="#0f977b"/></linearGradient>
 <path id="trace" d="M-4 114H16l8 -12 7 28 10 -70 10 90 9 -36H598q10 0 15 -4q10 -10 19 0q5 4 14 4h19l9 -17 8 30 12 -94 14 153 10 -72h20q8 0 12 -7q14 -23 25 0q4 7 11 7h51l8 -14 6 23 8 -51 8 71 9 -29H1240q10 0 15 -8q9 -15 21 0q5 8 15 8h32l8 -16 10 28 12 -92 14 158 12 -78h19q9 0 14 -7q15 -26 27 0q5 7 14 7h55" /></defs>
 <use href="#trace" stroke="url(#pulse)"/><use className="travel" href="#trace" stroke="url(#pulse)"/>
 </svg>
}

