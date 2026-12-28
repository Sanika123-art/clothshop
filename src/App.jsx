import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import { CartDrawer, Header, Home } from './components/Storefront'
import ProductDetail from './components/ProductDetail'

function readStorage(key) {
  try { return JSON.parse(localStorage.getItem(key) || '[]') } catch { return [] }
}

export default function App() {
  const [wishlist, setWishlist] = useState(() => readStorage('vastra-wishlist'))
  const [cart, setCart] = useState(() => readStorage('vastra-demo-cart'))
  const [cartOpen, setCartOpen] = useState(false)
  const [showTop, setShowTop] = useState(false)
  const location = useLocation()

  useEffect(() => { localStorage.setItem('vastra-wishlist', JSON.stringify(wishlist)) }, [wishlist])
  useEffect(() => { localStorage.setItem('vastra-demo-cart', JSON.stringify(cart)) }, [cart])
  useEffect(() => { window.scrollTo(0, 0) }, [location.pathname])
  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 500)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleWishlist = (id) => setWishlist((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
  const addToCart = (product, size = '', quantity = 1) => {
    setCart((current) => [...current, ...Array.from({ length: quantity }, () => ({ ...product, size }))])
    setCartOpen(true)
  }
  const removeFromCart = (index) => setCart((current) => current.filter((_, itemIndex) => itemIndex !== index))

  return <>
    <Header cartCount={cart.length} wishlistCount={wishlist.length} onCart={() => setCartOpen(true)} />
    <Routes>
      <Route path="/" element={<Home wishlist={wishlist} onWishlist={toggleWishlist} onAdd={addToCart} />} />
      <Route path="/product/:id" element={<ProductDetail wishlist={wishlist} onWishlist={toggleWishlist} onAdd={addToCart} />} />
      <Route path="*" element={<ProductDetail wishlist={wishlist} onWishlist={toggleWishlist} onAdd={addToCart} />} />
    </Routes>
    <AnimatePresence>{cartOpen && <CartDrawer items={cart} onClose={() => setCartOpen(false)} onRemove={removeFromCart} />}</AnimatePresence>
    <button className={`back-to-top ${showTop ? 'visible' : ''}`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"><ArrowUp size={18} /></button>
  </>
}
