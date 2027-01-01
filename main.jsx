import {Calculator,EditClass,Hostel,Mess} from './features'
import React,{useState,useEffect,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import {House,LayoutDashboard,CalendarDays,ChartPie,ListChecks,Grid2X2,BookOpen,Utensils,Building2,GraduationCap,Monitor,LibraryBig,Search,Bell,ChevronRight,ChevronLeft,MapPin,ArrowUpRight,X,Menu,Plus,Check,Clock3,ArrowRight,Info,Trash2} from 'lucide-react'
import Campus from './campus'
import './style.css'
const nav=['Overview','Timetable','Attendance','Assignments','Services']
const routes=['','schedule','attendance','tasks','services','hostel','mess']
function pageFromHash(){const i=routes.indexOf(location.hash.slice(1));return i<0?0:i}
const icons=[LayoutDashboard,CalendarDays,ChartPie,ListChecks,Grid2X2]
const services=[
 ['Campus ERP',GraduationCap,'Fees, registration and academic records','#c42a33','#fff0ef'],
 ['WebKiosk',Monitor,'Grades, exam seating and attendance','#3163bd','#edf4ff'],
 ['Moodle',BookOpen,'Course materials, quizzes and submissions','#b55b05','#fff4e4'],
 ['FretBox',Building2,'Hostel requests, complaints and leave','#7252b8','#f3efff'],
 ['HungerBox',Utensils,'Campus food outlets and orders','#188062','#e9f8f1'],
 ['Library',LibraryBig,'Library catalogue, renewals and due dates','#326884','#eaf5fa']]
const courses=[['Machine Learning','UCS712','LT 102','Lecture',22,25],['Computer Networks','UCS503','C 204','Tutorial',19,24],['Database Management Systems','UCS310','Lab 3 · C Block','Lab',17,20],['Software Engineering','UCS303','LT 201','Lecture',20,22]]
const times=[['09:00','10:00'],['11:00','12:00'],['14:00','16:00'],['16:00','17:00']]
const base=new Date();base.setHours(0,0,0,0)
const stamp=Math.floor(Date.UTC(base.getFullYear(),base.getMonth(),base.getDate())/86400000)
const initial=[['Neural networks worksheet',0,0],['Socket programming lab',1,1],['SQL queries assignment',2,3]]
function date(n){let d=new Date(base);d.setDate(d.getDate()+n);return d}
const fmt=(n,opts)=>date(n).toLocaleDateString('en-GB',opts)
const label=n=>n===0?'Today':n===1?'Tomorrow':fmt(n,{day:'numeric',month:'short'})
const time=t=>(+t.slice(0,2)%12||12)+t.slice(2)+' '+(+t.slice(0,2)<12?'AM':'PM')
function useSaved(k,d){const [v,set]=useState(()=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}});useEffect(()=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}},[v]);return [v,set]}
function App(){
const [page,go]=useState(pageFromHash),[day,setDay]=useState(0),[drawer,menu]=useState(false),[modal,show]=useState(null),[q,search]=useState(''),[done,mark]=useSaved('thapar-finished',[]),[tasks,save]=useSaved('thapar-tasks',initial.map(([n,c,d])=>[n,c,d+stamp])),[read,seen]=useSaved('thapar-read',false)
const [plans,update]=useSaved('thapar-plans',{})
const [subject,choose]=useState(0)
const ref=useRef(),field=useRef(),lastFocus=useRef()
function jump(i){go(i);menu(false);show(null);setDay(0);window.scrollTo(0,0);const next=routes[i]||'';if((location.hash.slice(1)||'')!==next){if(next)location.hash=next;else history.replaceState(null,'',location.pathname+location.search)}}
function drop(i){save(tasks.filter((_,j)=>j!==i));mark(done.filter(j=>j!==i).map(j=>j>i?j-1:j))}
useEffect(()=>{const dialog=ref.current;if(!dialog)return;if(modal){if(!dialog.open){lastFocus.current=document.activeElement;dialog.showModal()}field.current?.focus()}else if(dialog.open){dialog.close();lastFocus.current?.focus?.()}},[modal])
useEffect(()=>{function sync(){go(pageFromHash())}window.addEventListener('hashchange',sync);return()=>window.removeEventListener('hashchange',sync)},[])
useEffect(()=>{function key(e){if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search('');show('Search')}if(e.key==='Escape')menu(false)}window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[])
const monday=day-(date(day).getDay()+6)%7
const dayKey=stamp+day
const classes=plans[dayKey]??(date(day).getDay()===0?[]:times.slice(0,date(day).getDay()===6?2:4).map(([start,end],i)=>({start,end,course:courses[(i+date(day).getDay()+6)%4]})))
function editClass(item,value){
 const list=classes.filter(c=>c!==item)
 if(value)list.push(value)
 update({...plans,[dayKey]:list.sort((a,b)=>a.start.localeCompare(b.start))})
 show(null)
}
function openService(name){
 menu(false)
 if(['FretBox','Hostel'].includes(name))jump(5)
 else if(name==='Mess menu')jump(6)
 else show(name)
}
const now=new Date().toTimeString().slice(0,5)
const next=day===0?classes.find(c=>c.end>now):null
const pending=tasks.map((t,i)=>i).filter(i=>!done.includes(i)).sort((a,b)=>tasks[a][2]-tasks[b][2])
const pct=Math.round(100*courses.reduce((s,c)=>s+c[4],0)/courses.reduce((s,c)=>s+c[5],0))
const mobileSummary=<div className="mobileSummary">
{next&&<button className="next" onClick={()=>show(next)}><span className="nextTime">{time(next.start).split(' ')[0]}<small>{time(next.start).split(' ')[1]}</small></span><div className="flex"><small className="eyebrow">{next.start<=now?'In progress':'Up next'} · {next.course[3]}</small><strong>{next.course[0]}</strong><small><MapPin/>{next.course[2]} · {next.course[1]}</small></div><ChevronRight/></button>}
<button onClick={()=>jump(2)}><span className="tinyRing" style={{'--p':pct+'%'}}><ChartPie/></span><div><strong>{pct}%</strong><small>Attendance</small></div></button>
<button onClick={()=>jump(3)}><span className="tinyTasks"><ListChecks/></span><div><strong>{pending.length}</strong><small>Tasks due</small></div></button>
</div>
const schedule=<section className="schedule"><div className="title"><h2>{day===0?'Today’s schedule':fmt(day,{weekday:'short',month:'short',day:'numeric'})}</h2>{!page?<button className="link" onClick={()=>jump(1)}>Full timetable <ArrowRight/></button>:<button className="link" onClick={()=>setDay(0)}>Today</button>}</div>
<div className="week"><button aria-label="Previous week" onClick={()=>setDay(day-7)}><ChevronLeft/></button>{Array.from({length:7},(_,i)=>monday+i).map(n=><button key={n} aria-pressed={day===n} aria-label={fmt(n,{weekday:'long',day:'numeric',month:'long'})} onClick={()=>setDay(n)}><small>{fmt(n,{weekday:'short'})}</small><b>{date(n).getDate()}</b></button>)}<button aria-label="Next week" onClick={()=>setDay(day+7)}><ChevronRight/></button></div>
{classes.map(c=><button key={c.start} className="classRow" onClick={()=>show(c)}><span className="time">{time(c.start)}<small>{time(c.end)}</small></span><i style={{background:services[courses.findIndex(v=>v[1]===c.course[1])][3]}}/><span className="flex"><strong>{c.course[0]}</strong><small>{c.course[1]} <em>·</em> <MapPin/>{c.course[2]}</small></span><span className={next===c?'tag red':'tag'}>{next===c?(c.start<=now?'Now':'Up next'):c.course[3]}</span><ChevronRight/></button>)}
{!classes.length&&<p>No classes scheduled for this day.</p>}</section>
const attendance=<section><div className="title"><h2>{page===2?"Course breakdown":"Attendance"}</h2>{page!==2&&<button aria-label="View attendance breakdown" onClick={()=>jump(2)}><ArrowUpRight/></button>}</div>
<div className="attendance"><div className="ring" style={{'--p':pct+'%'}}><strong>{pct}%</strong></div><div><strong>Overall attendance</strong><small>78 of 91 classes attended</small><span className="good"><Check/> Above 75% target</span></div></div>
{page===2&&courses.map(([name,code,,,a,b])=><div className="subject" key={code}><strong>{name}</strong><b>{Math.round(a*100/b)}%</b><progress value={a} max={b}/><small>{a} of {b} attended · {Math.floor(a/.75-b)} more can be missed at a 75% target</small></div>)}</section>
const planner=<><div className="planTools"><button onClick={()=>show({edit:true})}><Plus/> Add class</button>{plans[dayKey]&&<button onClick={()=>{const copy={...plans};delete copy[dayKey];update(copy)}}>Restore sample day</button>}</div>{schedule}</>
const campusLinks=<div className="pair campusLinks"><button className="campusLink" onClick={()=>jump(5)}><Building2/> Hostel <ChevronRight/></button><button className="campusLink" onClick={()=>jump(6)}><Utensils/> Mess menu <ChevronRight/></button></div>
const assignments=<section><div className="title"><h2>Assignments <span className="badge">{pending.length}</span></h2>{page===3?<button className="link" onClick={()=>show('New task')}><Plus/> Add task</button>:<button className="link" onClick={()=>jump(3)}>View all <ArrowRight/></button>}</div>
{(page===3?[...pending,...done]:pending.slice(0,3)).map(i=><div key={i} className="task"><label><input type="checkbox" checked={done.includes(i)} onChange={()=>mark(done.includes(i)?done.filter(j=>i!==j):[...done,i])}/><span><strong>{tasks[i][0]}</strong><small>{courses[tasks[i][1]][1]} <em>·</em> <span className={tasks[i][2]<=stamp?'due':''}>{done.includes(i)?'Completed':label(tasks[i][2]-stamp)}</span></small></span></label>{page===3&&<button type="button" className="drop" aria-label={'Delete '+tasks[i][0]} onClick={()=>drop(i)}><Trash2/></button>}</div>)}
{!pending.length&&<p>All caught up for now.</p>}</section>
const shortcuts=<div className="shortcuts">{services.map(([name,Icon,desc,color,bg])=><button key={name} onClick={()=>openService(name)}><span style={{color,background:bg}}><Icon/></span><div><strong>{name}</strong>{page===4&&<small>{desc}</small>}</div></button>)}</div>
const service=services.find(v=>v[0]===modal)
const results=[...nav,'Hostel','Mess menu',...services.map(v=>v[0]),...courses.map(v=>v[0])].filter(n=>n.toLowerCase().includes(q.trim().toLowerCase()))
return <><a className="skip" href="#content">Skip to content</a><div className={drawer?'shade open':'shade'} onClick={()=>menu(false)}/><aside id="sidebar" className={drawer?'open':''}><button className="brand" onClick={()=>jump(0)}><img src="./thapar.png" alt=""/>Thapar</button>
<small className="group">Workspace</small>{nav.map((name,i)=>{let Icon=icons[i];return <button className="nav" key={name} aria-current={page===i||(i===4&&page>4)?'page':undefined} onClick={()=>jump(i)}><Icon/>{name}{i===3&&pending.length>0&&<span className="badge">{pending.length}</span>}</button>})}
<small className="group">Campus</small>{services.slice(3).map(([n,I])=><button className="nav" key={n} onClick={()=>{openService(n)}}><I/>{n}<ArrowUpRight/></button>)}
<div className="bottom"><button className="nav" onClick={()=>show('About Thapar')}><Info/>About this preview</button><button className="profile" onClick={()=>show('Demo profile')}><b>DS</b><span>Demo Student<small>Computer Science</small></span><ChevronRight/></button></div></aside>
<main id="content" tabIndex={-1}><header><button className="hamb" aria-label="Menu" aria-expanded={drawer} aria-controls="sidebar" onClick={()=>menu(true)}><Menu/></button><button className="phoneBrand" onClick={()=>jump(0)}><img width="31" src="./thapar.png" alt=""/>Thapar</button><button aria-label="Search Thapar" className="search" onClick={()=>{search('');show('Search')}}><Search/>Search Thapar<kbd>{/Mac|iPhone|iPad/.test(navigator.platform)?'⌘ K':'Ctrl K'}</kbd></button><button className="getApp" onClick={()=>show('Get Thapar')}>Get app</button><button aria-label="Notifications" className={'bell '+(!read?'unread':'')} onClick={()=>{show('Notifications');seen(true)}}><Bell/></button></header>
<article><div className="sampleNotice">Independent student demo · Sample data</div>{!page?<><div className="hello"><Campus/><div><small><CalendarDays/>{fmt(0,{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</small><h1>Welcome back<span>.</span></h1><p><span>{day===0?(classes.length===1?'1 class today':classes.length+' classes today'):'Weekly schedule'}</span><em>·</em><span>{pending.length} pending {pending.length===1?'assignment':'assignments'}</span></p></div></div>
{mobileSummary}<div className="title quick"><h2>Quick access</h2><button className="link" onClick={()=>jump(4)}>All services <ArrowRight/></button></div>{shortcuts}{campusLinks}<div className="columns">{schedule}<div className="right">{attendance}{assignments}</div></div></>:<><h1>{nav[page]|| (page===5?'Hostel':'Mess menu')}</h1>{[null,planner,<><Calculator key={subject} courses={courses} initial={subject}/>{attendance}</>,assignments,<>{shortcuts}{campusLinks}</>,<Hostel useSaved={useSaved} jump={jump} fmt={fmt}/>,<Mess useSaved={useSaved} date={date} fmt={fmt}/>][page]}</>}</article></main>
<nav className="appTabs" aria-label="Main navigation">{['Home','Schedule','Attendance','Tasks','Services'].map((n,i)=>{const I=i===0?House:icons[i];return <button key={n} aria-current={page===i||(i===4&&page>4)?'page':undefined} onClick={()=>jump(i)}><I/>{n}</button>})}</nav>
<dialog ref={ref} aria-labelledby="dialog-title" onClose={()=>show(null)} onClick={e=>{if(e.target===ref.current)show(null)}}><div className="inner"><div className="title"><h2 id="dialog-title">{modal?.edit?(modal.item?'Edit class':'Add class')+' · '+label(day):modal?.course?.[0]||(typeof modal==='string'?modal:'')}</h2><button aria-label="Close" onClick={()=>show(null)}><X/></button></div>
{modal?.edit&&<EditClass item={modal.item} classes={classes} courses={courses} commit={v=>editClass(modal.item,v)} remove={()=>editClass(modal.item)}/>}
{service&&<><p>{service[2]}</p><small>Service preview · No university account connected.</small></>}
{modal?.course&&<><p>{modal.course[1]} · {modal.course[3]}</p><p><Clock3/> {label(day)}, {time(modal.start)} – {time(modal.end)}</p><p><MapPin/> {modal.course[2]}</p><button className="primary" onClick={()=>show({edit:true,item:modal})}>Edit class</button><button className="result" onClick={()=>{choose(courses.findIndex(c=>c[1]===modal.course[1]));jump(2)}}>Attendance calculator <ChevronRight/></button></>}
{modal==='Search'&&<><input ref={field} aria-label="Search" placeholder="Find a service, class or page" value={q} onChange={e=>search(e.target.value)}/>{results.map(n=><button key={n} className="result" onClick={()=>nav.includes(n)?jump(nav.indexOf(n)):courses.some(c=>c[0]===n)?(choose(courses.findIndex(c=>c[0]===n)),jump(2)):openService(n)}>{n}<ChevronRight/></button>)}{!results.length&&<p>No matches found.</p>}</>}
{modal==='Notifications'&&(pending.length?pending.map(i=><button key={i} className="result" onClick={()=>jump(3)}>{tasks[i][0]} · {label(tasks[i][2]-stamp)}<ChevronRight/></button>):<p>No pending assignments.</p>)}
{modal==='Demo profile'&&<p>Demo Student · Computer Science<br/>Patiala campus · Demo profile</p>}
{modal==='Get Thapar'&&<div className="installGuide"><h3>Android</h3><a href="https://github.com/harshpreeetsingh/Thapar/releases/download/v1.0.0/Thapar-1.0.0.apk">Download Android APK</a><h3>iPhone &amp; iPad</h3><p>Open <a href="https://harshpreeetsingh.github.io/Thapar/">Thapar in Safari</a>, tap Share, then Add to Home Screen. Enable Open as Web App if shown and tap Add.</p><h3>Web</h3><p>Use Thapar directly in your browser. Demo changes are saved only on this device.</p><a href="https://github.com/harshpreeetsingh/Thapar/releases/tag/v1.0.0">Release files and checksums</a></div>}
{modal==='About Thapar'&&<p>Independent student preview for TIET, Patiala. Classes, attendance and deadlines are examples. Your task changes stay on this device.</p>}
{modal==='New task'&&<form onSubmit={e=>{e.preventDefault();const f=new FormData(e.target);if(!f.get('name').trim())return;save([...tasks,[f.get('name').trim(),Number(f.get('course')),stamp+Number(f.get('due'))]]);show(null)}}><input placeholder="Task title" aria-label="Task title" name="name" required maxLength={80}/><select aria-label="Course" name="course">{courses.map((c,i)=><option key={i} value={i}>{c[0]}</option>)}</select><select name="due" aria-label="Due date">{Array.from({length:31},(_,i)=><option key={i} value={i}>{label(i)}</option>)}</select><button className="primary">Add task</button></form>}
</div></dialog></>}
createRoot(document.querySelector('#root')).render(<App/>)

if(import.meta.env.PROD && location.protocol==='https:' && 'serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{})
