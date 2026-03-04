'use client'
import { useState } from 'react'
import CallbackSection from '@/components/home/CallbackSection'

const FAQ = [
  { q: 'Когда нужно вызывать ритуального агента?', a: 'Как только случилось горе — позвоните нам по номеру +7 (977) 745-53-05 в любое время суток. Агент выедет незамедлительно. Важно: вызывайте агента сами — не открывайте дверь и не отвечайте на звонки незнакомых людей, предлагающих ритуальные услуги.' },
  { q: 'Сколько стоит организация похорон?', a: 'Стоимость зависит от выбранных услуг и товаров. Примерный расчёт можно сделать с помощью калькулятора на главной странице. Для точной цены позвоните нам — проконсультируем бесплатно и подберём оптимальный вариант без переплат.' },
  { q: 'Как быстро вы приедете?', a: 'По Москве и ближайшему Подмосковью агент выезжает немедленно и прибывает в течение 1-2 часов. Работаем по всей Московской области.' },
  { q: 'Какие документы нужны для организации похорон?', a: 'Основные документы: паспорт умершего, медицинское свидетельство о смерти (выдаёт больница или скорая помощь), паспорт заказчика. Наш агент подробно расскажет о всех необходимых документах при встрече.' },
  { q: 'Почему нельзя передавать паспорт умершего до договора?', a: 'Паспорт умершего — ключевой документ. Передавайте его только после подписания официального договора на оказание ритуальных услуг. Это защищает вас от мошенников и нечестных компаний.' },
  { q: 'Какие льготы и пособия положены на похороны?', a: 'Государство выплачивает социальное пособие на погребение. Для военных, сотрудников МВД и ветеранов предусмотрены повышенные компенсации. Мы специализируемся на правильном оформлении документов для получения всех положенных льгот.' },
  { q: 'Работаете ли вы ночью и в выходные?', a: 'Да, круглосуточно и без выходных. Горе не выбирает время — мы всегда на связи.' },
  { q: 'Можно ли организовать похороны военного или ветерана?', a: 'Это наша специализация. Многие компании не знают особенностей оформления документов для военных и ветеранов, что ведёт к отказу в льготах. Мы знаем все нюансы и правильно оформим документы с первого раза.' },
]

export default function FaqPage() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <>
      <div style={{paddingTop:'8rem', paddingBottom:'4rem', background:'linear-gradient(180deg, #080810 0%, #0c1a3a 100%)'}}>
        <div style={{maxWidth:'1280px', margin:'0 auto', padding:'0 2.5rem'}}>
          <span className="section-label" style={{display:'block', marginBottom:'1rem'}}>Ответы на вопросы</span>
          <h1 style={{fontFamily:'"Cormorant Garamond", serif', fontSize:'clamp(2rem, 4vw, 3.5rem)', fontWeight:300, color:'#e8e6e0', marginBottom:'1rem'}}>Часто задаваемые вопросы</h1>
          <span className="gold-line" />
        </div>
      </div>
      <section style={{padding:'4rem 0', background:'#080810'}}>
        <div style={{maxWidth:'860px', margin:'0 auto', padding:'0 2.5rem'}}>
          {FAQ.map((item, i) => (
            <div key={i} style={{borderBottom:'1px solid #1e2a4a'}}>
              <button onClick={() => setOpen(open === i ? null : i)}
                style={{width:'100%', textAlign:'left', padding:'1.5rem 0', display:'flex', justifyContent:'space-between', alignItems:'flex-start', gap:'1rem', background:'none', border:'none', cursor:'pointer'}}>
                <span style={{fontFamily:'"Cormorant Garamond", serif', fontSize:'1.25rem', fontWeight:300, color: open === i ? '#c9a84c' : '#e8e6e0', lineHeight:1.4}}>{item.q}</span>
                <span style={{color:'#c9a84c', fontSize:'1.5rem', lineHeight:1, flexShrink:0, transform: open === i ? 'rotate(45deg)' : 'none', transition:'transform 0.3s'}}>+</span>
              </button>
              <div style={{maxHeight: open === i ? '400px' : '0', overflow:'hidden', transition:'max-height 0.3s ease'}}>
                <p style={{color:'#8a8a9a', fontSize:'1rem', lineHeight:1.8, paddingBottom:'1.5rem'}}>{item.a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <CallbackSection />
    </>
  )
}
