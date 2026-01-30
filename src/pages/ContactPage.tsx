

// import { useState } from 'react'
// import { Navigate } from 'react-router-dom'
// import { Button } from '@/components/ui/button'
// import { Input } from '@/components/ui/input'
// import { Textarea } from '@/components/ui/textarea'
// import { Label } from '@/components/ui/label'
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
// import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react'
// import { toast } from 'sonner'
// import { supabase } from '@/integrations/supabase/client'
// import type { Database } from '@/integrations/supabase/types'
// import { useStore } from '@/store/useStore'

// // Type for inserting into contact_messages table
// type ContactInsert = Database['public']['Tables']['contact_messages']['Insert']

// const ContactPage = () => {
//   const { isAuthenticated } = useStore() // get auth state from store

//   // Redirect to signup if user is not logged in
//   if (!isAuthenticated) return <Navigate to="/signup" replace />

//   // Form state
//   const [formData, setFormData] = useState<Omit<ContactInsert, 'id'>>({
//     name: '',
//     email: '',
//     subject: '',
//     message: '',
//     status: 'read',
//     created_at: new Date().toISOString(),
//   })
//   const [loading, setLoading] = useState(false)

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//     const { name, value } = e.target
//     setFormData(prev => ({ ...prev, [name]: value }))
//   }

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault()
//     setLoading(true)
//     try {
//       const { error } = await supabase.from('contact_messages').insert([
//         {
//           name: formData.name,
//           email: formData.email,
//           subject: formData.subject ?? null,
//           message: formData.message,
//           status: formData.status,
//           created_at: formData.created_at,
//         },
//       ])
//       if (error) {
//         console.error('Supabase insert error:', error.message)
//         toast.error('Failed to send message. Please try again.')
//       } else {
//         toast.success("Message sent successfully! We'll get back to you soon.")
//         setFormData({
//           name: '',
//           email: '',
//           subject: '',
//           message: '',
//           status: 'read',
//           created_at: new Date().toISOString(),
//         })
//       }
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <div className="min-h-screen bg-background">
//       {/* Hero Section */}
//       <section className="bg-gradient-to-r from-primary to-accent py-16 text-white">
//         <div className="container mx-auto px-4 text-center">
//           <h1 className="text-4xl md:text-5xl font-bold mb-4">Get in Touch</h1>
//           <p className="text-lg opacity-90 max-w-2xl mx-auto">
//             We'd love to hear from you. Send us a message and we'll respond as soon as possible.
//           </p>
//         </div>
//       </section>

//       <div className="container mx-auto px-4 py-16">
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           {/* Contact Info */}
//           <div className="space-y-6">
//             {/* Email Card */}
//             <Card>
//               <CardHeader>
//                 <CardTitle className="flex items-center space-x-2">
//                   <Mail className="h-5 w-5" />
//                   <span>Email Us</span>
//                 </CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <p className="font-medium">General Inquiries</p>
//                 <p className="text-muted-foreground">flexfuel2377@gmail.com</p>
//               </CardContent>
//             </Card>
//             {/* Phone Card */}
//             <Card>
//               <CardHeader>
//                 <CardTitle className="flex items-center space-x-2">
//                   <Phone className="h-5 w-5" />
//                   <span>Call Us</span>
//                 </CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <p className="font-medium">Customer Service</p>
//                 <p className="text-muted-foreground">+91 6363714416</p>
//               </CardContent>
//             </Card>
//             {/* Location Card */}
//             <Card>
//               <CardHeader>
//                 <CardTitle className="flex items-center space-x-2">
//                   <MapPin className="h-5 w-5" />
//                   <span>Visit Us</span>
//                 </CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <address className="text-muted-foreground not-italic">
//                   Flex Fuel Clothing Company<br />
//                   Ashram rd, Surakshay Colony<br />
//                   Vijayapura 586103<br />
//                   Karnataka, India
//                 </address>
//               </CardContent>
//             </Card>
//             {/* Business Hours */}
//             <Card>
//               <CardHeader>
//                 <CardTitle className="flex items-center space-x-2">
//                   <Clock className="h-5 w-5" />
//                   <span>Business Hours</span>
//                 </CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <div className="flex flex-col space-y-1">
//                   <div className="flex justify-between">
//                     <span>Monday - Friday</span>
//                     <span className="text-muted-foreground">9:00 AM - 8:00 PM</span>
//                   </div>
//                   <div className="flex justify-between">
//                     <span>Saturday</span>
//                     <span className="text-muted-foreground">10:00 AM - 6:00 PM</span>
//                   </div>
//                   <div className="flex justify-between">
//                     <span>Sunday</span>
//                     <span className="text-muted-foreground">10:00 AM - 6:00 PM</span>
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>
//           </div>

//           {/* Contact Form */}
//           <div className="lg:col-span-2">
//             <Card>
//               <CardHeader>
//                 <CardTitle>Send us a Message</CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <form onSubmit={handleSubmit} className="space-y-6">
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                     <div className="space-y-2">
//                       <Label htmlFor="name">Full Name *</Label>
//                       <Input
//                         id="name"
//                         name="name"
//                         type="text"
//                         value={formData.name}
//                         onChange={handleChange}
//                         required
//                       />
//                     </div>
//                     <div className="space-y-2">
//                       <Label htmlFor="email">Email Address *</Label>
//                       <Input
//                         id="email"
//                         name="email"
//                         type="email"
//                         value={formData.email}
//                         onChange={handleChange}
//                         required
//                       />
//                     </div>
//                   </div>
//                   <div className="space-y-2">
//                     <Label htmlFor="subject">Subject</Label>
//                     <Input
//                       id="subject"
//                       name="subject"
//                       type="text"
//                       value={formData.subject ?? ''}
//                       onChange={handleChange}
//                     />
//                   </div>
//                   <div className="space-y-2">
//                     <Label htmlFor="message">Message *</Label>
//                     <Textarea
//                       id="message"
//                       name="message"
//                       value={formData.message}
//                       onChange={handleChange}
//                       required
//                     />
//                   </div>
//                   <Button type="submit" className="w-full btn-hero" size="lg" disabled={loading}>
//                     <Send className="h-4 w-4 mr-2" />
//                     {loading ? 'Sending...' : 'Send Message'}
//                   </Button>
//                 </form>
//               </CardContent>
//             </Card>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default ContactPage


import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react'
import { toast } from 'sonner'
import { supabase } from '@/integrations/supabase/client'
import type { Database } from '@/integrations/supabase/types'

// Type for inserting into contact_messages table
type ContactInsert = Database['public']['Tables']['contact_messages']['Insert']

const ContactPage = () => {
  // Form state
  const [formData, setFormData] = useState<Omit<ContactInsert, 'id'>>({
    name: '',
    email: '',
    subject: '',
    message: '',
    status: 'read',
    created_at: new Date().toISOString(),
  })
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const { error } = await supabase.from('contact_messages').insert([
        {
          name: formData.name,
          email: formData.email,
          subject: formData.subject ?? null,
          message: formData.message,
          status: formData.status,
          created_at: formData.created_at,
        },
      ])
      if (error) {
        console.error('Supabase insert error:', error.message)
        toast.error('Failed to send message. Please try again.')
      } else {
        toast.success("Message sent successfully! We'll get back to you soon.")
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: '',
          status: 'read',
          created_at: new Date().toISOString(),
        })
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-accent py-16 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Get in Touch</h1>
          <p className="text-lg opacity-90 max-w-2xl mx-auto">
            We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="space-y-6">
            {/* Email Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Mail className="h-5 w-5" />
                  <span>Email Us</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-medium">General Inquiries</p>
                <p className="text-muted-foreground">flexfuel2377@gmail.com</p>
              </CardContent>
            </Card>

            {/* Phone Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Phone className="h-5 w-5" />
                  <span>Call Us</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-medium">Customer Service</p>
                <p className="text-muted-foreground">+91 6363714416</p>
              </CardContent>
            </Card>

            {/* Location Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MapPin className="h-5 w-5" />
                  <span>Visit Us</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <address className="text-muted-foreground not-italic">
                  Flex Fuel Clothing Company<br />
                  Ashram rd, Surakshay Colony<br />
                  Vijayapura 586103<br />
                  Karnataka, India
                </address>
              </CardContent>
            </Card>

            {/* Business Hours */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Clock className="h-5 w-5" />
                  <span>Business Hours</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col space-y-1">
                  <div className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span className="text-muted-foreground">9:00 AM - 8:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday</span>
                    <span className="text-muted-foreground">10:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span className="text-muted-foreground">10:00 AM - 6:00 PM</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Send us a Message</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input
                      id="subject"
                      name="subject"
                      type="text"
                      value={formData.subject ?? ''}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full btn-hero" size="lg" disabled={loading}>
                    <Send className="h-4 w-4 mr-2" />
                    {loading ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactPage
