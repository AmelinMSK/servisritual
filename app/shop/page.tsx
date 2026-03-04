'use client'
import { Phone, ShoppingBag } from 'lucide-react'

export default function ShopPage() {
  return (
    <>
      <div style={{paddingTop:'8rem', paddingBottom:'4rem', background:'linear-gradient(180deg, #080810 0%, #0c1a3a 100%)'}}>
        <div style={{maxWidth:'1280px', margin:'0 auto', padding:'0 2.5rem'}}>
          <span className="section-label" style={{display:'block', marginBottom:'1rem'}}>Ритуальные товары</span>
          <h1 style={{fontFamily:'"Cormorant Garamond", serif', fontSize:'clamp(2rem, 4vw, 3.5rem)', fontWeight:300, color:'#e8e6e0', marginBottom:'1rem'}}>Магазин</h1>
          <span className="gold-line" />
        </div>
      </div>
      <section style={{padding:'6rem 0', background:'#080810'}}>
        <div style={{maxWidth:'640px', margin:'0 auto', padding:'0 2.5rem', textAlign:'center'}}>
          <div style={{width:'5rem', height:'5rem', border:'1px solid rgba(201,168,76,0.2)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 2rem'}}>
            <ShoppingBag size={32} style={{color:'rgba(201,168,76,0.5)'}} />
          </div>
          <h2 style={{fontFamily:'"Cormorant Garamond", serif', fontSize:'2rem', fontWeight:300, color:'#e8e6e0', marginBottom:'1rem'}}>Каталог товаров скоро появится</h2>
          <span className="gold-line" style={{margin:'0 auto'}} />
          <p style={{color:'#8a8a9a', fontSize:'1rem', lineHeight:1.8, marginTop:'1.5rem', marginBottom:'1rem'}}>
            Мы готовим для вас полный каталог ритуальных товаров: венки, свечи, урны, цветочные композиции и многое другое — с хорошими ценами и подробными описаниями.
          </p>
          <p style={{color:'#8a8a9a', fontSize:'1rem', lineHeight:1.8, marginBottom:'3rem'}}>
            Пока каталог не готов — <span style={{color:'#c9a84c'}}>позвоните нам</span>. Мы подберём все необходимые товары, посоветуем оптимальные варианты и поможем не переплатить.
          </p>
          <div style={{display:'flex', flexWrap:'wrap', gap:'1rem', justifyContent:'center'}}>
            <a href="tel:+79777455305" className="btn-gold"><Phone size={15} />+7 (977) 745-53-05</a>
            <a href="tel:+79777455305" className="btn-outline">Перезвоните мне</a>
          </div>
        </div>
      </section>
    </>
  )
}
