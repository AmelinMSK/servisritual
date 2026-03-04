'use client'
import { X, CheckCircle } from 'lucide-react'
import { useState, useEffect } from 'react'

interface Props {
  isOpen: boolean
  onClose: () => void
}

export default function CallbackModal({ isOpen, onClose }: Props) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [isOpen, onClose])

  const handleSubmit = async () => {
    if (!name.trim() || !phone.trim()) { setError('Пожалуйста, заполните имя и телефон'); return }
    setError(''); setLoading(true)
    try {
      const res = await fetch('/api/callback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone }),
      })
      if (!res.ok) throw new Error()
      setSuccess(true); setName(''); setPhone('')
    } catch {
      setError('Ошибка отправки. Позвоните нам напрямую.')
    } finally { setLoading(false) }
  }

  if (!isOpen) return null
  return (
    <div style={{position:'fixed', inset:0, zIndex:200, display:'flex', alignItems:'center', justifyContent:'center', padding:'1rem'}}>
      <div onClick={onClose} style={{position:'absolute', inset:0, background:'rgba(0,0,0,0.85)', backdropFilter:'blur(4px)'}} />
      <div style={{position:'relative', background:'#0f1525', border:'1px solid #1e2a4a', padding:'2.5rem', maxWidth:'420px', width:'100%'}}>
        <button onClick={onClose} style={{position:'absolute', top:'1rem', right:'1rem', background:'none', border:'none', cursor:'pointer', color:'#8a8a9a'}}>
          <X size={20} />
        </button>
        {success ? (
          <div style={{textAlign:'center', padding:'1rem 0'}}>
            <CheckCircle size={48} style={{color:'#c9a84c', margin:'0 auto 1rem', display:'block'}} />
            <h3 style={{fontFamily:'"Cormorant Garamond", serif', fontSize:'1.75rem', fontWeight:300, color:'#e8e6e0', marginBottom:'0.75rem'}}>Заявка принята</h3>
            <p style={{color:'#8a8a9a', fontSize:'1rem', lineHeight:1.7}}>Мы перезвоним вам в ближайшее время. Если ситуация срочная — позвоните сами: <a href="tel:+79777455305" style={{color:'#c9a84c'}}>+7 (977) 745-53-05</a></p>
          </div>
        ) : (
          <>
            <span className="section-label" style={{display:'block', marginBottom:'0.5rem'}}>Обратная связь</span>
            <h3 style={{fontFamily:'"Cormorant Garamond", serif', fontSize:'1.75rem', fontWeight:300, color:'#e8e6e0', marginBottom:'0.25rem'}}>Позвоните мне</h3>
            <span className="gold-line" />
            <p style={{color:'#8a8a9a', fontSize:'0.9rem', marginBottom:'1.5rem', lineHeight:1.6}}>Мы перезвоним в течение нескольких минут. Круглосуточно.</p>
            <div style={{display:'flex', flexDirection:'column', gap:'1rem'}}>
              <div>
                <label style={{fontSize:'0.7rem', letterSpacing:'0.2em', textTransform:'uppercase', color:'#8a8a9a', display:'block', marginBottom:'0.5rem'}}>Ваше имя *</label>
                <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Иван Иванов"
                  style={{width:'100%', background:'#080810', border:'1px solid #1e2a4a', padding:'0.75rem 1rem', color:'#e8e6e0', fontSize:'1rem', outline:'none', boxSizing:'border-box'}} />
              </div>
              <div>
                <label style={{fontSize:'0.7rem', letterSpacing:'0.2em', textTransform:'uppercase', color:'#8a8a9a', display:'block', marginBottom:'0.5rem'}}>Телефон *</label>
                <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+7 (___) ___ __ __"
                  style={{width:'100%', background:'#080810', border:'1px solid #1e2a4a', padding:'0.75rem 1rem', color:'#e8e6e0', fontSize:'1rem', outline:'none', boxSizing:'border-box'}} />
              </div>
              {error && <p style={{color:'rgba(255,100,100,0.8)', fontSize:'0.875rem'}}>{error}</p>}
              <button onClick={handleSubmit} disabled={loading} className="btn-gold" style={{justifyContent:'center', opacity: loading ? 0.6 : 1, cursor: loading ? 'not-allowed' : 'pointer', border:'none', width:'100%'}}>
                {loading ? 'Отправка...' : 'Перезвоните мне'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
