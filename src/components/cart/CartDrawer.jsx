import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, X } from 'lucide-react'
import { CartEmpty, CartLines, CartSubtotal } from './CartLineItem'

export default function CartDrawer({ open, onClose, trigger, cart }) {
  const dialog = useRef(null)
  const closeButton = useRef(null)
  const backdropPress = useRef(false)

  useLayoutEffect(() => {
    const element = dialog.current
    if (open && !element.open) {
      backdropPress.current = false
      element.showModal()
      closeButton.current.focus()
    } else if (!open && element.open) {
      element.close()
    }
  }, [open])

  const close = (restoreFocus) => {
    const element = dialog.current
    if (!element.open) return

    backdropPress.current = false
    element.close()
    onClose()
    if (restoreFocus && trigger?.isConnected) trigger.focus({ preventScroll: true })
  }

  const closeForNavigation = (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
    // Close before Link navigates so the native dialog cannot override the next page's focus.
    close(false)
  }

  return (
    <dialog
      ref={dialog}
      id="cart-drawer"
      className="cart-drawer"
      aria-labelledby="cart-drawer-title"
      onCancel={(event) => {
        event.preventDefault()
        close(true)
      }}
      onPointerDown={(event) => {
        backdropPress.current = event.target === event.currentTarget
      }}
      onClick={(event) => {
        if (backdropPress.current && event.target === event.currentTarget) close(true)
        backdropPress.current = false
      }}
    >
      <div className="cart-drawer__panel" inert={!open} data-cart-surface>
        <header className="cart-drawer__header">
          <div>
            <h2 id="cart-drawer-title">La teva cistella</h2>
            <p>{cart.cartCount} {cart.cartCount === 1 ? 'unitat' : 'unitats'}</p>
          </div>
          <button
            ref={closeButton}
            className="cart-icon-button cart-close cart-focus"
            type="button"
            aria-label="Tanca la cistella"
            data-cart-focus-target
            onClick={() => close(true)}
          >
            <X aria-hidden="true" size={21} strokeWidth={1.7} />
          </button>
        </header>
        <div
          className="cart-drawer__body"
          onClickCapture={cart.lines.length === 0 ? (event) => {
            if (event.target.closest('a[href]')) closeForNavigation(event)
          } : undefined}
        >
          {cart.lines.length > 0 ? <CartLines cart={cart} /> : <CartEmpty />}
        </div>
        {cart.lines.length > 0 && (
          <footer className="cart-drawer__footer">
            <CartSubtotal totalCents={cart.totalCents} />
            <Link to="/cart" className="cart-action cart-focus" onClick={closeForNavigation}>
              Veure la cistella <ArrowRight aria-hidden="true" size={18} />
            </Link>
          </footer>
        )}
      </div>
    </dialog>
  )
}
