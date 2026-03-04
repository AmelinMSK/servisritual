import Link from 'next/link'
import { Phone, MapPin, Clock } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-[#0f1525] border-t border-[#1e2a4a]">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          <div>
            <span className="font-serif text-xl text-gradient-gold block mb-2">Сервис Ритуал</span>
            <span className="text-[10px] tracking-[0.25em] uppercase text-[#8a8a9a] block mb-5 leading-tight">Ритуальные услуги<br />Москва и Московская область</span>
            <p className="text-[#8a8a9a] text-sm leading-relaxed">
              Более 15 лет мы помогаем семьям в самый трудный момент. Бережно, профессионально и круглосуточно.
            </p>
          </div>

          <div>
            <h3 className="section-label mb-5">Навигация</h3>
            <nav className="flex flex-col gap-3">
              {[
                { href: '/', label: 'Главная' },
                { href: '/about', label: 'О нас' },
                { href: '/articles', label: 'Статьи' },
                { href: '/faq', label: 'Вопросы и ответы' },
                { href: '/shop', label: 'Магазин' },
              ].map(({ href, label }) => (
                <Link key={href} href={href}
                  className="text-[#8a8a9a] hover:text-[#c9a84c] text-sm transition-colors duration-200">
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="section-label mb-5">Контакты</h3>
            <div className="flex flex-col gap-4">
              <a href="tel:+79777455305" className="flex items-start gap-3 group">
                <Phone size={15} className="text-[#c9a84c] mt-0.5 shrink-0" />
                <div>
                  <div className="text-[10px] text-[#8a8a9a] tracking-[0.2em] uppercase mb-0.5">Телефон</div>
                  <span className="text-[#e8e6e0] group-hover:text-[#c9a84c] text-sm transition-colors">+7 (977) 745-53-05</span>
                </div>
              </a>
              <div className="flex items-start gap-3">
                <Clock size={15} className="text-[#c9a84c] mt-0.5 shrink-0" />
                <div>
                  <div className="text-[10px] text-[#8a8a9a] tracking-[0.2em] uppercase mb-0.5">Режим работы</div>
                  <span className="text-[#e8e6e0] text-sm">Круглосуточно, 24/7</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={15} className="text-[#c9a84c] mt-0.5 shrink-0" />
                <div>
                  <div className="text-[10px] text-[#8a8a9a] tracking-[0.2em] uppercase mb-0.5">Адрес</div>
                  <span className="text-[#e8e6e0] text-sm">Москва, Варшавское шоссе, д. 13</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#1e2a4a] mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#8a8a9a] text-xs">© {new Date().getFullYear()} Сервис Ритуал. Все права защищены.</p>
          <p className="text-[#8a8a9a] text-xs">Ритуальные услуги в Москве и Московской области</p>
        </div>
      </div>
    </footer>
  )
}
