import { useState } from 'react'
import { catalogCategories } from '../data/catalog'

const ITEMS_PER_PAGE = 6

function ProductCard({ product, categoryName }) {
  return (
    <div className="bg-white border border-gray-100 rounded-sm hover:shadow-md transition-all duration-200 flex flex-col group overflow-hidden">

      {/* Плейсхолдер изображения */}
      <div className="h-44 bg-gradient-to-br from-brand-light to-brand-accentLight flex items-center justify-center relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: 'radial-gradient(circle at 30% 50%, #2F5C4F 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        />
        <div className="text-center relative z-10">
          <div className="w-14 h-14 rounded-sm bg-white/80 flex items-center justify-center mx-auto mb-2 shadow-sm">
            <span className="font-serif text-2xl font-bold text-brand-accent">
              {product.name.charAt(0)}
            </span>
          </div>
          <span className="text-xs text-brand-muted font-sans uppercase tracking-wider">{categoryName}</span>
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1">
        {/* Название */}
        <h3 className="font-serif text-lg font-semibold text-brand-dark mb-3 group-hover:text-brand-accent transition-colors">
          {product.name}
        </h3>

        {/* Технические характеристики */}
        <div className="bg-brand-light rounded-sm p-3 mb-4 space-y-1.5">
          <div className="flex gap-2 text-xs font-sans">
            <span className="text-brand-muted w-16 flex-shrink-0">Размеры</span>
            <span className="font-medium text-brand-dark">{product.dimensions}</span>
          </div>
          <div className="flex gap-2 text-xs font-sans">
            <span className="text-brand-muted w-16 flex-shrink-0">Материал</span>
            <span className="font-medium text-brand-dark">{product.material}</span>
          </div>
        </div>

        {/* Описание */}
        <p className="text-sm text-brand-muted leading-relaxed mb-4 font-sans flex-1">
          {product.description}
        </p>

        {/* Теги */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {product.features.map((f, i) => (
            <span key={i} className="spec-chip">{f}</span>
          ))}
        </div>

        {/* CTA */}
        <a
          href="#contacts"
          className="w-full text-center text-sm font-medium font-sans text-brand-accent border border-brand-accent/30 rounded-sm py-2.5 hover:bg-brand-accent hover:text-white transition-colors duration-200"
        >
          Запросить цену →
        </a>
      </div>
    </div>
  )
}

export default function Catalog() {
  const [activeId, setActiveId]   = useState(catalogCategories[0].id)
  const [showAll,  setShowAll]    = useState(false)

  const active = catalogCategories.find(c => c.id === activeId)
  const products = active?.products || []
  const displayed = showAll ? products : products.slice(0, ITEMS_PER_PAGE)

  const handleCategoryChange = (id) => {
    setActiveId(id)
    setShowAll(false)
  }

  return (
    <section id="catalog" className="py-20 lg:py-28 bg-white">
      <div className="section-wrapper">

        {/* Шапка */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-5 h-px bg-brand-accent" />
            <span className="section-label">Каталог продукции</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="text-h2 font-serif font-semibold text-brand-dark max-w-xl">
              48 изделий. Каждое — с техническими характеристиками.
            </h2>
            <p className="text-sm text-brand-muted font-sans max-w-xs">
              Труба, толщина металла, марка стали, порода дерева — в каждой карточке. Без «стандартных материалов».
            </p>
          </div>
        </div>

        {/* Фильтр категорий */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-10 scrollbar-hide">
          {catalogCategories.map(cat => (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.id)}
              className={`flex-shrink-0 px-4 py-2 rounded-sm text-sm font-medium font-sans transition-colors duration-200 ${
                cat.id === activeId
                  ? 'bg-brand-accent text-white'
                  : 'bg-brand-light text-brand-muted hover:text-brand-accent hover:bg-brand-accentLight'
              }`}
            >
              {cat.shortName}
              <span className={`ml-2 text-xs ${cat.id === activeId ? 'text-white/70' : 'text-brand-muted/60'}`}>
                {cat.products.length}
              </span>
            </button>
          ))}
        </div>

        {/* Сетка товаров */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayed.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              categoryName={active.name}
            />
          ))}
        </div>

        {/* Показать все */}
        {!showAll && products.length > ITEMS_PER_PAGE && (
          <div className="text-center mt-10">
            <button
              onClick={() => setShowAll(true)}
              className="btn-outline"
            >
              Показать ещё {products.length - ITEMS_PER_PAGE} изделия
            </button>
          </div>
        )}

        {/* Баннер нестандарт */}
        <div className="mt-16 bg-brand-dark rounded-sm p-8 lg:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <div className="section-label text-brand-accentLight/70 mb-2">Нестандартные изделия</div>
            <h3 className="font-serif text-xl font-semibold text-white mb-2">
              Не нашли нужное? Сделаем по вашим чертежам.
            </h3>
            <p className="text-sm text-white/60 font-sans max-w-lg">
              Производим МАФ по техническому заданию заказчика: нестандартные размеры,
              фирменные цвета RAL, логотипы и декоративные элементы.
            </p>
          </div>
          <a href="#contacts" className="btn-outline-light flex-shrink-0">
            Обсудить проект
          </a>
        </div>
      </div>
    </section>
  )
}
