export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen bg-brand-light flex flex-col justify-center pt-20 overflow-hidden"
    >
      {/* Декоративная сетка */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'linear-gradient(#111C18 1px, transparent 1px), linear-gradient(90deg, #111C18 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Акцентный прямоугольник */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-accent/5 hidden lg:block" />

      <div className="section-wrapper relative z-10 py-20 lg:py-28">
        <div className="max-w-3xl">

          {/* Бейдж */}
          <div className="inline-flex items-center gap-2 mb-8">
            <span className="w-5 h-px bg-brand-accent" />
            <span className="section-label">
              Производитель МАФ · Краснодар и Краснодарский край
            </span>
          </div>

          {/* H1 */}
          <h1 className="text-display font-serif font-semibold text-brand-dark leading-tight mb-6">
            МАФ от производителя.{' '}
            <br />
            <span className="text-brand-accent">Цех в Краснодаре —</span>
            <br />
            не перекуп.
          </h1>

          {/* Подзаголовок */}
          <p className="text-lg text-brand-muted font-sans font-light leading-relaxed max-w-xl mb-10">
            Проектируем, производим и монтируем малые архитектурные формы
            для застройщиков, УК и муниципальных объектов. Собственный цех
            1&nbsp;500 м², горячее цинкование, порошковая окраска.{' '}
            <strong className="text-brand-dark font-medium">
              Срок — в договоре, штраф за просрочку — тоже.
            </strong>
          </p>

          {/* CTA */}
          <div className="flex flex-wrap gap-4 mb-16">
            <a href="#contacts" className="btn-primary gap-3">
              Получить смету с детализацией за 24&nbsp;часа
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="https://wa.me/78610000000"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline gap-2"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Написать в WhatsApp
            </a>
          </div>

          {/* Мини-статистика */}
          <div className="flex flex-wrap gap-0 divide-x divide-brand-dark/10 border-t border-brand-dark/10 pt-8">
            {[
              { num: '1 500 м²', label: 'собственный цех' },
              { num: '140+',    label: 'объектов сдано' },
              { num: '5 лет',   label: 'гарантия от коррозии' },
              { num: '24 ч',    label: 'срок подготовки КП' },
            ].map(stat => (
              <div key={stat.label} className="pr-8 pl-8 first:pl-0 py-2">
                <div className="font-serif text-2xl font-semibold text-brand-dark">{stat.num}</div>
                <div className="text-xs text-brand-muted mt-0.5 font-sans">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Якорь вниз */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 text-brand-muted">
        <span className="text-xs font-sans tracking-widest uppercase">Пролистайте</span>
        <div className="w-px h-8 bg-brand-muted/30" />
      </div>
    </section>
  )
}
