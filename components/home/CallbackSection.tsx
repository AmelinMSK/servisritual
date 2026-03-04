import { Phone } from 'lucide-react'

export default function CallbackSection() {
  return (
    <section id="callback" style={{padding:'5rem 0', background:'#0c1a3a', position:'relative', overflow:'hidden'}}>
      <div style={{position:'absolute', inset:0, backgroundImage:'linear-gradient(rgba(201,168,76,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.03) 1px, transparent 1px)', backgroundSize:'40px 40px'}} />
      <div style={{position:'relative', zIndex:1, maxWidth:'800px', margin:'0 auto', padding:'0 2.5rem', textAlign:'center'}}>
        <span className="section-label" style={{display:'block', marginBottom:'1rem'}}>Мы всегда на связи</span>
        <h2 className="section-title" style={{marginBottom:'1rem'}}>Позвоните нам в любое время</h2>
        <span className="gold-line" style={{margin:'0 auto'}} />
        <p style={{color:'#8a8a9a', fontSize:'0.875rem', margin:'1rem auto 2.5rem', maxWidth:'550px', lineHeight:1.7}}>
          Консультация бесплатна. Мы расскажем о положенных льготах, объясним порядок действий и немедленно выедем к вам.
        </p>
        <div style={{display:'flex', flexWrap:'wrap', gap:'1rem', justifyContent:'center'}}>
          <a href="tel:+79777455305" className="btn-gold" style={{fontSize:'0.9rem', padding:'1rem 2.5rem'}}>
            <Phone size={16} />
            +7 (977) 745-53-05
          </a>
          <a href="tel:+79777455305" className="btn-outline">Перезвоните мне</a>
        </div>
      </div>
    </section>
  )
}
