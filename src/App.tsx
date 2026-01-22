import React, { useState, useMemo } from 'react';
import imgRectangle6538 from "figma:asset/39a095c5219433210528f313f4db7ed09e8b6466.png";
import imgRectangle6539 from "figma:asset/c7319cef2b86a8f71b6765b77a10caccb7fc8b83.png";
import imgRectangle6540 from "figma:asset/1b41f753535d961cfbba08b0eb03a1902c09f7f3.png";
import imgRectangle6541 from "figma:asset/07e73d3701b2c2cf9a8054b1b2606088545c1b53.png";
import imgRectangle6542 from "figma:asset/345d9f75120e49e4b6f691447bccd48abfb67431.png";
import imgRectangle6543 from "figma:asset/28818bcf637e7596ffec2602b44c1b407fe11cf9.png";
import imgRectangle6544 from "figma:asset/d55ecea918fdfbe2d236a4386a73a981bf45f319.png";
import imgRectangle6545 from "figma:asset/464f20b81f02057b5cc69adbc19fb20af709c271.png";
import imgRectangle6546 from "figma:asset/365c8fc0f53d1bc2bad0988227099e87b4730cbc.png";
import imgRectangle6547 from "figma:asset/f286a5e73a18e796afd61d7b68c51addff2c69b6.png";

// Import all page components
import ProductListPage from './components/ProductListPage';
import ProductDetailPage from './components/ProductDetailPage';
import BasketPage from './components/BasketPage';
import CheckoutPage from './components/CheckoutPage';
import PaymentPage from './components/PaymentPage';
import ConfirmationPage from './components/ConfirmationPage';
import OrderConfirmationPage from './components/OrderConfirmationPage';
import PlaceholderPage from './components/PlaceholderPage';
import AddToCartOverlay from './components/AddToCartOverlay';
import Menu from './components/Menu';

// Enhanced product data with descriptions and locations
// 환율: 1 USD = 1,470 KRW
const PRODUCTS = [
  {
    id: 1,
    name: "마늘",
    price: "₩1,308",
    priceValue: 1308,
    farm: "Kunisaki Farms",
    images: [imgRectangle6538, imgRectangle6539],
    isFavorite: false,
    description: "진한 향과 풍부한 맛의 마늘입니다. 구워서, 볶아서, 또는 어떤 요리에든 깊은 맛을 더해줍니다.",
    location: "캘리포니아 길로이에서 Kunisaki Farms가 재배",
    dietary: ["VG", "GF", "DF"]
  },
  {
    id: 2,
    name: "스냅 완두콩",
    price: "₩3,366/100g",
    priceValue: 3366,
    farm: "Helmbolt Orchards",
    images: [imgRectangle6540, imgRectangle6539],
    isFavorite: false,
    description: "아삭하고 달콤한 스냅 완두콩으로 꼬투리까지 먹을 수 있습니다. 생으로 간식으로 즐기거나 가볍게 찜해서 자연스러운 아삭함을 유지하세요.",
    location: "캘리포니아 살리나스 밸리에서 Helmbolt Orchards가 재배",
    dietary: ["VG", "GF", "DF"]
  },
  {
    id: 3,
    name: "생강",
    price: "₩6,174/100g",
    priceValue: 6174,
    farm: "Bui Farms",
    images: [imgRectangle6541],
    isFavorite: false,
    description: "따뜻하고 매콤한 신선한 유기농 생강 뿌리입니다. 아시아 요리와 자연 건강 요법에 필수적입니다.",
    location: "하와이에서 Bui Farms가 재배",
    dietary: ["VG", "GF", "DF"]
  },
  {
    id: 4,
    name: "양파",
    price: "₩573/100g",
    priceValue: 573,
    farm: "Castelao Farms",
    images: [imgRectangle6542],
    isFavorite: false,
    description: "부드럽고 달콤한 양파로 캐러멜라이징하거나 생으로 먹기에 완벽합니다. 황 함량이 낮아 섬세하고 즐거운 맛이 납니다.",
    location: "조지아 비달리아에서 Castelao Farms가 재배",
    dietary: ["VG", "GF", "DF"]
  },
  {
    id: 5,
    name: "라즈베리",
    price: "₩5,865",
    priceValue: 5865,
    farm: "Bernal Growers",
    images: [imgRectangle6543],
    isFavorite: false,
    description: "진한 맛이 터지는 촉촉하고 새콤달콤한 라즈베리입니다. 항산화 물질이 풍부하며 간식이나 디저트로 완벽합니다.",
    location: "오레곤에서 Bernal Growers가 재배",
    dietary: ["VG", "GF", "DF"]
  },
  {
    id: 6,
    name: "바나나",
    price: "₩941/100g",
    priceValue: 941,
    farm: "Lowry Farms",
    images: [imgRectangle6544],
    isFavorite: false,
    description: "스무디, 베이킹, 또는 생으로 먹기에 완벽한 달콤하고 부드러운 바나나입니다. 칼륨과 자연 에너지의 훌륭한 공급원입니다.",
    location: "코스타리카에서 Lowry Farms가 재배",
    dietary: ["VG", "GF", "DF"]
  },
  {
    id: 7,
    name: "아보카도",
    price: "₩1,544",
    priceValue: 1544,
    farm: "Gonzalez Produce",
    images: [imgRectangle6545],
    isFavorite: false,
    description: "건강한 지방이 풍부한 크리미하고 버터 같은 아보카도입니다. 과카몰레, 토스트, 또는 샐러드와 스무디에 넣기에 완벽합니다.",
    location: "멕시코 미초아칸에서 Gonzalez Produce가 재배",
    dietary: ["VG", "GF", "DF"]
  },
  {
    id: 8,
    name: "케일",
    price: "₩2,925",
    priceValue: 2925,
    farm: "Green Growers",
    images: [imgRectangle6546],
    isFavorite: false,
    description: "영양이 풍부하고 토속적인 맛이 강한 케일입니다. 샐러드, 스무디, 또는 바삭한 케일 칩으로 훌륭합니다.",
    location: "캘리포니아 중앙 계곡에서 Green Growers가 재배",
    dietary: ["VG", "GF", "DF"]
  },
  {
    id: 9,
    name: "무",
    price: "₩1,896",
    priceValue: 1896,
    farm: "Gonzalez Produce",
    images: [imgRectangle6547],
    isFavorite: false,
    description: "신선하고 깔끔한 맛의 아삭하고 매콤한 무입니다. 샐러드, 절임, 또는 아삭한 간식으로 좋습니다.",
    location: "캘리포니아 샌디에이고 카운티에서 Gonzalez Produce가 재배",
    dietary: ["VG", "GF", "DF"]
  }
];

type SortOption = 'default' | 'a-z' | 'price';
type ViewMode = 'list' | 'detail' | 'basket' | 'checkout' | 'payment' | 'confirmation' | 'orderConfirmation' | 'newsstand' | 'about' | 'profile';

interface CartItem {
  id: number;
  name: string;
  price: string;
  priceValue: number;
  image: string;
  quantity: number;
}

interface OverlayProduct {
  id: number;
  name: string;
  image: string;
}

interface CustomerInfo {
  fullName: string;
  address: string;
  city: string;
  country: string;
  state: string;
  zipCode: string;
}

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<Set<number>>(new Set());
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOption, setSortOption] = useState<SortOption>('default');
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [selectedProduct, setSelectedProduct] = useState<typeof PRODUCTS[0] | null>(null);
  
  // Customer information from checkout
  const [customerInfo, setCustomerInfo] = useState<CustomerInfo>({
    fullName: '',
    address: '',
    city: '',
    country: '',
    state: '',
    zipCode: ''
  });
  
  // Add to cart overlay state
  const [showOverlay, setShowOverlay] = useState(false);
  const [overlayProduct, setOverlayProduct] = useState<OverlayProduct | null>(null);
  const [overlayQuantity, setOverlayQuantity] = useState(1);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = PRODUCTS.filter(product =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    switch (sortOption) {
      case 'a-z':
        return filtered.sort((a, b) => a.name.localeCompare(b.name));
      case 'price':
        return filtered.sort((a, b) => a.priceValue - b.priceValue);
      default:
        return filtered;
    }
  }, [searchTerm, sortOption]);

  const toggleFavorite = (productId: number) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(productId)) {
      newFavorites.delete(productId);
    } else {
      newFavorites.add(productId);
    }
    setFavorites(newFavorites);
  };

  const showAddToCartOverlay = (product: typeof PRODUCTS[0], quantity = 1) => {
    setOverlayProduct({
      id: product.id,
      name: product.name,
      image: product.images[0]
    });
    setOverlayQuantity(quantity);
    setShowOverlay(true);

    // Hide overlay after 1 second
    setTimeout(() => {
      setShowOverlay(false);
    }, 1000);
  };

  const addToCart = (productId?: number, quantityToAdd = 1) => {
    let targetProduct;
    
    if (productId) {
      targetProduct = PRODUCTS.find(p => p.id === productId);
    } else if (selectedProduct) {
      targetProduct = selectedProduct;
    }
    
    if (!targetProduct) return;

    // Show overlay
    showAddToCartOverlay(targetProduct, quantityToAdd);

    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === targetProduct.id);
      
      if (existingItem) {
        return prevItems.map(item =>
          item.id === targetProduct.id
            ? { ...item, quantity: item.quantity + quantityToAdd }
            : item
        );
      } else {
        return [...prevItems, {
          id: targetProduct.id,
          name: targetProduct.name,
          price: targetProduct.price,
          priceValue: targetProduct.priceValue,
          image: targetProduct.images[0],
          quantity: quantityToAdd
        }];
      }
    });
  };

  const updateCartItemQuantity = (productId: number, quantity: number) => {
    if (quantity === 0) {
      setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
    } else {
      setCartItems(prevItems =>
        prevItems.map(item =>
          item.id === productId
            ? { ...item, quantity }
            : item
        )
      );
    }
  };

  // Navigation handlers
  const handleProductClick = (product: typeof PRODUCTS[0]) => {
    setSelectedProduct(product);
    setViewMode('detail');
  };

  const handleBackToList = () => {
    setViewMode('list');
    setSelectedProduct(null);
  };

  const handleCartClick = () => {
    setViewMode('basket');
  };

  const handleBackFromBasket = () => {
    setViewMode('list');
  };

  const handleGoToCheckout = () => {
    setViewMode('checkout');
  };

  const handleBackFromCheckout = () => {
    setViewMode('basket');
  };

  const handleProceedToPayment = (customerData: CustomerInfo) => {
    setCustomerInfo(customerData);
    setViewMode('payment');
  };

  const handleBackFromPayment = () => {
    setViewMode('checkout');
  };

  const handleProceedToConfirmation = () => {
    setViewMode('confirmation');
  };

  const handleBackFromConfirmation = () => {
    setViewMode('payment');
  };

  const handleCompletePurchase = () => {
    // Show order confirmation and clear cart
    setViewMode('orderConfirmation');
    setCartItems([]);
  };

  const handleShopFromOrderConfirmation = () => {
    setViewMode('list');
    setSelectedProduct(null);
    // Reset customer info for new order
    setCustomerInfo({
      fullName: '',
      address: '',
      city: '',
      country: '',
      state: '',
      zipCode: ''
    });
  };

  const handleMenuNavigation = (screen: string) => {
    setViewMode(screen as ViewMode);
    setSelectedProduct(null);
  };

  // Render current view based on viewMode
  const renderCurrentView = () => {
    switch (viewMode) {
      case 'list':
        return (
          <ProductListPage
            products={filteredAndSortedProducts}
            favorites={favorites}
            searchTerm={searchTerm}
            sortOption={sortOption}
            cartCount={cartCount}
            onSearchChange={setSearchTerm}
            onSortChange={setSortOption}
            onToggleFavorite={toggleFavorite}
            onAddToCart={(productId) => addToCart(productId, 1)}
            onProductClick={handleProductClick}
            onMenuClick={() => setIsNavOpen(true)}
            onCartClick={handleCartClick}
          />
        );
      
      case 'detail':
        return selectedProduct ? (
          <ProductDetailPage
            product={selectedProduct}
            cartCount={cartCount}
            onBack={handleBackToList}
            onAddToCart={(quantity) => addToCart(undefined, quantity)}
            onMenuClick={() => setIsNavOpen(true)}
            onCartClick={handleCartClick}
          />
        ) : null;
      
      case 'basket':
        return (
          <BasketPage
            cartItems={cartItems}
            onBack={handleBackFromBasket}
            onMenuClick={() => setIsNavOpen(true)}
            onUpdateQuantity={updateCartItemQuantity}
            onGoToCheckout={handleGoToCheckout}
          />
        );
      
      case 'checkout':
        return (
          <CheckoutPage
            cartCount={cartCount}
            customerInfo={customerInfo}
            onBack={handleBackFromCheckout}
            onMenuClick={() => setIsNavOpen(true)}
            onProceedToPayment={handleProceedToPayment}
          />
        );
      
      case 'payment':
        return (
          <PaymentPage
            cartCount={cartCount}
            onBack={handleBackFromPayment}
            onMenuClick={() => setIsNavOpen(true)}
            onProceedToConfirmation={handleProceedToConfirmation}
          />
        );
      
      case 'confirmation':
        return (
          <ConfirmationPage
            cartItems={cartItems}
            cartCount={cartCount}
            onBack={handleBackFromConfirmation}
            onMenuClick={() => setIsNavOpen(true)}
            onUpdateQuantity={updateCartItemQuantity}
            onCompletePurchase={handleCompletePurchase}
          />
        );
      
      case 'orderConfirmation':
        return (
          <OrderConfirmationPage
            cartCount={0} // Cart is cleared after purchase
            customerInfo={customerInfo}
            onShop={handleShopFromOrderConfirmation}
            onMenuClick={() => setIsNavOpen(true)}
          />
        );
      
      case 'newsstand':
      case 'about':
      case 'profile':
        return (
          <PlaceholderPage 
            title={viewMode === 'newsstand' ? '뉴스스탠드' : viewMode === 'about' ? '회사 소개' : '내 프로필'}
            onBack={handleBackToList}
            onMenuClick={() => setIsNavOpen(true)}
            cartCount={cartCount}
          />
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      {/* iPhone 16 Container */}
      <div className="w-[393px] h-[852px] bg-[#ffffff] relative overflow-hidden rounded-[40px] shadow-2xl border-8 border-black">
        
        {renderCurrentView()}

        {/* Add to Cart Overlay */}
        <AddToCartOverlay
          isVisible={showOverlay}
          product={overlayProduct}
          quantity={overlayQuantity}
        />

        {/* Custom Menu */}
        <Menu
          isOpen={isNavOpen}
          onClose={() => setIsNavOpen(false)}
          onNavigate={handleMenuNavigation}
        />
      </div>
    </div>
  );
}