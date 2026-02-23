const priceItems = [
  { label: 'Производство изделия',  note: 'Металл, дерево, покрытие — по согласованной спецификации', included: true },
  { label: 'Порошковая окраска RAL', note: 'Любой цвет из палитры — стандартно включён', included: true },
  { label: 'Доставка по КК',         note: 'Краснодар и весь Краснодарский край', included: true },
  { label: 'Монтаж с бетонированием',note: 'Замер, установка, выравнивание по уровню', included: true },
  { label: 'Полный пакет документов',note: 'Паспорт изделия, акт освидетельствования, гарантийный лист', included: true },
  { label: 'Скрытые допрасходы',     note: 'Никаких дополнительных счетов после выставления КП', included: false },
]

export default function Pricing() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="section-wrapper">

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">

          {/* Левая колонка */}
          <div className="lg:w-1/2">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-5 h-px bg-brand-accent" />
              <span className="section-label">Прозрачная смета</span>
            </div>
            <h2 className="text-h2 font-serif font-semibold text-brand-dark mb-6">
              Никаких допрасходов. Вот из чего состоит ваша смета.
            </h2>
            <p className="text-brand-muted font-sans text-sm leading-relaxed mb-8">
              Из 10 конкурентов в Краснодарском крае никто не раскрывает состав цены.
              Все дают итоговую цифру. Мы показываем, за что конкретно платит заказчик —
              и чего в счёте не будет.
            </p>

            {/* Включено/не включено */}
            <div className="space-y-3">
              {priceItems.map((item, i) => (
                <div
                  key={i}
                  className={`flex items-start gap-4 p-4 rounded-sm ${
                    item.included ? 'bg-brand-light' : 'bg-red-50'
                  }`}
                >
                  <div className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                    item.included ? 'bg-brand-accent' : 'bg-red-400'
                  }`}>
                    {item.included ? (
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    )}
                  </div>
                  <div>
                    <div className={`text-sm font-medium font-sans ${item.included ? 'text-brand-dark' : 'text-red-700'}`}>
                      {item.label}
                    </div>
                    <div className="text-xs text-brand-muted font-sans mt-0.5">{item.note}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Правая колонка — форма запроса сметы */}
          <div className="lg:w-1/2">
            <div className="bg-brand-light rounded-sm p-8 sticky top-24">
              <h3 className="font-serif text-xl font-semibold text-brand-dark mb-2">
                Получить смету с детализацией
              </h3>
              <p className="text-sm text-brand-muted font-sans mb-6">
                Опишите задачу или пришлите ТЗ — рассчитаем полную смету с разбивкой за 24 часа.
                Итоговая цифра — финальная.
              </p>
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-xs font-medium text-brand-muted font-sans mb-1.5">Что нужно произвести?</label>
                  <textarea
                    rows={3}
                    placeholder="Например: 10 скамеек со спинкой, 5 урн, 2 велопарковки на 6 мест"
                    className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm font-sans text-brand-dark placeholder-brand-muted/50 focus:outline-none focus:border-brand-accent resize-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-brand-muted font-sans mb-1.5">Ваш телефон или WhatsApp</label>
                  <input
                    type="tel"
                    placeholder="+7 (861) ___ __ __"
                    className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm font-sans text-brand-dark placeholder-brand-muted/50 focus:outline-none focus:border-brand-accent"
                  />
                </div>
              </div>
              <button className="btn-primary w-full justify-center">
                Получить смету за 24 часа
              </button>
              <p className="text-xs text-brand-muted font-sans text-center mt-4">
                Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
