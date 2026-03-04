import { Phone, Clock, MapPin, Award, Shield, Users } from 'lucide-react'
import CallbackSection from '@/components/home/CallbackSection'

const STRENGTHS = [
  { icon: Award, title: 'Более 15 лет опыта', text: 'Работаем в сфере ритуальных услуг с 2009 года. За это время помогли тысячам семей в Москве и Московской области.' },
  { icon: Clock, title: 'Круглосуточно', text: 'Принимаем звонки и выезжаем в любое время суток — 24 часа, 7 дней в неделю, без выходных и праздников.' },
  { icon: Shield, title: 'Защита от мошенников', text: 'Работаем только по договору. Предупреждаем о нечестных схемах. Прозрачные цены без скрытых доплат.' },
  { icon: Users, title: 'Специализация на льготниках', text: 'Правильно оформляем документы для военных, ветеранов и сотрудников МВД. Помогаем получить все положенные компенсации.' },
]

export default function AboutPage() {
  return (
    <>
      <div style={{paddingTop:'8rem', paddingBottom:'4rem', background:'linear-gradient(180deg, #080810 0%, #0c1a3a 100%)'}}>
        <div style={{maxWidth:'1280px', margin:'0 auto', padding:'0 2.5rem'}}>
          <span className="section-label" style={{display:'block', marginBottom:'1rem'}}>Ритуальная служба Москвы и области</span>
          <h1 style={{fontFamily:'"Cormorant Garamond", serif', fontSize:'clamp(2rem, 4vw, 3.5rem)', fontWeight:300, color:'#e8e6e0', marginBottom:'1rem'}}>О нас</h1>
          <span className="gold-line" />
        </div>
      </div>

      <section style={{padding:'4rem 0', background:'#080810'}}>
        <div style={{maxWidth:'1280px', margin:'0 auto', padding:'0 2.5rem'}}>
          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'4rem', alignItems:'start'}}>
            <div>
              <h2 style={{fontFamily:'"Cormorant Garamond", serif', fontSize:'2rem', fontWeight:300, color:'#e8e6e0', marginBottom:'1.5rem'}}>Мы рядом, когда это важно</h2>
              <div style={{display:'flex', flexDirection:'column', gap:'1rem', color:'#8a8a9a', fontSize:'1rem', lineHeight:1.8}}>
                <p>Специалисты «Сервис Ритуал» более 15 лет работают в сфере организации похорон в Москве и Московской области. Мы понимаем, как тяжело принимать решения в момент утраты — именно поэтому берём все организационные вопросы на себя.</p>
                <p>Позвоните нам в любое время суток для бесплатной консультации. Наш специалист расскажет о положенных льготах и пособиях, объяснит порядок действий и при необходимости немедленно выедет к вам.</p>
                <p>После того как вы вызвали нашего агента — не открывайте дверь незнакомым людям и не отвечайте на незнакомые номера. <span style={{color:'#c9a84c'}}>Все, кто приходят сами — мошенники.</span></p>
                <p>Помните: ритуального агента вы вызываете сами, и выбрать ритуальную службу вы вправе самостоятельно. Ни в коем случае не передавайте паспорт умершего никому до заключения договора.</p>
              </div>
              <div style={{marginTop:'2rem'}}>
                <a href="tel:+79777455305" className="btn-gold"><Phone size={15} />+7 (977) 745-53-05</a>
              </div>
            </div>

            <div className="card">
              <h3 className="section-label" style={{marginBottom:'1.5rem'}}>Контакты</h3>
              <div style={{display:'flex', flexDirection:'column', gap:'1.25rem'}}>
                <a href="tel:+79777455305" style={{display:'flex', alignItems:'flex-start', gap:'1rem', textDecoration:'none'}}>
                  <Phone size={16} style={{color:'#c9a84c', marginTop:'0.2rem', flexShrink:0}} />
                  <div>
                    <div style={{fontSize:'0.7rem', color:'#8a8a9a', letterSpacing:'0.2em', textTransform:'uppercase', marginBottom:'0.25rem'}}>Телефон</div>
                    <span style={{color:'#e8e6e0', fontSize:'1rem'}}>+7 (977) 745-53-05</span>
                  </div>
                </a>
                <div style={{display:'flex', alignItems:'flex-start', gap:'1rem'}}>
                  <Clock size={16} style={{color:'#c9a84c', marginTop:'0.2rem', flexShrink:0}} />
                  <div>
                    <div style={{fontSize:'0.7rem', color:'#8a8a9a', letterSpacing:'0.2em', textTransform:'uppercase', marginBottom:'0.25rem'}}>Режим работы</div>
                    <span style={{color:'#e8e6e0', fontSize:'1rem'}}>Круглосуточно, 24/7</span>
                  </div>
                </div>
                <div style={{display:'flex', alignItems:'flex-start', gap:'1rem'}}>
                  <MapPin size={16} style={{color:'#c9a84c', marginTop:'0.2rem', flexShrink:0}} />
                  <div>
                    <div style={{fontSize:'0.7rem', color:'#8a8a9a', letterSpacing:'0.2em', textTransform:'uppercase', marginBottom:'0.25rem'}}>Адрес</div>
                    <span style={{color:'#e8e6e0', fontSize:'1rem'}}>Москва, Варшавское шоссе, д. 13</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{padding:'4rem 0', background:'#0f1525'}}>
        <div style={{maxWidth:'1280px', margin:'0 auto', padding:'0 2.5rem'}}>
          <div style={{textAlign:'center', marginBottom:'3rem'}}>
            <span className="section-label" style={{display:'block', marginBottom:'1rem'}}>Почему выбирают нас</span>
            <h2 className="section-title">Наши преимущества</h2>
            <span className="gold-line" style={{margin:'0 auto'}} />
          </div>
          <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(240px, 1fr))', gap:'1.5rem'}}>
            {STRENGTHS.map(({ icon: Icon, title, text }) => (
              <div key={title} className="card" style={{textAlign:'center'}}>
                <div style={{width:'3rem', height:'3rem', border:'1px solid rgba(201,168,76,0.3)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 1rem'}}>
                  <Icon size={20} style={{color:'#c9a84c'}} />
                </div>
                <h3 style={{fontFamily:'"Cormorant Garamond", serif', fontSize:'1.3rem', color:'#e8e6e0', fontWeight:300, marginBottom:'0.75rem'}}>{title}</h3>
                <p style={{color:'#8a8a9a', fontSize:'0.95rem', lineHeight:1.7}}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CallbackSection />
    </>
  )
}
