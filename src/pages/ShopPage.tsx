

// import { useState, useEffect, useMemo } from 'react'
// import { useSearchParams, Navigate } from 'react-router-dom'
// import { Search, Filter, Grid, List, SlidersHorizontal } from 'lucide-react'
// import { Button } from '@/components/ui/button'
// import { Input } from '@/components/ui/input'
// import { Card, CardContent } from '@/components/ui/card'
// import { Badge } from '@/components/ui/badge'
// import { Slider } from '@/components/ui/slider'
// import { Label } from '@/components/ui/label'
// import { 
//   Select, 
//   SelectContent, 
//   SelectItem, 
//   SelectTrigger, 
//   SelectValue 
// } from '@/components/ui/select'
// import {
//   Sheet,
//   SheetContent,
//   SheetHeader,
//   SheetTitle,
//   SheetTrigger,
// } from '@/components/ui/sheet'
// import ProductCard from '@/components/ProductCard'
// import { products, categories, sizes, sortOptions, filterProducts, sortProducts } from '@/data/products'
// import { useStore } from '@/store/useStore'

// const ShopPage = () => {
//   const { isAuthenticated } = useStore()

//   // Redirect if not logged in
//   if (!isAuthenticated) return <Navigate to="/signup" replace />

//   const [searchParams, setSearchParams] = useSearchParams()
//   const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  
//   const {
//     searchQuery,
//     setSearchQuery,
//     selectedCategory,
//     setSelectedCategory,
//     priceRange,
//     setPriceRange,
//     selectedSize,
//     setSelectedSize,
//     sortBy,
//     setSortBy
//   } = useStore()

//   useEffect(() => {
//     const categoryFromUrl = searchParams.get('category')
//     const searchFromUrl = searchParams.get('search')
    
//     if (categoryFromUrl && categoryFromUrl !== selectedCategory) {
//       setSelectedCategory(categoryFromUrl)
//     }
//     if (searchFromUrl && searchFromUrl !== searchQuery) {
//       setSearchQuery(searchFromUrl)
//     }
//   }, [searchParams, selectedCategory, searchQuery, setSelectedCategory, setSearchQuery])

//   const filteredAndSortedProducts = useMemo(() => {
//     let filtered = filterProducts(products, {
//       category: selectedCategory,
//       priceRange,
//       size: selectedSize,
//       search: searchQuery
//     })
//     return sortProducts(filtered, sortBy)
//   }, [selectedCategory, priceRange, selectedSize, searchQuery, sortBy])

//   const handleCategoryChange = (category: string) => {
//     setSelectedCategory(category)
//     const newParams = new URLSearchParams(searchParams)
//     if (category && category !== 'All') newParams.set('category', category)
//     else newParams.delete('category')
//     setSearchParams(newParams)
//   }

//   const handleSearch = (query: string) => {
//     setSearchQuery(query)
//     const newParams = new URLSearchParams(searchParams)
//     if (query) newParams.set('search', query)
//     else newParams.delete('search')
//     setSearchParams(newParams)
//   }

//   const clearFilters = () => {
//     setSelectedCategory('')
//     setSelectedSize('')
//     setPriceRange([0, 2000])
//     setSearchQuery('')
//     setSearchParams({})
//   }

//   const FilterContent = () => (
//     <div className="space-y-6">
//       <div>
//         <Label className="text-base font-semibold">Categories</Label>
//         <div className="mt-3 space-y-2">
//           {categories.map((category) => (
//             <Button
//               key={category}
//               variant={selectedCategory === category ? 'default' : 'ghost'}
//               className="w-full justify-start"
//               onClick={() => handleCategoryChange(category)}
//             >
//               {category}
//             </Button>
//           ))}
//         </div>
//       </div>

//       <div>
//         <Label className="text-base font-semibold">
//           Price Range: ₹{priceRange[0]} - ₹{priceRange[1]}
//         </Label>
//         <div className="mt-3">
//           <Slider
//             value={priceRange}
//             onValueChange={(value) => setPriceRange(value as [number, number])}
//             max={2000}
//             min={0}
//             step={100}
//             className="w-full"
//           />
//         </div>
//       </div>

//       <div>
//         <Label className="text-base font-semibold">Sizes</Label>
//         <div className="mt-3 flex flex-wrap gap-2">
//           <Button
//             variant={selectedSize === '' ? 'default' : 'outline'}
//             size="sm"
//             onClick={() => setSelectedSize('')}
//           >
//             All
//           </Button>
//           {sizes.map((size) => (
//             <Button
//               key={size}
//               variant={selectedSize === size ? 'default' : 'outline'}
//               size="sm"
//               onClick={() => setSelectedSize(size)}
//             >
//               {size}
//             </Button>
//           ))}
//         </div>
//       </div>

//       <Button
//         variant="outline"
//         className="w-full"
//         onClick={clearFilters}
//       >
//         Clear All Filters
//       </Button>
//     </div>
//   )

//   return (
//     <div className="min-h-screen bg-background">
//       {/* Hero Section */}
//       <section className="bg-gradient-to-r from-primary to-accent py-16 text-white">
//         <div className="container mx-auto px-4 text-center">
//           <h1 className="text-4xl md:text-5xl font-bold mb-4">Shop Collection</h1>
//           <p className="text-lg opacity-90 max-w-2xl mx-auto">
//             Discover premium men's streetwear that defines your style
//           </p>
//         </div>
//       </section>

//       <div className="container mx-auto px-4 py-8">
//         <div className="flex flex-col lg:flex-row gap-8">
//           <div className="hidden lg:block w-64 flex-shrink-0">
//             <Card>
//               <CardContent className="p-6">
//                 <h2 className="text-xl font-semibold mb-4">Filters</h2>
//                 <FilterContent />
//               </CardContent>
//             </Card>
//           </div>

//           <div className="flex-1">
//             <div className="flex flex-col md:flex-row gap-4 mb-6">
//               <div className="flex-1">
//                 <div className="relative">
//                   <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
//                   <Input
//                     type="text"
//                     placeholder="Search products..."
//                     value={searchQuery}
//                     onChange={(e) => handleSearch(e.target.value)}
//                     className="pl-10"
//                   />
//                 </div>
//               </div>

//               <div className="flex gap-2">
//                 <Sheet>
//                   <SheetTrigger asChild>
//                     <Button variant="outline" className="lg:hidden">
//                       <SlidersHorizontal className="h-4 w-4 mr-2" />
//                       Filters
//                     </Button>
//                   </SheetTrigger>
//                   <SheetContent side="left">
//                     <SheetHeader>
//                       <SheetTitle>Filters</SheetTitle>
//                     </SheetHeader>
//                     <div className="mt-6">
//                       <FilterContent />
//                     </div>
//                   </SheetContent>
//                 </Sheet>

//                 <Select value={sortBy} onValueChange={setSortBy}>
//                   <SelectTrigger className="w-48">
//                     <SelectValue />
//                   </SelectTrigger>
//                   <SelectContent>
//                     {sortOptions.map((option) => (
//                       <SelectItem key={option.value} value={option.value}>
//                         {option.label}
//                       </SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>

//                 <div className="hidden md:flex rounded-md border">
//                   <Button
//                     variant={viewMode === 'grid' ? 'default' : 'ghost'}
//                     size="sm"
//                     onClick={() => setViewMode('grid')}
//                     className="rounded-r-none"
//                   >
//                     <Grid className="h-4 w-4" />
//                   </Button>
//                   <Button
//                     variant={viewMode === 'list' ? 'default' : 'ghost'}
//                     size="sm"
//                     onClick={() => setViewMode('list')}
//                     className="rounded-l-none"
//                   >
//                     <List className="h-4 w-4" />
//                   </Button>
//                 </div>
//               </div>
//             </div>

//             {(selectedCategory || selectedSize || searchQuery || priceRange[0] > 0 || priceRange[1] < 2000) && (
//               <div className="flex flex-wrap gap-2 mb-6">
//                 <span className="text-sm text-muted-foreground">Active filters:</span>
//                 {selectedCategory && selectedCategory !== 'All' && (
//                   <Badge variant="secondary" className="cursor-pointer" onClick={() => handleCategoryChange('')}>
//                     {selectedCategory} ×
//                   </Badge>
//                 )}
//                 {selectedSize && (
//                   <Badge variant="secondary" className="cursor-pointer" onClick={() => setSelectedSize('')}>
//                     Size: {selectedSize} ×
//                   </Badge>
//                 )}
//                 {searchQuery && (
//                   <Badge variant="secondary" className="cursor-pointer" onClick={() => handleSearch('')}>
//                     "{searchQuery}" ×
//                   </Badge>
//                 )}
//                 {(priceRange[0] > 0 || priceRange[1] < 2000) && (
//                   <Badge variant="secondary" className="cursor-pointer" onClick={() => setPriceRange([0, 2000])}>
//                     ₹{priceRange[0]} - ₹{priceRange[1]} ×
//                   </Badge>
//                 )}
//               </div>
//             )}

//             <div className="flex justify-between items-center mb-6">
//               <p className="text-muted-foreground">
//                 Showing {filteredAndSortedProducts.length} of {products.length} products
//               </p>
//             </div>

//             {filteredAndSortedProducts.length > 0 ? (
//               <div className={`grid gap-6 ${
//                 viewMode === 'grid' 
//                   ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
//                   : 'grid-cols-1'
//               }`}>
//                 {filteredAndSortedProducts.map((product) => (
//                   <ProductCard
//                     key={product.id}
//                     product={product}
//                     className={viewMode === 'list' ? 'flex-row' : ''}
//                   />
//                 ))}
//               </div>
//             ) : (
//               <div className="text-center py-12">
//                 <p className="text-muted-foreground text-lg">No products found matching your criteria.</p>
//                 <Button
//                   variant="outline"
//                   className="mt-4"
//                   onClick={clearFilters}
//                 >
//                   Clear Filters
//                 </Button>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default ShopPage
import { useState, useEffect, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, Grid, List, SlidersHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Slider } from '@/components/ui/slider'
import { Label } from '@/components/ui/label'
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import ProductCard from '@/components/ProductCard'
import { products, categories, sizes, sortOptions, filterProducts, sortProducts } from '@/data/products'
import { useStore } from '@/store/useStore'

const ShopPage = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  
  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    priceRange,
    setPriceRange,
    selectedSize,
    setSelectedSize,
    sortBy,
    setSortBy
  } = useStore()

  useEffect(() => {
    const categoryFromUrl = searchParams.get('category')
    const searchFromUrl = searchParams.get('search')
    
    if (categoryFromUrl && categoryFromUrl !== selectedCategory) {
      setSelectedCategory(categoryFromUrl)
    }
    if (searchFromUrl && searchFromUrl !== searchQuery) {
      setSearchQuery(searchFromUrl)
    }
  }, [searchParams, selectedCategory, searchQuery, setSelectedCategory, setSearchQuery])

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = filterProducts(products, {
      category: selectedCategory,
      priceRange,
      size: selectedSize,
      search: searchQuery
    })
    return sortProducts(filtered, sortBy)
  }, [selectedCategory, priceRange, selectedSize, searchQuery, sortBy])

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category)
    const newParams = new URLSearchParams(searchParams)
    if (category && category !== 'All') newParams.set('category', category)
    else newParams.delete('category')
    setSearchParams(newParams)
  }

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    const newParams = new URLSearchParams(searchParams)
    if (query) newParams.set('search', query)
    else newParams.delete('search')
    setSearchParams(newParams)
  }

  const clearFilters = () => {
    setSelectedCategory('')
    setSelectedSize('')
    setPriceRange([0, 2000])
    setSearchQuery('')
    setSearchParams({})
  }

  const FilterContent = () => (
    <div className="space-y-6">
      <div>
        <Label className="text-base font-semibold">Categories</Label>
        <div className="mt-3 space-y-2">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? 'default' : 'ghost'}
              className="w-full justify-start"
              onClick={() => handleCategoryChange(category)}
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      <div>
        <Label className="text-base font-semibold">
          Price Range: ₹{priceRange[0]} - ₹{priceRange[1]}
        </Label>
        <div className="mt-3">
          <Slider
            value={priceRange}
            onValueChange={(value) => setPriceRange(value as [number, number])}
            max={2000}
            min={0}
            step={100}
            className="w-full"
          />
        </div>
      </div>

      <div>
        <Label className="text-base font-semibold">Sizes</Label>
        <div className="mt-3 flex flex-wrap gap-2">
          <Button
            variant={selectedSize === '' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedSize('')}
          >
            All
          </Button>
          {sizes.map((size) => (
            <Button
              key={size}
              variant={selectedSize === size ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedSize(size)}
            >
              {size}
            </Button>
          ))}
        </div>
      </div>

      <Button
        variant="outline"
        className="w-full"
        onClick={clearFilters}
      >
        Clear All Filters
      </Button>
    </div>
  )

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-accent py-16 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Shop Collection</h1>
          <p className="text-lg opacity-90 max-w-2xl mx-auto">
            Discover premium men's streetwear that defines your style
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="hidden lg:block w-64 flex-shrink-0">
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold mb-4">Filters</h2>
                <FilterContent />
              </CardContent>
            </Card>
          </div>

          <div className="flex-1">
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => handleSearch(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" className="lg:hidden">
                      <SlidersHorizontal className="h-4 w-4 mr-2" />
                      Filters
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left">
                    <SheetHeader>
                      <SheetTitle>Filters</SheetTitle>
                    </SheetHeader>
                    <div className="mt-6">
                      <FilterContent />
                    </div>
                  </SheetContent>
                </Sheet>

                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {sortOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <div className="hidden md:flex rounded-md border">
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('grid')}
                    className="rounded-r-none"
                  >
                    <Grid className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('list')}
                    className="rounded-l-none"
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {(selectedCategory || selectedSize || searchQuery || priceRange[0] > 0 || priceRange[1] < 2000) && (
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="text-sm text-muted-foreground">Active filters:</span>
                {selectedCategory && selectedCategory !== 'All' && (
                  <Badge variant="secondary" className="cursor-pointer" onClick={() => handleCategoryChange('')}>
                    {selectedCategory} ×
                  </Badge>
                )}
                {selectedSize && (
                  <Badge variant="secondary" className="cursor-pointer" onClick={() => setSelectedSize('')}>
                    Size: {selectedSize} ×
                  </Badge>
                )}
                {searchQuery && (
                  <Badge variant="secondary" className="cursor-pointer" onClick={() => handleSearch('')}>
                    "{searchQuery}" ×
                  </Badge>
                )}
                {(priceRange[0] > 0 || priceRange[1] < 2000) && (
                  <Badge variant="secondary" className="cursor-pointer" onClick={() => setPriceRange([0, 2000])}>
                    ₹{priceRange[0]} - ₹{priceRange[1]} ×
                  </Badge>
                )}
              </div>
            )}

            <div className="flex justify-between items-center mb-6">
              <p className="text-muted-foreground">
                Showing {filteredAndSortedProducts.length} of {products.length} products
              </p>
            </div>

            {filteredAndSortedProducts.length > 0 ? (
              <div className={`grid gap-6 ${
                viewMode === 'grid' 
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                  : 'grid-cols-1'
              }`}>
                {filteredAndSortedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    className={viewMode === 'list' ? 'flex-row' : ''}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">No products found matching your criteria.</p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={clearFilters}
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ShopPage

