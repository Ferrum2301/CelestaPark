const reviews = [
  {
    name: 'Андрей К.',
    role: 'Зам. директора УК',
    object: 'ЖК «Южный», Краснодар',
    date: 'Январь 2025',
    rating: 5,
    text: 'До этих ребят работали с двумя подрядчиками — оба раза сорвали сроки, а у одного скамейки пошли ржавчиной через полгода. Здесь всё сделали за 19 дней, документы передали в день монтажа. Проверка УК прошла без замечаний — впервые за мою практику. Отдельно: смета не изменилась ни на рубль.',
  },
  {
    name: 'Елена М.',
    role: 'Менеджер застройщика',
    object: 'ЖК «Яблоневый», Майкоп',
    date: 'Ноябрь 2024',
    rating: 5,
    text: 'Честно, выбирала между ними и московским поставщиком. Москва дала красивый каталог, но на вопрос про толщину металла ответили «стандартная». А здесь мне сразу прислали таблицу спецификаций: труба, толщина, покрытие, порода дерева. Плюс позвали на производство — я поехала, увидела цех, вопросы отпали. Результат на объекте — один в один с рендером.',
    highlight: 'результат один в один с рендером',
  },
  {
    name: 'Игорь С.',
    role: 'Частный заказчик',
    object: 'КП «Золотое», Геленджик',
    date: 'Март 2025',
    rating: 4,
    text: 'Заказывал перголу и комплект уличной мебели для двора. Сначала напрягло, что аванс просят до начала работ — но в договоре всё по полочкам: сроки, штрафы, поэтапная оплата. Почему не 5? Доставку перенесли на день — предупредили заранее, но осадок остался. В остальном — всё честно. Металл толстый, покраска ровная. Полгода стоит у моря — ни пятнышка.',
    note: '4 звезды — реальная оценка, а не фильтрованные отзывы',
  },
]

function Stars({ count }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map(i => (
        <svg
          key={i}
          className={`w-4 h-4 ${i <= count ? 'text-amber-400' : 'text-gray-200'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <section className="py-20 lg:py-28 bg-brand-light">
      <div className="section-wrapper">

        <div className="mb-14">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-5 h-px bg-brand-accent" />
            <span className="section-label">Отзывы</span>
          </div>
          <h2 className="text-h2 font-serif font-semibold text-brand-dark max-w-2xl">
            Не «всё отлично» — а конкретика с привязкой к объекту.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <div key={i} className="bg-white rounded-sm border border-gray-100 p-6 flex flex-col">

              {/* Заголовок */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="font-serif font-semibold text-brand-dark">{r.name}</div>
                  <div className="text-xs text-brand-muted font-sans mt-0.5">{r.role}</div>
                </div>
                <Stars count={r.rating} />
              </div>

              {/* Объект и дата */}
              <div className="flex items-center gap-2 mb-4">
                <span className="spec-chip">{r.object}</span>
                <span className="text-xs text-brand-muted font-sans">{r.date}</span>
              </div>

              {/* Текст отзыва */}
              <p className="text-sm text-brand-muted leading-relaxed font-sans flex-1 italic">
                «{r.text}»
              </p>

              {/* Примечание */}
              {r.note && (
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <p className="text-xs text-brand-muted/60 font-sans">{r.note}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="text-sm text-brand-muted font-sans">
            Контакты заказчиков — по запросу. Все три объекта реальные, адреса — открытые.
          </p>
        </div>
      </div>
    </section>
  )
}
