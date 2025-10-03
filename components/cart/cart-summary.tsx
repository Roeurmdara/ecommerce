"use client"

import { ShoppingBag, CreditCard } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { useAppSelector } from "@/lib/hooks"
import Link from "next/link"

export function CartSummary() {
  const { items, total, itemCount } = useAppSelector((state) => state.cart)

  const shipping = total > 100 ? 0 : 9.99
  const tax = total * 0.08 // 8% tax
  const finalTotal = total + shipping + tax

  if (items.length === 0) {
    return (
      <Card>
        <CardContent className="p-6 text-center">
          <ShoppingBag className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
          <h3 className="font-semibold text-lg mb-2">Your cart is empty</h3>
          <p className="text-muted-foreground mb-4">Add some products to get started</p>
          <Button asChild>
            <Link href="/products">Continue Shopping</Link>
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="sticky top-4">
      <CardHeader>
        <CardTitle>Order Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between">
            <span>Items ({itemCount}):</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>Shipping:</span>
            <span>{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span>
          </div>
          <div className="flex justify-between">
            <span>Tax:</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <Separator />
          <div className="flex justify-between font-bold text-lg">
            <span>Total:</span>
            <span className="text-primary">${finalTotal.toFixed(2)}</span>
          </div>
        </div>

        {total < 100 && (
          <div className="p-3 bg-muted rounded-md">
            <p className="text-sm text-center">Add ${(100 - total).toFixed(2)} more for free shipping!</p>
          </div>
        )}

        <div className="space-y-2">
          <Button asChild className="w-full" size="lg">
            <Link href="/checkout">
              <CreditCard className="h-5 w-5 mr-2" />
              Proceed to Checkout
            </Link>
          </Button>
          <Button variant="outline" asChild className="w-full bg-transparent">
            <Link href="/products">Continue Shopping</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
