import {createRoot} from 'react-dom/client'
import {useState,useEffect,useRef} from 'react'
import {BrowserRouter,Link,Route,Routes,useLocation} from 'react-router-dom'
import {ChevronDown,PhoneCall,Search,Menu,X,ArrowRight,ArrowUp} from 'lucide-react'
import {motion,MotionConfig,useReducedMotion} from 'framer-motion'
import Lenis from 'lenis'
import {routes,departments,doctors} from './data'
import {useEscape,Demo,More,Page} from './ui'
import {Home,Explorer,Specialities,Detail,Directory,Profile} from './Home'
import {Booking,Portal,Contact,Appointments} from './Forms'
import {About,Technology,Service,Gallery,Library,Careers,Packages} from './Pages'
import '@fontsource-variable/space-grotesk/latin.css'
import './style.css'
function Brand(){return <Link to="/" className="brand"><img src="/mark.svg" alt=""/><span>Sri Rajalaksmi<small>Hospital</small></span></Link>}
function Intro(){
 const reduce=useReducedMotion()
 const [show,set]=useState(()=>!sessionStorage.getItem('intro')&&location.pathname==='/')
 useEffect(()=>{
 sessionStorage.setItem('intro','seen')
 const timer=setTimeout(()=>set(false),1550)
 return ()=>clearTimeout(timer)
 },[])
 useEscape(()=>set(false))
 return !reduce&&show?<div className="intro"><Brand/><svg viewBox="0 0 380 90"><path d="M0 45H146l12 -10 10 24 13 -55 14 78 10 -37h16q10 -20 22 0H380"/></svg><button onClick={()=>set(false)}>Skip intro <ArrowRight size={16}/></button></div>:null
}
const menu=[
 {name:'Home',url:'/'},{name:'About Us',url:'/about'},
 {name:'Specialities',links:['/specialities','/explorer',...departments.map(d=>'/specialities/'+d.slug)]},
 {name:'Doctors',url:'/doctors'},
 {name:'Patient Care',links:['/appointment','/packages','/portal','/emergency','/diagnostics']},
 {name:'More',links:['/technology','/robotics','/gallery','/library','/careers','/contact']}
]
const pages={...routes,...Object.fromEntries(departments.map(d=>['/specialities/'+d.slug,d.name])),...Object.fromEntries(doctors.map(d=>['/doctors/'+d.slug,d.name]))}
function Navigation(){
 const {pathname}=useLocation()
 const [open,set]=useState('')
 const [mobile,toggle]=useState(false)
 const [query,search]=useState('')
 const [scrolled,scroll]=useState(scrollY>20)
 const header=useRef<HTMLElement>(null)
 function close(){toggle(false);set('');search('')}
 useEscape(close)
 useEffect(()=>{
 function outside(e:Event){if(!header.current?.contains(e.target as Node))close()}
 function track(){scroll(scrollY>20)}
 document.addEventListener('pointerdown',outside);window.addEventListener('scroll',track)
 return ()=>{document.removeEventListener('pointerdown',outside);window.removeEventListener('scroll',track)}
 },[])
 useEffect(close,[pathname])
 const results=Object.entries(pages).filter(([,name])=>name.toLowerCase().includes(query.trim().toLowerCase()))
 return <header className={scrolled||open||mobile||pathname!=='/'?'solid':''} ref={header} onClick={e=>{if((e.target as HTMLElement).closest('a'))close()}}>
 <div className="bar wrap"><Brand/>
 <nav className={mobile?'expanded':''} aria-label="Main" data-lenis-prevent>
 {menu.map(({name,url,links})=>url?<Link className={pathname===url?'current':''} key={name} to={url}>{name}</Link>:<div className="dropdown" key={name}>
 <button className={links?.includes(pathname)?'current':''} aria-expanded={open===name} onClick={()=>set(open===name?'':name)}>{name}<ChevronDown size={14}/></button>
 {open===name&&<div className="popup" data-lenis-prevent>{links!.map(link=><Link key={link} to={link}>{pages[link]}</Link>)}</div>}</div>)}
 </nav>
 <div className="tools"><button aria-label="Search hospital" aria-expanded={open==='Search'} onClick={()=>{toggle(false);set(open==='Search'?'':'Search')}}><Search size={21}/></button>
 <Link className="emergency" to="/emergency"><PhoneCall size={17}/>Emergency</Link>
 <button className="hamburger" aria-label="Menu" aria-expanded={mobile} onClick={()=>{set('');toggle(!mobile)}}>{mobile?<X/>:<Menu/>}</button></div>
 {open==='Search'&&<div className="searchPanel popup" data-lenis-prevent><input autoFocus type="search" aria-label="Site search" placeholder="Search pages, doctors or specialities" value={query} onChange={e=>search(e.target.value)}/>{results.length?results.map(([path,name])=><Link to={path} key={path}>{name}<ArrowRight size={16}/></Link>):<p>No matching results.</p>}</div>}
 </div></header>
}
function Footer(){
 return <footer><div className="wrap"><div className="footGrid"><div><Brand/><p>A prototype of Sri Rajalaksmi Hospital. All images, clinicians, services and appointments are illustrative.</p></div>
 {[[1,2,3,4,5],[6,7,8,9,10],[11,12,13,14,15]].map((list,i)=><div key={i}><strong>{['Discover','Patient care','Connect'][i]}</strong>{list.map(j=>{const path=Object.keys(routes)[j];return <Link key={path} to={path}>{routes[path]}</Link>})}</div>)}</div>
 <div className="flex justify-between items-center gap-4 border-t border-emerald-900/15 pt-6 text-xs"><span>© Sri Rajalaksmi Hospital · Demo website</span><button className="flex gap-2 items-center" onClick={()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}>Back to top <ArrowUp size={16}/></button></div></div></footer>
}
function App(){
 const {pathname,search}=useLocation()
 const reduce=useReducedMotion()
 useEffect(()=>{
 if(!reduce){const lenis=new Lenis({autoRaf:true,duration:.85,anchors:true});return ()=>lenis.destroy()}
 },[reduce])
 useEffect(()=>{
 document.title=(pages[pathname]||'Page unavailable')+' | Sri Rajalaksmi Hospital'
 window.scrollTo({top:0,behavior:'instant'})
 document.getElementById('main')?.focus({preventScroll:true})
 },[pathname,search])
 return <MotionConfig reducedMotion="user"><Appointments><a className="skip" href="#main">Skip to content</a><Navigation/>
 <motion.main id="main" tabIndex={-1} key={pathname+search} initial={{opacity:reduce?1:.4}} animate={{opacity:1}} transition={{duration:.28}} className={pathname!=='/'?'inside':''}>
 {pathname!=='/'&&<Demo/>}
 <Routes>
 <Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/>
 <Route path="/specialities" element={<Specialities/>}/><Route path="/specialities/:name" element={<Detail/>}/>
 <Route path="/doctors" element={<Directory/>}/><Route path="/doctors/:name" element={<Profile/>}/>
 <Route path="/explorer" element={<Explorer/>}/><Route path="/technology" element={<Technology/>}/>
 {['diagnostics','robotics','emergency'].map(key=><Route key={key} path={'/'+key} element={<Service name={key}/>}/>)}
 <Route path="/gallery" element={<Gallery/>}/><Route path="/packages" element={<Packages/>}/><Route path="/library" element={<Library/>}/><Route path="/careers" element={<Careers/>}/>
 <Route path="/appointment" element={<Booking/>}/><Route path="/contact" element={<Contact/>}/><Route path="/portal" element={<Portal/>}/>
 <Route path="*" element={<Page title="Page unavailable"><More to="/">Go home</More></Page>}/>
 </Routes></motion.main><Footer/><Intro/></Appointments></MotionConfig>
}
createRoot(document.getElementById('root')!).render(<BrowserRouter><App/></BrowserRouter>)
