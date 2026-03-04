'use client'
import { X, Phone } from 'lucide-react'
import { useEffect } from 'react'

interface Props {
  isOpen: boolean
  onClose: () => void
}

export default function PhoneModal({ isOpen, onClose }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [isOpen, onClose])

  if (!isOpen) return null
  return (
    <div style={{position:'fixed', inset:0, zIndex:200, display:'flex', alignItems:'center', justifyContent:'center', padding:'1rem'}}>
      <div onClick={onClose} style={{position:'absolute', inset:0, background:'rgba(0,0,0,0.85)', backdropFilter:'blur(4px)'}} />
      <div style={{position:'relative', background:'#0f1525', border:'1px solid #1e2a4a', padding:'2.5rem', maxWidth:'420px', width:'100%', textAlign:'center'}}>
        <button onClick={onClose} style={{position:'absolute', top:'1rem', right:'1rem', background:'none', border:'none', cursor:'pointer', color:'#8a8a9a'}}>
          <X size={20} />
        </button>
        <div style={{width:'4rem', height:'4rem', borderRadius:'50%', border:'1px solid rgba(201,168,76,0.3)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 1.5rem'}}>
          <Phone size={24} style={{color:'#c9a84c'}} />
        </div>
        <h3 style={{fontFamily:'"Cormorant Garamond", serif', fontSize:'1.75rem', fontWeight:300, color:'#e8e6e0', marginBottom:'0.5rem'}}>Позвоните нам</h3>
        <span className="gold-line" style={{margin:'0 auto'}} />
        <a href="tel:+79777455305" style={{display:'block', fontFamily:'"Cormorant Garamond", serif', fontSize:'2rem', color:'#c9a84c', textDecoration:'none', margin:'1.25rem 0 0.75rem', letterSpacing:'0.02em'}}>
          +7 (977) 745-53-05
        </a>
        <p style={{color:'#8a8a9a', fontSize:'1rem', lineHeight:1.6}}>
          Круглосуточно.<br />
          <span style={{color:'#e8e6e0'}}>Вам ответит дежурный ритуальный агент.</span>
        </p>
      </div>
    </div>
  )
}
