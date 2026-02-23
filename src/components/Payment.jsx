const stages = [
  {
    pct: '30%',
    label: 'Аванс',
    when: 'После подписания договора',
    note: 'Запускаем производство. Закупаем материалы по согласованной спецификации.',
    color: 'bg-brand-accentLight text-brand-accent',
  },
  {
    pct: '50%',
    label: 'По готовности',
    when: 'После фото-приёмки в цехе',
    note: 'Вы осматриваете изделия удалённо или лично. Подтверждаете — начинаем доставку.',
    color: 'bg-brand-accent/20 text-brand-accent',
  },
  {
    pct: '20%',
    label: 'После сдачи',
    when: 'После подписания акта приёмки',
    note: 'Монтаж завершён, акт подписан, документы получены. Только после этого — финальный расчёт.',
    color: 'bg-brand-accent text-white',
  },
]

const contractPoints = [
  'Точный срок производства и дата монтажа',
  'Спецификация материалов — с толщиной металла и породой дерева',
  'Штраф за каждый день просрочки',
  'Ответственность за качество сварных швов и покрытия',
  'Порядок гарантийного обслуживания',
  'Условия расторжения с возвратом аванса',
]

export default function Payment() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="section-wrapper">

        <div className="mb-14">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-5 h-px bg-brand-accent" />
            <span className="section-label">Условия оплаты</span>
          </div>
          <h2 className="text-h2 font-serif font-semibold text-brand-dark max-w-2xl">
            Аванс 30%. Поэтапная оплата. Договор с KPI.
          </h2>
          <p className="text-brand-muted font-sans text-sm mt-4 max-w-lg">
            Ни один конкурент не раскрывает условия оплаты до звонка. Мы показываем сразу.
            Потому что схема — честная.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">

          {/* Этапы оплаты */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-brand-dark mb-6">Схема оплаты</h3>
            <div className="space-y-4">
              {stages.map((s, i) => (
                <div key={i} className="flex gap-5 items-start">
                  {/* Процент */}
                  <div className={`w-16 h-16 rounded-sm flex flex-col items-center justify-center flex-shrink-0 ${s.color}`}>
                    <span className="font-serif text-xl font-bold leading-none">{s.pct}</span>
                  </div>
                  <div>
                    <div className="font-serif font-semibold text-brand-dark mb-0.5">{s.label}</div>
                    <div className="text-xs text-brand-accent font-medium font-sans mb-2">{s.when}</div>
                    <p className="text-sm text-brand-muted font-sans">{s.note}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Соединительная полоса */}
            <div className="ml-8 mt-2 text-xs text-brand-muted font-sans italic">
              Итого: ваши деньги в безопасности на каждом этапе.
            </div>
          </div>

          {/* Что в договоре */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-brand-dark mb-6">Что фиксируется в договоре</h3>
            <ul className="space-y-3">
              {contractPoints.map((point, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="mt-1 w-5 h-5 rounded-sm bg-brand-accentLight flex items-center justify-center flex-shrink-0">
                    <svg className="w-3 h-3 text-brand-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-sm text-brand-muted font-sans">{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 bg-brand-light rounded-sm p-5 border-l-4 border-brand-accent">
              <p className="text-sm text-brand-dark font-sans">
                <strong className="font-medium">Боитесь потерять деньги при большом авансе?</strong>
                {' '}Договор содержит условие возврата аванса при нарушении сроков начала производства.
                Ваши риски минимальны.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
