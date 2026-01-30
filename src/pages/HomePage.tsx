


// import { Link, useNavigate } from 'react-router-dom';
// import { useEffect, useState } from 'react';
// import { Button } from '@/components/ui/button';
// import { Card, CardContent } from '@/components/ui/card';
// import { Badge } from '@/components/ui/badge';
// import { Star, Users, ShoppingBag, Heart, ArrowRight, Truck, Shield, RefreshCw } from 'lucide-react';
// import ProductCard from '@/components/ProductCard';
// import { getFeaturedProducts, getNewProducts, categories } from '@/data/products';
// import { Input } from '@/components/ui/input';
// import { toast } from 'sonner';

// const HomePage = () => {
//   const navigate = useNavigate();
//   const [email, setEmail] = useState('');
//   const featuredProducts = getFeaturedProducts();
//   const newProducts = getNewProducts();
//   const isLoggedIn = localStorage.getItem('isLoggedIn');

//   // First-visit logic: redirect after 5s
//   useEffect(() => {
//     const firstVisit = localStorage.getItem('firstVisit');
//     if (!firstVisit) {
//       localStorage.setItem('firstVisit', 'true');
//       alert('Welcome! Please sign up to continue.');
//       const timer = setTimeout(() => {
//         navigate('/signup');
//       }, 5000);
//       return () => clearTimeout(timer);
//     }
//   }, [navigate]);

//   const handleNewsletterSignup = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (email) {
//       toast.success('Successfully subscribed to our newsletter!');
//       setEmail('');
//     }
//   };

//   // Local protection for Shop & Custom Printing buttons
//   const handleProtectedNavigation = (path: string) => {
//     if (isLoggedIn) {
//       navigate(path);
//     } else {
//       navigate('/signup');
//     }
//   };

//   const stats = [
//     { icon: Users, value: '50K+', label: 'Happy Customers' },
//     { icon: ShoppingBag, value: '1M+', label: 'Orders Delivered' },
//     { icon: Heart, value: '4.9/5', label: 'Customer Rating' },
//   ];

//   const features = [
//     { icon: Truck, title: 'Free delivery', description: 'Free delivery on orders above ₹799' },
//     { icon: Shield, title: 'Secure Payment', description: '100% secure payment with Razorpay' },
//     { icon: RefreshCw, title: 'Easy Returns', description: '7-day return policy' },
//   ];

//   const testimonials = [
//     { name: 'Arjun', text: 'Amazing quality t-shirts! The fit is perfect and the fabric feels premium.', rating: 5, location: 'Mysore' },
//     { name: 'Rohan Gupta', text: 'Love the streetwear collection. Great designs and comfortable to wear.', rating: 5, location: 'Hubbli' },
//     { name: 'Vikash Kumar', text: 'The custom printing service is fantastic. Got exactly what I wanted!', rating: 5, location: 'Bangalore' },
//   ];

//   return (
//     <div className="min-h-screen">
//       {/* Hero Section */}
//       <section className="relative h-[90vh] flex items-center justify-center bg-hero-gradient overflow-hidden">
//         <div className="absolute inset-0 bg-black/20" />
//         <div className="container mx-auto px-4 text-center relative z-10">
//           <div className="max-w-4xl mx-auto space-y-8 text-white">
//             <Badge className="badge-new mx-auto">New Collection Available</Badge>
//             <h1 className="text-4xl md:text-6xl font-bold leading-tight animate-slide-up">
//               Fashion is the <span className="text-brand-gradient">FUEL</span> that powers your
//             </h1>
//             <p className="text-xl md:text-2xl font-medium">Confidence • Individuality • Lifestyle</p>
//             <p className="text-lg text-gray-200 max-w-2xl mx-auto">
//               Discover premium men's streetwear that speaks to your style. FLEX your confidence, FUEL your passion, INSPIRE the culture.
//             </p>

//             <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
//               <Button className="btn-hero text-lg px-8 py-4" onClick={() => handleProtectedNavigation('/shop')}>
//                 Shop Now
//                 <ArrowRight className="ml-2 h-5 w-5" />
//               </Button>
//               <Button
//                 variant="outline"
//                 className="text-lg px-8 py-4 bg-white/10 border-white/20 text-white hover:bg-white/20"
//                 onClick={() => handleProtectedNavigation('/custom-printing')}
//               >
//                 Custom Printing
//               </Button>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Stats Section */}
//       <section className="py-16 bg-muted">
//         <div className="container mx-auto px-4">
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
//             {stats.map((stat, index) => (
//               <div key={index} className="space-y-2">
//                 <div className="flex justify-center mb-4">
//                   <div className="p-4 bg-primary/10 rounded-full">
//                     <stat.icon className="h-8 w-8 text-primary" />
//                   </div>
//                 </div>
//                 <h3 className="text-3xl font-bold text-primary">{stat.value}</h3>
//                 <p className="text-muted-foreground">{stat.label}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Categories Section */}
//       <section className="py-20">
//         <div className="container mx-auto px-4">
//           <div className="text-center space-y-4 mb-12">
//             <h2 className="text-3xl md:text-4xl font-bold">Shop by Category</h2>
//             <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
//               From classic cotton tees to premium hoodies, find your perfect fit
//             </p>
//           </div>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//             {categories.slice(1, 5).map((category) => (
//               <Button
//                 key={category}
//                 className="w-full p-0"
//                 onClick={() => handleProtectedNavigation(`/shop?category=${encodeURIComponent(category)}`)}
//               >
//                 <Card className="card-hover cursor-pointer h-48 w-full">
//                   <CardContent className="p-0 relative h-full">
//                     <div className="absolute inset-0 bg-gradient-to-br from-primary/80 to-accent/80 rounded-lg" />
//                     <div className="absolute inset-0 flex items-center justify-center text-white">
//                       <div className="text-center space-y-2">
//                         <h3 className="font-semibold text-lg group-hover:scale-105 transition-transform">{category}</h3>
//                         <p className="text-sm opacity-90">Explore Collection</p>
//                       </div>
//                     </div>
//                   </CardContent>
//                 </Card>
//               </Button>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Featured Products Section */}
//       <section className="py-20 bg-muted">
//         <div className="container mx-auto px-4">
//           <div className="text-center space-y-4 mb-12">
//             <h2 className="text-3xl md:text-4xl font-bold">Featured Products</h2>
//             <p className="text-muted-foreground text-lg">Handpicked favorites from our latest collection</p>
//           </div>
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//             {featuredProducts.slice(0, 4).map((product) => (
//               <ProductCard key={product.id} product={product} />
//             ))}
//           </div>
//           <div className="text-center mt-12">
//             <Button variant="outline" className="px-8" onClick={() => handleProtectedNavigation('/shop')}>
//               View All Products
//               <ArrowRight className="ml-2 h-4 w-4" />
//             </Button>
//           </div>
//         </div>
//       </section>

//       {/* New Arrivals */}
//       <section className="py-20">
//         <div className="container mx-auto px-4">
//           <div className="text-center space-y-4 mb-12">
//             <h2 className="text-3xl md:text-4xl font-bold">New Arrivals</h2>
//             <p className="text-muted-foreground text-lg">Fresh styles, just dropped</p>
//           </div>
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//             {newProducts.slice(0, 4).map((product) => (
//               <ProductCard key={product.id} product={product} />
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Features Section */}
//       <section className="py-20 bg-muted">
//         <div className="container mx-auto px-4">
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             {features.map((feature, index) => (
//               <div key={index} className="text-center space-y-4">
//                 <div className="flex justify-center">
//                   <div className="p-4 bg-primary/10 rounded-full">
//                     <feature.icon className="h-8 w-8 text-primary" />
//                   </div>
//                 </div>
//                 <h3 className="font-semibold text-lg">{feature.title}</h3>
//                 <p className="text-muted-foreground">{feature.description}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Testimonials */}
//       <section className="py-20">
//         <div className="container mx-auto px-4">
//           <div className="text-center space-y-4 mb-12">
//             <h2 className="text-3xl md:text-4xl font-bold">What Our Customers Say</h2>
//             <p className="text-muted-foreground text-lg">Real feedback from real customers</p>
//           </div>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             {testimonials.map((testimonial, index) => (
//               <Card key={index} className="card-hover">
//                 <CardContent className="p-6 space-y-4">
//                   <div className="flex space-x-1">
//                     {[...Array(testimonial.rating)].map((_, i) => (
//                       <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
//                     ))}
//                   </div>
//                   <p className="text-muted-foreground">"{testimonial.text}"</p>
//                   <div>
//                     <h4 className="font-semibold">{testimonial.name}</h4>
//                     <p className="text-sm text-muted-foreground">{testimonial.location}</p>
//                   </div>
//                 </CardContent>
//               </Card>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Newsletter */}
//       <section className="py-20 bg-primary">
//         <div className="container mx-auto px-4 text-center">
//           <div className="max-w-2xl mx-auto space-y-6 text-primary-foreground">
//             <h2 className="text-3xl md:text-4xl font-bold">Stay in the Loop</h2>
//             <p className="text-lg opacity-90">
//               Get the latest updates on new arrivals, exclusive offers, and style tips
//             </p>
//             <form onSubmit={handleNewsletterSignup} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
//               <Input
//                 type="email"
//                 placeholder="Enter your email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-white/70"
//                 required
//               />
//               <Button type="submit" variant="secondary" className="whitespace-nowrap">
//                 Subscribe Now
//               </Button>
//             </form>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default HomePage;

import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, Users, ShoppingBag, Heart, ArrowRight, Truck, Shield, RefreshCw } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { getFeaturedProducts, getNewProducts, categories } from '@/data/products';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

const HomePage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const featuredProducts = getFeaturedProducts();
  const newProducts = getNewProducts();

  const handleNewsletterSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success('Successfully subscribed to our newsletter!');
      setEmail('');
    }
  };

  const stats = [
    { icon: Users, value: '50K+', label: 'Happy Customers' },
    { icon: ShoppingBag, value: '1M+', label: 'Orders Delivered' },
    { icon: Heart, value: '4.9/5', label: 'Customer Rating' },
  ];

  const features = [
    { icon: Truck, title: 'Free delivery', description: 'Free delivery on orders above ₹799' },
    { icon: Shield, title: 'Secure Payment', description: '100% secure payment with Razorpay' },
    { icon: RefreshCw, title: 'Easy Returns', description: '7-day return policy' },
  ];

  const testimonials = [
    { name: 'Arjun', text: 'Amazing quality t-shirts! The fit is perfect and the fabric feels premium.', rating: 5, location: 'Mysore' },
    { name: 'Rohan Gupta', text: 'Love the streetwear collection. Great designs and comfortable to wear.', rating: 5, location: 'Hubbli' },
    { name: 'Vikash Kumar', text: 'The custom printing service is fantastic. Got exactly what I wanted!', rating: 5, location: 'Bangalore' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center bg-hero-gradient overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-4xl mx-auto space-y-8 text-white">
            <Badge className="badge-new mx-auto">New Collection Available</Badge>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight animate-slide-up">
              Fashion is the <span className="text-brand-gradient">FUEL</span> that powers your
            </h1>
            <p className="text-xl md:text-2xl font-medium">Confidence • Individuality • Lifestyle</p>
            <p className="text-lg text-gray-200 max-w-2xl mx-auto">
              Discover premium men's streetwear that speaks to your style. FLEX your confidence, FUEL your passion, INSPIRE the culture.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button className="btn-hero text-lg px-8 py-4" onClick={() => navigate('/shop')}>
                Shop Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                className="text-lg px-8 py-4 bg-white/10 border-white/20 text-white hover:bg-white/20"
                onClick={() => navigate('/custom-printing')}
              >
                Custom Printing
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-center mb-4">
                  <div className="p-4 bg-primary/10 rounded-full">
                    <stat.icon className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <h3 className="text-3xl font-bold text-primary">{stat.value}</h3>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Categories Section */}
<section className="py-16">
  <div className="container mx-auto px-4">
    <div className="text-center space-y-4 mb-12">
      <h2 className="text-3xl md:text-4xl font-bold">Shop by Category</h2>
      <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
        From classic cotton tees to premium hoodies, find your perfect fit
      </p>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {categories.slice(1, 5).map((category) => (
        <div
          key={category}
          className="w-full"
          onClick={() => navigate(`/shop?category=${encodeURIComponent(category)}`)}
        >
          <Card className="group relative cursor-pointer overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 h-48 sm:h-52 md:h-56 flex items-center justify-center">
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/80 to-accent/80" />
            
            {/* Optional subtle background image per category */}
            {/* You can uncomment and customize below if you want images */}
            {/* <img
              src={categoryImages[category] || defaultImage}
              alt={category}
              className="absolute inset-0 w-full h-full object-cover opacity-40"
            /> */}

            {/* Text overlay */}
            <div className="relative z-10 text-center text-white px-4">
              <h3 className="font-semibold text-lg md:text-xl group-hover:scale-105 transition-transform">
                {category}
              </h3>
              <p className="text-sm opacity-90">Explore Collection</p>
            </div>
          </Card>
        </div>
      ))}
    </div>
  </div>
</section>




      {/* Featured Products Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Featured Products</h2>
            <p className="text-muted-foreground text-lg">Handpicked favorites from our latest collection</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button variant="outline" className="px-8" onClick={() => navigate('/shop')}>
              View All Products
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">New Arrivals</h2>
            <p className="text-muted-foreground text-lg">Fresh styles, just dropped</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newProducts.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center space-y-4">
                <div className="flex justify-center">
                  <div className="p-4 bg-primary/10 rounded-full">
                    <feature.icon className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <h3 className="font-semibold text-lg">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">What Our Customers Say</h2>
            <p className="text-muted-foreground text-lg">Real feedback from real customers</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="card-hover">
                <CardContent className="p-6 space-y-4">
                  <div className="flex space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-muted-foreground">"{testimonial.text}"</p>
                  <div>
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto space-y-6 text-primary-foreground">
            <h2 className="text-3xl md:text-4xl font-bold">Stay in the Loop</h2>
            <p className="text-lg opacity-90">
              Get the latest updates on new arrivals, exclusive offers, and style tips
            </p>
            <form onSubmit={handleNewsletterSignup} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-white/70"
                required
              />
              <Button type="submit" variant="secondary" className="whitespace-nowrap">
                Subscribe Now
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

