import { SERVICES } from '@/data/services'

export default function Services() {
  return (
    <section id="services" style={{padding:'6rem 0', background:'#080810'}}>
      <div style={{maxWidth:'1280px', margin:'0 auto', padding:'0 2.5rem'}}>
        <div style={{textAlign:'center', marginBottom:'4rem'}}>
          <span className="section-label" style={{display:'block', marginBottom:'1rem'}}>Чем мы можем помочь</span>
          <h2 className="section-title">Наши услуги</h2>
          <span className="gold-line" style={{margin:'0 auto'}} />
          <p style={{color:'#8a8a9a', fontSize:'0.875rem', marginTop:'1rem', maxWidth:'480px', margin:'1rem auto 0', lineHeight:1.7}}>
            Мы берём на себя все организационные вопросы, чтобы вы могли сосредоточиться на прощании с близким
          </p>
        </div>
        <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(360px, 1fr))', gap:'1px', background:'#1e2a4a'}}>
          {SERVICES.map((s) => (
            <div key={s.id} className="card" style={{background:'#080810'}}>
              <span style={{display:'block', color:'#c9a84c', fontSize:'1.5rem', marginBottom:'1.25rem'}}>{s.icon}</span>
              <h3 style={{fontFamily:'"Cormorant Garamond", serif', fontSize:'1.4rem', color:'#e8e6e0', fontWeight:300, marginBottom:'0.75rem'}}>{s.title}</h3>
              <p style={{color:'#8a8a9a', fontSize:'1rem', lineHeight:1.7, marginBottom:'1.25rem'}}>{s.description}</p>
              <span style={{color:'rgba(201,168,76,0.7)', fontSize:'0.9rem'}}>
                {s.priceFrom > 0 ? `от ${s.priceFrom.toLocaleString('ru-RU')} ₽` : 'Уточните стоимость'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
