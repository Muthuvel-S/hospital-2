import {useState,useRef,useEffect} from 'react'
import {Link,useParams,useSearchParams,Navigate} from 'react-router-dom'
import {motion,useReducedMotion} from 'framer-motion'
import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {Activity,ArrowDown,ArrowRight,ArrowUpRight,Box,Check,Search,Stethoscope} from 'lucide-react'
import {departments,doctors} from './data'
import {Arrows,Book,Demo,Heading,More,Page} from './ui'
import {Visual,ECG} from './Visual'
import {Gallery,Journey,Packages,Technology,Stories} from './Pages'
import {Booking} from './Forms'
gsap.registerPlugin(ScrollTrigger)
function Hero(){
 const [id,select]=useState(0)
 const reduce=useReducedMotion()
 const d=departments[id]
 return <section className="hero" onPointerMove={e=>{
 const style=e.currentTarget.style
 if(!reduce){style.setProperty('--x',((e.clientX/innerWidth-.5)*16)+'px');style.setProperty('--y',((e.clientY/innerHeight-.5)*16)+'px')}
 }}>
 <div className="dust" aria-hidden>{Array.from({length:115},(_,i)=><i key={i} style={{left:(i*61.83)%100+'%',top:(i**2*17.9)%99+'%',animationDelay:-(i%13)+'s',opacity:(i*3.89)%1}}/>)}</div>
 <ECG/>
 <div className="wrap heroBody">
 <div className="heroText">
 <div className="eyebrow"><Activity/>Advanced Multispeciality Care</div>
 <h1>{['The Future','of Healing','Begins Here.'].map((line,i)=><span key={line}><motion.b initial={{opacity:reduce?1:0,y:reduce?0:'30%'}} animate={{opacity:1,y:0}} transition={{duration:.78,delay:(!sessionStorage.getItem('intro')&&!reduce ? .94 : 0)+.075*i,ease:[.22,.75,.16,1]}}>{line}</motion.b></span>)}</h1>
 <p>Advanced medical technology meets compassionate care at Sri Rajalaksmi Hospital.</p>
 <div className="actions"><Book/><More className="btn glass" to="/specialities">Explore Specialities</More></div>
 </div>
 <Visual hero id={id}/>
 </div>
 <div className="wrap heroBottom">
 <a href="#discover"><span><ArrowDown size={16}/></span>Scroll to explore</a>
 <div className="slider"><Link aria-live="polite" to={'/specialities/'+d.slug}><d.Icon size={19}/>{d.name}</Link><span>0{id+1}</span><div className="progress"><i style={{width:(id+1)/7*100+'%'}}/></div><span>07</span><Arrows step={n=>select((id+n+7)%7)}/></div></div>
 </section>
}
export function Explorer({home=false}:{home?:boolean}){
 const [params]=useSearchParams()
 const [id,set]=useState(Math.max(0,departments.findIndex(d=>d.slug===params.get('organ'))))
 const d=departments[id]
 const Title=home?'h2':'h1'
 return <section className="explore wrap" id="discover">
 <div className="heading"><div><div className="eyebrow"><Box/>3D Medical Explorer</div><Title>Explore our specialities</Title></div>{home&&<More to="/explorer">Open full explorer</More>}</div>
 <div className="viewer">
 <div className="deptList" role="group" aria-label="Choose a speciality">{departments.map(({name,Icon},i)=><button key={name} aria-pressed={id===i} onClick={()=>set(i)}><Icon/>{name}<ArrowRight size={17}/></button>)}</div>
 <div className="stage"><Visual id={id}/></div>
 <motion.div className="details" key={id} initial={{opacity:.3,y:15}} animate={{opacity:1,y:0}} aria-live="polite"><div className="eyebrow">{d.organ}</div><h3>{d.name}</h3><p>{d.description}</p>
 <h4>Available doctors · Demo</h4>
 {doctors.filter(doc=>doc.dept.id===id).map(doc=><Link className="person" key={doc.id} to={'/doctors/'+doc.slug}><img src={doc.img} alt=""/>{doc.name}<ArrowUpRight size={16}/></Link>)}
 <Book query={'?dept='+d.slug}/><More to={'/specialities/'+d.slug}>Department details</More></motion.div>
 </div><p className="caption">Demo content · Artistic models for navigation only. All profiles and facilities are fictional.</p></section>
}
function DeptCard({id}:{id:number}){
 const d=departments[id]
 return <Link to={'/specialities/'+d.slug} className="deptCard" onPointerMove={e=>{const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--tilt',((e.clientX-r.left)/r.width-.5)*11+'deg')}}>
 <img loading="lazy" src={'/organ'+id+'.webp'} alt={d.organ}/><h3>{d.name}<ArrowUpRight/></h3></Link>
}
export function Specialities({home=false}:{home?:boolean}){
 const ref=useRef<HTMLDivElement>(null)
 if(!home)return <Page title="Medical specialities" desc="Browse our departments to find services, specialists and consultation times."><More to="/explorer">Launch 3D explorer</More><div className="cards mt-10">{departments.map(d=><DeptCard key={d.id} id={d.id}/>)}</div></Page>
 return <div className="wrap section">
 {home&&<Heading over="Departments" title="Our centres of care"><Arrows step={dir=>{const el=ref.current!;const max=el.scrollWidth-el.clientWidth;el.scrollTo({left:dir>0&&el.scrollLeft>=max-2?0:dir<0&&el.scrollLeft<=1?max:el.scrollLeft+dir*(el.firstElementChild!.clientWidth+20),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})}}/></Heading>}
 <div ref={ref} className={home?'rail':'cards'}>{departments.map(d=><DeptCard key={d.id} id={d.id}/>)}</div></div>
}
export function DoctorCard({id}:{id:number}){
 const d=doctors[id]
 return <article className="doctor">
 <Link to={'/doctors/'+d.slug}><div className="clip"><img loading="lazy" src={d.img} alt={d.name}/></div><div className="doctorName"><span>{d.dept.name}</span><h3>{d.name}<ArrowUpRight size={20}/></h3><p>{d.role}</p></div></Link>
 <Link to={'/appointment?doctor='+d.slug}>Book appointment <ArrowRight size={16}/></Link>
 </article>
}
export function Directory({home=false}:{home?:boolean}){
 const [q,set]=useState('')
 const [dept,choose]=useState('')
 const results=doctors.filter(d=>(!dept||dept===d.dept.slug)&&[d.name,d.role,d.dept.name].join(' ').toLowerCase().includes(q.toLowerCase().trim()))
 return <section className={home?'wrap section':'wrap page'}>
 {home?<Heading over="Meet our specialists" title="Find a doctor"><More to="/doctors">View all doctors</More></Heading>:<><div className="eyebrow">Specialist directory</div><h1>Find a doctor</h1></>}
 <div className="filters"><label><Search size={20}/><input type="search" value={q} onChange={e=>set(e.target.value)} placeholder="Search by name or speciality" aria-label="Search doctors"/></label><select aria-label="Filter speciality" value={dept} onChange={e=>choose(e.target.value)}><option value="">All specialities</option>{departments.map(d=><option key={d.id} value={d.slug}>{d.name}</option>)}</select></div>
 <div className="cards">{results.slice(0,home&&!q&&!dept?3:9).map(d=><DoctorCard key={d.id} id={d.id}/>)}</div>
 {!results.length&&<p>No doctors match this search. <button className="textlink" onClick={()=>{set('');choose('')}}>Clear filters</button></p>}
 </section>
}
export function Profile(){
 const {name}=useParams()
 const d=doctors.find(doc=>doc.slug===name)
 if(!d)return <Navigate to="/doctors" replace/>
 return <section className="wrap page split profile"><img className="photo" src={d.img} alt={d.name}/>
 <div><div className="eyebrow"><Stethoscope/>{d.dept.name}</div><h1>{d.name}</h1><h3>{d.role}</h3>
 <p>{d.degree} · {d.years} years of experience</p>
 <p>Consultations with {d.name} focus on {d.role.toLowerCase()}. The first visit includes a discussion of your goals, a review of previous reports and time for questions.</p>
 <div className="actions"><Book query={'?doctor='+d.slug}/><More to={'/specialities/'+d.dept.slug}>{d.dept.name}</More></div></div></section>
}
export function Detail(){
 const {name}=useParams()
 const d=departments.find(dept=>dept.slug===name)
 if(!d)return <Navigate to="/specialities" replace/>
 return <><section className="dark"><div className="wrap section split"><div><div className="eyebrow">Medical specialities</div><h1>{d.name}</h1><p className="lede">{d.description}</p>
 {d.services.map(s=><div className="service" key={s}><Check size={18}/>{s}</div>)}
 <div className="actions"><Book query={'?dept='+d.slug}/><More to={'/explorer?organ='+d.slug}>3D explorer</More></div></div><Visual id={d.id}/></div></section>
 <section className="wrap section"><Heading over={d.name} title="Meet the team"/><div className="cards">{doctors.filter(doc=>doc.dept===d).map(doc=><DoctorCard key={doc.id} id={doc.id}/>)}</div></section></>
}
export function Home(){
 const reduce=useReducedMotion()
 useEffect(()=>{
 if(reduce)return
 const ctx=gsap.context(()=>{
 gsap.utils.toArray<HTMLElement>('.section .heading,.story blockquote').forEach(el=>gsap.from(el,{y:26,opacity:0,duration:.75,scrollTrigger:{trigger:el,start:'top 94%'}}))
 gsap.fromTo('.journey .clip',{clipPath:'inset(9% 12% round 28px)'},{clipPath:'inset(0% 0% round 28px)',scrollTrigger:{trigger:'.journey',start:'top 92%',end:'center 65%',scrub:true}})
 })
 return ()=>ctx.revert()
 },[reduce])
 return <><Hero/><Demo/><Explorer home/><Technology home/><Specialities home/><div className="tint"><Directory home/></div><Journey/><Stories/><Packages home/><Gallery home/><Booking home/></>
}

