const services = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
    num: '01',
    title: 'Проектирование и производство МАФ',
    pain: '«Нарисуют красивый рендер — а сделают совсем другое. Из чего сделано — непонятно»',
    result: '3D-рендер → согласование → производство по утверждённым спецификациям. Каждая карточка товара — с толщиной трубы, маркой стали, породой дерева. Материалы не меняем без согласования — это в договоре.',
    items: [
      'Скамейки, урны, ограждения, перголы, кашпо',
      'Велопарковки, элементы детских площадок',
      'Металл, дерево, комбинированные конструкции',
      'Нестандартные изделия по чертежам заказчика',
    ],
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    num: '02',
    title: 'Монтаж под ключ',
    pain: '«Не знаю, кому предъявлять претензии — производителю или монтажнику. Установят криво — покрытие не совпадёт»',
    result: 'Одна компания — одна ответственность. Замер, бетонирование, монтаж, проверка геометрии по проекту — всё мы. Если что-то не совпало — переделываем за свой счёт.',
    items: [
      'Монтаж по КК с бетонированием стоек',
      'Зоны безопасности по ГОСТ Р 52169',
      'Выравнивание по уровню и проекту',
      'Всё включено в смету — допрасходов нет',
    ],
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    num: '03',
    title: 'Документация для сдачи объекта',
    pain: '«МАФ не прошли проверку управляющей компании. Оштрафуют за отсутствие документов»',
    result: 'Полный пакет документов передаём с каждым заказом: паспорт изделия, сертификат ГОСТ Р 52169, акт освидетельствования, гарантийный лист. Сдача объекта — без замечаний.',
    items: [
      'Паспорт изделия на каждую позицию',
      'Сертификат ГОСТ Р 52169',
      'Акт освидетельствования',
      'Работаем с муниципальными контрактами',
    ],
  },
]

export default function Services() {
  return (
    <section className="py-20 lg:py-28 bg-brand-light">
      <div className="section-wrapper">

        <div className="mb-14">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-5 h-px bg-brand-accent" />
            <span className="section-label">Наши услуги</span>
          </div>
          <h2 className="text-h2 font-serif font-semibold text-brand-dark max-w-xl">
            Ваша боль — наш результат.
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div key={s.num} className="card flex flex-col">
              {/* Иконка + номер */}
              <div className="flex items-start justify-between mb-6">
                <div className="w-12 h-12 bg-brand-accentLight rounded-sm flex items-center justify-center text-brand-accent">
                  {s.icon}
                </div>
                <span className="font-serif text-4xl font-bold text-brand-dark/[0.06] select-none">{s.num}</span>
              </div>

              <h3 className="font-serif text-xl font-semibold text-brand-dark mb-4">{s.title}</h3>

              {/* Боль */}
              <div className="bg-brand-light rounded-sm p-4 mb-5">
                <p className="text-xs text-brand-muted font-sans italic leading-relaxed">
                  {s.pain}
                </p>
              </div>

              {/* Результат */}
              <p className="text-sm text-brand-muted leading-relaxed mb-5 font-sans flex-1">
                {s.result}
              </p>

              {/* Список */}
              <ul className="space-y-2 border-t border-gray-100 pt-5">
                {s.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-brand-muted font-sans">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-accent flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
