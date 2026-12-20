import { useEffect, useRef } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Link, useOutletContext } from 'react-router-dom'
import { CartEmpty, CartLines, CartSubtotal } from '../components/cart/CartLineItem'

export default function Cart() {
  const cart = useOutletContext()
  const title = useRef(null)

  useEffect(() => {
    title.current.focus({ preventScroll: true })
  }, [])

  return (
    <section className="cart-page" data-cart-surface>
      <h1 ref={title} tabIndex={-1} data-cart-focus-target>La teva cistella</h1>
      {cart.lines.length === 0 ? (
        <CartEmpty />
      ) : (
        <div className="cart-page__layout">
          <section aria-labelledby="cart-lines-title">
            <header className="cart-page__lines-header">
              <h2 id="cart-lines-title">Productes</h2>
              <p>{cart.cartCount} {cart.cartCount === 1 ? 'unitat' : 'unitats'}</p>
            </header>
            <CartLines cart={cart} />
          </section>
          <aside className="cart-page__summary" aria-labelledby="cart-summary-title">
            <h2 id="cart-summary-title">Resum de la cistella</h2>
            <CartSubtotal totalCents={cart.totalCents} />
            <Link to="/catalog" className="cart-action cart-focus">
              <ArrowLeft aria-hidden="true" size={18} /> Seguir comprant
            </Link>
          </aside>
        </div>
      )}
    </section>
  )
}
