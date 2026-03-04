'use client'
import { useState } from 'react'
import { Phone, ChevronDown } from 'lucide-react'
import PhoneModal from '@/components/ui/PhoneModal'
import CallbackModal from '@/components/ui/CallbackModal'

export default function Hero() {
  const [phoneOpen, setPhoneOpen] = useState(false)
  const [callbackOpen, setCallbackOpen] = useState(false)
  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div style={{position:'absolute', inset:0, background:'linear-gradient(180deg, #080810 0%, #0c1a3a 100%)'}} />
        <div style={{position:'absolute', inset:0, backgroundImage:'linear-gradient(rgba(201,168,76,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.03) 1px, transparent 1px)', backgroundSize:'60px 60px'}} />
        <div style={{position:'relative', zIndex:1, textAlign:'center', padding:'0 1.5rem', maxWidth:'900px', margin:'0 auto'}}>
          <div style={{display:'flex', alignItems:'center', justifyContent:'center', gap:'1rem', marginBottom:'2rem'}}>
            <div style={{height:'1px', width:'3rem', background:'rgba(201,168,76,0.4)'}} />
            <span className="section-label">Ритуальная служба · Москва и область</span>
            <div style={{height:'1px', width:'3rem', background:'rgba(201,168,76,0.4)'}} />
          </div>
          <h1 style={{fontFamily:'"Cormorant Garamond", Georgia, serif', fontSize:'clamp(2.5rem, 6vw, 5rem)', fontWeight:300, lineHeight:1.05, color:'#e8e6e0', marginBottom:'1.5rem'}}>
            Мы рядом<br />
            <span className="text-gradient-gold" style={{fontStyle:'italic'}}>в трудную минуту</span>
          </h1>
          <p style={{color:'#8a8a9a', fontSize:'1.2rem', lineHeight:1.8, maxWidth:'600px', margin:'0 auto 1rem'}}>
            Примите наши искренние соболезнования. В этот тяжёлый момент вы можете положиться на нас — мы возьмём все хлопоты на себя.
          </p>
          <p style={{color:'rgba(138,138,154,0.7)', fontSize:'1.1rem', lineHeight:1.8, maxWidth:'500px', margin:'0 auto 3rem'}}>
            Более 15 лет мы помогаем семьям достойно проститься с близкими. Круглосуточно. Бережно. Профессионально.
          </p>
          <div style={{display:'flex', flexWrap:'wrap', gap:'1rem', justifyContent:'center', marginBottom:'3rem'}}>
            <button onClick={() => setPhoneOpen(true)} className="btn-gold">
              <Phone size={15} />Позвонить сейчас
            </button>
            <button onClick={() => setCallbackOpen(true)} className="btn-outline">
              Позвоните мне
            </button>
          </div>
          <div style={{border:'1px solid rgba(201,168,76,0.2)', background:'rgba(201,168,76,0.05)', padding:'1rem 1.5rem', maxWidth:'600px', margin:'0 auto'}}>
            <p style={{color:'rgba(138,138,154,0.8)', fontSize:'0.95rem', lineHeight:1.6}}>
              <span style={{color:'#c9a84c'}}>Важно:</span> Ритуального агента вы должны вызвать сами. После вызова — не открывайте дверь и не отвечайте незнакомым номерам. Все, кто приходят сами — мошенники.
            </p>
          </div>
        </div>
        <div style={{position:'absolute', bottom:'2rem', left:'50%', transform:'translateX(-50%)'}}>
          <ChevronDown size={24} style={{color:'rgba(201,168,76,0.4)'}} />
        </div>
      </section>
      <PhoneModal isOpen={phoneOpen} onClose={() => setPhoneOpen(false)} />
      <CallbackModal isOpen={callbackOpen} onClose={() => setCallbackOpen(false)} />
    </>
  )
}
