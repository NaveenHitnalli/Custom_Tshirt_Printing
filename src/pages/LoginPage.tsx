

import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useStore } from '@/store/useStore'
import { toast } from 'sonner'
import { supabase } from '@/lib/supabase' // make sure you setup supabase client

const LoginPage = () => {
  const [formData, setFormData] = useState({ email: '', password: '' })
  const { setUser } = useStore()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Try logging in with Supabase
    const { data, error } = await supabase.auth.signInWithPassword({
      email: formData.email,
      password: formData.password,
    })

    if (error) {
      toast.error(error.message)
      return
    }

    const user = data.user

    if (!user) {
      toast.error('No user found')
      return
    }

    // Check if email is verified
    if (!user.email_confirmed_at) {
      toast.warning('Please verify your email before logging in.')
      // Optionally resend verification email
      await supabase.auth.resend({ type: 'signup', email: formData.email })
      toast.info('Verification email sent again!')
      return
    }

    // Email is verified -> allow login
    setUser({
      id: user.id,
      email: user.email!,
      username: user.email?.split('@')[0],
    })

    toast.success('Logged in successfully!')
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Welcome Back</CardTitle>
          <p className="text-muted-foreground">Sign in to your account</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label>Email</Label>
              <Input
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />
            </div>
            <div>
              <Label>Password</Label>
              <Input
                type="password"
                required
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
              />
            </div>
            <Button type="submit" className="w-full">Sign In</Button>
            <p className="text-center text-sm">
              Don't have an account?{' '}
              <Link to="/signup" className="text-primary hover:underline">
                Sign up
              </Link>
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export default LoginPage
