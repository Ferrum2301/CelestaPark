const cases = [
  {
    id: 1,
    object: 'ЖК «Южный», Краснодар',
    year: '2024',
    product: 'Скамейки серии «Кубань» + урны «Порт»',
    volume: '18 скамеек, 12 урн',
    desc: 'Полное благоустройство двора. Рендер согласован, изделия изготовлены точно в размер. Монтаж за 2 дня.',
  },
  {
    id: 2,
    object: 'ЖК «Яблоневый», Майкоп',
    year: '2024',
    product: 'Детский комплекс «Крепость» + качели «Лиман»',
    volume: '2 комплекса, 4 качели',
    desc: 'Детская площадка с ГОСТ Р 52169. Все документы для УК переданы в день монтажа. Акт подписан с первого предъявления.',
  },
  {
    id: 3,
    object: 'Набережная, Геленджик',
    year: '2025',
    product: 'Пергола «Черноморье» + диваны «Ейск»',
    volume: '3 перголы, 24 скамьи',
    desc: 'Объект у моря — солевая атмосфера. Горячее цинкование + порошковая покраска. Через год — без следов коррозии.',
  },
]

function ImagePlaceholder({ label, accent = false }) {
  return (
    <div className={`flex-1 rounded-sm overflow-hidden relative min-h-48 lg:min-h-60 flex items-center justify-center ${accent ? 'bg-brand-accent/10' : 'bg-brand-light'}`}>
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: accent
            ? 'linear-gradient(135deg, #2F5C4F 25%, transparent 25%, transparent 75%, #2F5C4F 75%)'
            : 'linear-gradient(135deg, #111C18 25%, transparent 25%, transparent 75%, #111C18 75%)',
          backgroundSize: '16px 16px',
        }}
      />
      <div className="relative z-10 text-center px-4">
        <div className={`text-xs font-medium font-sans uppercase tracking-widest mb-1 ${accent ? 'text-brand-accent' : 'text-brand-muted'}`}>
          {label}
        </div>
        <div className={`text-xs font-sans ${accent ? 'text-brand-accent/60' : 'text-brand-muted/60'}`}>
          Фото объекта
        </div>
      </div>
    </div>
  )
}

export default function BeforeAfter() {
  return (
    <section className="py-20 lg:py-28 bg-brand-light">
      <div className="section-wrapper">

        <div className="mb-14">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-5 h-px bg-brand-accent" />
            <span className="section-label">100+ объектов</span>
          </div>
          <h2 className="text-h2 font-serif font-semibold text-brand-dark max-w-2xl">
            Рендер слева — реальный МАФ справа. Каждый кейс с адресом.
          </h2>
        </div>

        <div className="space-y-8">
          {cases.map((c) => (
            <div key={c.id} className="bg-white rounded-sm overflow-hidden border border-gray-100">
              <div className="flex flex-col lg:flex-row">

                {/* Три шага: рендер → цех → объект */}
                <div className="flex flex-col sm:flex-row gap-0.5 lg:w-2/3">
                  <ImagePlaceholder label="3D-рендер" />
                  <div className="w-0.5 bg-brand-accent/20 hidden sm:block" />
                  <ImagePlaceholder label="Готово в цехе" />
                  <div className="w-0.5 bg-brand-accent/20 hidden sm:block" />
                  <ImagePlaceholder label="На объекте" accent />
                </div>

                {/* Описание */}
                <div className="lg:w-1/3 p-6 lg:p-8 flex flex-col justify-center">
                  <div className="section-label mb-3">{c.year}</div>
                  <h3 className="font-serif text-lg font-semibold text-brand-dark mb-2">{c.object}</h3>
                  <p className="text-sm font-medium text-brand-muted mb-1 font-sans">{c.product}</p>
                  <p className="text-xs text-brand-muted/70 font-sans mb-4">{c.volume}</p>
                  <p className="text-sm text-brand-muted leading-relaxed font-sans mb-6">{c.desc}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-brand-muted font-sans">Контакт заказчика — по запросу</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Итоговое число */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-4 border-t border-b border-brand-dark/10 py-6 px-8">
            <span className="font-serif text-4xl font-bold text-brand-accent">140+</span>
            <span className="text-sm text-brand-muted font-sans max-w-xs text-left">
              объектов сдано по Краснодарскому краю с 2018 года. Каждый — с адресом и документацией.
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
