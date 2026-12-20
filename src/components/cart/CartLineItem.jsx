import { useRef, useState } from 'react'
import { ImageOff, Minus, Plus, ShoppingBasket, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatPrice } from '../../data/products'

function CartThumbnail({ src }) {
  const [failed, setFailed] = useState(false)

  return (
    <div className="cart-line__thumb" aria-hidden="true">
      {src && !failed ? (
        <img src={src} alt="" onError={() => setFailed(true)} />
      ) : (
        <ImageOff size={23} strokeWidth={1.5} />
      )}
    </div>
  )
}

function CartLineItem({ line: { product, quantity, unitCents }, updateQuantity, removeLine }) {
  const increaseButton = useRef(null)

  const handleRemove = (event) => {
    const row = event.currentTarget.closest('li')
    const nextRemove = row.nextElementSibling?.querySelector('[data-cart-remove]')
      ?? row.previousElementSibling?.querySelector('[data-cart-remove]')
    const fallback = row.closest('[data-cart-surface]')?.querySelector('[data-cart-focus-target]')
    const focusTarget = nextRemove ?? fallback
    focusTarget?.focus()
    removeLine(product.id)
  }

  return (
    <li className="cart-line">
      <CartThumbnail key={product.image} src={product.image} />
      <div className="cart-line__description">
        <h3>{product.name}</h3>
        {product.categoryLabel && <p>{product.categoryLabel}</p>}
        <p>{formatPrice(unitCents / 100)} / {product.unit || 'unitat'}</p>
      </div>
      <div className="cart-line__stepper" role="group" aria-label={`Quantitat de ${product.name}`}>
        <button
          type="button"
          className="cart-focus"
          aria-label={`Redueix la quantitat de ${product.name}`}
          disabled={quantity === 1}
          onClick={() => {
            if (quantity === 2) increaseButton.current.focus()
            updateQuantity(product.id, -1)
          }}
        >
          <Minus aria-hidden="true" size={16} />
        </button>
        <span aria-hidden="true">{quantity}</span>
        <span className="sr-only" role="status">{quantity} {quantity === 1 ? 'unitat' : 'unitats'} de {product.name}</span>
        <button
          ref={increaseButton}
          type="button"
          className="cart-focus"
          aria-label={`Augmenta la quantitat de ${product.name}`}
          onClick={() => updateQuantity(product.id, 1)}
        >
          <Plus aria-hidden="true" size={16} />
        </button>
      </div>
      <strong className="cart-line__amount">{formatPrice((unitCents * quantity) / 100)}</strong>
      <button
        type="button"
        className="cart-icon-button cart-remove cart-focus"
        data-cart-remove
        aria-label={`Elimina ${product.name} de la cistella`}
        onClick={handleRemove}
      >
        <Trash2 aria-hidden="true" size={17} strokeWidth={1.7} />
      </button>
    </li>
  )
}

export function CartLines({ cart }) {
  return (
    <ul className="cart-lines" role="list">
      {cart.lines.map((line) => (
        <CartLineItem
          key={line.product.id}
          line={line}
          updateQuantity={cart.updateQuantity}
          removeLine={cart.removeLine}
        />
      ))}
    </ul>
  )
}

export function CartEmpty({ titleId }) {
  return (
    <div className="cart-empty">
      <span className="cart-empty__icon"><ShoppingBasket aria-hidden="true" size={26} strokeWidth={1.5} /></span>
      <h2 id={titleId}>La cistella és buida</h2>
      <p>Afegeix productes del catàleg per veure’ls aquí.</p>
      <Link to="/catalog" className="cart-action cart-focus">Ves al catàleg</Link>
    </div>
  )
}

export function CartSubtotal({ totalCents }) {
  return (
    <dl className="cart-subtotal">
      <div>
        <dt>Subtotal</dt>
        <dd aria-live="polite" aria-atomic="true">{formatPrice(totalCents / 100)}</dd>
      </div>
    </dl>
  )
}
