import { useState } from 'react'
import ProductCard from '../components/ProductCard.jsx'
import { products, categories } from '../data/products.js'

export default function Products() {
  const [category, setCategory] = useState('All')

  const visible =
    category === 'All' ? products : products.filter((p) => p.category === category)

  return (
    <section className="mx-auto max-w-6xl px-5 py-12">
      <h1 className="gradient-text mb-8 text-center font-[Georgia] text-4xl font-bold">
        Shop
      </h1>

      <div className="mb-10 flex flex-wrap justify-center gap-3">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`rounded-full px-5 py-2 text-sm font-medium transition ${
              category === c ? 'btn-glow' : 'glass hover:border-pink-400/60'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  )
}