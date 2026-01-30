import { Link } from 'react-router-dom'
import { Heart, ShoppingCart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { useWishlistStore, useCartStore } from '@/store/useStore'
import { toast } from 'sonner'
import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

const WishlistPage = () => {
  const { items, removeItem, clearWishlist } = useWishlistStore()
  const { addItem: addToCart } = useCartStore()
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null)

  const handleRemoveFromWishlist = (productId: string) => {
    removeItem(productId)
    toast.success('Removed from wishlist')
  }

  const handleAddToCart = (productId: string, size?: string) => {
    const item = items.find(item => item.product_id === productId)
    if (!item) return

    if (!size && item.product.sizes.length > 1) {
      setSelectedProduct(productId)
      return
    }

    const sizeToUse = size || item.product.sizes[0]
    addToCart(item.product, sizeToUse)
    toast.success(`${item.product.name} added to cart!`)
    setSelectedProduct(null)
    setSelectedSize('')
  }

  const handleSizeSelect = (size: string) => {
    if (selectedProduct) {
      handleAddToCart(selectedProduct, size)
    }
  }

  const handleClearWishlist = () => {
    clearWishlist()
    toast.success('Wishlist cleared')
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center space-y-6 max-w-md mx-auto">
            <div className="flex justify-center">
              <Heart className="h-24 w-24 text-muted-foreground" />
            </div>
            <h1 className="text-2xl font-bold">Your wishlist is empty</h1>
            <p className="text-muted-foreground">
              Save your favorite items to your wishlist and shop them later.
            </p>
            <Button asChild className="w-full">
              <Link to="/shop">
                Browse Products
              </Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl md:text-3xl font-bold">
            My Wishlist ({items.length})
          </h1>
          {items.length > 0 && (
            <Button
              variant="outline"
              onClick={handleClearWishlist}
              className="text-destructive hover:text-destructive"
            >
              Clear All
            </Button>
          )}
        </div>

        {/* Wishlist Items */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {items.map((item) => (
            <Card key={item.id} className="product-card group">
              <div className="relative overflow-hidden">
                <Link to={`/product/${item.product.id}`} className="block">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>

                {/* Remove from Wishlist Button */}
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-3 right-3 bg-white/80 hover:bg-white text-red-500"
                  onClick={() => handleRemoveFromWishlist(item.product.id)}
                >
                  <Heart className="h-4 w-4 fill-current" />
                </Button>

                {/* Quick Add to Cart Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  {item.product.sizes.length === 1 ? (
                    <Button
                      className="btn-hero transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                      onClick={() => handleAddToCart(item.product.id)}
                    >
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      Add to Cart
                    </Button>
                  ) : (
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          className="btn-hero transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                          onClick={() => setSelectedProduct(item.product.id)}
                        >
                          <ShoppingCart className="h-4 w-4 mr-2" />
                          Add to Cart
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Select Size</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4">
                          <p className="text-sm text-muted-foreground">
                            Please select a size for {item.product.name}
                          </p>
                          <div className="grid grid-cols-5 gap-2">
                            {item.product.sizes.map((size) => (
                              <Button
                                key={size}
                                variant="outline"
                                className="h-12"
                                onClick={() => handleSizeSelect(size)}
                              >
                                {size}
                              </Button>
                            ))}
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  )}
                </div>
              </div>

              <CardContent className="p-4 space-y-2">
                <Link
                  to={`/product/${item.product.id}`}
                  className="block hover:text-primary transition-colors"
                >
                  <h3 className="font-medium line-clamp-2">{item.product.name}</h3>
                </Link>

                <p className="text-sm text-muted-foreground line-clamp-2">
                  {item.product.description}
                </p>

                <div className="flex items-center justify-between">
                  <span className="font-semibold text-lg">
                    ₹{item.product.price_inr.toLocaleString()}
                  </span>
                   {item.product.stock < 10 && item.product.stock > 0 && (
                    <span className="text-xs text-orange-600 font-medium">
                      Only {item.product.stock} left
                    </span>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-2 pt-2">
                  {item.product.sizes.length === 1 ? (
                    <Button
                      className="flex-1"
                      size="sm"
                      onClick={() => handleAddToCart(item.product.id)}
                    >
                      <ShoppingCart className="h-3 w-3 mr-1" />
                      Add to Cart
                    </Button>
                  ) : (
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          className="flex-1"
                          size="sm"
                          onClick={() => setSelectedProduct(item.product.id)}
                        >
                          <ShoppingCart className="h-3 w-3 mr-1" />
                          Add to Cart
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Select Size</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4">
                          <p className="text-sm text-muted-foreground">
                            Please select a size for {item.product.name}
                          </p>
                          <div className="grid grid-cols-5 gap-2">
                            {item.product.sizes.map((size) => (
                              <Button
                                key={size}
                                variant="outline"
                                className="h-12"
                                onClick={() => handleSizeSelect(size)}
                              >
                                {size}
                              </Button>
                            ))}
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  )}

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleRemoveFromWishlist(item.product.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    Remove
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Continue Shopping */}
        <div className="text-center mt-12">
          <Button asChild variant="outline" size="lg">
            <Link to="/shop">
              Continue Shopping
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}

export default WishlistPage