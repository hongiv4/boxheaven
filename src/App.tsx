import { useState, useEffect } from 'react';
import { ShoppingBag, Minus, Plus, ArrowLeft, Check, Layers, Eye, Shield, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import './App.css';

// Types
type Page = 'home' | 'product' | 'checkout' | 'confirmation';

interface CartItem {
  quantity: number;
}

interface OrderForm {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  quantity: number;
}

// Product Data
const PRODUCT = {
  name: 'Box Heaven Acrylic Shoe Box',
  price: 49.99,
  images: ['/shoe-box-1.jpg', '/shoe-box-2.jpg', '/shoe-box-3.jpg'],
  description: 'The Box Heaven Acrylic Shoe Box is designed for sneaker collectors who want both protection and display. The crystal-clear acrylic showcases your sneakers while keeping them safe from dust and damage.',
  features: [
    'Transparent premium acrylic',
    'Stackable modular design',
    'Magnetic front door',
    'Easy access',
    'Perfect for collectors'
  ]
};

// WhatsApp Config
const WHATSAPP_NUMBER = '6738777151';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [cart, setCart] = useState<CartItem>({ quantity: 1 });
  const [selectedImage, setSelectedImage] = useState(0);
  const [orderForm, setOrderForm] = useState<OrderForm>({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    quantity: 1
  });
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll for sticky header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Navigation
  const navigateTo = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  // Cart functions
  const updateCartQuantity = (delta: number) => {
    setCart(prev => ({
      quantity: Math.max(1, prev.quantity + delta)
    }));
  };

  const updateCheckoutQuantity = (delta: number) => {
    setOrderForm(prev => ({
      ...prev,
      quantity: Math.max(1, prev.quantity + delta)
    }));
  };

  // WhatsApp order function
  const sendWhatsAppOrder = () => {
    const message = `Hello Box Heaven,

I would like to place an order.

Name: ${orderForm.fullName}
Phone: ${orderForm.phone}
Address: ${orderForm.address}
Product: ${PRODUCT.name}
Quantity: ${orderForm.quantity}

Please confirm my order. Thank you.`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
    navigateTo('confirmation');
  };

  // Floating WhatsApp
  const openWhatsAppEnquiry = () => {
    const message = encodeURIComponent('Hi Box Heaven, I have an enquiry.');
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  // Header Component
  const Header = () => (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <button 
            onClick={() => navigateTo('home')}
            className="flex items-center space-x-2"
          >
            <img 
              src="/logo.png" 
              alt="Box Heaven" 
              className="h-8 md:h-10 w-auto object-contain"
            />
          </button>
          
          <nav className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => navigateTo('home')}
              className={`text-sm font-medium transition-colors ${
                currentPage === 'home' ? 'text-[#0f2433]' : 'text-gray-600 hover:text-[#0f2433]'
              }`}
            >
              Home
            </button>
            <button 
              onClick={() => navigateTo('product')}
              className={`text-sm font-medium transition-colors ${
                currentPage === 'product' ? 'text-[#0f2433]' : 'text-gray-600 hover:text-[#0f2433]'
              }`}
            >
              Product
            </button>
            <button 
              onClick={() => navigateTo('checkout')}
              className="bg-[#0f2433] text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-[#1a3a4f] transition-colors"
            >
              Buy Now
            </button>
          </nav>

          <button 
            onClick={() => navigateTo('checkout')}
            className="md:hidden relative p-2"
          >
            <ShoppingBag className="w-6 h-6 text-[#0f2433]" />
            <span className="absolute -top-1 -right-1 bg-[#0f2433] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
              {cart.quantity}
            </span>
          </button>
        </div>
      </div>
    </header>
  );

  // Home Page
  const HomePage = () => (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-white pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center md:text-left order-2 md:order-1">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#0f2433] leading-tight mb-6">
                Protect Your Sneakers.
                <span className="block text-[#9fb3c1]">Display Them Like Art.</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-lg mx-auto md:mx-0">
                Premium Acrylic Shoe Storage Boxes for Sneaker Lovers.
              </p>
              <Button 
                onClick={() => navigateTo('product')}
                className="bg-[#0f2433] text-white px-8 py-6 text-lg rounded-full hover:bg-[#1a3a4f] transition-all transform hover:scale-105"
              >
                Shop Now
              </Button>
            </div>
            <div className="order-1 md:order-2">
              <img 
                src="/shoe-box-1.jpg" 
                alt="Box Heaven Acrylic Shoe Box"
                className="w-full max-w-md mx-auto rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Product Highlight Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img 
                src="/shoe-box-2.jpg" 
                alt="Stackable Shoe Boxes"
                className="w-full rounded-2xl shadow-xl"
              />
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#0f2433] mb-6">
                Crystal Clear Protection
              </h2>
              <ul className="space-y-4 mb-8">
                {[
                  'Crystal clear acrylic',
                  'Stackable design',
                  'Magnetic door',
                  'Dust protection',
                  'Perfect for sneaker display'
                ].map((feature, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <Check className="w-5 h-5 text-[#9fb3c1] flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button 
                onClick={() => navigateTo('product')}
                className="bg-[#0f2433] text-white px-8 py-6 text-lg rounded-full hover:bg-[#1a3a4f] transition-all"
              >
                View Product
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0f2433] text-center mb-16">
            Why Choose Box Heaven
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Layers,
                title: 'Stackable Design',
                description: 'Save Space & Stay Organized'
              },
              {
                icon: Eye,
                title: 'Crystal Clear Display',
                description: 'Showcase Your Collection'
              },
              {
                icon: Shield,
                title: 'Durable Acrylic',
                description: 'Strong and Long Lasting'
              }
            ].map((benefit, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="w-16 h-16 bg-[#0f2433] rounded-full flex items-center justify-center mx-auto mb-6">
                  <benefit.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-[#0f2433] mb-3">
                  {benefit.title}
                </h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-[#0f2433]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">
            Upgrade Your Shoe Storage Today
          </h2>
          <p className="text-[#9fb3c1] text-lg mb-10 max-w-2xl mx-auto">
            Join thousands of sneaker collectors who trust Box Heaven to protect and display their prized possessions.
          </p>
          <Button 
            onClick={() => navigateTo('checkout')}
            className="bg-white text-[#0f2433] px-10 py-6 text-lg rounded-full hover:bg-gray-100 transition-all transform hover:scale-105 font-semibold"
          >
            Buy Now
          </Button>
        </div>
      </section>
    </div>
  );

  // Product Page
  const ProductPage = () => (
    <div className="fade-in pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button 
          onClick={() => navigateTo('home')}
          className="flex items-center text-gray-600 hover:text-[#0f2433] mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Home
        </button>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div>
            <div className="aspect-square rounded-2xl overflow-hidden bg-gray-100 mb-4">
              <img 
                src={PRODUCT.images[selectedImage]} 
                alt={PRODUCT.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex space-x-4">
              {PRODUCT.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                    selectedImage === index ? 'border-[#0f2433]' : 'border-transparent'
                  }`}
                >
                  <img 
                    src={image} 
                    alt={`${PRODUCT.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-[#0f2433] mb-4">
              {PRODUCT.name}
            </h1>
            <p className="text-3xl font-semibold text-[#0f2433] mb-6">
              ${PRODUCT.price.toFixed(2)}
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              {PRODUCT.description}
            </p>

            <div className="mb-8">
              <h3 className="font-semibold text-[#0f2433] mb-4">Features:</h3>
              <ul className="space-y-2">
                {PRODUCT.features.map((feature, index) => (
                  <li key={index} className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-[#9fb3c1]" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center space-x-4 mb-8">
              <span className="text-gray-700 font-medium">Quantity:</span>
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button 
                  onClick={() => updateCartQuantity(-1)}
                  className="p-3 hover:bg-gray-100 transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 font-semibold">{cart.quantity}</span>
                <button 
                  onClick={() => updateCartQuantity(1)}
                  className="p-3 hover:bg-gray-100 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <Button 
              onClick={() => navigateTo('checkout')}
              className="w-full bg-[#0f2433] text-white py-6 text-lg rounded-full hover:bg-[#1a3a4f] transition-all"
            >
              <ShoppingBag className="w-5 h-5 mr-2" />
              Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </div>
  );

  // Checkout Page
  const CheckoutPage = () => (
    <div className="fade-in pt-24 pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <button 
          onClick={() => navigateTo('product')}
          className="flex items-center text-gray-600 hover:text-[#0f2433] mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Product
        </button>

        <h1 className="text-3xl md:text-4xl font-bold text-[#0f2433] mb-8">
          Complete Your Order
        </h1>

        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-10">
          {/* Order Summary */}
          <div className="flex items-center space-x-4 mb-8 pb-8 border-b">
            <img 
              src={PRODUCT.images[0]} 
              alt={PRODUCT.name}
              className="w-20 h-20 rounded-lg object-cover"
            />
            <div className="flex-1">
              <h3 className="font-semibold text-[#0f2433]">{PRODUCT.name}</h3>
              <p className="text-gray-600">${PRODUCT.price.toFixed(2)} each</p>
            </div>
            <div className="flex items-center border border-gray-300 rounded-lg">
              <button 
                onClick={() => updateCheckoutQuantity(-1)}
                className="p-2 hover:bg-gray-100 transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="px-3 font-semibold">{orderForm.quantity}</span>
              <button 
                onClick={() => updateCheckoutQuantity(1)}
                className="p-2 hover:bg-gray-100 transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Total */}
          <div className="flex justify-between items-center mb-8">
            <span className="text-lg font-medium text-gray-700">Total:</span>
            <span className="text-2xl font-bold text-[#0f2433]">
              ${(PRODUCT.price * orderForm.quantity).toFixed(2)}
            </span>
          </div>

          {/* Form */}
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              if (!orderForm.fullName || !orderForm.phone || !orderForm.email || !orderForm.address) {
                toast.error('Please fill in all required fields');
                return;
              }
              sendWhatsAppOrder();
            }}
            className="space-y-6"
          >
            <div>
              <Label htmlFor="fullName" className="text-[#0f2433] font-medium">
                Full Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="fullName"
                value={orderForm.fullName}
                onChange={(e) => setOrderForm(prev => ({ ...prev, fullName: e.target.value }))}
                placeholder="Enter your full name"
                className="mt-2 h-12"
                required
              />
            </div>

            <div>
              <Label htmlFor="phone" className="text-[#0f2433] font-medium">
                Phone Number <span className="text-red-500">*</span>
              </Label>
              <Input
                id="phone"
                type="tel"
                value={orderForm.phone}
                onChange={(e) => setOrderForm(prev => ({ ...prev, phone: e.target.value }))}
                placeholder="Enter your phone number"
                className="mt-2 h-12"
                required
              />
            </div>

            <div>
              <Label htmlFor="email" className="text-[#0f2433] font-medium">
                Email Address <span className="text-red-500">*</span>
              </Label>
              <Input
                id="email"
                type="email"
                value={orderForm.email}
                onChange={(e) => setOrderForm(prev => ({ ...prev, email: e.target.value }))}
                placeholder="Enter your email address"
                className="mt-2 h-12"
                required
              />
            </div>

            <div>
              <Label htmlFor="address" className="text-[#0f2433] font-medium">
                Delivery Address <span className="text-red-500">*</span>
              </Label>
              <textarea
                id="address"
                value={orderForm.address}
                onChange={(e) => setOrderForm(prev => ({ ...prev, address: e.target.value }))}
                placeholder="Enter your complete delivery address"
                className="mt-2 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0f2433] focus:border-transparent outline-none resize-none"
                rows={3}
                required
              />
            </div>

            <Button 
              type="submit"
              className="w-full bg-[#0f2433] text-white py-6 text-lg rounded-full hover:bg-[#1a3a4f] transition-all"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Place Order
            </Button>

            <p className="text-center text-sm text-gray-500">
              You will be redirected to WhatsApp to complete your order
            </p>
          </form>
        </div>
      </div>
    </div>
  );

  // Confirmation Page
  const ConfirmationPage = () => (
    <div className="fade-in min-h-screen flex items-center justify-center pt-20 pb-20">
      <div className="max-w-lg mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Check className="w-10 h-10 text-green-600" />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-[#0f2433] mb-4">
          Order Submitted!
        </h1>
        <p className="text-gray-600 mb-8">
          Thank you for your order. We've opened WhatsApp for you to confirm your order with our team.
        </p>
        <div className="space-y-4">
          <Button 
            onClick={() => navigateTo('home')}
            className="w-full bg-[#0f2433] text-white py-6 text-lg rounded-full hover:bg-[#1a3a4f] transition-all"
          >
            Continue Shopping
          </Button>
          <button 
            onClick={openWhatsAppEnquiry}
            className="w-full flex items-center justify-center text-[#0f2433] hover:underline"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            Contact us on WhatsApp
          </button>
        </div>
      </div>
    </div>
  );

  // Footer
  const Footer = () => (
    <footer className="bg-[#0f2433] text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <img 
              src="/logo.png" 
              alt="Box Heaven" 
              className="h-12 w-auto object-contain mb-4 invert"
            />
            <p className="text-[#9fb3c1]">
              Premium Acrylic Shoe Storage
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <button 
              onClick={openWhatsAppEnquiry}
              className="flex items-center text-[#9fb3c1] hover:text-white transition-colors"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              +673 877 7151
            </button>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              <button 
                onClick={() => navigateTo('home')}
                className="block text-[#9fb3c1] hover:text-white transition-colors"
              >
                Home
              </button>
              <button 
                onClick={() => navigateTo('product')}
                className="block text-[#9fb3c1] hover:text-white transition-colors"
              >
                Product
              </button>
              <button 
                onClick={() => navigateTo('checkout')}
                className="block text-[#9fb3c1] hover:text-white transition-colors"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-8 text-center text-[#9fb3c1]">
          <p>&copy; 2026 Box Heaven. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );

  // Floating WhatsApp Button
  const FloatingWhatsApp = () => (
    <button
      onClick={openWhatsAppEnquiry}
      className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-all transform hover:scale-110"
      aria-label="Contact on WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
    </button>
  );

  // Sticky Mobile Buy Button
  const StickyMobileBuy = () => (
    currentPage !== 'checkout' && currentPage !== 'confirmation' && (
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t p-4 z-40">
        <Button 
          onClick={() => navigateTo('checkout')}
          className="w-full bg-[#0f2433] text-white py-4 rounded-full hover:bg-[#1a3a4f] transition-all"
        >
          <ShoppingBag className="w-5 h-5 mr-2" />
          Buy Now
        </Button>
      </div>
    )
  );

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="min-h-screen">
        {currentPage === 'home' && <HomePage />}
        {currentPage === 'product' && <ProductPage />}
        {currentPage === 'checkout' && <CheckoutPage />}
        {currentPage === 'confirmation' && <ConfirmationPage />}
      </main>

      <div className={`${currentPage !== 'checkout' && currentPage !== 'confirmation' ? 'pb-20 md:pb-0' : ''}`}>
        <Footer />
      </div>

      <FloatingWhatsApp />
      <StickyMobileBuy />
    </div>
  );
}

export default App;
