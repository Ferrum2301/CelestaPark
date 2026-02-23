import Navigation    from './components/Navigation'
import Hero          from './components/Hero'
import Stats         from './components/Stats'
import Services      from './components/Services'
import Catalog       from './components/Catalog'
import BeforeAfter   from './components/BeforeAfter'
import Climate       from './components/Climate'
import Pricing       from './components/Pricing'
import Process       from './components/Process'
import Warranty      from './components/Warranty'
import Documentation from './components/Documentation'
import Team          from './components/Team'
import Reviews       from './components/Reviews'
import Payment       from './components/Payment'
import Contacts      from './components/Contacts'
import Footer        from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        {/* 01 — Hero: первый контакт */}
        <Hero />

        {/* 02 — Доверие: цифры вместо слов */}
        <Stats />

        {/* 03 — Услуги: боль → результат */}
        <Services />

        {/* 04 — Полный каталог с ТХ */}
        <Catalog />

        {/* 05 — Было → стало: рендер → объект */}
        <BeforeAfter />

        {/* 06 — Краснодарский климат (уникально на рынке) */}
        <Climate />

        {/* 07 — Прозрачная смета */}
        <Pricing />

        {/* 08 — Этапы работы и сроки */}
        <Process />

        {/* 09 — Гарантия как процесс */}
        <Warranty />

        {/* 10 — Документация для УК и застройщиков */}
        <Documentation />

        {/* 11 — Команда */}
        <Team />

        {/* 12 — Отзывы с привязкой к объекту */}
        <Reviews />

        {/* 13 — Условия оплаты */}
        <Payment />

        {/* 14 — Контакты + форма заявки */}
        <Contacts />
      </main>
      <Footer />
    </div>
  )
}
