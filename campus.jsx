import React from 'react'
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i))
function Tree({x,y,s}){
return <g transform={'translate('+x+' '+y+') scale('+s+')'}><path d="M0 0l-1-51m1 32l-12-14m12 6l10-14m-11 6l-7-11"/>
{seq(22,i=><path key={i} transform={'translate('+Math.cos(i*2.4)*Math.sqrt(i)*4+' '+(-44+Math.sin(i*2.4)*Math.sqrt(i)*5)+')'} d="M-6 5q-6-3-3-8q1-3 5-2q0-5 5-4q6 0 6 5q8-1 4 7l-3 1" />)}</g>}
export default function Campus(){
return <svg className="campus" viewBox="0 0 540 180" fill="none" stroke="currentColor" strokeWidth=".8" strokeLinejoin="round" aria-hidden="true">
<defs><pattern id="brick" width="9" height="5" patternUnits="userSpaceOnUse"><path strokeWidth=".42" d="M0 0h9M0 2.5h9M2 0v2.5M7 2.5V5"/></pattern></defs>
<circle cx="354" cy="95" r="76" fill="#ffe4df" stroke="none"/>
<path d="M90 44q7-4 13 4q2-8 11-8m24 20q6-3 10 3q4-8 10-7M222 26q7-3 12 3q2-7 11-7M425 40q7-4 11 2q2-7 9-7"/>
<g opacity=".6"><Tree x={138} y={156} s={1.15}/><Tree x={455} y={155} s={1.52}/><Tree x={502} y={154} s={.8}/></g>
<g fill="#fff7f4"><path d="M97 156V99l93-16v73M179 156V72l135-36 116 42v78Z"/><path d="M314 36v120H179V72Z" fill="url(#brick)"/><path d="M314 36l116 42v78H314Z" fill="url(#brick)"/>
<g transform="translate(190 78) skewY(-13)">{seq(10,i=><g key={i} transform={'translate('+i*12+' 0)'}><path d="M0 0h8v46H0Z"/><path d="M2 0v46M0 15h8M0 31h8M5 0v46"/></g>)}</g>
<path d="M179 130l135-19 116 13v32H179Z"/>{seq(19,i=><path key={i} d={'M'+(185+i*13)+' 155v-'+(22+Math.min(i,18-i)*1.6)+'h4V155'}/>)}
<path d="M176 72l138-38 119 43v4L314 42 176 76ZM314 42v70M176 127l138-20 120 14v5l-120-13-138 20Z"/>
{seq(8,i=><path key={i} d={'M'+(322+i*13)+' '+(54+i*4.2)+'l7 2v'+(48-i*2.8)+'l-7-1Z'}/>)}
{seq(7,i=><path key={i} d={'M'+(102+i*11)+' '+(104-i*1.8)+'h7v'+(43+i*1.8)+'h-7Z'}/>)}
<path d="M77 156v-25l110-9v34M70 132l117-11 20 4v4l-20-3-117 10Z"/>{seq(8,i=><path key={i} d={'M'+(83+i*13)+' '+(138-i)+'h8v'+(17+i)+'h-8Z'}/>)}
<path d="M237 156v-30l41-7 38 6v31M248 155v-25l30-5 26 4v26M278 125v31M230 156h102l11 7H210Z"/></g>
<g><Tree x={68} y={158} s={1}/><Tree x={160} y={158} s={.84}/><Tree x={412} y={158} s={1.15}/><Tree x={471} y={159} s={.92}/></g>
<path d="M12 159h197m117 0h205M51 164h87m33 3h109m75-2h121m-260 7h149M117 153h27m296-1h36"/>
</svg>}
