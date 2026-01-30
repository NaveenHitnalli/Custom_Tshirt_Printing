



// // // import { useState, useEffect } from 'react'
// // // import { Navigate, useNavigate } from 'react-router-dom'
// // // import { Button } from '@/components/ui/button'
// // // import { Input } from '@/components/ui/input'
// // // import { Label } from '@/components/ui/label'
// // // import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
// // // import { Separator } from '@/components/ui/separator'
// // // import { useCartStore, useStore } from '@/store/useStore'
// // // import { toast } from 'sonner'
// // // import { supabase } from '@/lib/supabase'

// // // declare global {
// // //   interface Window {
// // //     Razorpay: any
// // //   }
// // // }


// // // interface FormData {
// // //   email: string
// // //   fullName: string
// // //   phone: string
// // //   address: string
// // //   city: string
// // //   state: string
// // //   pincode: string
// // // }

// // // const CheckoutPage = () => {
// // //   const { isAuthenticated } = useStore()
// // //   const navigate = useNavigate()
// // //   const [formData, setFormData] = useState<FormData>({
// // //     email: '',
// // //     fullName: '',
// // //     phone: '',
// // //     address: '',
// // //     city: '',
// // //     state: '',
// // //     pincode: ''
// // //   })
// // //   const [paymentMethod, setPaymentMethod] = useState<'cod' | 'online'>('online')
// // //   const [userId, setUserId] = useState<string | null>(null)
// // //   const { items, getTotalPrice, removeItem } = useCartStore()
// // //   const [selectedItems, setSelectedItems] = useState<typeof items>([])

// // //   if (!isAuthenticated) return <Navigate to="/signup" replace />

// // //   const selectedTotalPrice = selectedItems.reduce(
// // //     (acc, item) => acc + item.product.price_inr * item.quantity,
// // //     0
// // //   )

// // //   const deliveryFee = selectedTotalPrice > 999 ? 0 : 99
// // //   const gstAmount = Math.round(selectedTotalPrice * 0.18)
// // //   const totalAmount = selectedTotalPrice + deliveryFee + gstAmount

// // //   useEffect(() => {
// // //     const fetchUser = async () => {
// // //       const { data, error } = await supabase.auth.getUser()
// // //       if (error) {
// // //         toast.error('User not logged in')
// // //         return
// // //       }
// // //       if (data.user) {
// // //         setUserId(data.user.id)
// // //         setFormData(prev => ({
// // //           ...prev,
// // //           email: data.user.email || '',
// // //           fullName: (data.user.user_metadata as any)?.full_name || ''
// // //         }))
// // //       }
// // //     }
// // //     fetchUser()
// // //   }, [])

// // //   const saveOrder = async (paymentId: string, method: 'cod' | 'online') => {
// // //     if (!userId) {
// // //       toast.error('You must be logged in to place an order')
// // //       return
// // //     }
// // //     if (selectedItems.length === 0) {
// // //       toast.error('Please select at least one item to proceed')
// // //       return
// // //     }

// // //     try {
// // //       const orderNumber = `FF-${Date.now()}`
// // //       const shipping_address = {
// // //         full_name: formData.fullName,
// // //         email: formData.email,
// // //         phone: formData.phone,
// // //         address: formData.address,
// // //         city: formData.city,
// // //         state: formData.state,
// // //         pincode: formData.pincode
// // //       }

// // //       const { data: orderData, error: orderError } = await supabase
// // //         .from('orders')
// // //         .insert([{
// // //           user_id: userId,
// // //           order_number: orderNumber,
// // //           total_amount: totalAmount,
// // //           subtotal: selectedTotalPrice,
// // //           shipping_cost: deliveryFee,
// // //           tax_amount: gstAmount,
// // //           status: 'completed',
// // //           payment_id: paymentId,
// // //           payment_status: 'completed',
// // //           shipping_address
// // //         }])
// // //         .select()
// // //         .single()

// // //       if (orderError || !orderData?.id) throw orderError || new Error('Order insertion failed')

// // //       const orderId = orderData.id

// // //       const orderItems = selectedItems.map(item => ({
// // //         order_id: orderId,
// // //         product_name: item.product.name,
// // //         size: item.size || 'NA',
// // //         quantity: item.quantity,
// // //         unit_price: item.product.price_inr,
// // //         total_price: item.product.price_inr * item.quantity
// // //       }))

// // //       const { error: itemsError } = await supabase
// // //         .from('order_items')
// // //         .insert(orderItems)

// // //       if (itemsError) throw itemsError

// // //       toast.success('Order placed successfully!')

// // //       // Remove purchased items from cart
// // //       selectedItems.forEach(item => removeItem(item.id))
// // //       setSelectedItems([])

// // //       // Redirect to homepage after success
// // //       navigate('/', { replace: true })

// // //     } catch (err: any) {
// // //       console.error('Error saving order:', err)
// // //       toast.error('Failed to place order. Please try again.')
// // //     }
// // //   }

// // //   const handleSubmit = (e: React.FormEvent) => {
// // //     e.preventDefault()
// // //     if (!formData.fullName || !formData.email || !formData.phone || !formData.address || !formData.city || !formData.state || !formData.pincode) {
// // //       toast.error('Please fill in all required fields')
// // //       return
// // //     }
// // //     if (paymentMethod === 'cod') {
// // //       saveOrder('COD', 'cod')
// // //       return
// // //     }

// // //     const options = {
// // //       key: 'rzp_test_hSWeeEYZAg5Hj9',
// // //       amount: totalAmount * 100,
// // //       currency: 'INR',
// // //       name: 'Flex Fuel Clothing Company',
// // //       description: `Order for ${selectedItems.length} items`,
// // //       image: '/logo1.jpg',
// // //       handler: async (response: any) => {
// // //         await saveOrder(response.razorpay_payment_id, 'online')
// // //       },
// // //       prefill: { name: formData.fullName, email: formData.email, contact: formData.phone },
// // //       notes: { address: `${formData.address}, ${formData.city}, ${formData.state} - ${formData.pincode}` },
// // //       theme: { color: '#007BFF' },
// // //       modal: { ondismiss: () => toast.error('Payment cancelled') }
// // //     }

// // //     if (typeof window !== 'undefined' && window.Razorpay) new window.Razorpay(options).open()
// // //     else {
// // //       const script = document.createElement('script')
// // //       script.src = 'https://checkout.razorpay.com/v1/checkout.js'
// // //       script.onload = () => new window.Razorpay(options).open()
// // //       script.onerror = () => toast.error('Payment gateway failed to load.')
// // //       document.body.appendChild(script)
// // //     }
// // //   }

// // //   return (
// // //     <div className="min-h-screen bg-background">
// // //       <div className="container mx-auto px-4 py-8">
// // //         <h1 className="text-3xl font-bold mb-8">Checkout</h1>
// // //         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
// // //           <Card>
// // //             <CardHeader><CardTitle>Delivery Information</CardTitle></CardHeader>
// // //             <CardContent>
// // //               <form onSubmit={handleSubmit} className="space-y-4">
// // //                 <div className="grid grid-cols-2 gap-4">
// // //                   <div>
// // //                     <Label>Full Name</Label>
// // //                     <Input value={formData.fullName} onChange={e => setFormData(prev => ({ ...prev, fullName: e.target.value }))} required />
// // //                   </div>
// // //                   <div>
// // //                     <Label>Email</Label>
// // //                     <Input type="email" value={formData.email} onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))} required />
// // //                   </div>
// // //                 </div>
// // //                 <div>
// // //                   <Label>Phone</Label>
// // //                   <Input value={formData.phone} onChange={e => setFormData(prev => ({ ...prev, phone: e.target.value }))} required />
// // //                 </div>
// // //                 <div>
// // //                   <Label>Address</Label>
// // //                   <Input value={formData.address} onChange={e => setFormData(prev => ({ ...prev, address: e.target.value }))} required />
// // //                 </div>
// // //                 <div className="grid grid-cols-3 gap-4">
// // //                   <div>
// // //                     <Label>City</Label>
// // //                     <Input value={formData.city} onChange={e => setFormData(prev => ({ ...prev, city: e.target.value }))} required />
// // //                   </div>
// // //                   <div>
// // //                     <Label>State</Label>
// // //                     <Input value={formData.state} onChange={e => setFormData(prev => ({ ...prev, state: e.target.value }))} required />
// // //                   </div>
// // //                   <div>
// // //                     <Label>Pincode</Label>
// // //                     <Input value={formData.pincode} onChange={e => setFormData(prev => ({ ...prev, pincode: e.target.value }))} required />
// // //                   </div>
// // //                 </div>

// // //                 <div className="space-y-2 mt-4">
// // //                   <Label>Payment Method</Label>
// // //                   <div className="flex gap-4">
// // //                     <label className="flex items-center gap-2">
// // //                       <input type="radio" name="payment" value="online" checked={paymentMethod === 'online'} onChange={() => setPaymentMethod('online')} />
// // //                       Online Payment
// // //                     </label>
// // //                     <label className="flex items-center gap-2">
// // //                       <input type="radio" name="payment" value="cod" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} />
// // //                       Cash on Delivery
// // //                     </label>
// // //                   </div>
// // //                 </div>

// // //                 <Button type="submit" className="w-full btn-hero">
// // //                   {paymentMethod === 'cod' ? 'Place Order - COD' : `Pay Online - ₹${totalAmount.toLocaleString()}`}
// // //                 </Button>
// // //               </form>
// // //             </CardContent>
// // //           </Card>

// // //           <Card>
// // //             <CardHeader><CardTitle>Order Summary</CardTitle></CardHeader>
// // //             <CardContent className="space-y-4">
// // //               {items.map(item => (
// // //                 <div key={item.id} className="flex justify-between items-center">
// // //                   <label className="flex-1 flex items-center gap-2">
// // //                     <input
// // //                       type="checkbox"
// // //                       checked={selectedItems.includes(item)}
// // //                       onChange={e => {
// // //                         if (e.target.checked) setSelectedItems(prev => [...prev, item])
// // //                         else setSelectedItems(prev => prev.filter(i => i.id !== item.id))
// // //                       }}
// // //                     />
// // //                     <span>{item.product.name} (Size: {item.size}) x{item.quantity}</span>
// // //                   </label>
// // //                   <span>₹{(item.product.price_inr * item.quantity).toLocaleString()}</span>
// // //                 </div>
// // //               ))}

// // //               <Separator />
// // //               <div className="flex justify-between"><span>Subtotal</span><span>₹{selectedTotalPrice.toLocaleString()}</span></div>
// // //               <div className="flex justify-between"><span>GST (18%)</span><span>₹{gstAmount.toLocaleString()}</span></div>
// // //               <div className="flex justify-between"><span>Delivery</span><span>₹{deliveryFee.toLocaleString()}</span></div>
// // //               <Separator />
// // //               <div className="flex justify-between font-bold text-lg"><span>Total</span><span>₹{totalAmount.toLocaleString()}</span></div>
// // //             </CardContent>
// // //           </Card>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   )
// // // }

// // // export default CheckoutPage





// // import { useState, useEffect } from 'react'
// // import { Navigate, useNavigate, useLocation } from 'react-router-dom'
// // import { Button } from '@/components/ui/button'
// // import { Input } from '@/components/ui/input'
// // import { Label } from '@/components/ui/label'
// // import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
// // import { Separator } from '@/components/ui/separator'
// // import { useCartStore, useStore } from '@/store/useStore'
// // import { toast } from 'sonner'
// // import { supabase } from '@/lib/supabase'

// // declare global {
// //   interface Window {
// //     Razorpay: any
// //   }
// // }

// // // ✅ Define proper types
// // interface Product {
// //   id: string
// //   name: string
// //   price_inr: number
// //   images?: string[]
// // }

// // interface CartItem {
// //   id: string
// //   product: Product
// //   size?: string
// //   quantity: number
// // }

// // interface FormData {
// //   email: string
// //   fullName: string
// //   phone: string
// //   address: string
// //   city: string
// //   state: string
// //   pincode: string
// // }

// // const CheckoutPage = () => {
// //   const { isAuthenticated } = useStore()
// //   const navigate = useNavigate()
// //   const location = useLocation()
// //   const [userId, setUserId] = useState<string | null>(null)
// //   const { items, removeItem } = useCartStore()
// //   const [selectedItems, setSelectedItems] = useState<CartItem[]>([])
// //   const [paymentMethod, setPaymentMethod] = useState<'cod' | 'online'>('online')
// //   const [formData, setFormData] = useState<FormData>({
// //     email: '',
// //     fullName: '',
// //     phone: '',
// //     address: '',
// //     city: '',
// //     state: '',
// //     pincode: ''
// //   })

// //   // 🟢 Pre-fill if coming from Quick Buy or only 1 cart item
// //   useEffect(() => {
// //     const stateItems = (location.state as any)?.selectedItems
// //     if (stateItems && stateItems.length > 0) {
// //       setSelectedItems(
// //         stateItems.map((i: any) => ({
// //           id: i.id || crypto.randomUUID(),
// //           product: {
// //             id: i.id || crypto.randomUUID(),
// //             name: i.name,
// //             price_inr: i.price_inr,
// //             images: [i.image]
// //           },
// //           size: i.size,
// //           quantity: i.quantity || 1
// //         }))
// //       )
// //     } else {
// //       setSelectedItems(items)
// //     }
// //   }, [items, location.state])

// //   if (!isAuthenticated) return <Navigate to="/signup" replace />

// //   const subtotal = selectedItems.reduce(
// //     (acc, item) => acc + (item.product.price_inr || 0) * (item.quantity || 1),
// //     0
// //   )
// //   const deliveryFee = subtotal > 999 ? 0 : 99
// //   const gstAmount = Math.round(subtotal * 0.18)
// //   const totalAmount = subtotal + deliveryFee + gstAmount

// //   // 🟢 Fetch user details
// //   useEffect(() => {
// //     const fetchUser = async () => {
// //       const { data, error } = await supabase.auth.getUser()
// //       if (error || !data.user) {
// //         toast.error('User not logged in')
// //         return
// //       }
// //       setUserId(data.user.id)
// //       setFormData(prev => ({
// //         ...prev,
// //         email: data.user.email || '',
// //         fullName: (data.user.user_metadata as any)?.full_name || ''
// //       }))
// //     }
// //     fetchUser()
// //   }, [])

// //   // 🧩 SAVE ORDER FUNCTION
// //   const saveOrder = async (paymentId: string, method: 'cod' | 'online') => {
// //     if (!userId) return toast.error('You must be logged in')
// //     if (selectedItems.length === 0) return toast.error('No items selected')

// //     try {
// //       const orderNumber = `FF-${Date.now()}`
// //       const shipping_address = { ...formData }

// //       // 🟢 Insert into orders
// //       const { data: orderData, error: orderError } = await supabase
// //         .from('orders')
// //         .insert([
// //           {
// //             user_id: userId,
// //             order_number: orderNumber,
// //             subtotal,
// //             tax_amount: gstAmount,
// //             shipping_cost: deliveryFee,
// //             total_amount: totalAmount,
// //             payment_id: paymentId,
// //             payment_status: method === 'cod' ? 'pending' : 'completed',
// //             status: method === 'cod' ? 'pending' : 'completed',
// //             shipping_address
// //           }
// //         ])
// //         .select()
// //         .single()

// //       if (orderError || !orderData?.id)
// //         throw orderError || new Error('Order creation failed')

// //       const orderId = orderData.id

// //       // 🟢 Insert into order_items
// //       const orderItems = selectedItems.map(item => ({
// //         order_id: orderId,
// //         product_id: item.product.id,
// //         product_name: item.product.name,
// //         size: item.size || 'NA',
// //         quantity: item.quantity,
// //         unit_price: item.product.price_inr,
// //         total_price: item.product.price_inr * item.quantity
// //       }))

// //       const { error: itemsError } = await supabase.from('order_items').insert(orderItems)
// //       if (itemsError) {
// //         console.error('🛑 Order Items Insert Error:', itemsError)
// //         throw itemsError
// //       }

// //       toast.success('Order placed successfully!')
// //       selectedItems.forEach(item => removeItem(item.id))
// //       setSelectedItems([])
// //       navigate('/', { replace: true })
// //     } catch (err) {
// //       console.error('❌ Order Error:', err)
// //       toast.error('Failed to place order. Please try again.')
// //     }
// //   }

// //   // 🧩 Handle Payment / COD
// //   const handleSubmit = (e: React.FormEvent) => {
// //     e.preventDefault()
// //     const { fullName, email, phone, address, city, state, pincode } = formData
// //     if (!fullName || !email || !phone || !address || !city || !state || !pincode)
// //       return toast.error('Please fill all required fields')

// //     if (paymentMethod === 'cod') {
// //       saveOrder('COD', 'cod')
// //       return
// //     }

// //     const options = {
// //       key: 'rzp_test_hSWeeEYZAg5Hj9',
// //       amount: totalAmount * 100,
// //       currency: 'INR',
// //       name: 'Flex Fuel Clothing Company',
// //       description: `Order for ${selectedItems.length} items`,
// //       image: '/logo1.jpg',
// //       handler: async (response: any) => {
// //         await saveOrder(response.razorpay_payment_id, 'online')
// //       },
// //       prefill: {
// //         name: formData.fullName,
// //         email: formData.email,
// //         contact: formData.phone
// //       },
// //       notes: {
// //         address: `${formData.address}, ${formData.city}, ${formData.state} - ${formData.pincode}`
// //       },
// //       theme: { color: '#007BFF' },
// //       modal: { ondismiss: () => toast.error('Payment cancelled') }
// //     }

// //     if (typeof window !== 'undefined' && window.Razorpay)
// //       new window.Razorpay(options).open()
// //     else {
// //       const script = document.createElement('script')
// //       script.src = 'https://checkout.razorpay.com/v1/checkout.js'
// //       script.onload = () => new window.Razorpay(options).open()
// //       script.onerror = () => toast.error('Payment gateway failed to load')
// //       document.body.appendChild(script)
// //     }
// //   }

// //   return (
// //     <div className="min-h-screen bg-background">
// //       <div className="container mx-auto px-4 py-8">
// //         <h1 className="text-3xl font-bold mb-8">Checkout</h1>

// //         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
// //           {/* Delivery Info */}
// //           <Card>
// //             <CardHeader><CardTitle>Delivery Information</CardTitle></CardHeader>
// //             <CardContent>
// //               <form onSubmit={handleSubmit} className="space-y-4">
// //                 <div className="grid grid-cols-2 gap-4">
// //                   <div>
// //                     <Label>Full Name</Label>
// //                     <Input value={formData.fullName} onChange={e => setFormData({ ...formData, fullName: e.target.value })} required />
// //                   </div>
// //                   <div>
// //                     <Label>Email</Label>
// //                     <Input type="email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} required />
// //                   </div>
// //                 </div>
// //                 <div>
// //                   <Label>Phone</Label>
// //                   <Input value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} required />
// //                 </div>
// //                 <div>
// //                   <Label>Address</Label>
// //                   <Input value={formData.address} onChange={e => setFormData({ ...formData, address: e.target.value })} required />
// //                 </div>
// //                 <div className="grid grid-cols-3 gap-4">
// //                   <div>
// //                     <Label>City</Label>
// //                     <Input value={formData.city} onChange={e => setFormData({ ...formData, city: e.target.value })} required />
// //                   </div>
// //                   <div>
// //                     <Label>State</Label>
// //                     <Input value={formData.state} onChange={e => setFormData({ ...formData, state: e.target.value })} required />
// //                   </div>
// //                   <div>
// //                     <Label>Pincode</Label>
// //                     <Input value={formData.pincode} onChange={e => setFormData({ ...formData, pincode: e.target.value })} required />
// //                   </div>
// //                 </div>

// //                 <div className="space-y-2 mt-4">
// //                   <Label>Payment Method</Label>
// //                   <div className="flex gap-4">
// //                     <label className="flex items-center gap-2">
// //                       <input type="radio" name="payment" value="online" checked={paymentMethod === 'online'} onChange={() => setPaymentMethod('online')} />
// //                       Online Payment
// //                     </label>
// //                     <label className="flex items-center gap-2">
// //                       <input type="radio" name="payment" value="cod" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} />
// //                       Cash on Delivery
// //                     </label>
// //                   </div>
// //                 </div>

// //                 <Button type="submit" className="w-full btn-hero">
// //                   {paymentMethod === 'cod'
// //                     ? 'Place Order - COD'
// //                     : `Pay Online - ₹${totalAmount.toLocaleString()}`}
// //                 </Button>
// //               </form>
// //             </CardContent>
// //           </Card>

// //           {/* Order Summary */}
// //           <Card>
// //             <CardHeader><CardTitle>Order Summary</CardTitle></CardHeader>
// //             <CardContent className="space-y-4">
// //               {items.map(item => (
// //                 <div key={item.id} className="flex justify-between items-center">
// //                   <label className="flex-1 flex items-center gap-2">
// //                     <input
// //                       type="checkbox"
// //                       checked={selectedItems.some(i => i.id === item.id)}
// //                       onChange={e => {
// //                         if (e.target.checked)
// //                           setSelectedItems(prev => [...prev, item])
// //                         else
// //                           setSelectedItems(prev => prev.filter(i => i.id !== item.id))
// //                       }}
// //                     />
// //                     <span>
// //                       {item.product.name} (Size: {item.size}) ×{item.quantity}
// //                     </span>
// //                   </label>
// //                   <span>₹{(item.product.price_inr * item.quantity).toLocaleString()}</span>
// //                 </div>
// //               ))}

// //               <Separator />
// //               <div className="flex justify-between"><span>Subtotal</span><span>₹{subtotal.toLocaleString()}</span></div>
// //               <div className="flex justify-between"><span>GST (18%)</span><span>₹{gstAmount.toLocaleString()}</span></div>
// //               <div className="flex justify-between"><span>Delivery</span><span>₹{deliveryFee.toLocaleString()}</span></div>
// //               <Separator />
// //               <div className="flex justify-between font-bold text-lg">
// //                 <span>Total</span><span>₹{totalAmount.toLocaleString()}</span>
// //               </div>
// //             </CardContent>
// //           </Card>
// //         </div>
// //       </div>
// //     </div>
// //   )
// // }

// // export default CheckoutPage





// import { useState, useEffect } from 'react'
// import { Navigate, useNavigate, useLocation } from 'react-router-dom'
// import { Button } from '@/components/ui/button'
// import { Input } from '@/components/ui/input'
// import { Label } from '@/components/ui/label'
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
// import { Separator } from '@/components/ui/separator'
// import { useCartStore, useStore } from '@/store/useStore'
// import { toast } from 'sonner'
// import { supabase } from '@/lib/supabase'

// declare global {
//   interface Window {
//     Razorpay: any
//   }
// }

// interface Product {
//   id: string
//   name: string
//   price_inr: number
//   images?: string[]
// }

// interface CartItem {
//   id: string
//   product: Product
//   size?: string
//   quantity: number
// }

// interface FormData {
//   email: string
//   fullName: string
//   phone: string
//   address: string
//   city: string
//   state: string
//   pincode: string
// }

// /** small helper to check if a string is UUID (v1-5) */
// const isUUID = (s?: string) =>
//   typeof s === 'string' &&
//   /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(s || '')

// const CheckoutPage = () => {
//   const { isAuthenticated } = useStore()
//   const navigate = useNavigate()
//   const location = useLocation()
//   const [userId, setUserId] = useState<string | null>(null)
//   const { items, removeItem } = useCartStore()
//   const [selectedItems, setSelectedItems] = useState<CartItem[]>([])
//   const [paymentMethod, setPaymentMethod] = useState<'cod' | 'online'>('online')
//   const [formData, setFormData] = useState<FormData>({
//     email: '',
//     fullName: '',
//     phone: '',
//     address: '',
//     city: '',
//     state: '',
//     pincode: ''
//   })

//   // If coming from Quick Buy, a `selectedItems` array may be passed in location.state
//   useEffect(() => {
//     const stateItems = (location.state as any)?.selectedItems
//     if (stateItems && Array.isArray(stateItems) && stateItems.length > 0) {
//       // Map quick-buy payload → CartItem shape
//       setSelectedItems(
//         stateItems.map((i: any) => ({
//           id: i.id || crypto.randomUUID(),
//           product: {
//             id: i.id || crypto.randomUUID(),
//             name: i.name || i.title || 'Product',
//             price_inr: Number(i.price_inr ?? i.price ?? 0),
//             images: i.images || (i.image ? [i.image] : [])
//           },
//           size: i.size,
//           quantity: Number(i.quantity ?? 1)
//         }))
//       )
//     } else {
//       // default: don't auto-select cart items — user must choose via checkboxes
//       setSelectedItems([])
//     }
//   }, [location.state])

//   if (!isAuthenticated) return <Navigate to="/signup" replace />

//   const subtotal = selectedItems.reduce(
//     (acc, it) => acc + (Number(it.product.price_inr) || 0) * (it.quantity || 1),
//     0
//   )
//   const deliveryFee = subtotal > 999 ? 0 : 99
//   const gstAmount = Math.round(subtotal * 0.18)
//   const totalAmount = subtotal + deliveryFee + gstAmount

//   // prefill user info if logged in
//   useEffect(() => {
//     const fetchUser = async () => {
//       const { data, error } = await supabase.auth.getUser()
//       if (error || !data.user) {
//         // user may be authenticated in your zustand store but supabase session missing — handle gracefully
//         console.warn('Supabase getUser error or no user', error)
//         return
//       }
//       setUserId(data.user.id)
//       setFormData(prev => ({
//         ...prev,
//         email: data.user.email ?? '',
//         fullName: (data.user.user_metadata as any)?.full_name ?? prev.fullName
//       }))
//     }
//     fetchUser()
//   }, [])

//   // Save order: handles both quick buy and cart-selected items
//   const saveOrder = async (paymentId: string, method: 'cod' | 'online') => {
//     if (!userId) {
//       toast.error('You must be logged in to place an order')
//       return
//     }

//     // determine which items to order:
//     // if selectedItems (quick-buy or previously selected) is non-empty use it,
//     // otherwise fall back to items selected from the cart UI (which we'll pass in as selectedItems by clicking checkboxes)
//     const itemsToOrder = selectedItems.length > 0 ? selectedItems : []

//     if (itemsToOrder.length === 0) {
//       toast.error('Please select at least one item to order.')
//       return
//     }

//     try {
//       const orderNumber = `FF-${Date.now()}`
//       const shipping_address = { ...formData }

//       const orderPayload = {
//         user_id: userId,
//         order_number: orderNumber,
//         subtotal,
//         tax_amount: gstAmount,
//         shipping_cost: deliveryFee,
//         total_amount: totalAmount,
//         payment_id: paymentId,
//         payment_status: method === 'cod' ? 'pending' : 'completed',
//         status: method === 'cod' ? 'pending' : 'completed',
//         shipping_address
//       }

//       console.debug('Creating order with payload:', orderPayload)
//       const { data: orderData, error: orderError } = await supabase
//         .from('orders')
//         .insert([orderPayload])
//         .select()
//         .single()

//       if (orderError) {
//         console.error('Order insert error:', orderError)
//         throw orderError
//       }
//       if (!orderData?.id) throw new Error('Order insert returned no id')

//       const orderId = orderData.id

//       // prepare order_items payload
//       const orderItemsPayload = itemsToOrder.map(it => {
//         // product_id column is UUID in your DB — only pass it if it's a UUID; else pass null
//         const pid = isUUID(it.product.id) ? it.product.id : null
//         const unitPrice = Number(Number(it.product.price_inr ?? 0).toFixed(2))
//         const totalPrice = Number((unitPrice * (it.quantity || 1)).toFixed(2))
//         return {
//           order_id: orderId,
//           product_id: pid,
//           product_name: it.product.name,
//           size: it.size ?? 'NA',
//           quantity: it.quantity ?? 1,
//           unit_price: unitPrice,
//           total_price: totalPrice
//         }
//       })

//       console.debug('Inserting order_items:', orderItemsPayload)
//       const { error: itemsError } = await supabase.from('order_items').insert(orderItemsPayload)
//       if (itemsError) {
//         console.error('Order items insert error:', itemsError)
//         throw itemsError
//       }

//       toast.success('Order placed successfully!')

//       // remove ordered items from cart (if they exist in cart)
//       itemsToOrder.forEach(it => {
//         try {
//           removeItem(it.id)
//         } catch (e) {
//           // ignore if item wasn't in cart
//         }
//       })

//       setSelectedItems([])
//       navigate('/', { replace: true })
//     } catch (err: any) {
//       console.error('Failed to place order:', err)
//       // If supabase error object has more detail, show it (helpful while debugging)
//       if (err?.message) toast.error(err.message)
//       else toast.error('Failed to place order. Please try again.')
//     }
//   }

//   // handle form submit (COD or online)
//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault()
//     const { fullName, email, phone, address, city, state, pincode } = formData
//     if (!fullName || !email || !phone || !address || !city || !state || !pincode) {
//       toast.error('Please fill all required fields')
//       return
//     }

//     // if nothing selected and not quick-buy, prompt user
//     const itemsToOrder = selectedItems.length > 0 ? selectedItems : []
//     if (itemsToOrder.length === 0) {
//       toast.error('Please select at least one item to order.')
//       return
//     }

//     if (paymentMethod === 'cod') {
//       saveOrder('COD', 'cod')
//       return
//     }

//     const options = {
//       key: 'rzp_test_hSWeeEYZAg5Hj9',
//       amount: Math.round(totalAmount * 100),
//       currency: 'INR',
//       name: 'Flex Fuel Clothing Company',
//       description: `Order for ${itemsToOrder.length} items`,
//       image: '/logo1.jpg',
//       handler: async (response: any) => {
//         await saveOrder(response.razorpay_payment_id, 'online')
//       },
//       prefill: {
//         name: formData.fullName,
//         email: formData.email,
//         contact: formData.phone
//       },
//       notes: {
//         address: `${formData.address}, ${formData.city}, ${formData.state} - ${formData.pincode}`
//       },
//       theme: { color: '#007BFF' },
//       modal: { ondismiss: () => toast.error('Payment cancelled') }
//     }

//     if (typeof window !== 'undefined' && window.Razorpay) new window.Razorpay(options).open()
//     else {
//       const script = document.createElement('script')
//       script.src = 'https://checkout.razorpay.com/v1/checkout.js'
//       script.onload = () => new window.Razorpay(options).open()
//       script.onerror = () => toast.error('Payment gateway failed to load')
//       document.body.appendChild(script)
//     }
//   }

//   return (
//     <div className="min-h-screen bg-background">
//       <div className="container mx-auto px-4 py-8">
//         <h1 className="text-3xl font-bold mb-8">Checkout</h1>

//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//           {/* Delivery Info */}
//           <Card>
//             <CardHeader>
//               <CardTitle>Delivery Information</CardTitle>
//             </CardHeader>
//             <CardContent>
//               <form onSubmit={handleSubmit} className="space-y-4">
//                 <div className="grid grid-cols-2 gap-4">
//                   <div>
//                     <Label>Full Name</Label>
//                     <Input
//                       value={formData.fullName}
//                       onChange={e => setFormData({ ...formData, fullName: e.target.value })}
//                       required
//                     />
//                   </div>
//                   <div>
//                     <Label>Email</Label>
//                     <Input
//                       type="email"
//                       value={formData.email}
//                       onChange={e => setFormData({ ...formData, email: e.target.value })}
//                       required
//                     />
//                   </div>
//                 </div>
//                 <div>
//                   <Label>Phone</Label>
//                   <Input
//                     value={formData.phone}
//                     onChange={e => setFormData({ ...formData, phone: e.target.value })}
//                     required
//                   />
//                 </div>
//                 <div>
//                   <Label>Address</Label>
//                   <Input
//                     value={formData.address}
//                     onChange={e => setFormData({ ...formData, address: e.target.value })}
//                     required
//                   />
//                 </div>
//                 <div className="grid grid-cols-3 gap-4">
//                   <div>
//                     <Label>City</Label>
//                     <Input
//                       value={formData.city}
//                       onChange={e => setFormData({ ...formData, city: e.target.value })}
//                       required
//                     />
//                   </div>
//                   <div>
//                     <Label>State</Label>
//                     <Input
//                       value={formData.state}
//                       onChange={e => setFormData({ ...formData, state: e.target.value })}
//                       required
//                     />
//                   </div>
//                   <div>
//                     <Label>Pincode</Label>
//                     <Input
//                       value={formData.pincode}
//                       onChange={e => setFormData({ ...formData, pincode: e.target.value })}
//                       required
//                     />
//                   </div>
//                 </div>

//                 <div className="space-y-2 mt-4">
//                   <Label>Payment Method</Label>
//                   <div className="flex gap-4">
//                     <label className="flex items-center gap-2">
//                       <input
//                         type="radio"
//                         name="payment"
//                         value="online"
//                         checked={paymentMethod === 'online'}
//                         onChange={() => setPaymentMethod('online')}
//                       />
//                       Online Payment
//                     </label>
//                     <label className="flex items-center gap-2">
//                       <input
//                         type="radio"
//                         name="payment"
//                         value="cod"
//                         checked={paymentMethod === 'cod'}
//                         onChange={() => setPaymentMethod('cod')}
//                       />
//                       Cash on Delivery
//                     </label>
//                   </div>
//                 </div>

//                 <Button type="submit" className="w-full btn-hero">
//                   {paymentMethod === 'cod' ? 'Place Order - COD' : `Pay Online - ₹${totalAmount.toLocaleString()}`}
//                 </Button>
//               </form>
//             </CardContent>
//           </Card>

//           {/* Order Summary */}
//           <Card>
//             <CardHeader>
//               <CardTitle>Order Summary</CardTitle>
//             </CardHeader>
//             <CardContent className="space-y-4">
//               {items.map(item => (
//                 <div key={item.id} className="flex justify-between items-center">
//                   <label className="flex-1 flex items-center gap-2">
//                     <input
//                       type="checkbox"
//                       checked={selectedItems.some(i => i.id === item.id)}
//                       onChange={e => {
//                         if (e.target.checked) setSelectedItems(prev => [...prev, item])
//                         else setSelectedItems(prev => prev.filter(i => i.id !== item.id))
//                       }}
//                     />
//                     <span>
//                       {item.product.name} (Size: {item.size}) ×{item.quantity}
//                     </span>
//                   </label>
//                   <span>₹{(item.product.price_inr * item.quantity).toLocaleString()}</span>
//                 </div>
//               ))}

//               <Separator />
//               <div className="flex justify-between"><span>Subtotal</span><span>₹{subtotal.toLocaleString()}</span></div>
//               <div className="flex justify-between"><span>GST (18%)</span><span>₹{gstAmount.toLocaleString()}</span></div>
//               <div className="flex justify-between"><span>Delivery</span><span>₹{deliveryFee.toLocaleString()}</span></div>
//               <Separator />
//               <div className="flex justify-between font-bold text-lg">
//                 <span>Total</span><span>₹{totalAmount.toLocaleString()}</span>
//               </div>
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default CheckoutPage



import { useState, useEffect } from 'react'
import { Navigate, useNavigate, useLocation } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { useCartStore, useStore } from '@/store/useStore'
import { toast } from 'sonner'
import { supabase } from '@/lib/supabase'

declare global {
  interface Window {
    Razorpay: any
  }
}

interface Product {
  id: string
  name: string
  price_inr: number
  images?: string[]
}

interface CartItem {
  id: string
  product: Product
  size?: string
  quantity: number
}

interface FormData {
  email: string
  fullName: string
  phone: string
  address: string
  city: string
  state: string
  pincode: string
}

const isUUID = (s?: string) =>
  typeof s === 'string' &&
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(s || '')

const CheckoutPage = () => {
  const { isAuthenticated } = useStore()
  const navigate = useNavigate()
  const location = useLocation()
  const { items, removeItem } = useCartStore()

  const [userId, setUserId] = useState<string | null>(null)
  const [selectedItems, setSelectedItems] = useState<CartItem[]>([])
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'online'>('online')
  const [formData, setFormData] = useState<FormData>({
    email: '',
    fullName: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: ''
  })

  // load quick-buy items if present
  useEffect(() => {
    const stateItems = (location.state as any)?.selectedItems
    if (Array.isArray(stateItems) && stateItems.length > 0) {
      setSelectedItems(
        stateItems.map((i: any) => ({
          id: i.id || crypto.randomUUID(),
          product: {
            id: i.id || crypto.randomUUID(),
            name: i.name || i.title || 'Product',
            price_inr: Number(i.price_inr ?? i.price ?? 0),
            images: i.images || (i.image ? [i.image] : [])
          },
          size: i.size,
          quantity: Number(i.quantity ?? 1)
        }))
      )
    }
  }, [location.state])

  if (!isAuthenticated) return <Navigate to="/signup" replace />

  const subtotal = selectedItems.reduce(
    (acc, it) => acc + (Number(it.product.price_inr) || 0) * (it.quantity || 1),
    0
  )
  const deliveryFee = subtotal > 999 ? 0 : 99
  const gstAmount = Math.round(subtotal * 0.18)
  const totalAmount = subtotal + deliveryFee + gstAmount

  useEffect(() => {
    const fetchUser = async () => {
      const { data, error } = await supabase.auth.getUser()
      if (error || !data.user) return
      setUserId(data.user.id)
      setFormData(prev => ({
        ...prev,
        email: data.user.email ?? '',
        fullName: (data.user.user_metadata as any)?.full_name ?? prev.fullName
      }))
    }
    fetchUser()
  }, [])

  const saveOrder = async (paymentId: string, method: 'cod' | 'online') => {
    if (!userId) {
      toast.error('You must be logged in to place an order')
      return
    }

    let itemsToOrder = selectedItems.length > 0 ? selectedItems : []
    if (itemsToOrder.length === 0) {
      toast.error('Please select at least one item to order.')
      return
    }

    // ✅ Deduplicate items (same product + same size)
    const uniqueItemsMap = new Map<string, CartItem>()
    for (const it of itemsToOrder) {
      const key = `${it.product.id}-${it.size || 'NA'}`
      if (uniqueItemsMap.has(key)) {
        const existing = uniqueItemsMap.get(key)!
        uniqueItemsMap.set(key, {
          ...existing,
          quantity: existing.quantity + it.quantity
        })
      } else {
        uniqueItemsMap.set(key, it)
      }
    }
    itemsToOrder = Array.from(uniqueItemsMap.values())

    try {
      const orderNumber = `FF-${Date.now()}`
      const shipping_address = { ...formData }

      const orderPayload = {
        user_id: userId,
        order_number: orderNumber,
        subtotal,
        tax_amount: gstAmount,
        shipping_cost: deliveryFee,
        total_amount: totalAmount,
        payment_id: paymentId,
        payment_status: method === 'cod' ? 'pending' : 'completed',
        status: method === 'cod' ? 'pending' : 'completed',
        shipping_address
      }

      const { data: orderData, error: orderError } = await supabase
        .from('orders')
        .insert([orderPayload])
        .select()
        .single()

      if (orderError || !orderData?.id) throw orderError || new Error('Order creation failed')
      const orderId = orderData.id

      // ✅ Deduplicated payload for order_items
      const orderItemsPayload = itemsToOrder.map(it => {
        const pid = isUUID(it.product.id) ? it.product.id : null
        const unitPrice = Number(Number(it.product.price_inr ?? 0).toFixed(2))
        const totalPrice = Number((unitPrice * (it.quantity || 1)).toFixed(2))
        return {
          order_id: orderId,
          product_id: pid,
          product_name: it.product.name,
          size: it.size ?? 'NA',
          quantity: it.quantity ?? 1,
          unit_price: unitPrice,
          total_price: totalPrice
        }
      })

      const { error: itemsError } = await supabase.from('order_items').insert(orderItemsPayload)
      if (itemsError) throw itemsError

      toast.success('Order placed successfully!')

      // remove only ordered items from cart
      itemsToOrder.forEach(it => {
        try {
          removeItem(it.id)
        } catch {}
      })

      setSelectedItems([])
      navigate('/', { replace: true })
    } catch (err: any) {
      console.error('Order placement failed:', err)
      toast.error(err?.message || 'Failed to place order. Please try again.')
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const { fullName, email, phone, address, city, state, pincode } = formData
    if (!fullName || !email || !phone || !address || !city || !state || !pincode) {
      toast.error('Please fill all required fields')
      return
    }

    const itemsToOrder = selectedItems.length > 0 ? selectedItems : []
    if (itemsToOrder.length === 0) {
      toast.error('Please select at least one item to order.')
      return
    }

    if (paymentMethod === 'cod') {
      saveOrder('COD', 'cod')
      return
    }

    const options = {
      key: 'rzp_test_hSWeeEYZAg5Hj9',
      amount: Math.round(totalAmount * 100),
      currency: 'INR',
      name: 'Flex Fuel Clothing Company',
      description: `Order for ${itemsToOrder.length} items`,
      image: '/logo1.jpg',
      handler: async (response: any) => await saveOrder(response.razorpay_payment_id, 'online'),
      prefill: {
        name: formData.fullName,
        email: formData.email,
        contact: formData.phone
      },
      notes: {
        address: `${formData.address}, ${formData.city}, ${formData.state} - ${formData.pincode}`
      },
      theme: { color: '#007BFF' },
      modal: { ondismiss: () => toast.error('Payment cancelled') }
    }

    if (typeof window !== 'undefined' && window.Razorpay)
      new window.Razorpay(options).open()
    else {
      const script = document.createElement('script')
      script.src = 'https://checkout.razorpay.com/v1/checkout.js'
      script.onload = () => new window.Razorpay(options).open()
      script.onerror = () => toast.error('Payment gateway failed to load')
      document.body.appendChild(script)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Delivery Info */}
          <Card>
            <CardHeader>
              <CardTitle>Delivery Information</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Full Name</Label>
                    <Input
                      value={formData.fullName}
                      onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label>Email</Label>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label>Phone</Label>
                  <Input
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <Label>Address</Label>
                  <Input
                    value={formData.address}
                    onChange={e => setFormData({ ...formData, address: e.target.value })}
                    required
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label>City</Label>
                    <Input
                      value={formData.city}
                      onChange={e => setFormData({ ...formData, city: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label>State</Label>
                    <Input
                      value={formData.state}
                      onChange={e => setFormData({ ...formData, state: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label>Pincode</Label>
                    <Input
                      value={formData.pincode}
                      onChange={e => setFormData({ ...formData, pincode: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2 mt-4">
                  <Label>Payment Method</Label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="payment"
                        value="online"
                        checked={paymentMethod === 'online'}
                        onChange={() => setPaymentMethod('online')}
                      />
                      Online Payment
                    </label>
                    <label className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="payment"
                        value="cod"
                        checked={paymentMethod === 'cod'}
                        onChange={() => setPaymentMethod('cod')}
                      />
                      Cash on Delivery
                    </label>
                  </div>
                </div>

                <Button type="submit" className="w-full btn-hero">
                  {paymentMethod === 'cod'
                    ? 'Place Order - COD'
                    : `Pay Online - ₹${totalAmount.toLocaleString()}`}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Order Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {items.map(item => (
                <div key={item.id} className="flex justify-between items-center">
                  <label className="flex-1 flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={selectedItems.some(i => i.id === item.id)}
                      onChange={e => {
                        if (e.target.checked)
                          setSelectedItems(prev =>
                            prev.some(i => i.id === item.id) ? prev : [...prev, item]
                          )
                        else setSelectedItems(prev => prev.filter(i => i.id !== item.id))
                      }}
                    />
                    <span>
                      {item.product.name} (Size: {item.size}) ×{item.quantity}
                    </span>
                  </label>
                  <span>₹{(item.product.price_inr * item.quantity).toLocaleString()}</span>
                </div>
              ))}

              <Separator />
              <div className="flex justify-between">
                <span>Subtotal</span><span>₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>GST (18%)</span><span>₹{gstAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery</span><span>₹{deliveryFee.toLocaleString()}</span>
              </div>
              <Separator />
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span><span>₹{totalAmount.toLocaleString()}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default CheckoutPage
