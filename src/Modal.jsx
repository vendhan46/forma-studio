import {useEffect,useRef} from 'react'
import {X} from 'lucide-react'
export default function Modal({children,title,onClose,className=''}) {
 const ref=useRef(null)
 useEffect(()=>{const previous=document.activeElement;const old=document.body.style.overflow;document.body.style.overflow='hidden';ref.current.showModal();return()=>{document.body.style.overflow=old;previous?.focus()}},[])
 return <dialog ref={ref} className={'modal '+className} aria-label={title} onCancel={onClose} onClick={e=>{if(e.target===e.currentTarget)onClose()}}><button className="close" aria-label="Close dialog" onClick={onClose}><X size={22}/></button>{children}</dialog>
}