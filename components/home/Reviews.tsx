import { REVIEWS } from '@/data/reviews'

export default function Reviews() {
  const ordered = [REVIEWS[0], REVIEWS[3], REVIEWS[1], REVIEWS[2]]
  return (
    <section style={{padding:'6rem 0', background:'#080810'}}>
      <div style={{maxWidth:'1280px', margin:'0 auto', padding:'0 2.5rem'}}>
        <div style={{textAlign:'center', marginBottom:'4rem'}}>
          <span className="section-label" style={{display:'block', marginBottom:'1rem'}}>Нам доверяют</span>
          <h2 className="section-title">Отзывы клиентов</h2>
          <span className="gold-line" style={{margin:'0 auto'}} />
        </div>
        <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(280px, 1fr))', gap:'1.5rem'}}>
          {ordered.map((r) => (
            <div key={r.id} className="card" style={{position:'relative'}}>
              <span style={{position:'absolute', top:'1rem', right:'1.5rem', fontFamily:'Georgia, serif', fontSize:'3rem', color:'rgba(201,168,76,0.1)', lineHeight:1}}>"</span>
              <p style={{color:'#8a8a9a', fontSize:'1rem', lineHeight:1.8, marginBottom:'1.5rem'}}>{r.text}</p>
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                <div>
                  <span style={{color:'#e8e6e0', fontSize:'1rem'}}>{r.name}</span>
                  <span style={{display:'block', color:'rgba(138,138,154,0.6)', fontSize:'0.7rem', marginTop:'0.25rem'}}>{r.date}</span>
                </div>
                <span style={{color:'#c9a84c', fontSize:'0.75rem'}}>★★★★★</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
