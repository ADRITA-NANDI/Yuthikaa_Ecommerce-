
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function Cart() {
  const { items, updateQty, removeFromCart, clearCart, total } = useCart()

  if (items.length === 0) {
    return (
      <div className="py-32 text-center">
        <p className="mb-3 text-5xl">🛍️</p>
        <h2 className="text-2xl font-semibold">Your cart is empty</h2>
        <p className="mt-2 text-white/60">
          Discover something beautiful at Yuthikaa.
        </p>

        <Link
          to="/shop"
          className="btn-glow mt-6 inline-block rounded-full px-8 py-3"
        >
          Start Shopping
        </Link>
      </div>
    )
  }

  return (
    <section className="mx-auto max-w-4xl px-5 py-12">

      <h1 className="gradient-text mb-2 text-center font-[Georgia] text-4xl font-bold">
        Your Cart
      </h1>

      <p className="mb-8 text-center text-sm text-white/60">
        Your beautiful choices, all in one place.
      </p>

      {/* Cart Items */}
      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.cartItemId}
            className="glass flex flex-col gap-4 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between"
          >

            {/* Product Information */}
            <div className="min-w-0 flex-1">
              <h3 className="font-semibold">
                {item.name}
              </h3>

              {item.selectedSize && (
                <p className="mt-1 text-sm text-pink-300">
                  Size: {item.selectedSize}
                </p>
              )}

              <p className="mt-1 text-sm text-white/60">
                Tk {item.price} each
              </p>
            </div>

            {/* Quantity Controls */}
            <div className="flex items-center gap-3">
              <button
                onClick={() =>
                  updateQty(item.cartItemId, item.qty - 1)
                }
                aria-label="Decrease quantity"
                className="glass h-9 w-9 rounded-full transition hover:border-pink-400"
              >
                −
              </button>

              <span className="min-w-5 text-center font-semibold">
                {item.qty}
              </span>

              <button
                onClick={() =>
                  updateQty(item.cartItemId, item.qty + 1)
                }
                aria-label="Increase quantity"
                className="glass h-9 w-9 rounded-full transition hover:border-pink-400"
              >
                +
              </button>
            </div>

            {/* Price and Remove */}
            <div className="flex items-center justify-between gap-4 sm:block sm:text-right">
              <p className="font-bold text-pink-300">
                Tk {item.price * item.qty}
              </p>

              <button
                onClick={() => removeFromCart(item.cartItemId)}
                className="mt-1 text-xs text-pink-300 underline hover:text-pink-200"
              >
                Remove
              </button>
            </div>

          </div>
        ))}
      </div>

      {/* Cart Summary */}
      <div className="glass mt-8 rounded-2xl p-6">

        <div className="flex justify-between text-xl font-bold">
          <span>Subtotal</span>
          <span className="text-pink-300">Tk {total}</span>
        </div>

        <p className="mt-2 text-xs text-white/60">
          Delivery charge will be confirmed at checkout.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">

          <Link
            to="/checkout"
            className="btn-glow rounded-full px-8 py-3 text-center font-semibold"
          >
            Proceed to Checkout
          </Link>

          <button
            onClick={clearCart}
            className="glass rounded-full px-6 py-3 text-sm transition hover:border-pink-400"
          >
            Clear Cart
          </button>

        </div>
      </div>

    </section>
  )
}
