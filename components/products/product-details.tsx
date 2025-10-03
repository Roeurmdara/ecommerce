"use client"

import { useState } from "react"
import { Minus, Plus, ShoppingCart, Heart, Share2, Truck, Shield, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { useAppDispatch } from "@/lib/hooks"
import { addToCart } from "@/lib/features/cart/cart-slice"
import { toast } from "@/hooks/use-toast"
import type { Product } from "@/lib/api/products-api"

interface ProductDetailsProps {
  product: Product
}

export function ProductDetails({ product }: ProductDetailsProps) {
  const [quantity, setQuantity] = useState(1)
  const dispatch = useAppDispatch()

  const discountedPrice = product.price * (1 - product.discountPercentage / 100)
  const savings = product.price - discountedPrice

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      dispatch(
        addToCart({
          id: product.id,
          title: product.title,
          price: discountedPrice,
          image: product.thumbnail,
          stock: product.stock,
        }),
      )
    }

    toast({
      title: "Added to cart",
      description: `${quantity} ${product.title}${quantity > 1 ? "s" : ""} added to your cart.`,
    })
  }

  const incrementQuantity = () => {
    if (quantity < product.stock) {
      setQuantity((prev) => prev + 1)
    }
  }

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1)
    }
  }

  return (
    <div className="space-y-6">
      {/* Product Title and Category */}
      <div>
        <p className="text-sm text-muted-foreground capitalize mb-2">{product.category}</p>
        <h1 className="text-3xl font-bold text-balance mb-2">{product.title}</h1>
        <p className="text-muted-foreground text-pretty">{product.description}</p>
      </div>

      {/* Rating and Reviews */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <span key={i} className={`text-lg ${i < Math.floor(product.rating) ? "text-yellow-400" : "text-gray-300"}`}>
              ★
            </span>
          ))}
        </div>
        <span className="font-semibold">{product.rating}</span>
        <span className="text-muted-foreground">({product.reviews.length} reviews)</span>
      </div>

      {/* Price */}
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <span className="text-3xl font-bold text-primary">${discountedPrice.toFixed(2)}</span>
          {product.discountPercentage > 0 && (
            <>
              <span className="text-xl text-muted-foreground line-through">${product.price.toFixed(2)}</span>
              <Badge className="bg-destructive text-destructive-foreground">
                -{Math.round(product.discountPercentage)}% OFF
              </Badge>
            </>
          )}
        </div>
        {savings > 0 && <p className="text-sm text-green-600">You save ${savings.toFixed(2)}</p>}
      </div>

      {/* Stock Status */}
      <div>
        {product.stock > 0 ? (
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="bg-green-100 text-green-800">
              In Stock
            </Badge>
            {product.stock < 10 && <span className="text-sm text-orange-600">Only {product.stock} left!</span>}
          </div>
        ) : (
          <Badge variant="destructive">Out of Stock</Badge>
        )}
      </div>

      {/* Quantity and Add to Cart */}
      {product.stock > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <span className="font-semibold">Quantity:</span>
            <div className="flex items-center border rounded-md">
              <Button
                variant="ghost"
                size="icon"
                onClick={decrementQuantity}
                disabled={quantity <= 1}
                className="h-10 w-10"
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className="px-4 py-2 min-w-[3rem] text-center">{quantity}</span>
              <Button
                variant="ghost"
                size="icon"
                onClick={incrementQuantity}
                disabled={quantity >= product.stock}
                className="h-10 w-10"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="flex gap-3">
            <Button onClick={handleAddToCart} className="flex-1" size="lg">
              <ShoppingCart className="h-5 w-5 mr-2" />
              Add to Cart
            </Button>
            <Button variant="outline" size="lg">
              <Heart className="h-5 w-5" />
            </Button>
            <Button variant="outline" size="lg">
              <Share2 className="h-5 w-5" />
            </Button>
          </div>
        </div>
      )}

      <Separator />

      {/* Product Information */}
      <div className="space-y-4">
        <h3 className="font-semibold text-lg">Product Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="font-medium">Brand:</span> {product.brand || "N/A"}
          </div>
          <div>
            <span className="font-medium">SKU:</span> {product.sku}
          </div>
          <div>
            <span className="font-medium">Weight:</span> {product.weight}kg
          </div>
          <div>
            <span className="font-medium">Dimensions:</span> {product.dimensions.width} × {product.dimensions.height} ×{" "}
            {product.dimensions.depth} cm
          </div>
        </div>
      </div>

      <Separator />

      {/* Policies */}
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <Truck className="h-8 w-8 mx-auto mb-2 text-primary" />
              <h4 className="font-semibold mb-1">Free Shipping</h4>
              <p className="text-sm text-muted-foreground">{product.shippingInformation}</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <Shield className="h-8 w-8 mx-auto mb-2 text-primary" />
              <h4 className="font-semibold mb-1">Warranty</h4>
              <p className="text-sm text-muted-foreground">{product.warrantyInformation}</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <RotateCcw className="h-8 w-8 mx-auto mb-2 text-primary" />
              <h4 className="font-semibold mb-1">Returns</h4>
              <p className="text-sm text-muted-foreground">{product.returnPolicy}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
