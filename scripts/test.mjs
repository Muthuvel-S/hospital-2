import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import { preview } from 'vite'
const server=process.env.SITE_URL?null:await preview({preview:{port:0,host:'127.0.0.1'}})
const base=process.env.SITE_URL||'http://127.0.0.1:'+server.httpServer.address().port
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
const errors=[]
function listen(p){
 p.setDefaultTimeout(12000)
 p.on('pageerror',e=>errors.push(e.message))
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url()+r.status())})
}
try{
 const p=await browser.newPage({reducedMotion:'reduce',viewport:{width:1440,height:900}})
 listen(p)
 await p.goto(base)
 await p.waitForSelector('h1')
 await p.evaluate(()=>document.fonts.ready)
 assert.equal(await p.locator('canvas').count(),0)
 const links=await p.locator('footer a').evaluateAll(a=>a.map(el=>el.pathname))
 assert.equal(links.length,16)
 const visit=async path=>{
 await p.evaluate(path=>{
   const link=[...document.querySelectorAll('a')].find(a=>a.pathname===path)
   if(link) link.click()
   else {history.pushState({},'',path);window.dispatchEvent(new PopStateEvent('popstate'))}
 },path)
 await p.waitForFunction(path=>location.pathname===path&&document.querySelector('h1')&&document.title!=='Page unavailable | Sri Rajalaksmi Hospital',path)
 await p.waitForTimeout(120)
 }
 const pages=[...links]
 for (let path of ['/doctors','/specialities']){
 await visit(path)
 pages.push(...await p.locator('main a[href^="'+path+'/"]').evaluateAll(a=>a.map(a=>a.pathname)))
 }
 assert.equal(pages.length,32)
 for (const width of [1440,390]){
 await p.setViewportSize({width,height:width===390?844:900})
 for(const path of pages){
 await visit(path)
 const targets=await p.locator('a').evaluateAll(anchors=>anchors.map(a=>a.pathname))
 if (targets.some(href=>!pages.includes(href)))errors.push(['unknown link',path,targets.filter(href=>!pages.includes(href))])
 const [title,overflow]=await p.evaluate(()=>[document.title,document.documentElement.scrollWidth-innerWidth])
 if(title.includes('unavailable')||overflow>2)errors.push([width,path,title,overflow])
 if(['/','/explorer','/appointment'].includes(path))await p.screenshot({path:width+(path.slice(1)||'home')+'.test.png'})
 }
 console.log(width,'checked',pages.length,'routes',errors)
 }
 await p.locator('.hamburger').click()
 await p.locator('nav button').first().click()
 await p.locator('nav a[href="/explorer"]').click()
 await p.waitForSelector('.deptList')
 for (const el of await p.locator('.deptList button').all()){
 await el.click()
 assert.equal((await p.locator('.details h3').innerText()),(await el.innerText()))
 }
 await p.locator('.details .btn').click()
 assert.equal(await p.locator('form select').first().inputValue(),'6')
 await p.locator('form select').first().selectOption('0')
 await p.locator('form select').nth(1).selectOption('7')
 await p.locator('form select').last().selectOption({index:2})
 await p.locator('.slots button').first().click()
 await p.locator('form .btn').click()
 await p.getByText('Demo appointment booked').waitFor()
 await p.getByText('Manage visit').click()
 await p.locator('.visit').waitFor()
 await p.reload()
 await p.locator('.visit').waitFor()
 await p.getByText('Cancel visit').click()
 await p.getByText('Confirm cancellation').click()
 await p.getByText('No demo visits',{exact:false}).waitFor()
 await p.locator('[aria-label="Search hospital"]').click()
 await p.locator('.searchPanel input').fill('find a doctor')
 await p.locator('.searchPanel a').first().click()
 await p.locator('.filters select').selectOption('cardiology')
 assert.equal(await p.locator('.doctor').count(),2)
 await p.locator('.filters input').fill('arun')
 assert.equal(await p.locator('.doctor').count(),1)
 await p.locator('.doctor a').first().click()
 await p.locator('.profile .btn').click()
 await p.waitForURL(/appointment\?doctor=arun/)
 await visit('/contact')
 await p.locator('form select').first().selectOption('Careers')
 await p.locator('form .btn').click()
 await p.getByText('Demo enquiry complete').waitFor()
 await visit('/gallery')
 await p.locator('.gallery button').first().click()
 await p.keyboard.press('ArrowRight')
 await p.locator('dialog img[alt="Operating theatre"]').waitFor()
 await p.keyboard.press('Escape')
 await visit('/')
 await p.locator('.slider [aria-label=Next]').click()
 await p.locator('.slider').getByText('Neurology').waitFor()
 await p.locator('.machine [aria-label=Next]').click()
 await p.locator('.machine img[alt="Surgical robotics"]').waitFor()
 await p.locator('.step button').last().click()
 await p.locator('.step a[href="/portal"]').waitFor()
 console.log('Interactive checks completed')
 await p.close()
 if(!process.env.SKIP_WEBGL){
 const live=await browser.newPage({viewport:{width:1366,height:820}})
 listen(live)
 await live.goto(base)
 await live.waitForSelector('.hero .drag',{timeout:60000})
 await live.waitForTimeout(1800)
 await live.screenshot({path:'webgl.test.png',timeout:30000})
 await live.goto(base+'/explorer')
 for(const button of await live.locator('.deptList button').all()){
 await button.click({timeout:25000})
 await live.waitForSelector('.drag',{timeout:30000})
 }
 console.log('All seven WebGL models loaded')
 }
 assert.deepEqual(errors,[])
}finally{console.log('Browser errors',errors);await browser.close();server?.httpServer.close()}


