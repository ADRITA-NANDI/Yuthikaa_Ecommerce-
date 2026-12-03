
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()
  const [imgFailed, setImgFailed] = useState(false)
  const [isFavorite, setIsFavorite] = useState(false)

  const hasVariants = product.variants?.length > 0

  const [selectedVariant, setSelectedVariant] = useState(
    product.variants?.[0] || null
  )

  const currentPrice = hasVariants
    ? selectedVariant.price
    : product.price

  const handleAddToCart = () => {
    if (hasVariants) {
      addToCart({
        ...product,
        price: selectedVariant.price,
        selectedSize: selectedVariant.size,
      })
    } else {
      addToCart(product)
    }
  }

  return (
    <div className="glass group flex h-full flex-col overflow-hidden rounded-2xl border border-purple-400/20 transition duration-300 hover:-translate-y-2 hover:border-pink-400/50">

      {/* Product Image */}
      <div className="relative overflow-hidden">
        <Link to={`/product/${product.id}`}>
          <div className="aspect-square w-full overflow-hidden bg-gradient-to-br from-violet-900/60 to-pink-900/60">
            {imgFailed || !product.image ? (
              <div className="flex h-full items-center justify-center text-5xl">
                ✨
              </div>
            ) : (
              <img
                src={product.image}
                alt={product.name}
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />
            )}
          </div>
        </Link>

        {/* Wishlist */}
        <button
          type="button"
          onClick={() => setIsFavorite(!isFavorite)}
          aria-label="Toggle wishlist"
          className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-xl backdrop-blur"
        >
          <span className={isFavorite ? 'text-pink-400' : 'text-white'}>
            {isFavorite ? '♥' : '♡'}
          </span>
        </button>
      </div>

      {/* Product Details */}
      <div className="flex flex-1 flex-col p-4">

        <p className="text-xs font-medium uppercase tracking-widest text-pink-300">
          {product.category}
        </p>

        <Link to={`/product/${product.id}`}>
          <h3 className="mt-2 line-clamp-2 min-h-12 text-base font-semibold hover:text-pink-300">
            {product.name}
          </h3>
        </Link>

        {/* Size Selection */}
        {hasVariants && (
          <div className="mt-4">
            <p className="mb-2 text-xs text-gray-400">
              Select Size
            </p>

            <div className="flex flex-wrap gap-2">
              {product.variants.map((variant) => (
                <button
                  key={variant.size}
                  type="button"
                  onClick={() => setSelectedVariant(variant)}
                  className={`rounded-full border px-4 py-1.5 text-sm transition ${
                    selectedVariant.size === variant.size
                      ? 'border-pink-400 bg-pink-500/20 text-pink-300'
                      : 'border-purple-400/30 text-gray-300 hover:border-pink-400'
                  }`}
                >
                  {variant.size}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Price */}
        <p className="mt-4 text-lg font-bold text-pink-300">
          ৳{currentPrice}
        </p>

        {/* Add to Cart */}
        <button
          type="button"
          onClick={handleAddToCart}
          className="btn-glow mt-auto w-full rounded-full px-4 py-3 text-sm font-semibold transition hover:scale-[1.02]"
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}
