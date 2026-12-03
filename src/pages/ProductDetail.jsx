import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { products } from '../data/products.js'
import { useCart } from '../context/CartContext.jsx'

export default function ProductDetail() {
  const { id } = useParams()
  const { addToCart } = useCart()
  const [qty, setQty] = useState(1)
  const [imgFailed, setImgFailed] = useState(false)

  const product = products.find((p) => p.id === Number(id))

  if (!product) {
    return (
      <div className="py-32 text-center">
        <p className="text-xl">Product not found.</p>
        <Link to="/shop" className="mt-4 inline-block text-pink-300 underline">
          Back to shop
        </Link>
      </div>
    )
  }

  return (
    <section className="mx-auto grid max-w-5xl gap-10 px-5 py-12 md:grid-cols-2">
      <div className="glass aspect-square overflow-hidden rounded-2xl bg-gradient-to-br from-violet-900/60 to-pink-900/60">
        {imgFailed ? (
          <div className="flex h-full items-center justify-center text-6xl">✨</div>
        ) : (
          <img
            src={product.image}
            alt={product.name}
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover"
          />
        )}
      </div>

      <div className="flex flex-col justify-center">
        <p className="text-xs uppercase tracking-widest text-pink-300">
          {product.category}
        </p>
        <h1 className="mt-2 font-[Georgia] text-4xl font-bold">{product.name}</h1>
        <p className="mt-4 text-white/80">{product.description}</p>
        <p className="mt-6 text-3xl font-bold">৳{product.price}</p>

        <div className="mt-6 flex items-center gap-4">
          <div className="glass flex items-center rounded-full">
            <button
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="px-4 py-2 text-xl"
            >
              −
            </button>
            <span className="w-8 text-center">{qty}</span>
            <button onClick={() => setQty((q) => q + 1)} className="px-4 py-2 text-xl">
              +
            </button>
          </div>
          <button
            onClick={() => addToCart(product, qty)}
            className="btn-glow rounded-full px-8 py-3 font-semibold"
          >
            Add to cart
          </button>
        </div>

        <Link to="/shop" className="mt-8 text-sm text-pink-300 underline">
          ← Back to shop
        </Link>
      </div>
    </section>
  )
}