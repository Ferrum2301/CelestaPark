const team = [
  {
    initial: 'А',
    name: 'Алексей [Фамилия]',
    role: 'Руководитель производства',
    exp: '12 лет в металлообработке',
    bio: 'Запустил цех с нуля — от закупки станков до сертификации. Лично контролирует каждую партию перед отгрузкой. Ввёл правило: ни одно изделие не покидает цех без замера толщины покрытия и фотофиксации.',
    stats: [
      { num: '0,3%', label: 'уровень брака в производстве' },
      { num: '0',    label: 'рекламаций по сварным швам за 2024' },
    ],
  },
  {
    initial: 'М',
    name: 'Марина [Фамилия]',
    role: 'Ведущий проектировщик',
    exp: '8 лет · 87 реализованных проектов',
    bio: 'Специализация — МАФ для краснодарского климата. Подбирает материалы и покрытия с учётом влажности, солнечной нагрузки и солевого воздуха у побережья. Каждый рендер — с полной спецификацией для клиента.',
    stats: [
      { num: '87',  label: 'проектов реализовано в КК' },
      { num: '0',   label: 'возвратов на перепроектирование за 3 года' },
    ],
  },
  {
    initial: 'Д',
    name: 'Дмитрий [Фамилия]',
    role: 'Начальник монтажного участка',
    exp: '10 лет · Сертификат ГОСТ Р 52169',
    bio: 'Отвечает за монтаж от замера до подписания акта. Бригада работает только с бетонированием стоек и проверкой геометрии по проекту. Зоны безопасности детских площадок — по ГОСТу, не «на глаз».',
    stats: [
      { num: '<5 мм', label: 'среднее отклонение от проектной геометрии' },
      { num: '100%',  label: 'актов подписаны с первого предъявления в 2024' },
    ],
  },
]

export default function Team() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="section-wrapper">

        <div className="mb-14">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-5 h-px bg-brand-accent" />
            <span className="section-label">Команда</span>
          </div>
          <h2 className="text-h2 font-serif font-semibold text-brand-dark max-w-2xl">
            Люди, которые отвечают за результат.
          </h2>
          <p className="text-brand-muted font-sans text-sm mt-4 max-w-lg">
            Не должности — а что конкретно сделал каждый. Фамилии и лица — сигнал:
            за заказ отвечают конкретные люди, а не абстрактная «компания».
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {team.map((member) => (
            <div key={member.initial} className="card">
              {/* Аватар */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-sm bg-brand-accent flex items-center justify-center flex-shrink-0">
                  <span className="font-serif text-2xl font-bold text-white">{member.initial}</span>
                </div>
                <div>
                  <div className="font-serif text-base font-semibold text-brand-dark">{member.name}</div>
                  <div className="text-xs text-brand-accent font-medium font-sans mt-0.5">{member.role}</div>
                </div>
              </div>

              {/* Опыт */}
              <div className="section-label mb-3">{member.exp}</div>

              {/* Биография */}
              <p className="text-sm text-brand-muted leading-relaxed font-sans mb-6">{member.bio}</p>

              {/* Результаты */}
              <div className="border-t border-gray-100 pt-5 space-y-3">
                {member.stats.map((s, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="font-serif font-bold text-brand-accent text-lg leading-none">{s.num}</span>
                    <span className="text-xs text-brand-muted font-sans leading-snug">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
