
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

const WHATSAPP_NUMBER = '8801640514554'

const deliveryCharges = {
  'Inside Chattogram': 80,
  'Outside Chattogram': 150,
  'Pickup from IIUC': 0,
}

export default function Checkout() {
  const { items, total } = useCart()

  const [form, setForm] = useState({
    name: '',
    phone: '',
    address: '',
    area: 'Inside Chattogram',
    payment: 'Cash on Delivery',
  })

  const deliveryCharge = deliveryCharges[form.area]
  const grandTotal = total + deliveryCharge

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (items.length === 0) {
      alert('Your cart is empty!')
      return
    }

    // Product details (fixed template literal issue)
    const productDetails = items
      .map((item) => {
        const size = item.selectedSize
          ? ' (Size: ' + item.selectedSize + ')'
          : ''

        return (
          item.name +
          size +
          ' - Qty: ' +
          item.qty +
          ' - ৳' +
          item.price +
          ' each - Subtotal: ৳' +
          item.price * item.qty
        )
      })
      .join('\n')

    const message = `
Hello Yuthikaa! I want to place an order.

Customer Details:
Name: ${form.name}
Phone: ${form.phone}
Address: ${
      form.area === 'Pickup from IIUC'
        ? 'Pickup from IIUC'
        : form.address
    }

Delivery Option: ${form.area}
Delivery Charge: ৳${deliveryCharge}

Order Details:
${productDetails}

Subtotal: ৳${total}
Delivery Charge: ৳${deliveryCharge}
Grand Total: ৳${grandTotal}

Payment Method: ${form.payment}
`

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

    window.open(url, '_blank', 'noopener,noreferrer')
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#090611] px-4 py-24 text-center text-white">
        <h2 className="text-2xl font-bold">
          Your cart is empty
        </h2>

        <Link
          to="/shop"
          className="btn-glow mt-6 inline-block rounded-full px-6 py-3"
        >
          Continue Shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#090611] px-4 py-12 text-white">
      <div className="mx-auto max-w-6xl">

        <h1 className="mb-8 text-3xl font-bold">
          Checkout <span className="text-pink-400">♡</span>
        </h1>

        <div className="grid gap-8 md:grid-cols-2">

          {/* Customer Information */}
          <form
            onSubmit={handleSubmit}
            className="glass space-y-5 rounded-2xl p-6"
          >
            <h2 className="text-xl font-semibold">
              Customer Information
            </h2>

            {/* Name */}
            <div>
              <label className="mb-2 block text-sm">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
                className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-white outline-none focus:border-pink-400"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="mb-2 block text-sm">
                Phone Number
              </label>

              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="01XXXXXXXXX"
                pattern="[0-9+ -]{8,16}"
                required
                className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-white outline-none focus:border-pink-400"
              />
            </div>

            {/* Delivery Option */}
            <div>
              <label className="mb-2 block text-sm">
                Delivery Option
              </label>

              <select
                name="area"
                value={form.area}
                onChange={handleChange}
                className="w-full rounded-xl border border-white/10 bg-[#171020] p-3 text-white outline-none focus:border-pink-400"
              >
                <option value="Inside Chattogram">
                  Inside Chattogram — ৳80
                </option>

                <option value="Outside Chattogram">
                  Outside Chattogram — ৳150
                </option>

                <option value="Pickup from IIUC">
                  Pickup from IIUC — Free
                </option>
              </select>
            </div>

            {/* Delivery Address */}
            {form.area !== 'Pickup from IIUC' && (
              <div>
                <label className="mb-2 block text-sm">
                  Full Delivery Address
                </label>

                <textarea
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="Enter your full delivery address"
                  required
                  rows={3}
                  className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-white outline-none focus:border-pink-400"
                />
              </div>
            )}

            {/* Pickup Message */}
            {form.area === 'Pickup from IIUC' && (
              <p className="rounded-xl border border-pink-400/20 bg-pink-400/10 p-3 text-sm text-pink-200">
                You selected pickup from IIUC.
                No delivery charge will be added.
              </p>
            )}

            {/* Payment Method */}
            <div>
              <label className="mb-2 block text-sm">
                Payment Method
              </label>

              <select
                name="payment"
                value={form.payment}
                onChange={handleChange}
                className="w-full rounded-xl border border-white/10 bg-[#171020] p-3 text-white outline-none focus:border-pink-400"
              >
                <option>Cash on Delivery</option>
                <option>bKash</option>
                <option>Nagad</option>
              </select>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="btn-glow w-full rounded-full py-3 font-semibold"
            >
              Place Order via WhatsApp
            </button>
          </form>

          {/* Order Summary */}
          <div className="glass h-fit rounded-2xl p-6">

            <h2 className="mb-6 text-xl font-semibold">
              Order Summary
            </h2>

            <div className="space-y-4">

              {items.map((item) => (
                <div
                  key={
                    item.cartItemId ||
                    `${item.id}-${item.selectedSize || 'default'}`
                  }
                  className="flex justify-between gap-4 border-b border-white/10 pb-4"
                >
                  <div>
                    <p className="font-medium">
                      {item.name}
                    </p>

                    {item.selectedSize && (
                      <p className="text-sm text-pink-300">
                        Size: {item.selectedSize}
                      </p>
                    )}

                    <p className="text-sm text-gray-400">
                      Qty: {item.qty} × ৳{item.price}
                    </p>
                  </div>

                  <p className="font-semibold">
                    ৳{item.price * item.qty}
                  </p>
                </div>
              ))}

            </div>

            {/* Price Calculation */}
            <div className="mt-6 space-y-3">

              <div className="flex justify-between text-gray-300">
                <span>Subtotal</span>
                <span>৳{total}</span>
              </div>

              <div className="flex justify-between text-gray-300">
                <span>Delivery Charge</span>

                <span>
                  {deliveryCharge === 0
                    ? 'FREE'
                    : `৳${deliveryCharge}`}
                </span>
              </div>

              <p className="text-xs text-gray-400">
                {form.area === 'Inside Chattogram'
                  ? 'Delivery within Chattogram'
                  : form.area === 'Outside Chattogram'
                    ? 'Delivery outside Chattogram'
                    : 'Pickup from IIUC'}
              </p>

              <div className="flex justify-between border-t border-white/10 pt-4 text-lg font-bold">
                <span>Grand Total</span>

                <span className="text-pink-300">
                  ৳{grandTotal}
                </span>
              </div>

            </div>

            <Link
              to="/cart"
              className="mt-6 inline-block text-sm text-pink-300 hover:underline"
            >
              ← Back to Cart
            </Link>

          </div>
        </div>
      </div>
    </div>
  )
}
