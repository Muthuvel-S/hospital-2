import {useState,useRef} from 'react'
import {Link} from 'react-router-dom'
import {motion} from 'framer-motion'
import {ArrowUpRight,Check,ChevronRight,Expand,Quote,X,PhoneCall} from 'lucide-react'
import {packages,photo,photos,routes} from './data'
import {Accordions,Arrows,Heading,More,Page,Photo} from './ui'
const equipment=[
 ['Magnetic resonance imaging','Explore the MRI suite and the role of detailed imaging in a specialist consultation.','/diagnostics'],
 ['Robotic surgery','See how a surgeon guides instruments from a console in the operating theatre.','/robotics'],
 ['Integrated operating theatre','Explore a surgical environment that brings imaging, lighting and monitoring together.','/robotics'],
 ['Diagnostic laboratory','Follow the path from a requested test to a report for the clinical team.','/diagnostics']
]
export function Technology({home=false}:{home?:boolean}){
 const [idx,set]=useState(0)
 const [title,desc,link]=equipment[idx]
 const H=home?'h2':'h1'
 return <section className="dark tech"><div className="wrap section">
 <div className="heading"><div><div className="eyebrow">Inside the hospital · Demo</div><H>Medical technology</H></div>{home&&<More to="/technology">All technology</More>}</div>
 <div className="split"><div className="machine"><motion.img key={idx} initial={{scale:1.08,opacity:.25}} animate={{scale:1,opacity:1}} transition={{duration:.8}} src={photo(idx+1)} alt={photos[idx+1]}/><span>0{idx+1} / 04</span><Arrows step={n=>set((idx+n+4)%4)}/></div>
 <div className="equipment">{equipment.map(([name],i)=><div key={name}><button aria-expanded={idx===i} onClick={()=>set(i)}><small>0{i+1}</small>{name}<ChevronRight/></button>{idx===i&&<motion.div initial={{opacity:.2,y:8}} animate={{opacity:1,y:0}}><p>{desc}</p><More to={link}>{routes[link]}</More></motion.div>}</div>)}</div>
 </div>{!home&&<p className="caption">Selected equipment · {title} · Illustrative facility</p>}</div></section>
}
const services:Record<string,{img:number,desc:string,items:string[][]}>={
 diagnostics:{img:4,desc:'Follow a sample test request from check-in to the consultation where your clinician reviews the report.',items:[
 ['Laboratory testing','The sample laboratory includes blood chemistry and haematology. A test request identifies which results the referring clinician needs.'],
 ['Medical imaging','The imaging team organises scan appointments and prepares images for a radiologist to review.'],
 ['Collecting a report','Explore a fictional laboratory report in the demo patient portal.']]},
 robotics:{img:2,desc:'A look inside a surgeon-led operating theatre, from planning at the console to follow-up with the care team.',items:[
 ['Planning','The surgical team reviews imaging and discusses the approach with the patient.'],
 ['At the console','A surgeon controls the instruments from a console. An assistant works alongside the operating table.'],
 ['Recovery','The team plans recovery milestones and follow-up appointments with the patient.']]},
 emergency:{img:8,desc:'In a real emergency, call your local emergency services immediately. This demo cannot dispatch an ambulance, contact a hospital or monitor requests.',items:[
 ['Arrival and triage','This fictional emergency department illustrates an arrival area where a team assesses urgency.'],
 ['Emergency care area','The gallery shows a concept for the ambulance entrance and treatment spaces. No live service is available here.'],
 ['Visitor assistance','The demo reception area illustrates a meeting point for family and visitors.']]}}
export function Service({name}:{name:string}){
 const {img,desc,items}=services[name]
 const emergency=name==='emergency'
 return <div className={'servicePage '+(emergency?'emergencyPage':name)}><div className="wrap section split"><div>
 <div className="eyebrow">{emergency&&<PhoneCall/>}{emergency?'Emergency information':'Technology & care'}</div>
 <h1>{routes['/'+name]}</h1><p className="lede">{desc}</p>
 {!emergency&&<More className="btn primary" to={name==='robotics'?'/doctors':'/portal'}>{name==='robotics'?'Find a specialist':'Preview a report'}</More>}</div>
 <Photo id={img}/></div>
 <div className="wrap split section"><h2>{emergency?'Example facilities':name==='robotics'?'The surgical journey':'Diagnostic services'}</h2><Accordions items={items}/></div></div>
}
const journey=[
 ['Plan your visit','Choose a department and compare the specialists available for your visit.',6,'/doctors','Find a doctor'],
 ['Check in','At the main reception, the guest team guides you to your consultation room.',0,'/gallery','View reception'],
 ['Meet your specialist','Discuss your questions and plan any further tests with your doctor.',5,'/specialities','Explore specialities'],
 ['Follow up','Review appointment details and preview a sample report in the portal.',7,'/portal','Open portal']
] as const
export function Journey(){
 const [step,choose]=useState(0)
 return <section className="wrap section split journey"><div className="clip"><Photo key={step} id={journey[step][2]}/></div><div>
 <div className="eyebrow">Your hospital journey</div><h2>From arrival to follow-up</h2>
 {journey.map(([name,text,,link,label],i)=><div className="step" key={name}><button aria-expanded={step===i} onClick={()=>choose(i)}><span>0{i+1}</span>{name}</button>{step===i&&<div><p>{text}</p><More to={link}>{label}</More></div>}</div>)}</div></section>
}
export function About(){
 return <><div className="about wrap section"><div><div className="eyebrow">About us</div><h1>Sri Rajalaksmi Hospital</h1><p className="lede">Our vision is a hospital where every patient understands the next step, from finding a specialist to returning home.</p><More to="/specialities">Explore our departments</More></div><Photo id={6}/><Photo id={5}/></div><div className="tint"><Journey/></div><Stories/></>
}
const stories=[
 ['I came in with a list of questions. My doctor took the time to go through each one, and I left knowing what came next.','Maya','Cardiology'],
 ['Reception helped us find the right room, and my father had time to talk through his recovery goals.','Arjun','Orthopaedics'],
 ['Seeing the follow-up date in my portal made it easier to plan around work.','Nisha','Ophthalmology']
]
export function Stories(){
 const [i,set]=useState(0)
 return <section className="story dark"><div className="wrap section"><div className="eyebrow">Patient stories · Fictional examples</div><Quote/><blockquote aria-live="polite">{stories[i][0]}</blockquote><div className="flex justify-between items-center gap-4"><span>{stories[i][1]} · {stories[i][2]}</span><Arrows step={d=>set((i+d+3)%3)}/></div></div></section>
}
export function Packages({home=false}:{home?:boolean}){
 return <section className="wrap section">{home?<Heading over="Preventive care · Demo" title="Health checkups"><More to="/packages">All packages</More></Heading>:<div className="packageBanner"><div><div className="eyebrow">Preventive care</div><h1>Health packages</h1><p>Compare sample prices and inclusions. These packages are fictional and do not represent medical recommendations.</p></div><Photo id={4}/></div>}
 <div className="cards">{packages.map(([name,cost,...tests],i)=><div className={'plan '+(i===1?'dark':'')} key={name}><h3>{name}</h3><strong>₹{cost}</strong><small>Demo price</small>
 {tests.map(t=><div className="service" key={t}><Check size={18}/>{t}</div>)}
 <More className={'btn '+(i===1?'primary':'outline')} to={'/appointment?plan='+encodeURIComponent(name)}>Choose package</More>
 </div>)}</div></section>
}
export function Gallery({home=false}:{home?:boolean}){
 const [idx,show]=useState(0)
 const dialog=useRef<HTMLDialogElement>(null)
 const order=[0,3,7,6,4,1,5,2,8]
 const current=order[idx]
 return <section className="tint"><div className="wrap section">{home?<Heading title="Hospital gallery" over="Explore our spaces"><More to="/gallery">Full gallery</More></Heading>:<><div className="eyebrow">Illustrative photography</div><h1>Hospital gallery</h1></>}
 <div className="gallery">{order.slice(0,home?3:9).map((n,i)=><button key={n} onClick={()=>{show(i);dialog.current!.showModal()}}><Photo id={n}/><span>{photos[n]}<Expand size={18}/></span></button>)}</div>
 <dialog ref={dialog} data-lenis-prevent onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight')show((idx+(e.key==='ArrowLeft'?8:1))%9)}}>
 <button className="close" aria-label="Close gallery" onClick={()=>dialog.current!.close()}><X/></button><Photo id={current}/>
 <div className="flex justify-between items-center px-5 py-4">{photos[current]}<Arrows step={d=>show((idx+d+9)%9)}/></div></dialog></div></section>
}
const articles=[
 ['Before a first consultation','A few notes can help you make the most of your time with a specialist. Write down what you want to discuss and which questions matter most. Ask the clinic what documents to bring, and leave space to note the plan you agree on.'],
 ['Questions to ask about a test','Ask why the test is being requested, how the appointment works and who will explain the results. Check the instructions from your testing centre and confirm whether you need to bring previous records.'],
 ['Planning a follow-up','Before you leave, check when you should return and how to arrange a visit. Ask whom to contact with questions and which reports should be ready by then. Keep your visit summary somewhere private.']
]
export function Library(){
 const [article,set]=useState(0)
 return <Page title="Health library" over="Patient guides"><div className="reading"><div>{articles.map(([title],i)=><button key={i} aria-pressed={article===i} onClick={()=>set(i)}><Photo id={[5,4,0][i]}/>{title}<ArrowUpRight size={18}/></button>)}</div><article><Photo id={[5,4,0][article]}/><h2>{articles[article][0]}</h2><p>{articles[article][1]}</p></article></div></Page>
}
export function Careers(){
 return <Page title="Careers" over="Working with us" desc="Explore sample roles across the hospital. This prototype does not accept applications.">
 <div className="jobs"><Photo id={3}/><div><h2>Sample openings</h2><Accordions items={[
 ['Staff nurse','Coordinate patient care with the ward team and help families understand the day’s schedule.'],
 ['Laboratory technologist','Work with laboratory staff on specimen tracking and quality documentation.'],
 ['Patient coordinator','Help visitors navigate departments and coordinate follow-up appointments.']
 ]}/><Link className="textlink" to="/contact?topic=careers">Careers enquiry <ArrowUpRight size={18}/></Link></div></div></Page>
}

