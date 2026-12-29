import {createContext,useContext,useState,type ReactNode} from 'react'
import {useSearchParams} from 'react-router-dom'
import {CalendarDays,CheckCircle2,ArrowRight,UserRound,ShieldCheck} from 'lucide-react'
import {departments,doctors,packages,photo} from './data'
import {Book,More,Photo} from './ui'
type Slot={doc:number,date:string,time:string,plan:string}
type Store={visits:Slot[],save:(visits:Slot[])=>void}
const StoreContext=createContext<Store>(null!)
export function Appointments({children}:{children:ReactNode}){
 const [visits,set]=useState<Slot[]>(()=>JSON.parse(sessionStorage.getItem('demoVisits')||'[]'))
 function save(v:Slot[]){set(v);sessionStorage.setItem('demoVisits',JSON.stringify(v))}
 return <StoreContext.Provider value={{visits,save}}>{children}</StoreContext.Provider>
}
const dateLabel=(date:string)=>new Date(date+'T12:00:00').toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'})
function Summary({slot}:{slot:Slot}){
 const doc=doctors[slot.doc]
 return <div className="summary"><img src={doc.img} alt=""/><div><strong>{doc.name}</strong><p>{doc.dept.name} {slot.plan&&' · '+slot.plan+' package'}</p><p>{dateLabel(slot.date)} · {slot.time} IST</p></div></div>
}
export function Booking({home=false}:{home?:boolean}){
 const [params]=useSearchParams()
 const {visits,save}=useContext(StoreContext)
 const pre=doctors.find(d=>d.slug===params.get('doctor'))||doctors.find(d=>d.dept.slug===params.get('dept'))||doctors[0]
 const [doc,select]=useState(pre.id)
 const dept=doctors[doc].dept
 const plan=packages.find(p=>p[0]===params.get('plan'))?.[0]||''
 const days=Array.from({length:7},(_,i)=>new Date(Date.now()+(i+1)*86400000+19800000).toISOString().slice(0,10))
 const [date,setDate]=useState(days[0])
 const [time,setTime]=useState('')
 const [confirmed,setConfirmed]=useState<Slot>()
 const busy=(t:string)=>visits.some(s=>s.date===date&&s.time===t&&s.doc===doc)
 const H=home?'h2':'h1'
 return <section className="bookArea"><div className="wrap section split">
 <div><div className="eyebrow"><CalendarDays/>Appointments</div><H>Book an appointment</H>
 <p>Try booking a visit for a fictional guest. No personal information is needed. Demo appointments stay in this tab only.</p>
 <More to="/portal">Open patient portal</More>
 <Photo id={5}/></div>
 {confirmed?<div className="panel" role="status"><CheckCircle2 size={40}/><h3>Demo appointment booked</h3><Summary slot={confirmed}/><p>No real appointment has been made.</p>
 <div className="actions"><More className="btn primary" to="/portal">Manage visit</More><button className="textlink" onClick={()=>{setConfirmed(undefined);setTime('')}}>Book another</button></div></div>:
 <form className="panel" onSubmit={e=>{e.preventDefault();if(time&&!busy(time)){const slot={doc,date,time,plan};save([...visits,slot]);setConfirmed(slot)}}}>
 <h3>{plan?plan+' package':'Choose your visit'}</h3>
 <label>Speciality<select value={dept.id} onChange={e=>{select(+e.target.value);setTime('')}}>{departments.map(d=><option key={d.id} value={d.id}>{d.name}</option>)}</select></label>
 <label>Doctor<select value={doc} onChange={e=>{select(+e.target.value);setTime('')}}>{doctors.filter(d=>d.dept===dept).map(d=><option key={d.id} value={d.id}>{d.name}</option>)}</select></label>
 <label>Visit date<select value={date} onChange={e=>{setDate(e.target.value);setTime('')}}>{days.map(day=><option key={day} value={day}>{dateLabel(day)}</option>)}</select></label>
 <fieldset><legend>Time slot · IST</legend><div className="slots">{['09:00 AM','10:30 AM','11:30 AM','02:00 PM','03:30 PM','05:00 PM'].map(t=><button type="button" key={t} disabled={busy(t)} aria-pressed={t===time} onClick={()=>setTime(t)}>{t}</button>)}</div></fieldset>
 <button className="btn primary" disabled={!time}>Confirm demo booking <ArrowRight size={18}/></button>
 </form>}
 </div></section>
}
export function Portal(){
 const {visits,save}=useContext(StoreContext)
 const [tab,set]=useState(0)
 const [cancel,ask]=useState(-1)
 return <div className="wrap page"><div className="eyebrow"><ShieldCheck/>Guest account · Demo</div><h1>Patient portal</h1>
 <div className="portal"><aside className="dark" style={{backgroundImage:'linear-gradient(#dcf7efdf,#d8f5ed),url('+photo(6)+')'}}><UserRound size={38}/><h3>Demo guest</h3>
 {['Appointments','Sample reports','Profile'].map((name,i)=><button key={name} aria-pressed={tab===i} onClick={()=>{ask(-1);set(i)}}>{name}</button>)}</aside>
 <div className="panel">{tab===0?<><h3>Your appointments</h3>
 {!visits.length&&<p>No demo visits in this tab yet.</p>}
 {visits.map((v,i)=><div key={i} className="visit"><Summary slot={v}/>{cancel===i?<div className="flex gap-4"><button className="textlink" onClick={()=>{save(visits.filter((_,j)=>i!==j));ask(-1)}}>Confirm cancellation</button><button onClick={()=>ask(-1)}>Keep visit</button></div>:<button className="textlink" onClick={()=>ask(i)}>Cancel visit</button>}</div>)}
 <Book/></>:tab===1?<><h3>Sample reports</h3><p>Preview how a report appears in the portal. No actual test results are shown.</p><details><summary>Laboratory report · Demo</summary><p>Example blood count report · Reference LAB-001. The result fields are intentionally blank.</p></details></>:<><h3>Demo guest</h3><p>Guest ID SRH-DEMO · This sample profile is read-only. Closing this tab clears your demo appointments.</p></>}</div></div></div>
}
const topics={
 'General enquiry':['How do I plan a visit?','Where is the reception desk?'],
 'Appointments':['How do I choose a doctor?','Can I cancel my demo visit?'],
 'Health packages':['Which packages can I preview?','How do I book a package?'],
 'Careers':['How can I learn about nursing roles?','Are there clinical or technical roles?']
}
export function Contact(){
 const [params]=useSearchParams()
 const [topic,set]=useState<keyof typeof topics>(params.get('topic')==='careers'?'Careers':'General enquiry')
 const [done,submit]=useState(false)
 return <section className="wrap page split contact"><div><div className="eyebrow">Visitor information</div><h1>Contact us</h1><p>Try a sample enquiry using preset questions. This demo cannot reach hospital staff or request emergency assistance.</p><Photo id={0}/></div>
 <form className="panel" onSubmit={e=>{e.preventDefault();submit(true)}}>
 {done?<div role="status"><CheckCircle2 size={36}/><h3>Demo enquiry complete</h3><p>No message was sent. You can explore {topic.toLowerCase()} below.</p><More to={topic==='Careers'?'/careers':topic==='Appointments'?'/appointment':topic==='Health packages'?'/packages':'/about'}>{topic}</More><button type="button" className="block mt-8" onClick={()=>submit(false)}>Try another question</button></div>:<>
 <h3>Ask a question</h3>
 <label>Enquiry topic<select value={topic} onChange={e=>set(e.target.value as keyof typeof topics)}>{Object.keys(topics).map(t=><option key={t}>{t}</option>)}</select></label>
 <label>Sample question<select key={topic}>{topics[topic].map(t=><option key={t}>{t}</option>)}</select></label>
 <label>Reply preference<select><option>Demo email</option><option>Demo phone call</option></select></label>
 <button className="btn primary">Submit demo enquiry <ArrowRight size={16}/></button></>}
 </form></section>
}
