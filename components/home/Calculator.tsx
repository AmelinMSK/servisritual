'use client'
import { useState } from 'react'
import { CALCULATOR_ITEMS } from '@/data/services'

export default function Calculator() {
  const [checked, setChecked] = useState<Set<string>>(new Set(['burial_ground', 'coffin_std']))

  const toggle = (id: string, groupId: string | null) => {
    setChecked(prev => {
      const next = new Set(prev)
      if (groupId) {
        CALCULATOR_ITEMS.filter(i => i.groupId === groupId).forEach(i => next.delete(i.id))
        next.add(id)
      } else {
        next.has(id) ? next.delete(id) : next.add(id)
      }
      return next
    })
  }

  const total = CALCULATOR_ITEMS.filter(i => checked.has(i.id)).reduce((s, i) => s + i.price, 0)
  const groups = CALCULATOR_ITEMS.reduce((acc, item) => {
    if (!acc[item.group]) acc[item.group] = []
    acc[item.group].push(item)
    return acc
  }, {} as Record<string, typeof CALCULATOR_ITEMS>)

  return (
    <section style={{padding:'6rem 0', background:'#0f1525'}}>
      <div style={{maxWidth:'1280px', margin:'0 auto', padding:'0 2.5rem'}}>
        <div style={{textAlign:'center', marginBottom:'4rem'}}>
          <span className="section-label" style={{display:'block', marginBottom:'1rem'}}>Предварительный расчёт</span>
          <h2 className="section-title">Калькулятор стоимости</h2>
          <span className="gold-line" style={{margin:'0 auto'}} />
        </div>
        <div style={{display:'grid', gridTemplateColumns:'1fr 320px', gap:'2rem', alignItems:'start'}}>
          <div>
            {Object.entries(groups).map(([group, items]) => (
              <div key={group} style={{marginBottom:'2rem'}}>
                <h3 style={{color:'rgba(201,168,76,0.8)', fontSize:'0.7rem', letterSpacing:'0.2em', textTransform:'uppercase', marginBottom:'1rem'}}>{group}</h3>
                <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(220px, 1fr))', gap:'0.75rem'}}>
                  {items.map(item => {
                    const sel = checked.has(item.id)
                    return (
                      <button key={item.id} onClick={() => toggle(item.id, item.groupId)}
                        style={{textAlign:'left', padding:'1rem', border:`1px solid ${sel ? '#c9a84c' : '#1e2a4a'}`, background: sel ? 'rgba(201,168,76,0.05)' : '#080810', transition:'all 0.2s', cursor:'pointer'}}>
                        <span style={{display:'block', color: sel ? '#e8e6e0' : '#8a8a9a', fontSize:'0.875rem', marginBottom:'0.25rem'}}>{item.label}</span>
                        <span style={{color:'rgba(201,168,76,0.7)', fontSize:'0.75rem'}}>{item.price.toLocaleString('ru-RU')} ₽</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
          <div style={{position:'sticky', top:'6rem', border:'1px solid #1e2a4a', background:'#080810', padding:'2rem'}}>
            <h3 className="section-label" style={{marginBottom:'1.5rem'}}>Итого</h3>
            <div style={{minHeight:'120px', marginBottom:'1rem'}}>
              {CALCULATOR_ITEMS.filter(i => checked.has(i.id)).map(i => (
                <div key={i.id} style={{display:'flex', justifyContent:'space-between', marginBottom:'0.5rem'}}>
                  <span style={{color:'#8a8a9a', fontSize:'0.75rem'}}>{i.label}</span>
                  <span style={{color:'#e8e6e0', fontSize:'0.75rem', whiteSpace:'nowrap'}}>{i.price.toLocaleString('ru-RU')} ₽</span>
                </div>
              ))}
            </div>
            <div style={{height:'1px', background:'#1e2a4a', margin:'1rem 0'}} />
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline', marginBottom:'0.5rem'}}>
              <span style={{color:'#8a8a9a', fontSize:'0.75rem', textTransform:'uppercase', letterSpacing:'0.1em'}}>Итого</span>
              <span className="text-gradient-gold" style={{fontFamily:'"Cormorant Garamond", serif', fontSize:'1.75rem'}}>{total.toLocaleString('ru-RU')} ₽</span>
            </div>
            <p style={{color:'rgba(138,138,154,0.6)', fontSize:'0.7rem', marginBottom:'1.5rem', lineHeight:1.5}}>Предварительный расчёт. Точная стоимость уточняется при звонке.</p>
            <a href="tel:+79777455305" className="btn-gold" style={{width:'100%', justifyContent:'center'}}>
              Позвонить нам
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
