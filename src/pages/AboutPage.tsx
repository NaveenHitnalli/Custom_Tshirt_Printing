


import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Users, Target, Heart, Zap, Award, Globe } from 'lucide-react'
import { Link, Navigate } from 'react-router-dom'
import { useStore } from '@/store/useStore'

const AboutPage = () => {
  const { isAuthenticated } = useStore()

  // Redirect if not authenticated
  

  const values = [
    {
      icon: Zap,
      title: 'FLEX Your Confidence',
      description:
        'We believe fashion should empower you to express your unique personality with confidence and authenticity.',
    },
    {
      icon: Heart,
      title: 'FUEL Your Passion',
      description:
        'Our designs are crafted to ignite your passion for style, comfort, and making a statement wherever you go.',
    },
    {
      icon: Globe,
      title: 'INSPIRE The Culture',
      description:
        'We aim to inspire a new generation of fashion-forward individuals who value quality, creativity, and cultural impact.',
    },
  ]

  const stats = [
    { number: '50K+', label: 'Happy Customers' },
    { number: '1M+', label: 'Products Delivered' },
    { number: '4.9', label: 'Average Rating' },
    { number: '99%', label: 'Customer Satisfaction' },
  ]

  const team = [
    {
      name: 'Abhishek Kushal',
      role: 'Founder & CEO',
      description:
        'Visionary leader with years in fashion industry, passionate about streetwear culture.',
    },
    {
      name: 'Flex-Fuel & Team',
      role: 'Creative Director',
      description:
        'Award-winning designer focused on creating contemporary designs that resonate with urban youth.',
    },
    {
      name: 'Flex-Fuel & Team',
      role: 'Head of Operations',
      description:
        'Operations expert ensuring quality and timely delivery of every Flex Fuel product.',
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-hero-gradient text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto space-y-6">
            <Badge className="badge-new mx-auto">About Flex- Fuel</Badge>
            <h1 className="text-4xl md:text-6xl font-bold">
              Fashion is the <span className="text-accent">FUEL</span> that powers your
            </h1>
            <p className="text-xl md:text-2xl font-medium opacity-90">
              Confidence • Individuality • Lifestyle
            </p>
            <p className="text-lg opacity-80 max-w-3xl mx-auto leading-relaxed">
              Founded in 2025, Flex Fuel Clothing Company emerged from a simple belief: everyone
              deserves to wear clothes that make them feel confident, comfortable, and
              authentically themselves.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl md:text-4xl font-bold">Our Story</h2>
              <p className="text-muted-foreground text-lg">
                From humble beginnings to a thriving streetwear brand
              </p>
            </div>

            <div className="space-y-8">
              <Card>
                <CardContent className="p-8">
                  <div className="prose prose-lg max-w-none">
                    <p>
                      Flex Fuel Clothing Company was born out of frustration with the lack of
                      authentic, high-quality streetwear that spoke to the modern state and area
                      youth. Our founder, Abhi and Kushal, noticed a gap in the market for clothing
                      that combined international design standards with local cultural sensibilities.
                    </p>

                    <p>
                      What started as a small operation in Vijayapura has grown into a nationally
                      recognized brand, but we've never forgotten our roots. We remain committed to
                      creating fashion that doesn't just look good – it makes you feel good,
                      confident, and ready to take on the world.
                    </p>

                    <p>
                      Today, Flex Fuel stands as a testament to the power of authentic design,
                      quality craftsmanship, and the belief that fashion should be accessible to
                      everyone who dares to express their individuality.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Our Values</h2>
            <p className="text-muted-foreground text-lg">The principles that guide everything we do</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="card-hover text-center">
                <CardContent className="p-8 space-y-4">
                  <div className="flex justify-center">
                    <div className="p-4 bg-primary/10 rounded-full">
                      <value.icon className="h-8 w-8 text-primary" />
                    </div>
                  </div>
                  <h3 className="font-bold text-xl">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Our Impact</h2>
            <p className="text-muted-foreground text-lg">Numbers that tell our story</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center space-y-2">
                <div className="text-3xl md:text-4xl font-bold text-primary">{stat.number}</div>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Meet Our Team</h2>
            <p className="text-muted-foreground text-lg">The passionate people behind Flex Fuel</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="card-hover text-center">
                <CardContent className="p-8 space-y-4">
                  <div className="w-24 h-24 bg-primary/10 rounded-full mx-auto flex items-center justify-center">
                    <Users className="h-12 w-12 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl">{member.name}</h3>
                    <p className="text-primary font-medium">{member.role}</p>
                  </div>
                  <p className="text-muted-foreground">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold">Our Mission</h2>
            <Card>
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div className="flex justify-center">
                    <Target className="h-12 w-12 text-primary" />
                  </div>
                  <blockquote className="text-xl md:text-2xl font-medium text-center">
                    "To create premium streetwear that empowers individuals to express their unique
                    style while building a community of confident, fashion-forward people who aren't
                    afraid to stand out and make their mark on the world."
                  </blockquote>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto space-y-6 text-primary-foreground">
            <h2 className="text-3xl md:text-4xl font-bold">Join the Flex Fuel Family</h2>
            <p className="text-lg opacity-90">
              Discover our collection and become part of a community that values authenticity,
              quality, and self-expression.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild variant="secondary" size="lg">
                <Link to="/shop">Shop Collection</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="bg-transparent border-white text-white hover:bg-white hover:text-primary"
              >
                <Link to="/contact">Get in Touch</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutPage
