const threats = [
  {
    threat: 'Летняя жара до +40°C',
    icon: '☀️',
    problem: 'Дерево трескается и деформируется. Обычная краска выгорает за сезон.',
    solution: 'Термодерево или лиственница + масло-воск УФ-защита. Деревянные ламели не растрескиваются при нагреве до +60°C.',
    spec: 'Масло-воск с УФ-фильтром',
  },
  {
    threat: 'Влажность и ливневые дожди',
    icon: '🌧️',
    problem: 'Незащищённый металл ржавеет уже за первый сезон. Болты темнеют.',
    solution: 'Горячее цинкование металлокаркаса — слой цинка 80–120 мкм. Все крепёжные элементы — нержавеющая сталь А2.',
    spec: 'Цинк 80–120 мкм / нержавейка А2',
  },
  {
    threat: 'Солевой воздух у побережья',
    icon: '🌊',
    problem: 'Хлориды ускоряют коррозию в 5–10 раз. Обычная порошковая краска не держится.',
    solution: 'Двухслойное покрытие: горячее цинкование + порошковая эпоксидная краска толщиной 80 мкм. Гарантия 5 лет.',
    spec: 'Эпоксидная краска 80 мкм',
  },
  {
    threat: 'Ультрафиолет и перепады температур',
    icon: '🌡️',
    problem: 'Пластиковые элементы и ДПК желтеют и хрупчают через 2–3 сезона.',
    solution: 'Используем только металл и натуральное дерево с УФ-защитой. МПК — только проверенные марки с заявленным сроком 10 лет.',
    spec: 'Дерево + МПК 10-летний ресурс',
  },
]

export default function Climate() {
  return (
    <section className="py-20 lg:py-28 bg-brand-dark">
      <div className="section-wrapper">

        <div className="mb-14">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-5 h-px bg-brand-accent" />
            <span className="section-label text-brand-accentLight/70">Краснодарский климат</span>
          </div>
          <h2 className="text-h2 font-serif font-semibold text-white max-w-2xl">
            Агрессивная среда. Вот что реально держится.
          </h2>
          <p className="text-brand-muted font-sans text-sm mt-4 max-w-lg">
            Ни один конкурент в регионе не объясняет, почему выбраны именно эти материалы.
            Мы объясняем. Потому что нам нечего скрывать.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {threats.map((t, i) => (
            <div key={i} className="bg-white/5 border border-white/10 rounded-sm p-6 hover:bg-white/8 transition-colors">
              <div className="flex items-start gap-4 mb-5">
                <span className="text-2xl">{t.icon}</span>
                <div>
                  <div className="font-serif text-white font-semibold mb-1">{t.threat}</div>
                  <p className="text-sm text-red-400/80 font-sans italic">{t.problem}</p>
                </div>
              </div>
              <div className="border-t border-white/10 pt-4">
                <p className="text-sm text-white/70 leading-relaxed font-sans mb-3">{t.solution}</p>
                <div className="inline-flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-accent" />
                  <span className="text-xs text-brand-accent font-medium font-sans">{t.spec}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Итог */}
        <div className="mt-12 bg-brand-accent/20 border border-brand-accent/30 rounded-sm p-6 lg:p-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6">
            <div className="flex-1">
              <h3 className="font-serif text-xl font-semibold text-white mb-2">
                Горячее цинкование + порошковая покраска. Гарантия от коррозии — 5 лет в договоре.
              </h3>
              <p className="text-sm text-white/60 font-sans">
                Каждое изделие проходит контроль толщины покрытия перед отгрузкой. Результат — в паспорте изделия.
              </p>
            </div>
            <a href="#contacts" className="btn-outline-light flex-shrink-0">
              Получить смету
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
