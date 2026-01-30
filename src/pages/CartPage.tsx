


import { Link, Navigate } from 'react-router-dom'
import { Minus, Plus, Trash2, ArrowLeft, ShoppingBag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { useCartStore, useStore } from '@/store/useStore'
import { useState, useEffect } from 'react'
import { toast } from 'sonner'

const CartPage = () => {
  const { isAuthenticated, user } = useStore()
  const { items, removeItem, updateQuantity, getTotalPrice, clearCart } = useCartStore()
  const [selectedItems, setSelectedItems] = useState<string[]>([]) // store selected cart item IDs

  // Redirect if not authenticated
  if (!isAuthenticated) return <Navigate to="/signup" replace />

  const deliveryFee = getTotalPrice() > 999 ? 0 : 99
  const gstAmount = Math.round(getTotalPrice() * 0.18) // 18% GST
  const totalAmount = getTotalPrice() + deliveryFee + gstAmount

  const handleQuantityChange = (itemId: string, newQuantity: number) => {
    if (newQuantity < 1) {
      handleRemoveItem(itemId)
      return
    }
    updateQuantity(itemId, newQuantity)
  }

  const handleRemoveItem = (itemId: string) => {
    removeItem(itemId)
    setSelectedItems(prev => prev.filter(id => id !== itemId))
    toast.success('Item removed from cart')
  }

  const handleClearCart = () => {
    clearCart()
    setSelectedItems([])
    toast.success('Cart cleared')
  }

  const toggleSelectItem = (itemId: string) => {
    setSelectedItems(prev =>
      prev.includes(itemId) ? prev.filter(id => id !== itemId) : [...prev, itemId]
    )
  }

  const selectedTotalPrice = items
    .filter(item => selectedItems.includes(item.id))
    .reduce((acc, item) => acc + item.product.price_inr * item.quantity, 0)

  const selectedDeliveryFee = selectedTotalPrice > 999 ? 0 : 99
  const selectedGst = Math.round(selectedTotalPrice * 0.18)
  const selectedTotalAmount = selectedTotalPrice + selectedDeliveryFee + selectedGst

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center space-y-6 max-w-md mx-auto">
            <div className="flex justify-center">
              <ShoppingBag className="h-24 w-24 text-muted-foreground" />
            </div>
            <h1 className="text-2xl font-bold">Your cart is empty</h1>
            <p className="text-muted-foreground">
              Looks like you haven't added any items to your cart yet.
            </p>
            <Button asChild className="w-full">
              <Link to="/shop">Continue Shopping</Link>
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
          <Button variant="ghost" asChild>
            <Link to="/shop">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Continue Shopping
            </Link>
          </Button>
          <h1 className="text-2xl md:text-3xl font-bold">Shopping Cart ({items.length})</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Cart Items</h2>
              {items.length > 0 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleClearCart}
                  className="text-destructive hover:text-destructive"
                >
                  Clear Cart
                </Button>
              )}
            </div>

            {items.map(item => (
              <Card key={item.id}>
                <CardContent className="p-6 flex gap-4 items-center">
                  {/* Select Item */}
                  <input
                    type="checkbox"
                    checked={selectedItems.includes(item.id)}
                    onChange={() => toggleSelectItem(item.id)}
                    className="w-5 h-5"
                  />

                  {/* Product Image */}
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-32 h-32 object-cover rounded-lg"
                  />

                  {/* Product Info */}
                  <div className="flex-1 space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <Link
                          to={`/product/${item.product.id}`}
                          className="font-semibold hover:text-primary transition-colors"
                        >
                          {item.product.name}
                        </Link>
                        <p className="text-sm text-muted-foreground">Size: {item.size}</p>
                        <p className="text-sm text-muted-foreground">{item.product.category}</p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveItem(item.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>

                    {/* Price and Quantity */}
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="w-8 text-center font-medium">{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">
                          ₹{(item.product.price_inr * item.quantity).toLocaleString()}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          ₹{item.product.price_inr.toLocaleString()} each
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal ({selectedItems.length} items)</span>
                    <span>₹{selectedTotalPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>GST (18%)</span>
                    <span>₹{selectedGst.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>
                      Delivery Fee
                      {selectedDeliveryFee === 0 && (
                        <span className="text-green-600 text-sm ml-1">(Free)</span>
                      )}
                    </span>
                    <span>₹{selectedDeliveryFee.toLocaleString()}</span>
                  </div>
                </div>

                <Separator />

                <div className="flex justify-between font-semibold text-lg">
                  <span>Total</span>
                  <span>₹{selectedTotalAmount.toLocaleString()}</span>
                </div>

                <Button
                  asChild
                  className="w-full"
                  size="lg"
                  disabled={selectedItems.length === 0} // disable if no items selected
                >
                  <Link
                    to="/checkout"
                    state={{ selectedItems }} // pass selected items to checkout page
                  >
                    Proceed to Checkout
                  </Link>
                </Button>

                <div className="text-center">
                  <Button variant="outline" asChild className="w-full">
                    <Link to="/shop">Continue Shopping</Link>
                  </Button>
                </div>

                <div className="text-center pt-4 border-t">
                  <p className="text-xs text-muted-foreground">🔒 Secure checkout with Razorpay</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CartPage

