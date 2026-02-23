const steps = [
  {
    num: '01',
    title: 'Гарантийная заявка',
    desc: 'Пишете в WhatsApp или звоните. Принимаем заявку с фото в течение рабочего дня. Никаких «обратитесь письменно» и «оформите через личный кабинет».',
  },
  {
    num: '02',
    title: 'Выезд в течение 5 рабочих дней',
    desc: 'Мастер приезжает на объект, оценивает причину. Если это производственный дефект — устраняем за наш счёт без лишних вопросов.',
  },
  {
    num: '03',
    title: 'Ремонт или замена',
    desc: 'Ремонтируем на месте или заменяем изделие. Фиксируем в гарантийном акте. Срок гарантии на отремонтированный элемент — продлевается.',
  },
]

const guarantees = [
  { label: '5 лет',    sub: 'гарантия от коррозии' },
  { label: '2 года',   sub: 'гарантия на сварные швы' },
  { label: '3 года',   sub: 'гарантия на покрытие' },
  { label: '23',       sub: 'выезда по гарантии в 2024' },
  { label: '5 дней',   sub: 'максимальный срок выезда' },
  { label: '0',        sub: 'рекламаций по качеству швов' },
]

export default function Warranty() {
  return (
    <section id="warranty" className="py-20 lg:py-28 bg-white">
      <div className="section-wrapper">

        <div className="mb-14">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-5 h-px bg-brand-accent" />
            <span className="section-label">Гарантия</span>
          </div>
          <h2 className="text-h2 font-serif font-semibold text-brand-dark max-w-2xl">
            Гарантия — не бумага. Вот как она работает на практике.
          </h2>
          <p className="text-brand-muted font-sans text-sm mt-4 max-w-lg">
            У всех 10 конкурентов в регионе есть слово «гарантия» на сайте. Ни один не объясняет механизм.
            Мы объясняем.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">

          {/* Процесс */}
          <div className="space-y-6">
            {steps.map((s, i) => (
              <div key={i} className="flex gap-5">
                <div className="w-10 h-10 rounded-sm bg-brand-accentLight text-brand-accent font-serif font-bold text-sm flex items-center justify-center flex-shrink-0 mt-0.5">
                  {s.num}
                </div>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-brand-dark mb-2">{s.title}</h3>
                  <p className="text-sm text-brand-muted leading-relaxed font-sans">{s.desc}</p>
                </div>
              </div>
            ))}

            {/* Реальный кейс */}
            <div className="bg-brand-light rounded-sm p-6 mt-8">
              <div className="section-label mb-3">Реальный кейс 2024</div>
              <p className="text-sm text-brand-dark font-sans leading-relaxed">
                «В ЖК "Южный" (Краснодар) через 8 месяцев после монтажа обнаружили скол покрытия
                на одной скамье. Выехали на 3-й рабочий день. Причина — механическое повреждение,
                но заменили бесплатно — репутация дороже. Фото до/после — есть.»
              </p>
            </div>
          </div>

          {/* Цифры */}
          <div>
            <div className="grid grid-cols-2 gap-4">
              {guarantees.map((g, i) => (
                <div
                  key={i}
                  className={`rounded-sm p-5 ${i === 3 ? 'bg-brand-accent text-white' : 'bg-brand-light'}`}
                >
                  <div className={`font-serif text-3xl font-bold mb-1 ${i === 3 ? 'text-white' : 'text-brand-accent'}`}>
                    {g.label}
                  </div>
                  <div className={`text-xs font-sans ${i === 3 ? 'text-white/70' : 'text-brand-muted'}`}>
                    {g.sub}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 border-t border-gray-100 pt-8">
              <p className="text-xs text-brand-muted font-sans leading-relaxed">
                Гарантия распространяется на все изделия собственного производства.
                Условия гарантийного обслуживания — в договоре. На элементы, повреждённые
                механически или в результате вандализма, гарантия не распространяется,
                но выезд для оценки — бесплатный.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
