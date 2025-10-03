import { ProductFilters } from "@/components/products/product-filters"
import { ProductGrid } from "@/components/products/product-grid"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary/10 to-secondary/10 py-8 md:py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-6xl font-bold text-balance mb-4">Discover Amazing Products</h1>
          <p className="text-lg md:text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
            Shop from thousands of products with great prices and fast shipping
          </p>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-6 md:py-8 pb-20 md:pb-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-6 md:gap-8">
            {/* Filters Sidebar */}
            <aside className="lg:w-64 flex-shrink-0">
              <ProductFilters />
            </aside>

            {/* Products Grid */}
            <main className="flex-1">
              <div className="mb-4 md:mb-6">
                <h2 className="text-xl md:text-2xl font-bold mb-2">All Products</h2>
                <p className="text-muted-foreground">Browse our complete collection</p>
              </div>
              <ProductGrid />
            </main>
          </div>
        </div>
      </section>
    </div>
  )
}
