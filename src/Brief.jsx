import {useState} from 'react'
import {ArrowUpRight,Check,Download} from 'lucide-react'
import Modal from './Modal'
export default function Brief({onClose}) {
 const [done,setDone]=useState(false)
 const [brief,setBrief]=useState({name:'',email:'',type:'Residential',size:'1,000–2,500 sq ft',budget:'₹25–50 lakh',timeline:'Within 6 months',notes:''})
 const change=e=>setBrief({...brief,[e.target.name]:e.target.value})
 function download(){
  const text=`FORMA — Your project brief\n\nName: ${brief.name}\nEmail: ${brief.email}\nProject: ${brief.type}\nArea: ${brief.size}\nBudget: ${brief.budget}\nTimeline: ${brief.timeline}\n\nAbout your project:\n${brief.notes||'To be discussed'}\n\nThis concept brief has not been sent to a studio.`
  const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}))
  const a=document.createElement('a');a.href=url;a.download='forma-project-brief.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)
 }
 const select=(label,name,values)=><label>{label}<select name={name} value={brief[name]} onChange={change}>{values.map(v=><option key={v}>{v}</option>)}</select></label>
 return <Modal title="Start your project" onClose={onClose} className="brief-modal">{done?<div className="brief-success"><span className="success-icon"><Check/></span><p className="eyebrow">A beginning, beautifully considered</p><h2>Your vision.<br/>A little more defined.</h2><p>Your project brief is ready, {brief.name.trim().split(' ')[0]}. Download a copy to keep or share with your architect.</p><dl>{[['Project',brief.type],['Size',brief.size],['Budget',brief.budget],['Timeline',brief.timeline]].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl><button className="button orange" onClick={download}>Download your brief <Download size={18}/></button><button className="text-button" onClick={()=>setDone(false)}>Edit project details</button><p className="fine-print">Demo only. Your information has not been sent or saved.</p></div>:<><p className="eyebrow">Let’s make room for your ideas</p><h2>Every good space starts<br/>with a conversation.</h2><p className="modal-intro">Tell us a little about what you have in mind.</p><form onSubmit={e=>{e.preventDefault();if(brief.name.trim())setDone(true)}}><div className="form-grid">
 <label>Your name<input autoComplete="name" name="name" value={brief.name} onChange={change} required pattern=".*\S.*" placeholder="Full name" maxLength={100}/></label>
 <label>Email address<input autoComplete="email" type="email" name="email" value={brief.email} onChange={change} required placeholder="you@example.com" maxLength={150}/></label>
 {select('Project type','type',['Residential','Workplace','Hospitality'])}
 {select('Approximate area','size',['Under 1,000 sq ft','1,000–2,500 sq ft','2,500–5,000 sq ft','Over 5,000 sq ft'])}
 {select('Indicative project budget','budget',['Under ₹25 lakh','₹25–50 lakh','₹50 lakh–1 crore','Over ₹1 crore','Let’s discuss'])}
 {select('When would you like to begin?','timeline',['Within 3 months','Within 6 months','Within a year','Just exploring'])}
 </div><label>A little about your vision<textarea name="notes" value={brief.notes} onChange={change} rows={3} maxLength={2000} placeholder="The location, the feeling, the things that matter to you…"/></label><button className="button orange" type="submit">Create my project brief <ArrowUpRight size={18}/></button><p className="fine-print">A concept studio demo. This creates a downloadable brief; it does not send an enquiry.</p></form></>}</Modal>
}