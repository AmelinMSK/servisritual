import Link from 'next/link'
import { Clock, ArrowRight } from 'lucide-react'

const ARTICLES = [
  { slug: 'chto-delat', title: 'Что делать, когда умер близкий человек', excerpt: 'Пошаговая инструкция: кому позвонить в первую очередь, какие документы нужны и как защититься от мошенников.', date: '15 января 2024', readTime: '5 минут' },
  { slug: 'kremaciya-ili-pogrebeniye', title: 'Кремация или погребение: как выбрать', excerpt: 'Сравниваем два основных способа захоронения. Стоимость, порядок проведения, религиозный аспект.', date: '10 февраля 2024', readTime: '4 минуты' },
  { slug: 'lgoty-veteranov', title: 'Льготы и компенсации при похоронах военных', excerpt: 'Как получить повышенные компенсации при организации похорон военнослужащих, сотрудников МВД и ветеранов войн.', date: '5 марта 2024', readTime: '6 минут' },
  { slug: 'kak-vybrat-ritual-sluzhbu', title: 'Как выбрать ритуальную службу и не попасть к мошенникам', excerpt: 'На что обращать внимание при выборе компании, какие документы требовать и как защитить себя от навязанных услуг.', date: '20 марта 2024', readTime: '5 минут' },
]

export default function ArticlesPage() {
  return (
    <>
      <div style={{paddingTop:'8rem', paddingBottom:'4rem', background:'linear-gradient(180deg, #080810 0%, #0c1a3a 100%)'}}>
        <div style={{maxWidth:'1280px', margin:'0 auto', padding:'0 2.5rem'}}>
          <span className="section-label" style={{display:'block', marginBottom:'1rem'}}>Полезная информация</span>
          <h1 style={{fontFamily:'"Cormorant Garamond", serif', fontSize:'clamp(2rem, 4vw, 3.5rem)', fontWeight:300, color:'#e8e6e0', marginBottom:'1rem'}}>Статьи</h1>
          <span className="gold-line" />
        </div>
      </div>
      <section style={{padding:'4rem 0', background:'#080810'}}>
        <div style={{maxWidth:'1280px', margin:'0 auto', padding:'0 2.5rem'}}>
          <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(280px, 1fr))', gap:'1.5rem'}}>
            {ARTICLES.map((a) => (
              <Link key={a.slug} href={`/articles/${a.slug}`} style={{textDecoration:'none'}}>
                <div className="card" style={{height:'100%', display:'flex', flexDirection:'column'}}>
                  <div style={{display:'flex', alignItems:'center', gap:'0.5rem', marginBottom:'1rem'}}>
                    <Clock size={12} style={{color:'rgba(201,168,76,0.5)'}} />
                    <span style={{fontSize:'0.75rem', color:'rgba(138,138,154,0.6)'}}>{a.readTime}</span>
                    <span style={{color:'rgba(138,138,154,0.3)'}}>·</span>
                    <span style={{fontSize:'0.75rem', color:'rgba(138,138,154,0.6)'}}>{a.date}</span>
                  </div>
                  <h2 style={{fontFamily:'"Cormorant Garamond", serif', fontSize:'1.3rem', fontWeight:300, color:'#e8e6e0', marginBottom:'0.75rem', lineHeight:1.4, flex:1}}>{a.title}</h2>
                  <p style={{color:'#8a8a9a', fontSize:'0.95rem', lineHeight:1.7, marginBottom:'1.25rem'}}>{a.excerpt}</p>
                  <span style={{display:'flex', alignItems:'center', gap:'0.5rem', color:'rgba(201,168,76,0.7)', fontSize:'0.8rem'}}>
                    Читать <ArrowRight size={12} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
