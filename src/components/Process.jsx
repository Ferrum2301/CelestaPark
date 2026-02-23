const steps = [
  {
    num: '01',
    title: 'Замер и техническое задание',
    duration: 'День 1',
    desc: 'Выезжаем на объект, снимаем замеры, фиксируем пожелания. Если есть готовый проект — принимаем чертежи в DWG или PDF.',
    detail: 'Замер бесплатно по КК',
  },
  {
    num: '02',
    title: 'Коммерческое предложение',
    duration: 'В течение 24 часов',
    desc: 'Готовим КП с детализацией: каждая позиция, материалы, покрытие, срок, стоимость. Без строки «прочее».',
    detail: 'Детализированная смета',
  },
  {
    num: '03',
    title: 'Договор с KPI',
    duration: 'День 2–3',
    desc: 'Фиксируем в договоре: точный срок, спецификацию материалов, поэтапную оплату и штраф за каждый день просрочки.',
    detail: 'Штраф за каждый день',
  },
  {
    num: '04',
    title: 'Производство',
    duration: '14–30 рабочих дней',
    desc: 'Производим по согласованным чертежам. Промежуточный фото-отчёт по запросу. Материалы не меняем без согласования.',
    detail: 'Фото в процессе по запросу',
  },
  {
    num: '05',
    title: 'Доставка и монтаж',
    duration: '1–3 дня',
    desc: 'Доставляем собственным транспортом по Краснодарскому краю. Монтаж с бетонированием, выравниванием, проверкой геометрии.',
    detail: 'Доставка включена в смету',
  },
  {
    num: '06',
    title: 'Сдача и документация',
    duration: 'День монтажа',
    desc: 'Передаём полный пакет: паспорта изделий, акты освидетельствования, гарантийные листы. Подписываем акт приёмки.',
    detail: 'Документы для УК',
  },
]

export default function Process() {
  return (
    <section id="process" className="py-20 lg:py-28 bg-brand-light">
      <div className="section-wrapper">

        <div className="mb-14">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-5 h-px bg-brand-accent" />
            <span className="section-label">Этапы работы</span>
          </div>
          <h2 className="text-h2 font-serif font-semibold text-brand-dark max-w-2xl">
            Замер → КП → Договор → Производство → Сдача.
          </h2>
          <p className="text-brand-muted font-sans text-sm mt-4 max-w-lg">
            Каждый этап — с конкретными сроками и зафиксированной ответственностью. Менеджер на связи в WhatsApp и Telegram.
          </p>
        </div>

        {/* Таймлайн */}
        <div className="relative">
          {/* Соединительная линия (desktop) */}
          <div className="hidden lg:block absolute top-10 left-0 right-0 h-px bg-brand-dark/10" />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {steps.map((step, i) => (
              <div key={step.num} className="relative">
                {/* Числовой маркер */}
                <div className="flex items-center gap-4 mb-5">
                  <div className="relative z-10 w-10 h-10 rounded-sm bg-brand-accent text-white flex items-center justify-center font-serif font-bold text-sm flex-shrink-0">
                    {step.num}
                  </div>
                  <div className="text-xs font-medium font-sans text-brand-accent bg-brand-accentLight px-2.5 py-1 rounded-sm">
                    {step.duration}
                  </div>
                </div>

                <h3 className="font-serif text-lg font-semibold text-brand-dark mb-3">{step.title}</h3>
                <p className="text-sm text-brand-muted leading-relaxed font-sans mb-4">{step.desc}</p>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-px bg-brand-accent" />
                  <span className="text-xs text-brand-accent font-medium font-sans">{step.detail}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Акцент на штрафах */}
        <div className="mt-14 border-l-4 border-brand-accent pl-6 py-2">
          <p className="font-serif text-lg text-brand-dark">
            Штраф за каждый день просрочки — в договоре.
          </p>
          <p className="text-sm text-brand-muted font-sans mt-1">
            Ни один конкурент в Краснодарском крае не говорит об этом открыто. Мы — говорим.
          </p>
        </div>
      </div>
    </section>
  )
}
