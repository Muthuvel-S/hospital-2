import {useEffect,useState,type ReactNode} from 'react'
import {Link} from 'react-router-dom'
import {ArrowUpRight,CalendarDays,ArrowLeft,ArrowRight,Plus,Minus} from 'lucide-react'
import {photos,photo} from './data'
export function Book({query=''}:{query?:string}){return <Link className="btn primary" to={'/appointment'+query}><CalendarDays size={19}/>Book Appointment</Link>}
export function More({to,children,className='textlink'}:{to:string,children:ReactNode,className?:string}){return <Link className={className} to={to}>{children}<ArrowUpRight size={18}/></Link>}
export function Arrows({step}:{step:(dir:number)=>void}){return <div className="arrows"><button aria-label="Previous" onClick={()=>step(-1)}><ArrowLeft/></button><button aria-label="Next" onClick={()=>step(1)}><ArrowRight/></button></div>}
export function Heading({over,title,children}:{over:string,title:string,children?:ReactNode}){return <div className="heading"><div><div className="eyebrow">{over}</div><h2>{title}</h2></div>{children}</div>}
export function Photo({id,cls=''}:{id:number,cls?:string}){return <img className={'photo '+cls} src={photo(id)} alt={photos[id]} loading="lazy"/>}
export function Accordions({items}:{items:string[][]}){
 const [open,set]=useState(0)
 return <div className="accordions">{items.map(([name,content],i)=><div key={name}>
 <button aria-expanded={open===i} onClick={()=>set(open===i?-1:i)}>{name}{open===i?<Minus/>:<Plus/>}</button>
 {open===i&&<p>{content}</p>}</div>)}</div>
}
export function Demo(){return <div className="demo">Interactive demo · Fictional staff, services and facilities</div>}
export function Page({title,over='Sri Rajalaksmi Hospital',desc,children}:{title:string,over?:string,desc?:string,children?:ReactNode}){
 return <section className="wrap page"><div className="eyebrow">{over}</div><h1>{title}</h1>{desc&&<p className="lede">{desc}</p>}{children}</section>
}
export function useEscape(close:()=>void){
 useEffect(()=>{function esc(e:KeyboardEvent){if(e.key==='Escape')close()}
 document.addEventListener('keydown',esc)
 return ()=>document.removeEventListener('keydown',esc)},[close])
}
