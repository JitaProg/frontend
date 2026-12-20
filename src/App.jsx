import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Footer from './components/Footer'
import Header from './components/Header'
import CartDrawer from './components/cart/CartDrawer'
import './components/cart/cart.css'

const authRoutes = ['/login', '/register']

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

export default function App() {
  const { pathname } = useLocation()
  const isAuthPage = authRoutes.includes(pathname)
  const [lines, setLines] = useState([])
  const [drawer, setDrawer] = useState(null)
  const drawerOpen = drawer?.pathname === pathname

  useEffect(() => {
    setDrawer((current) => current && current.pathname !== pathname ? null : current)
  }, [pathname])

  const addToCart = (product) => {
    const unitCents = Math.round(Number(product.price.toFixed(2)) * 100)
    if (!Number.isSafeInteger(unitCents) || unitCents < 0) return

    setLines((current) =>
      current.some((line) => line.product.id === product.id)
        ? current.map((line) =>
            line.product.id === product.id ? { ...line, quantity: line.quantity + 1 } : line,
          )
        : [...current, { product, unitCents, quantity: 1 }],
    )
  }

  const updateQuantity = (id, delta) => {
    setLines((current) =>
      current.map((line) =>
        line.product.id === id ? { ...line, quantity: Math.max(1, line.quantity + delta) } : line,
      ),
    )
  }

  const removeLine = (id) => {
    setLines((current) => current.filter((line) => line.product.id !== id))
  }

  const cartCount = lines.reduce((count, line) => count + line.quantity, 0)
  const totalCents = lines.reduce((total, { unitCents, quantity }) => total + unitCents * quantity, 0)
  const cart = { lines, cartCount, totalCents, addToCart, updateQuantity, removeLine }

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      {isAuthPage ? (
        <Outlet />
      ) : (
        <>
          <Header
            cartCount={cartCount}
            cartOpen={drawerOpen}
            onOpenCart={(trigger) => setDrawer({ pathname, trigger })}
          />
          <main className="flex-1">
            <Outlet context={cart} />
          </main>
          <Footer />
          <CartDrawer
            open={drawerOpen}
            trigger={drawerOpen ? drawer.trigger : null}
            onClose={() => setDrawer((current) => current === drawer ? null : current)}
            cart={cart}
          />
        </>
      )}
    </div>
  )
}
