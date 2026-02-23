const docs = [
  {
    icon: '📄',
    title: 'Паспорт изделия',
    desc: 'На каждую позицию. Наименование, спецификация материалов, дата производства, подпись ОТК. Основной документ для УК.',
  },
  {
    icon: '✅',
    title: 'Сертификат ГОСТ Р 52169',
    desc: 'Обязателен для детских площадок. Подтверждает соответствие требованиям безопасности. Без него УК не примет объект.',
  },
  {
    icon: '📋',
    title: 'Акт освидетельствования',
    desc: 'Составляется после монтажа. Фиксирует соответствие установки проектной документации. Нужен для ввода объекта в эксплуатацию.',
  },
  {
    icon: '🛡️',
    title: 'Гарантийный лист',
    desc: 'Срок гарантии, условия обслуживания, контакт ответственного менеджера. Действует с даты подписания акта приёмки.',
  },
  {
    icon: '📐',
    title: 'Схема монтажа',
    desc: 'Чертёж с указанием точек бетонирования, глубины закладных, зон безопасности. Нужен для будущих ремонтных работ.',
  },
  {
    icon: '🏗️',
    title: 'Рабочая документация',
    desc: 'По запросу: исполнительные чертежи, спецификации для BIM/ГИС систем застройщика. Форматы DWG, PDF, IFC.',
  },
]

export default function Documentation() {
  return (
    <section className="py-20 lg:py-28 bg-brand-light">
      <div className="section-wrapper">

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-start">

          {/* Левая колонка */}
          <div className="lg:w-5/12 lg:sticky top-24">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-5 h-px bg-brand-accent" />
              <span className="section-label">Для УК и застройщиков</span>
            </div>
            <h2 className="text-h2 font-serif font-semibold text-brand-dark mb-6">
              Все документы для сдачи объекта без замечаний.
            </h2>
            <p className="text-brand-muted font-sans text-sm leading-relaxed mb-6">
              УК и застройщики боятся проверок. Конкуренты упоминают ГОСТ, но не показывают документы.
              Мы передаём полный пакет с каждым заказом — это не допуслуга.
            </p>

            <div className="bg-brand-accent/10 border border-brand-accent/20 rounded-sm p-5">
              <div className="font-serif text-brand-dark font-semibold mb-2">Работаем с муниципальными контрактами</div>
              <p className="text-sm text-brand-muted font-sans">
                Готовим документацию под требования 44-ФЗ. Опыт работы с администрациями
                городов и районов Краснодарского края с 2019 года.
              </p>
            </div>

            <div className="mt-8">
              <a href="#contacts" className="btn-primary">
                Уточнить пакет документов
              </a>
            </div>
          </div>

          {/* Документы */}
          <div className="lg:w-7/12 grid sm:grid-cols-2 gap-4">
            {docs.map((doc, i) => (
              <div key={i} className="bg-white rounded-sm p-5 border border-gray-100 hover:shadow-sm transition-shadow">
                <div className="text-2xl mb-3">{doc.icon}</div>
                <h3 className="font-serif text-base font-semibold text-brand-dark mb-2">{doc.title}</h3>
                <p className="text-sm text-brand-muted leading-relaxed font-sans">{doc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
