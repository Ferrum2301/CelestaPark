const footerLinks = [
  {
    title: 'Продукция',
    links: [
      { label: 'Скамьи и диваны',    href: '#catalog' },
      { label: 'Навесы и перголы',   href: '#catalog' },
      { label: 'Детские площадки',   href: '#catalog' },
      { label: 'Спортивное оборудование', href: '#catalog' },
      { label: 'Велопарковки',       href: '#catalog' },
      { label: 'Вазоны и урны',      href: '#catalog' },
    ],
  },
  {
    title: 'Компания',
    links: [
      { label: 'Производство',   href: '#production' },
      { label: 'Наши проекты',   href: '#cases' },
      { label: 'Команда',        href: '#team' },
      { label: 'Гарантия',       href: '#warranty' },
      { label: 'Документация',   href: '#docs' },
    ],
  },
  {
    title: 'Контакты',
    links: [
      { label: '+7 (861) XXX-XX-XX',   href: 'tel:+78610000000' },
      { label: 'WhatsApp',             href: 'https://wa.me/78610000000' },
      { label: 'Telegram',             href: 'https://t.me/celestapark' },
      { label: 'info@celestapark.ru',  href: 'mailto:info@celestapark.ru' },
      { label: 'Краснодар, [адрес]',   href: '#contacts' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="bg-brand-dark border-t border-white/10">
      <div className="section-wrapper py-16">
        <div className="grid md:grid-cols-4 gap-10 mb-12">

          {/* Лого + описание */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-brand-accent rounded-sm flex items-center justify-center">
                <span className="text-white font-serif font-bold text-sm">CP</span>
              </div>
              <span className="font-serif text-lg font-semibold text-white">CelestaPark</span>
            </div>
            <p className="text-sm text-white/50 font-sans leading-relaxed mb-4">
              Производитель МАФ в Краснодаре. Собственный цех 1&nbsp;500 м².
              Доставка и монтаж по Краснодарскому краю.
            </p>
            <div className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-accent" />
              <span className="text-xs text-brand-accent font-medium font-sans">Работаем с 2018 года</span>
            </div>
          </div>

          {/* Колонки ссылок */}
          {footerLinks.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-medium text-white/40 font-sans uppercase tracking-widest mb-4">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="text-sm text-white/60 hover:text-white font-sans transition-colors duration-150"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Нижняя строка */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30 font-sans">
            © 2025 CelestaPark. Все права защищены.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-white/30 hover:text-white/60 font-sans transition-colors">
              Политика конфиденциальности
            </a>
            <a href="#" className="text-xs text-white/30 hover:text-white/60 font-sans transition-colors">
              Договор оферты
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
