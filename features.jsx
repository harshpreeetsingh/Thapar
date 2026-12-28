import React,{useState} from 'react'
import {Building2,Utensils,ChevronRight,Heart,Coffee,Sun,Moon,Sunset,Check,Minus,Plus,Wrench,CalendarDays,DoorOpen,ChevronLeft} from 'lucide-react'
import './features.css'
export function Calculator({courses,initial=0}){
 const [idx,pick]=useState(initial),[target,set]=useState(75),[attend,add]=useState(0),[miss,skip]=useState(0)
 const [name,code,,,a,b]=courses[idx]
 const x=a+attend,y=b+attend+miss
 const margin=100*x-target*y
 const spare=Math.floor(margin/target),need=Math.ceil(-margin/(100-target))
 function reset(){add(0);skip(0)}
 function step(title,n,change){return <div className="step"><span>{title}</span><button disabled={!n} aria-label={'Decrease '+title} onClick={()=>change(n-1)}><Minus/></button><b>{n}</b><button disabled={n>=99} aria-label={'Increase '+title} onClick={()=>change(n+1)}><Plus/></button></div>}
 return <section className="calc"><div className="title"><h2>Attendance calculator</h2><button className="link" onClick={()=>{reset();set(75)}}>Reset</button></div>
 <select aria-label="Subject" value={idx} onChange={e=>{pick(+e.target.value);reset()}}>{courses.map(([name],i)=><option key={name} value={i}>{name}</option>)}</select>
 <div className="projection"><div><small>{code} · {a} of {b} attended</small><b>{(100*a/b).toFixed(1)}% <span>→</span> {(100*x/y).toFixed(1)}%</b></div><small>Projected<br/>{x} of {y}</small></div>
 <div className="title"><strong>Target</strong><b>{target}%</b></div>
 <input aria-label="Target percentage" type="range" min="50" max="95" step="1" value={target} onChange={e=>set(+e.target.value)}/>
 {step('Classes to attend',attend,add)}{step('Classes to miss',miss,skip)}
 <div aria-live="polite" className={'advice '+(margin<0?'risk':'')}>{margin<0?'Attend the next '+need+' '+(need===1?'class':'classes')+' to reach '+target+'%.':spare?'You can miss '+spare+' more '+(spare===1?'class':'classes')+' and stay at or above '+target+'%.':'You’re on target. Attend the next class to stay there.'}</div>
 <small>Estimates assume equally weighted classes. Your record stays unchanged.</small></section>
}
export function EditClass({item,courses,commit,remove,classes}){
 const [warning,warn]=useState('')
 return <form className="editClass" onSubmit={e=>{e.preventDefault();const {subject,start,end,room,type}=Object.fromEntries(new FormData(e.target))
 if(!room.trim())return warn('Enter a room or location.')
 if(end<=start)return warn('End time must be after start time.')
 if(classes.some(c=>c!==item&&c.start<end&&c.end>start))return warn('This time overlaps another class.')
 commit({course:[...courses[subject].slice(0,2),room.trim(),type],start,end})}}>
 <label>Subject<select name="subject" defaultValue={Math.max(0,courses.findIndex(c=>c[1]===item?.course[1]))}>{courses.map(([n],i)=><option key={i} value={i}>{n}</option>)}</select></label>
 <div className="pair">{['start','end'].map((t,i)=><label key={t}>{i?'Ends':'Starts'}<input aria-label={t} name={t} type="time" required defaultValue={item?.[t]||['10:00','11:00'][i]}/></label>)}</div>
 <label>Class type<select name="type" defaultValue={item?.course[3]}>{['Lecture','Lab','Tutorial'].map(t=><option key={t}>{t}</option>)}</select></label>
 <label>Location<input required name="room" maxLength={40} placeholder="Room or building" defaultValue={item?.course[2]}/></label>
 {warning&&<small role="alert" className="due">{warning}</small>}
 <button className="primary">Save class</button>{item&&<button type="button" className="remove" onClick={remove}>Remove from this day</button>}</form>
}
const names=['Breakfast','Lunch','Snacks','Dinner']
const periods=['7:30 – 9:30 AM','12:30 – 2:30 PM','4:30 – 5:30 PM','7:30 – 9:30 PM']
const meals=[
 ['Aloo paratha, curd & pickle','Rajma chawal, roti & salad','Samosa & tea','Kadai paneer, dal & jeera rice'],
 ['Poha, toast & banana','Chole, rice & boondi raita','Bread pakora & tea','Mix veg, dal makhani & roti'],
 ['Idli, sambar & chutney','Kadhi pakora, rice & roti','Bhel puri & lemonade','Palak paneer, roti & kheer'],
 ['Paneer paratha & curd','Dal tadka, aloo gobi & rice','Veg sandwich & tea','Veg biryani, raita & salad'],
 ['Upma, fruit & milk','Black chana, rice & curd','Pav bhaji & tea','Shahi paneer, naan & gulab jamun'],
 ['Masala dosa & sambar','Veg pulao, dal & raita','Pasta & iced tea','Aloo matar, roti & dal fry'],
 ['Chole bhature & lassi','Paneer rice bowl & salad','Dhokla & tea','Malai kofta, roti & ice cream']]
export function Mess({date,fmt,useSaved}){
 const [delta,change]=useState(0),[saved,save]=useSaved('thapar-meals',[]),[only,filter]=useState(false)
 const day=(date(delta).getDay()+6)%7
 const now=new Date(),minutes=now.getHours()*60+now.getMinutes()
 const active=[[450,570],[750,870],[990,1050],[1170,1290]].findIndex(([a,b])=>minutes>=a&&minutes<b)
 return <div className="featurePage"><section className="hostCard"><div className="title"><span className="iconTile"><Utensils/></span><button aria-pressed={only} className="saveMeal" onClick={()=>filter(!only)}><Heart fill={only?'currentColor':'none'}/> Saved · {saved.length}</button></div><h2>Hostel J mess</h2><small>Sample weekly menu · Patiala campus</small></section>
 {!only&&<div className="dateLine"><button aria-label="Previous day" onClick={()=>change(delta-1)}><ChevronLeft/></button><button onClick={()=>change(0)}>{delta===0?'Today':fmt(delta,{weekday:'long'})}, {fmt(delta,{day:'numeric',month:'short'})}</button><button aria-label="Next day" onClick={()=>change(delta+1)}><ChevronRight/></button></div>}
 {only&&!saved.length&&<section>Tap the heart beside a meal to save it here.</section>}
 {(only?saved:meals[day].map((_,i)=>day*4+i)).map(id=>{
 const d=Math.floor(id/4),i=id%4,Icon=[Coffee,Sun,Sunset,Moon][i],on=saved.includes(id)
 return <section className="meal" key={id}><span className={'m'+i}><Icon/></span><div className="flex"><strong>{names[i]}</strong>{!only&&!delta&&active===i&&<span className="badge">Serving now</span>}<small>{only?['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][d]+' · ':''}{periods[i]}</small><p>{meals[d][i]}</p></div><button aria-label={(on?'Unsave ':'Save ')+names[i]} aria-pressed={on} onClick={()=>save(on?saved.filter(x=>x!==id):[...saved,id])}><Heart fill={on?'currentColor':'none'}/></button></section>
 })}
 </div>
}
export function Hostel({useSaved,jump,fmt}){
 const [items,save]=useSaved('thapar-hostel',[]),[form,set]=useState(''),[error,warn]=useState('')
 const today=fmt(0,{year:'numeric',month:'2-digit',day:'2-digit'}).split('/').reverse().join('-')
 return <div className="featurePage">
 <section className="hostCard"><div className="title"><span className="iconTile"><Building2/></span><span className="good"><Check/>Checked in</span></div><h2>Hostel J · Room 214</h2><small>Second floor · Patiala campus</small></section>
 <div className="pair">{['Maintenance','Leave'].map((n,i)=>{const Icon=i?CalendarDays:Wrench;return <button className="hostAction" key={n} aria-pressed={form===n} onClick={()=>{warn('');set(form===n?'':n)}}><Icon/>{n}</button>})}</div>
 {form&&<section><form key={form} onSubmit={e=>{e.preventDefault();const data=Object.fromEntries(new FormData(e.target));if(!data.note.trim())return warn('Enter a short description.');if(data.end<data.start)return warn('Return must be on or after departure.');save([{...data,type:form},...items]);set('');warn('')}}>
 <h2>{form} request</h2>
 {form==='Maintenance'?<select aria-label="Category" name="category">{['Electrical','Plumbing','Housekeeping','Wi-Fi','Other'].map(n=><option key={n}>{n}</option>)}</select>:<div className="pair">{['start','end'].map((n,i)=><label key={n}>{i?'Return':'Departure'}<input required type="date" name={n} min={today}/></label>)}</div>}
 <input required name="note" placeholder={form==='Leave'?'Reason for leave':'Describe the issue'} maxLength={140}/>
 {error&&<small role="alert" className="due">{error}</small>}<button className="primary">Save draft</button></form></section>}
 <button className="messLink" onClick={()=>jump(6)}><Utensils/>Mess menu<ChevronRight/></button>
 <section><h2>My requests</h2>{items.map((v,i)=><div className="request" key={i}><strong>{v.category||v.type}</strong><small>{v.start&&v.start+' – '+v.end}</small><p>{v.note}</p><div className="title"><span className="tag">Local draft</span><button className="link" onClick={()=>save(items.filter((_,j)=>i!==j))}>Discard</button></div></div>)}<div className="request"><strong>Desk light repair</strong><small>Electrical · Room 214</small><span className="good"><Check/>Resolved</span></div></section>
 <small>Demo only. Drafts stay on this device and are never sent to FretBox or the hostel office.</small>
 </div>
}
