
import { createContext, useContext, useEffect, useState } from 'react'

const CartContext = createContext(null)

// Generate a unique ID for each product size
const getCartItemId = (product) =>
  `${product.id}-${product.selectedSize || 'default'}`

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem('yuthikaa-cart')

      if (!saved) return []

      const parsed = JSON.parse(saved)

      // Support items saved by the previous cart version
      return parsed.map((item) => ({
        ...item,
        cartItemId: item.cartItemId || getCartItemId(item),
      }))
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem('yuthikaa-cart', JSON.stringify(items))
    } catch {
      // Ignore storage errors
    }
  }, [items])

  // Add product or increase its quantity
  const addToCart = (product, qty = 1) => {
    const cartItemId = getCartItemId(product)

    setItems((prev) => {
      const existing = prev.find(
        (item) => item.cartItemId === cartItemId
      )

      if (existing) {
        return prev.map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, qty: item.qty + qty }
            : item
        )
      }

      return [
        ...prev,
        {
          ...product,
          cartItemId,
          qty,
        },
      ]
    })
  }

  // Update quantity using the unique cart item ID
  const updateQty = (cartItemId, qty) => {
    if (qty < 1) return removeFromCart(cartItemId)

    setItems((prev) =>
      prev.map((item) =>
        item.cartItemId === cartItemId
          ? { ...item, qty }
          : item
      )
    )
  }

  // Remove one specific product size
  const removeFromCart = (cartItemId) => {
    setItems((prev) =>
      prev.filter((item) => item.cartItemId !== cartItemId)
    )
  }

  const clearCart = () => setItems([])

  const count = items.reduce((sum, item) => sum + item.qty, 0)

  const total = items.reduce(
    (sum, item) => sum + item.qty * item.price,
    0
  )

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        updateQty,
        removeFromCart,
        clearCart,
        count,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  return useContext(CartContext)
}
