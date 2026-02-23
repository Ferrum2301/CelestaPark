const stats = [
  {
    num: '1 500 м²',
    title: 'Собственный цех в Краснодаре',
    text: 'Лазерная резка, гибка, сварка, порошковая камера. Не арендуем — владеем. Адрес на карте, видео снято вчера. Приезжайте — покажем вживую.',
    tag: 'Адрес: [улица, дом] · Краснодар',
  },
  {
    num: '140+',
    title: 'Объектов сдано по Краснодарскому краю',
    text: 'Каждый — с паспортом изделия, актом освидетельствования и фото «рендер → реальность». Не «Иванов И.И., клиент», а «ЖК Яблоневый, Майкоп, 2024».',
    tag: 'Кейсы с адресами объектов',
  },
  {
    num: '5 лет',
    title: 'Гарантия от коррозии — в договоре',
    text: 'Горячее цинкование + порошковая окраска. 23 гарантийных выезда в 2024 году — каждый закрыт в течение 5 рабочих дней. Гарантия — не слово, а процесс.',
    tag: '23 гарантийных кейса в 2024',
  },
]

export default function Stats() {
  return (
    <section id="production" className="py-20 lg:py-28 bg-white">
      <div className="section-wrapper">

        {/* Шапка */}
        <div className="mb-14">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-5 h-px bg-brand-accent" />
            <span className="section-label">Доверие: цифры вместо слов</span>
          </div>
          <h2 className="text-h2 font-serif font-semibold text-brand-dark max-w-xl">
            Это наш цех — снято вчера. Не рендер.
          </h2>
        </div>

        {/* Три колонки */}
        <div className="grid md:grid-cols-3 gap-0 divide-y md:divide-y-0 md:divide-x divide-gray-100">
          {stats.map((s, i) => (
            <div key={i} className="md:pr-12 md:pl-12 first:pl-0 last:pr-0 py-8 md:py-0">
              <div className="font-serif text-5xl font-bold text-brand-accent mb-3 leading-none">
                {s.num}
              </div>
              <div className="font-serif text-lg font-semibold text-brand-dark mb-3">
                {s.title}
              </div>
              <p className="text-sm text-brand-muted leading-relaxed mb-4 font-sans">
                {s.text}
              </p>
              <div className="inline-flex items-center gap-2">
                <span className="w-3 h-px bg-brand-accent" />
                <span className="text-xs text-brand-accent font-medium font-sans">{s.tag}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Видео-плейсхолдер */}
        <div className="mt-16 relative rounded-sm overflow-hidden bg-brand-dark aspect-video max-h-96 flex items-center justify-center group cursor-pointer">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: 'linear-gradient(45deg, #2F5C4F 25%, transparent 25%, transparent 75%, #2F5C4F 75%), linear-gradient(45deg, #2F5C4F 25%, transparent 25%, transparent 75%, #2F5C4F 75%)',
              backgroundSize: '40px 40px',
              backgroundPosition: '0 0, 20px 20px',
            }}
          />
          <div className="relative z-10 text-center">
            <div className="w-16 h-16 rounded-full border-2 border-white/50 flex items-center justify-center mx-auto mb-4 group-hover:border-white transition-colors duration-200">
              <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            <div className="text-white font-serif text-xl mb-1">Видеоэкскурсия по цеху</div>
            <div className="text-white/60 text-sm font-sans">60 секунд · Снято на прошлой неделе</div>
          </div>
        </div>
      </div>
    </section>
  )
}
