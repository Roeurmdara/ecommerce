import { Suspense } from "react"
import { Header } from "@/components/layout/header"
import { SearchResults } from "@/components/search/search-results"
import { AdvancedSearch } from "@/components/search/advanced-search"
import { Loader2 } from "lucide-react"

export default function SearchPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Advanced Search Sidebar */}
          <aside className="lg:w-64 flex-shrink-0">
            <AdvancedSearch />
          </aside>

          {/* Search Results */}
          <div className="flex-1">
            <Suspense
              fallback={
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  <span className="ml-2 text-lg">Loading search results...</span>
                </div>
              }
            >
              <SearchResults />
            </Suspense>
          </div>
        </div>
      </main>
    </div>
  )
}
