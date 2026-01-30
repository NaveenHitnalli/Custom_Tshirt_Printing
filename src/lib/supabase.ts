import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://tukbxcdplnhecojpgtqf.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InR1a2J4Y2RwbG5oZWNvanBndHFmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg2MjAxNjIsImV4cCI6MjA3NDE5NjE2Mn0.8WoNLFjrd9ZVvP22yzyPaYuocljo1cxUsNdDSa0ATJs'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types
export interface Product {
  id: string
  name: string
  description: string
  price_inr: number
  category: string
  sizes: string[]
  images: string[]
  stock: number
  rating?: number
  reviews_count?: number
  is_featured?: boolean
  is_new?: boolean
  created_at?: string
}

export interface CartItem {
  id: string
  user_id: string
  product_id: string
  size: string
  quantity: number
  product?: Product
  created_at?: string
}

export interface WishlistItem {
  id: string
  user_id: string
  product_id: string
  product?: Product
  created_at?: string
}

export interface UserProfile {
  id: string
  username?: string
  full_name?: string
  email?: string
  avatar_url?: string 
  role?: 'user' | 'admin'
  created_at?: string
}

export interface Order {
  id: string
  user_id: string
  total_amount: number
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled'
  shipping_address: any
  payment_status: 'pending' | 'completed' | 'failed'
  razorpay_order_id?: string
  razorpay_payment_id?: string
  created_at?: string
}

export interface CustomDesign {
  id: string
  user_id: string
  product_id: string
  design_data: {
    uploaded_image?: string
    custom_text?: string
    font_style?: string
    text_color?: string
    position?: { x: number; y: number }
  }
  price_inr: number
  status: 'draft' | 'ordered'
  created_at?: string
}

export interface contact_messages {
  id: string
  name: string
  email: string
  subject?: string
  message: string
  status?:  'read' | 'replied'
  created_at: string
}


export interface OrderItem {
  id: string
  order_id: string
  product_id?: string | null
  product_name: string
  size: string
  color: string
  quantity: number
  unit_price: number
  total_price: number
  created_at?: string | null
}
