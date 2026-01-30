// import { useState } from 'react'
// import { Link } from 'react-router-dom'
// import { Heart, ShoppingCart, Star } from 'lucide-react'
// import { Button } from '@/components/ui/button'
// import { Badge } from '@/components/ui/badge'
// import { Product } from '@/lib/supabase'
// import { useCartStore, useWishlistStore } from '@/store/useStore'
// import { toast } from 'sonner'
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from '@/components/ui/dialog'

// interface ProductCardProps {
//   product: Product
//   className?: string
// }

// const ProductCard = ({ product, className = '' }: ProductCardProps) => {
//   const [selectedSize, setSelectedSize] = useState('')
//   const [isDialogOpen, setIsDialogOpen] = useState(false)
  
//   const { addItem: addToCart } = useCartStore()
//   const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlistStore()
  
//   const isWishlisted = isInWishlist(product.id)

//   const handleQuickAdd = () => {
//     if (!selectedSize) {
//       setIsDialogOpen(true)
//       return
//     }
    
//     addToCart(product, selectedSize)
//     toast.success(`${product.name} added to cart!`)
//     setSelectedSize('')
//     setIsDialogOpen(false)
//   }

//   const handleWishlistToggle = (e: React.MouseEvent) => {
//     e.preventDefault()
//     e.stopPropagation()
    
//     if (isWishlisted) {
//       removeFromWishlist(product.id)
//       toast.success('Removed from wishlist')
//     } else {
//       addToWishlist(product)
//       toast.success('Added to wishlist')
//     }
//   }

//   const handleSizeSelect = (size: string) => {
//     setSelectedSize(size)
//     addToCart(product, size)
//     toast.success(`${product.name} (${size}) added to cart!`)
//     setIsDialogOpen(false)
//   }

//   return (
//     <div className={`product-card group ${className}`}>
//       <div className="relative overflow-hidden">
//         {/* Product Image */}
//         <Link to={`/product/${product.id}`} className="block">
//           <img
//             src={product.images[0] || '/api/placeholder/300/400'}
//             alt={product.name}
//             className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
//           />
//         </Link>
        
//         {/* Badges */}
//         <div className="absolute top-3 left-3 space-y-1">
//           {product.is_new && (
//             <Badge className="badge-new">New</Badge>
//           )}
//           {product.is_featured && (
//             <Badge className="badge-sale">Featured</Badge>
//           )}
//         </div>

//         {/* Wishlist Button */}
//         <Button
//           variant="ghost"
//           size="icon"
//           className={`absolute top-3 right-3 bg-white/80 hover:bg-white transition-colors ${
//             isWishlisted ? 'text-red-500' : 'text-gray-600'
//           }`}
//           onClick={handleWishlistToggle}
//         >
//           <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`} />
//         </Button>

//         {/* Quick Add Overlay */}
//         <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
//           <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
//             <DialogTrigger asChild>
//               <Button 
//                 className="btn-hero transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
//                 onClick={(e) => {
//                   e.preventDefault()
//                   e.stopPropagation()
//                   handleQuickAdd()
//                 }}
//               >
//                 <ShoppingCart className="h-4 w-4 mr-2" />
//                 Quick Add
//               </Button>
//             </DialogTrigger>
//             <DialogContent>
//               <DialogHeader>
//                 <DialogTitle>Select Size</DialogTitle>
//               </DialogHeader>
//               <div className="space-y-4">
//                 <p className="text-sm text-muted-foreground">
//                   Please select a size for {product.name}
//                 </p>
//                 <div className="grid grid-cols-5 gap-2">
//                   {product.sizes.map((size) => (
//                     <Button
//                       key={size}
//                       variant="outline"
//                       className="h-12"
//                       onClick={() => handleSizeSelect(size)}
//                     >
//                       {size}
//                     </Button>
//                   ))}
//                 </div>
//               </div>
//             </DialogContent>
//           </Dialog>
//         </div>
//       </div>

//       {/* Product Info */}
//       <div className="p-4 space-y-2">
//         <Link 
//           to={`/product/${product.id}`}
//           className="block hover:text-primary transition-colors"
//         >
//           <h3 className="font-medium line-clamp-2">{product.name}</h3>
//         </Link>
        
//         <p className="text-sm text-muted-foreground line-clamp-2">
//           {product.description}
//         </p>

//         {/* Rating */}
//         {product.rating && (
//           <div className="flex items-center space-x-1">
//             <div className="flex">
//               {[...Array(5)].map((_, i) => (
//                 <Star
//                   key={i}
//                   className={`h-3 w-3 ${
//                     i < Math.floor(product.rating!)
//                       ? 'text-yellow-400 fill-current'
//                       : 'text-gray-300'
//                   }`}
//                 />
//               ))}
//             </div>
//             <span className="text-xs text-muted-foreground">
//               ({product.reviews_count || 0})
//             </span>
//           </div>
//         )}

//         {/* Price */}
//         <div className="flex items-center justify-between">
//           <span className="font-semibold text-lg">
//             ₹{product.price_inr.toLocaleString()}
//           </span>
//           {product.stock < 10 && product.stock > 0 && (
//             <span className="text-xs text-orange-600 font-medium">
//               Only {product.stock} left
//             </span>
//           )}
//         </div>

//         {/* Available Sizes */}
//         <div className="flex flex-wrap gap-1">
//           {product.sizes.slice(0, 3).map((size) => (
//             <Badge key={size} variant="outline" className="text-xs">
//               {size}
//             </Badge>
//           ))}
//           {product.sizes.length > 3 && (
//             <Badge variant="outline" className="text-xs">
//               +{product.sizes.length - 3}
//             </Badge>
//           )}
//         </div>
//       </div>
//     </div>
//   )
// }

// export default ProductCard



import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Heart, ShoppingCart, Star, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Product } from '@/lib/supabase'
import { useCartStore, useWishlistStore } from '@/store/useStore'
import { toast } from 'sonner'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

interface ProductCardProps {
  product: Product
  className?: string
}

const ProductCard = ({ product, className = '' }: ProductCardProps) => {
  const [selectedSize, setSelectedSize] = useState('')
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [buyMode, setBuyMode] = useState<'cart' | 'buy' | null>(null)
  const navigate = useNavigate()

  const { addItem: addToCart } = useCartStore()
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlistStore()

  const isWishlisted = isInWishlist(product.id)

  // Handle Quick Add
  const handleQuickAdd = () => {
    if (!selectedSize) {
      setBuyMode('cart')
      setIsDialogOpen(true)
      return
    }
    addToCart(product, selectedSize)
    toast.success(`${product.name} added to cart!`)
    setSelectedSize('')
    setIsDialogOpen(false)
  }

  // Handle Quick Buy
  const handleQuickBuy = () => {
    if (!selectedSize) {
      setBuyMode('buy')
      setIsDialogOpen(true)
      return
    }

    // Navigate to checkout with product info
    const selectedItems = [
      {
        id: product.id,
        name: product.name,
        price_inr: product.price_inr,
        size: selectedSize,
        quantity: 1,
        image: product.images[0],
      },
    ]
    navigate('/checkout', { state: { selectedItems } })
  }

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    if (isWishlisted) {
      removeFromWishlist(product.id)
      toast.success('Removed from wishlist')
    } else {
      addToWishlist(product)
      toast.success('Added to wishlist')
    }
  }

  const handleSizeSelect = (size: string) => {
    setSelectedSize(size)
    setIsDialogOpen(false)

    if (buyMode === 'cart') {
      addToCart(product, size)
      toast.success(`${product.name} (${size}) added to cart!`)
    } else if (buyMode === 'buy') {
      const selectedItems = [
        {
          id: product.id,
          name: product.name,
          price_inr: product.price_inr,
          size,
          quantity: 1,
          image: product.images[0],
        },
      ]
      navigate('/checkout', { state: { selectedItems } })
    }

    setBuyMode(null)
  }

  return (
    <div className={`product-card group ${className}`}>
      <div className="relative overflow-hidden">
        {/* Product Image */}
        <Link to={`/product/${product.id}`} className="block">
          <img
            src={product.images[0] || '/api/placeholder/300/400'}
            alt={product.name}
            className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 space-y-1">
          {product.is_new && <Badge className="badge-new">New</Badge>}
          {product.is_featured && <Badge className="badge-sale">Featured</Badge>}
        </div>

        {/* Wishlist Button */}
        <Button
          variant="ghost"
          size="icon"
          className={`absolute top-3 right-3 bg-white/80 hover:bg-white transition-colors ${
            isWishlisted ? 'text-red-500' : 'text-gray-600'
          }`}
          onClick={handleWishlistToggle}
        >
          <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </Button>

        {/* Overlay with Buttons */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center space-y-3">
          <div className="flex gap-3">
            {/* Quick Add */}
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button
                  className="btn-hero transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    handleQuickAdd()
                  }}
                >
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Quick Add
                </Button>
              </DialogTrigger>

              {/* Dialog for selecting size */}
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Select Size</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Please select a size for {product.name}
                  </p>
                  <div className="grid grid-cols-5 gap-2">
                    {product.sizes.map((size) => (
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

            {/* Quick Buy */}
            <Button
              className="btn-hero bg-emerald-600 hover:bg-emerald-700 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                handleQuickBuy()
              }}
            >
              <Zap className="h-4 w-4 mr-2" />
              Quick Buy
            </Button>
          </div>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4 space-y-2">
        <Link
          to={`/product/${product.id}`}
          className="block hover:text-primary transition-colors"
        >
          <h3 className="font-medium line-clamp-2">{product.name}</h3>
        </Link>

        <p className="text-sm text-muted-foreground line-clamp-2">
          {product.description}
        </p>

        {/* Rating */}
        {product.rating && (
          <div className="flex items-center space-x-1">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-3 w-3 ${
                    i < Math.floor(product.rating!)
                      ? 'text-yellow-400 fill-current'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-muted-foreground">
              ({product.reviews_count || 0})
            </span>
          </div>
        )}

        {/* Price */}
        <div className="flex items-center justify-between">
          <span className="font-semibold text-lg">
            ₹{product.price_inr.toLocaleString()}
          </span>
          {product.stock < 10 && product.stock > 0 && (
            <span className="text-xs text-orange-600 font-medium">
              Only {product.stock} left
            </span>
          )}
        </div>

        {/* Available Sizes */}
        <div className="flex flex-wrap gap-1">
          {product.sizes.slice(0, 3).map((size) => (
            <Badge key={size} variant="outline" className="text-xs">
              {size}
            </Badge>
          ))}
          {product.sizes.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{product.sizes.length - 3}
            </Badge>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProductCard
