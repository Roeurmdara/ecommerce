"use client"

import { CartItem } from "@/components/cart/cart-item"
import { CartSummary } from "@/components/cart/cart-summary"
import { useAppSelector } from "@/lib/hooks"

export function CartPageClient() {
  const { items } = useAppSelector((state) => state.cart)

  if (items.length === 0) {
    return (
      <div className="max-w-md mx-auto">
        <CartSummary />
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Cart Items */}
      <div className="lg:col-span-2 space-y-4">
        {items.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>

      {/* Cart Summary */}
      <div className="lg:col-span-1">
        <CartSummary />
      </div>
    </div>
  )
}
