


import { useState, useRef } from 'react'
import { Navigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Upload, Type, ShoppingCart, RotateCcw, Download, Shirt } from 'lucide-react'
import { products } from '@/data/products'
import { toast } from 'sonner'
import { useStore } from '@/store/useStore'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'

const CustomPrintingPage = () => {
  const { isAuthenticated, addToCart } = useStore() // get auth state from store

  // Redirect to signup if user is not logged in
 

  const [selectedProduct, setSelectedProduct] = useState(products[0])
  const [customText, setCustomText] = useState('')
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [textColor, setTextColor] = useState('#000000')
  const [fontSize, setFontSize] = useState(16)
  const [textPosition, setTextPosition] = useState({ x: 50, y: 60 })
  const [imagePosition, setImagePosition] = useState({ x: 50, y: 40 })
  const [imageSize, setImageSize] = useState(30)
  const [selectedSize, setSelectedSize] = useState('')
  const [fontFamily, setFontFamily] = useState('Arial')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const baseProducts = products

  const fontOptions = [
    { value: 'Arial', label: 'Arial' },
    { value: 'Helvetica', label: 'Helvetica' },
    { value: 'Georgia', label: 'Georgia' },
    { value: 'Times New Roman', label: 'Times New Roman' },
    { value: 'Courier New', label: 'Courier New' },
    { value: 'Verdana', label: 'Verdana' },
  ]

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (!file.type.startsWith('image/')) {
        toast.error('Please upload a valid image file')
        return
      }
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image size should be less than 5MB')
        return
      }
      const reader = new FileReader()
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string)
        toast.success('Image uploaded successfully!')
      }
      reader.readAsDataURL(file)
    }
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error('Please select a size first!')
      return
    }
    if (!customText && !uploadedImage) {
      toast.error('Please add custom text or upload an image!')
      return
    }
    const customDesign = {
      text: customText,
      textColor,
      fontSize,
      fontFamily,
      textPosition,
      uploadedImage,
      imagePosition,
      imageSize,
    }
    const customProduct = {
      ...selectedProduct,
      id: `custom-${Date.now()}`,
      name: `${selectedProduct.name} - Custom Design`,
      price_inr: selectedProduct.price_inr + 200,
      customDesign,
    }
    addToCart(customProduct, selectedSize, 1)
    toast.success('Custom design added to cart!')
  }

  const resetDesign = () => {
    setCustomText('')
    setUploadedImage(null)
    setTextColor('#000000')
    setFontSize(16)
    setFontFamily('Arial')
    setTextPosition({ x: 50, y: 60 })
    setImagePosition({ x: 50, y: 40 })
    setImageSize(30)
    if (fileInputRef.current) fileInputRef.current.value = ''
    toast.success('Design reset!')
  }

  const downloadPreview = () => {
    toast.info('Download feature coming soon!')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <div className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Shirt className="h-8 w-8 text-primary" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Design Your Own
            </h1>
          </div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Create custom designs on premium quality apparel with our easy-to-use design tool
          </p>
          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              High Quality Printing
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              Premium Materials
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              Fast Delivery
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Design Controls */}
          <div className="lg:col-span-2 space-y-6">
            {/* Step 1: Choose Base Product */}
            <Card className="border-primary/20 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-primary/5 to-primary/10">
                <CardTitle className="flex items-center gap-2">
                  <Shirt className="h-5 w-5 text-primary" />
                  Step 1: Choose Base Product
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {baseProducts.map(product => (
                    <div 
                      key={product.id}
                      className={`cursor-pointer border-2 rounded-xl p-3 transition-all duration-300 hover:shadow-lg group ${
                        selectedProduct.id === product.id 
                          ? 'border-primary ring-2 ring-primary/20 bg-primary/5' 
                          : 'border-border hover:border-primary/50'
                      }`}
                      onClick={() => setSelectedProduct(product)}
                    >
                      <div className="aspect-square overflow-hidden rounded-lg mb-3">
                        <img 
                          src={product.images[0]} 
                          alt={product.name} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                        />
                      </div>
                      <p className="text-sm font-medium truncate">{product.name}</p>
                      <p className="text-sm text-primary font-semibold">₹{product.price_inr}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Step 2: Upload Design Image */}
            <Card className="border-primary/20 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-primary/5 to-primary/10">
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5 text-primary" />
                  Step 2: Upload Design Image
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                {!uploadedImage ? (
                  <div 
                    className="border-2 border-dashed border-primary/30 rounded-xl p-8 text-center hover:border-primary/50 transition-colors cursor-pointer group"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Upload className="h-12 w-12 mx-auto text-primary/60 mb-4 group-hover:text-primary transition-colors" />
                    <p className="text-muted-foreground mb-4">Upload your design (PNG, JPG, SVG - Max 5MB)</p>
                    <input 
                      ref={fileInputRef}
                      type="file" 
                      accept="image/*" 
                      onChange={handleImageUpload} 
                      className="hidden" 
                    />
                    <Button variant="outline" className="pointer-events-none">
                      Choose Image File
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <Label className="text-base font-semibold">Uploaded Image</Label>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => {
                          setUploadedImage(null)
                          if (fileInputRef.current) fileInputRef.current.value = ''
                        }}
                      >
                        Remove
                      </Button>
                    </div>
                    <div className="flex items-start gap-6">
                      <img 
                        src={uploadedImage} 
                        alt="Uploaded design" 
                        className="w-32 h-32 object-cover rounded-lg border-2 border-primary/20 shadow-md" 
                      />
                      <div className="flex-1 space-y-4">
                        <div>
                          <Label className="text-sm font-medium mb-2 block">
                            Image Size: {imageSize}%
                          </Label>
                          <Slider
                            value={[imageSize]}
                            onValueChange={(value) => setImageSize(value[0])}
                            max={50}
                            min={10}
                            step={1}
                            className="w-full"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label className="text-sm font-medium mb-2 block">
                              X Position: {imagePosition.x}%
                            </Label>
                            <Slider
                              value={[imagePosition.x]}
                              onValueChange={(value) => setImagePosition(prev => ({...prev, x: value[0]}))}
                              max={80}
                              min={20}
                              step={1}
                            />
                          </div>
                          <div>
                            <Label className="text-sm font-medium mb-2 block">
                              Y Position: {imagePosition.y}%
                            </Label>
                            <Slider
                              value={[imagePosition.y]}
                              onValueChange={(value) => setImagePosition(prev => ({...prev, y: value[0]}))}
                              max={80}
                              min={20}
                              step={1}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Step 3: Add Custom Text */}
            <Card className="border-primary/20 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-primary/5 to-primary/10">
                <CardTitle className="flex items-center gap-2">
                  <Type className="h-5 w-5 text-primary" />
                  Step 3: Add Custom Text
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-6">
                  <div>
                    <Label className="text-base font-semibold mb-3 block">Your Text</Label>
                    <Input 
                      value={customText} 
                      onChange={(e) => setCustomText(e.target.value)} 
                      placeholder="Enter your custom text" 
                      className="text-lg"
                    />
                  </div>
                  
                  {customText && (
                    <div className="space-y-6 p-4 bg-muted/30 rounded-lg">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <Label className="text-sm font-medium mb-3 block">Font Family</Label>
                          <Select value={fontFamily} onValueChange={setFontFamily}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {fontOptions.map(font => (
                                <SelectItem key={font.value} value={font.value}>
                                  <span style={{ fontFamily: font.value }}>{font.label}</span>
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label className="text-sm font-medium mb-3 block">Text Color</Label>
                          <div className="flex gap-3">
                            <Input 
                              type="color" 
                              value={textColor} 
                              onChange={(e) => setTextColor(e.target.value)} 
                              className="w-16 h-10 p-1 border-2"
                            />
                            <Input 
                              value={textColor} 
                              onChange={(e) => setTextColor(e.target.value)} 
                              placeholder="#000000"
                              className="flex-1"
                            />
                          </div>
                        </div>
                      </div>
                      
                      <div>
                        <Label className="text-sm font-medium mb-3 block">
                          Font Size: {fontSize}px
                        </Label>
                        <Slider
                          value={[fontSize]}
                          onValueChange={(value) => setFontSize(value[0])}
                          max={32}
                          min={12}
                          step={1}
                          className="w-full"
                        />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label className="text-sm font-medium mb-3 block">
                            X Position: {textPosition.x}%
                          </Label>
                          <Slider
                            value={[textPosition.x]}
                            onValueChange={(value) => setTextPosition(prev => ({...prev, x: value[0]}))}
                            max={90}
                            min={10}
                            step={1}
                          />
                        </div>
                        <div>
                          <Label className="text-sm font-medium mb-3 block">
                            Y Position: {textPosition.y}%
                          </Label>
                          <Slider
                            value={[textPosition.y]}
                            onValueChange={(value) => setTextPosition(prev => ({...prev, y: value[0]}))}
                            max={90}
                            min={10}
                            step={1}
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Step 4: Select Size & Add to Cart */}
            <Card className="border-primary/20 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-primary/5 to-primary/10">
                <CardTitle>Step 4: Select Size & Add to Cart</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-6">
                  <div>
                    <Label className="text-base font-semibold mb-3 block">Select Size</Label>
                    <div className="flex flex-wrap gap-3">
                      {selectedProduct.sizes.map(size => (
                        <Button
                          key={size}
                          variant={selectedSize === size ? 'default' : 'outline'}
                          size="lg"
                          onClick={() => setSelectedSize(size)}
                          className="min-w-[60px]"
                        >
                          {size}
                        </Button>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button 
                      onClick={handleAddToCart} 
                      className="flex-1 h-12 text-lg font-semibold" 
                      disabled={!selectedSize || (!customText && !uploadedImage)}
                      size="lg"
                    >
                      <ShoppingCart className="h-5 w-5 mr-2" />
                      Add to Cart - ₹{(selectedProduct.price_inr + 200).toLocaleString()}
                    </Button>
                    <Button variant="outline" onClick={resetDesign} size="lg" className="h-12">
                      <RotateCcw className="h-4 w-4 mr-2" />
                      Reset
                    </Button>
                  </div>
                  
                  <div className="text-center p-4 bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg">
                    <p className="text-sm text-muted-foreground">
                      Custom printing adds <span className="font-semibold text-primary">₹200</span> to the base price
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Live Preview */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24 border-primary/20 shadow-xl">
              <CardHeader className="bg-gradient-to-r from-primary/5 to-primary/10">
                <CardTitle className="flex items-center justify-between">
                  <span>Live Preview</span>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={downloadPreview}
                      className="h-8"
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="relative bg-gradient-to-br from-muted/30 to-muted/10 rounded-xl p-6 flex items-center justify-center min-h-[400px] border-2 border-dashed border-primary/20">
                  <div className="relative">
                    <img 
                      src={selectedProduct.images[0]} 
                      alt="Preview" 
                      className="w-48 h-60 object-cover rounded-lg shadow-xl border-2 border-white/50" 
                    />
                    
                    {/* Custom Image Overlay */}
                    {uploadedImage && (
                      <img 
                        src={uploadedImage} 
                        alt="Custom design" 
                        className="absolute object-contain rounded drop-shadow-lg"
                        style={{
                          left: `${imagePosition.x}%`,
                          top: `${imagePosition.y}%`,
                          transform: 'translate(-50%, -50%)',
                          width: `${imageSize}%`,
                          height: 'auto',
                          maxHeight: '40%',
                        }}
                      />
                    )}
                    
                    {/* Custom Text Overlay */}
                    {customText && (
                      <div 
                        className="absolute font-bold px-2 py-1 rounded backdrop-blur-sm"
                        style={{
                          left: `${textPosition.x}%`,
                          top: `${textPosition.y}%`,
                          transform: 'translate(-50%, -50%)',
                          fontSize: `${fontSize}px`,
                          fontFamily: fontFamily,
                          color: textColor,
                          textShadow: textColor === '#ffffff' 
                            ? '2px 2px 4px rgba(0,0,0,0.8)' 
                            : '2px 2px 4px rgba(255,255,255,0.8)',
                        }}
                      >
                        {customText}
                      </div>
                    )}
                  </div>
                </div>
                
                {/* Design Summary */}
                <div className="mt-6 p-4 bg-gradient-to-r from-muted/50 to-muted/20 rounded-lg">
                  <h4 className="font-semibold mb-3 text-center">Design Summary</h4>
                  <ul className="text-sm space-y-2">
                    <li className="flex justify-between">
                      <span>Base Product:</span>
                      <span className="font-medium">{selectedProduct.name}</span>
                    </li>
                    <li className="flex justify-between">
                      <span>Base Price:</span>
                      <span>₹{selectedProduct.price_inr}</span>
                    </li>
                    <li className="flex justify-between">
                      <span>Custom Printing:</span>
                      <span>₹200</span>
                    </li>
                    {customText && (
                      <li className="flex justify-between">
                        <span>Text:</span>
                        <span className="font-medium truncate max-w-[100px]">"{customText}"</span>
                      </li>
                    )}
                    {uploadedImage && (
                      <li className="flex justify-between">
                        <span>Custom Image:</span>
                        <span className="text-green-600">✓ Uploaded</span>
                      </li>
                    )}
                    <li className="flex justify-between pt-2 border-t border-border font-semibold text-primary">
                      <span>Total Price:</span>
                      <span>₹{(selectedProduct.price_inr + 200).toLocaleString()}</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CustomPrintingPage







// import { useState, useRef } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { Button } from '@/components/ui/button'
// import { Input } from '@/components/ui/input'
// import { Label } from '@/components/ui/label'
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
// import { Upload, Type, ShoppingCart, RotateCcw, Download, Shirt } from 'lucide-react'
// import { products } from '@/data/products'
// import { toast } from 'sonner'
// import { useStore } from '@/store/useStore'
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
// import { Slider } from '@/components/ui/slider'

// const CustomPrintingPage = () => {
//   const { addToCart } = useStore()
//   const navigate = useNavigate()

//   const [selectedProduct, setSelectedProduct] = useState(products[0])
//   const [customText, setCustomText] = useState('')
//   const [uploadedImage, setUploadedImage] = useState<string | null>(null)
//   const [textColor, setTextColor] = useState('#000000')
//   const [fontSize, setFontSize] = useState(16)
//   const [textPosition, setTextPosition] = useState({ x: 50, y: 60 })
//   const [imagePosition, setImagePosition] = useState({ x: 50, y: 40 })
//   const [imageSize, setImageSize] = useState(30)
//   const [selectedSize, setSelectedSize] = useState('')
//   const [fontFamily, setFontFamily] = useState('Arial')
//   const fileInputRef = useRef<HTMLInputElement>(null)

//   const baseProducts = products

//   const fontOptions = [
//     { value: 'Arial', label: 'Arial' },
//     { value: 'Helvetica', label: 'Helvetica' },
//     { value: 'Georgia', label: 'Georgia' },
//     { value: 'Times New Roman', label: 'Times New Roman' },
//     { value: 'Courier New', label: 'Courier New' },
//     { value: 'Verdana', label: 'Verdana' },
//   ]

//   const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0]
//     if (!file) return
//     if (!file.type.startsWith('image/')) {
//       toast.error('Please upload a valid image file')
//       return
//     }
//     if (file.size > 5 * 1024 * 1024) {
//       toast.error('Image size should be less than 5MB')
//       return
//     }
//     const reader = new FileReader()
//     reader.onload = (ev) => {
//       setUploadedImage(ev.target?.result as string)
//       toast.success('Image uploaded successfully!')
//     }
//     reader.readAsDataURL(file)
//   }

//   const handleAddToCart = () => {
//     if (!selectedSize) {
//       toast.error('Please select a size first!')
//       return
//     }
//     if (!customText && !uploadedImage) {
//       toast.error('Please add custom text or upload an image!')
//       return
//     }

//     const customDesign = {
//       text: customText,
//       textColor,
//       fontSize,
//       fontFamily,
//       textPosition,
//       uploadedImage,
//       imagePosition,
//       imageSize,
//     }

//     // Build custom product (loosened typing to avoid type errors)
//     const customProduct: any = {
//       ...selectedProduct,
//       id: `custom-${Date.now()}`,
//       name: `${selectedProduct.name} - Custom Design`,
//       price_inr: selectedProduct.price_inr + 200,
//       customDesign,
//     }

//     addToCart(customProduct, selectedSize, 1)
//     toast.success('Custom design added to cart!')
//   }

//   // Quick Buy: saves a minimal quick item and navigates to checkout
//   const handleQuickBuy = () => {
//     if (!selectedSize) {
//       toast.error('Please select a size first!')
//       return
//     }
//     if (!customText && !uploadedImage) {
//       toast.error('Please add custom text or upload an image!')
//       return
//     }

//     const customDesign = {
//       text: customText,
//       textColor,
//       fontSize,
//       fontFamily,
//       textPosition,
//       uploadedImage,
//       imagePosition,
//       imageSize,
//     }

//     const quickItem = {
//       id: `quick-${Date.now()}`,
//       productId: selectedProduct.id,
//       name: `${selectedProduct.name} - Custom Design`,
//       price_inr: selectedProduct.price_inr + 200,
//       images: selectedProduct.images,
//       customDesign,
//       size: selectedSize,
//       quantity: 1,
//     }

//     try {
//       localStorage.setItem('quickBuyItem', JSON.stringify(quickItem))
//       toast.success('Quick buy: redirecting to checkout...')
//       navigate('/checkout?quickbuy=true')
//     } catch (err) {
//       console.error('quick buy error', err)
//       toast.error('Could not start quick buy')
//     }
//   }

//   const resetDesign = () => {
//     setCustomText('')
//     setUploadedImage(null)
//     setTextColor('#000000')
//     setFontSize(16)
//     setFontFamily('Arial')
//     setTextPosition({ x: 50, y: 60 })
//     setImagePosition({ x: 50, y: 40 })
//     setImageSize(30)
//     if (fileInputRef.current) fileInputRef.current.value = ''
//     toast.success('Design reset!')
//   }

//   const downloadPreview = () => {
//     toast.info('Download feature coming soon!')
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
//       <div className="container mx-auto px-4 py-8">
//         {/* Header */}
//         <div className="text-center mb-12">
//           <div className="flex items-center justify-center gap-3 mb-4">
//             <Shirt className="h-8 w-8 text-primary" />
//             <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
//               Design Your Own
//             </h1>
//           </div>
//           <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
//             Create custom designs on premium quality apparel with our easy-to-use design tool
//           </p>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           {/* Controls */}
//           <div className="lg:col-span-2 space-y-6">
//             {/* Step 1 */}
//             <Card className="border-primary/20 shadow-lg">
//               <CardHeader className="bg-gradient-to-r from-primary/5 to-primary/10">
//                 <CardTitle className="flex items-center gap-2">
//                   <Shirt className="h-5 w-5 text-primary" />
//                   Step 1: Choose Base Product
//                 </CardTitle>
//               </CardHeader>
//               <CardContent className="p-6">
//                 <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
//                   {baseProducts.map((product) => (
//                     <div
//                       key={product.id}
//                       className={`cursor-pointer border-2 rounded-xl p-3 transition-all duration-300 hover:shadow-lg group ${
//                         selectedProduct.id === product.id
//                           ? 'border-primary ring-2 ring-primary/20 bg-primary/5'
//                           : 'border-border hover:border-primary/50'
//                       }`}
//                       onClick={() => setSelectedProduct(product)}
//                     >
//                       <div className="aspect-square overflow-hidden rounded-lg mb-3">
//                         <img
//                           src={product.images[0]}
//                           alt={product.name}
//                           className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
//                         />
//                       </div>
//                       <p className="text-sm font-medium truncate">{product.name}</p>
//                       <p className="text-sm text-primary font-semibold">₹{product.price_inr}</p>
//                     </div>
//                   ))}
//                 </div>
//               </CardContent>
//             </Card>

//             {/* Step 2 */}
//             <Card className="border-primary/20 shadow-lg">
//               <CardHeader className="bg-gradient-to-r from-primary/5 to-primary/10">
//                 <CardTitle className="flex items-center gap-2">
//                   <Upload className="h-5 w-5 text-primary" />
//                   Step 2: Upload Design Image
//                 </CardTitle>
//               </CardHeader>
//               <CardContent className="p-6">
//                 {!uploadedImage ? (
//                   <div
//                     className="border-2 border-dashed border-primary/30 rounded-xl p-8 text-center hover:border-primary/50 transition-colors cursor-pointer group"
//                     onClick={() => fileInputRef.current?.click()}
//                   >
//                     <Upload className="h-12 w-12 mx-auto text-primary/60 mb-4 group-hover:text-primary transition-colors" />
//                     <p className="text-muted-foreground mb-4">Upload your design (PNG, JPG, SVG - Max 5MB)</p>
//                     <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
//                     <Button variant="outline" className="pointer-events-none">Choose Image File</Button>
//                   </div>
//                 ) : (
//                   <div className="space-y-6">
//                     <div className="flex items-center justify-between">
//                       <Label className="text-base font-semibold">Uploaded Image</Label>
//                       <Button variant="outline" size="sm" onClick={() => { setUploadedImage(null); if (fileInputRef.current) fileInputRef.current.value = '' }}>
//                         Remove
//                       </Button>
//                     </div>

//                     <div className="flex items-start gap-6">
//                       <img src={uploadedImage || ''} alt="Uploaded design" className="w-32 h-32 object-cover rounded-lg border-2 border-primary/20 shadow-md" />
//                       <div className="flex-1 space-y-4">
//                         <div>
//                           <Label className="text-sm font-medium mb-2 block">Image Size: {imageSize}%</Label>
//                           <Slider value={[imageSize]} onValueChange={(v) => setImageSize(v[0])} max={50} min={10} step={1} className="w-full" />
//                         </div>

//                         <div className="grid grid-cols-2 gap-4">
//                           <div>
//                             <Label className="text-sm font-medium mb-2 block">X Position: {imagePosition.x}%</Label>
//                             <Slider value={[imagePosition.x]} onValueChange={(v) => setImagePosition((p) => ({ ...p, x: v[0] }))} max={80} min={20} step={1} />
//                           </div>
//                           <div>
//                             <Label className="text-sm font-medium mb-2 block">Y Position: {imagePosition.y}%</Label>
//                             <Slider value={[imagePosition.y]} onValueChange={(v) => setImagePosition((p) => ({ ...p, y: v[0] }))} max={80} min={20} step={1} />
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 )}
//               </CardContent>
//             </Card>

//             {/* Step 3 */}
//             <Card className="border-primary/20 shadow-lg">
//               <CardHeader className="bg-gradient-to-r from-primary/5 to-primary/10">
//                 <CardTitle className="flex items-center gap-2">
//                   <Type className="h-5 w-5 text-primary" />
//                   Step 3: Add Custom Text
//                 </CardTitle>
//               </CardHeader>
//               <CardContent className="p-6">
//                 <div className="space-y-6">
//                   <div>
//                     <Label className="text-base font-semibold mb-3 block">Your Text</Label>
//                     <Input value={customText} onChange={(e) => setCustomText(e.target.value)} placeholder="Enter your custom text" className="text-lg" />
//                   </div>

//                   {customText && (
//                     <div className="space-y-6 p-4 bg-muted/30 rounded-lg">
//                       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                         <div>
//                           <Label className="text-sm font-medium mb-3 block">Font Family</Label>
//                           <Select value={fontFamily} onValueChange={setFontFamily}>
//                             <SelectTrigger><SelectValue /></SelectTrigger>
//                             <SelectContent>
//                               {fontOptions.map((f) => (
//                                 <SelectItem key={f.value} value={f.value}><span style={{ fontFamily: f.value }}>{f.label}</span></SelectItem>
//                               ))}
//                             </SelectContent>
//                           </Select>
//                         </div>

//                         <div>
//                           <Label className="text-sm font-medium mb-3 block">Text Color</Label>
//                           <div className="flex gap-3">
//                             <Input type="color" value={textColor} onChange={(e) => setTextColor(e.target.value)} className="w-16 h-10 p-1 border-2" />
//                             <Input value={textColor} onChange={(e) => setTextColor(e.target.value)} placeholder="#000000" className="flex-1" />
//                           </div>
//                         </div>
//                       </div>

//                       <div>
//                         <Label className="text-sm font-medium mb-3 block">Font Size: {fontSize}px</Label>
//                         <Slider value={[fontSize]} onValueChange={(v) => setFontSize(v[0])} max={32} min={12} step={1} className="w-full" />
//                       </div>

//                       <div className="grid grid-cols-2 gap-4">
//                         <div>
//                           <Label className="text-sm font-medium mb-3 block">X Position: {textPosition.x}%</Label>
//                           <Slider value={[textPosition.x]} onValueChange={(v) => setTextPosition((p) => ({ ...p, x: v[0] }))} max={90} min={10} step={1} />
//                         </div>
//                         <div>
//                           <Label className="text-sm font-medium mb-3 block">Y Position: {textPosition.y}%</Label>
//                           <Slider value={[textPosition.y]} onValueChange={(v) => setTextPosition((p) => ({ ...p, y: v[0] }))} max={90} min={10} step={1} />
//                         </div>
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               </CardContent>
//             </Card>

//             {/* Step 4 */}
//             <Card className="border-primary/20 shadow-lg">
//               <CardHeader className="bg-gradient-to-r from-primary/5 to-primary/10"><CardTitle>Step 4: Select Size & Add to Cart</CardTitle></CardHeader>
//               <CardContent className="p-6">
//                 <div className="space-y-6">
//                   <div>
//                     <Label className="text-base font-semibold mb-3 block">Select Size</Label>
//                     <div className="flex flex-wrap gap-3">
//                       {selectedProduct.sizes.map((size) => (
//                         <Button key={size} variant={selectedSize === size ? 'default' : 'outline'} size="lg" onClick={() => setSelectedSize(size)} className="min-w-[60px]">
//                           {size}
//                         </Button>
//                       ))}
//                     </div>
//                   </div>

//                   <div className="flex flex-col sm:flex-row gap-3">
//                     <Button onClick={handleAddToCart} className="flex-1 h-12 text-lg font-semibold" disabled={!selectedSize || (!customText && !uploadedImage)} size="lg">
//                       <ShoppingCart className="h-5 w-5 mr-2" />
//                       Add to Cart - ₹{(selectedProduct.price_inr + 200).toLocaleString()}
//                     </Button>

//                     <Button variant="default" onClick={handleQuickBuy} className="flex-1 h-12 text-lg font-semibold bg-green-600 hover:bg-green-700" disabled={!selectedSize || (!customText && !uploadedImage)} size="lg">
//                       ⚡ Quick Buy
//                     </Button>

//                     <Button variant="outline" onClick={resetDesign} size="lg" className="h-12">
//                       <RotateCcw className="h-4 w-4 mr-2" />
//                       Reset
//                     </Button>
//                   </div>

//                   <div className="text-center p-4 bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg">
//                     <p className="text-sm text-muted-foreground">Custom printing adds <span className="font-semibold text-primary">₹200</span> to the base price</p>
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>
//           </div>

//           {/* Preview */}
//           <div className="lg:col-span-1">
//             <Card className="sticky top-24 border-primary/20 shadow-xl">
//               <CardHeader className="bg-gradient-to-r from-primary/5 to-primary/10">
//                 <CardTitle className="flex items-center justify-between">
//                   <span>Live Preview</span>
//                   <div className="flex gap-2">
//                     <Button variant="outline" size="sm" onClick={downloadPreview} className="h-8">
//                       <Download className="h-4 w-4" />
//                     </Button>
//                   </div>
//                 </CardTitle>
//               </CardHeader>
//               <CardContent className="p-6">
//                 <div className="relative bg-gradient-to-br from-muted/30 to-muted/10 rounded-xl p-6 flex items-center justify-center min-h-[400px] border-2 border-dashed border-primary/20">
//                   <div className="relative">
//                     <img src={selectedProduct.images[0]} alt="Preview" className="w-48 h-60 object-cover rounded-lg shadow-xl border-2 border-white/50" />

//                     {uploadedImage && (
//                       <img
//                         src={uploadedImage}
//                         alt="Custom design"
//                         className="absolute object-contain rounded drop-shadow-lg"
//                         style={{
//                           left: `${imagePosition.x}%`,
//                           top: `${imagePosition.y}%`,
//                           transform: 'translate(-50%, -50%)',
//                           width: `${imageSize}%`,
//                           height: 'auto',
//                           maxHeight: '40%',
//                         }}
//                       />
//                     )}

//                     {customText && (
//                       <div
//                         className="absolute font-bold px-2 py-1 rounded backdrop-blur-sm"
//                         style={{
//                           left: `${textPosition.x}%`,
//                           top: `${textPosition.y}%`,
//                           transform: 'translate(-50%, -50%)',
//                           fontSize: `${fontSize}px`,
//                           fontFamily,
//                           color: textColor,
//                           textShadow: textColor === '#ffffff' ? '2px 2px 4px rgba(0,0,0,0.8)' : '2px 2px 4px rgba(255,255,255,0.8)',
//                         }}
//                       >
//                         {customText}
//                       </div>
//                     )}
//                   </div>
//                 </div>

//                 <div className="mt-6 p-4 bg-gradient-to-r from-muted/50 to-muted/20 rounded-lg">
//                   <h4 className="font-semibold mb-3 text-center">Design Summary</h4>
//                   <ul className="text-sm space-y-2">
//                     <li className="flex justify-between"><span>Base Product:</span><span className="font-medium">{selectedProduct.name}</span></li>
//                     <li className="flex justify-between"><span>Base Price:</span><span>₹{selectedProduct.price_inr}</span></li>
//                     <li className="flex justify-between"><span>Custom Printing:</span><span>₹200</span></li>
//                     {customText && <li className="flex justify-between"><span>Text:</span><span className="font-medium truncate max-w-[100px]">"{customText}"</span></li>}
//                     {uploadedImage && <li className="flex justify-between"><span>Custom Image:</span><span className="text-green-600">✓ Uploaded</span></li>}
//                     <li className="flex justify-between pt-2 border-t border-border font-semibold text-primary"><span>Total Price:</span><span>₹{(selectedProduct.price_inr + 200).toLocaleString()}</span></li>
//                   </ul>
//                 </div>
//               </CardContent>
//             </Card>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default CustomPrintingPage

