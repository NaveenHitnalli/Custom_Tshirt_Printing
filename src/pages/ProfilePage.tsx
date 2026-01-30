

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useStore, useWishlistStore } from '@/store/useStore'
import ProductCard from '@/components/ProductCard'
import { supabase } from '@/lib/supabase'

interface OrderItem {
  product_name: string
  size: string
  quantity: number
  unit_price: number
  total_price: number
}

interface Order {
  id: number
  order_number: string
  total_amount: number
  status: string
  created_at: string
  items: OrderItem[]
}

const ProfilePage = () => {
  const { user } = useStore()
  const { items: wishlistItems } = useWishlistStore()
  const [orders, setOrders] = useState<Order[]>([])

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user?.id) return

      // 1️⃣ Fetch orders for the logged-in user
      const { data: orderData, error: orderError } = await supabase
        .from('orders')
        .select('*, order_items(*)')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      if (orderError) {
        console.error('Failed to fetch orders:', orderError)
        return
      }

      // 2️⃣ Map orders
      if (orderData) {
        const mappedOrders: Order[] = orderData.map((o: any) => ({
          id: o.id,
          order_number: o.order_number,
          total_amount: o.total_amount,
          status: o.status,
          created_at: o.created_at,
          items: o.order_items || []
        }))
        setOrders(mappedOrders)
      }
    }

    fetchOrders()
  }, [user?.id])

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">My Profile</h1>
        
        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList>
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="orders">Orders</TabsTrigger>
            <TabsTrigger value="wishlist">Wishlist</TabsTrigger>
          </TabsList>

          <TabsContent value="profile">
            <Card>
              <CardHeader><CardTitle>Personal Information</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div><Label>Full Name</Label><Input defaultValue={user?.full_name || user?.username} /></div>
                  <div><Label>Email</Label><Input defaultValue={user?.email} /></div>
                </div>
                <Button>Update Profile</Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="orders">
            <div className="space-y-4">
              {orders.length === 0 && (
                <p className="text-muted-foreground text-center">No orders placed yet.</p>
              )}

              {orders.map(order => (
                <Card key={order.id}>
                  <CardContent className="p-6 flex flex-col md:flex-row justify-between items-start md:items-center">
                    <div>
                      <p className="font-semibold">Order #{order.order_number}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(order.created_at).toLocaleDateString()} • {order.items.length} items
                      </p>
                      <ul className="mt-2 space-y-1 text-sm">
                        {order.items.map((item, idx) => (
                          <li key={idx}>
                            {item.product_name} (Size: {item.size}) x{item.quantity} - ₹{item.total_price.toLocaleString()}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="text-right mt-4 md:mt-0">
                      <p className="font-semibold">₹{order.total_amount.toLocaleString()}</p>
                      <p className={`text-sm ${order.status === 'Delivered' ? 'text-green-600' : 'text-yellow-600'}`}>
                        {order.status}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="wishlist">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {wishlistItems.map(item => (
                <ProductCard key={item.id} product={item.product} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default ProfilePage
