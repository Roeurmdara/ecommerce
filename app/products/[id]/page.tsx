import { notFound } from "next/navigation"
import { Header } from "@/components/layout/header"
import { ProductImageGallery } from "@/components/products/product-image-gallery"
import { ProductDetails } from "@/components/products/product-details"
import { ProductReviews } from "@/components/products/product-reviews"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

async function getProduct(id: string) {
  try {
    const res = await fetch(`https://dummyjson.com/products/${id}`, {
      next: { revalidate: 3600 }, // Revalidate every hour
    })

    if (!res.ok) {
      return null
    }

    return res.json()
  } catch (error) {
    return null
  }
}

interface ProductPageProps {
  params: {
    id: string
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await getProduct(params.id)

  if (!product) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-6 md:py-8 pb-20 md:pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mb-8 md:mb-12">
          {/* Product Images */}
          <div>
            <ProductImageGallery images={product.images} title={product.title} />
          </div>

          {/* Product Details */}
          <div>
            <ProductDetails product={product} />
          </div>
        </div>

        {/* Product Tabs */}
        <Tabs defaultValue="description" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="description" className="text-xs md:text-sm">
              Description
            </TabsTrigger>
            <TabsTrigger value="specifications" className="text-xs md:text-sm">
              Specifications
            </TabsTrigger>
            <TabsTrigger value="reviews" className="text-xs md:text-sm">
              Reviews ({product.reviews.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="description" className="mt-4 md:mt-6">
            <div className="prose max-w-none">
              <p className="text-pretty leading-relaxed">{product.description}</p>

              {product.tags.length > 0 && (
                <div className="mt-6">
                  <h3 className="font-semibold mb-3">Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {product.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-muted text-muted-foreground rounded-full text-sm capitalize"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="specifications" className="mt-4 md:mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">General Information</h3>
                <dl className="space-y-2">
                  <div className="flex justify-between">
                    <dt className="font-medium">Brand:</dt>
                    <dd>{product.brand || "N/A"}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="font-medium">SKU:</dt>
                    <dd>{product.sku}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="font-medium">Category:</dt>
                    <dd className="capitalize">{product.category}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="font-medium">Weight:</dt>
                    <dd>{product.weight}kg</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="font-medium">Minimum Order:</dt>
                    <dd>{product.minimumOrderQuantity}</dd>
                  </div>
                </dl>
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Dimensions</h3>
                <dl className="space-y-2">
                  <div className="flex justify-between">
                    <dt className="font-medium">Width:</dt>
                    <dd>{product.dimensions.width}cm</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="font-medium">Height:</dt>
                    <dd>{product.dimensions.height}cm</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="font-medium">Depth:</dt>
                    <dd>{product.dimensions.depth}cm</dd>
                  </div>
                </dl>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="reviews" className="mt-4 md:mt-6">
            <ProductReviews reviews={product.reviews} rating={product.rating} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}

export async function generateMetadata({ params }: ProductPageProps) {
  const product = await getProduct(params.id)

  if (!product) {
    return {
      title: "Product Not Found",
    }
  }

  return {
    title: `${product.title} - ShopHub`,
    description: product.description,
  }
}
