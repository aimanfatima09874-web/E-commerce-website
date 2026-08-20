import { useState } from 'react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { supabase } from '../supabaseClient'

export default function Cart() {
  const { cartItems, increaseQty, decreaseQty, removeFromCart, clearCart, totalPrice } = useCart()
  const { user } = useAuth()
  const [placing, setPlacing] = useState(false)
  const [error, setError] = useState(null)

  async function handlePlaceOrder() {
    if (cartItems.length === 0) return
    setError(null)
    setPlacing(true)

    const orderPayload = {
      user_id: user ? user.id : null,
      items: cartItems.map((item) => ({
        product_id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      })),
      total: totalPrice,
    }

    const { error } = await supabase.from('orders').insert(orderPayload)

    if (error) {
      setError(error.message)
    } else {
      alert('Order placed successfully! 🎉')
      clearCart()
    }
    setPlacing(false)
  }

  if (cartItems.length === 0) {
    return (
      <main className="page">
        <div className="section-heading">
          <p className="eyebrow">Checkout</p>
          <h2>Your Cart</h2>
        </div>
        <p className="center-msg">Your cart is empty. Go add some products!</p>
      </main>
    )
  }

  return (
    <main className="page">
      <div className="section-heading">
        <p className="eyebrow">Checkout</p>
        <h2>Your Cart</h2>
      </div>

      <div className="cart-list">
        {cartItems.map((item) => (
          <div key={item.id} className="cart-row">
            <div className="cart-row-info">
              <h3>{item.name}</h3>
              <p>${Number(item.price).toFixed(2)} each</p>
            </div>
            <div className="qty-controls">
              <button onClick={() => decreaseQty(item.id)}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => increaseQty(item.id)}>+</button>
            </div>
            <div className="cart-row-total">${(item.price * item.quantity).toFixed(2)}</div>
            <button className="btn-link remove" onClick={() => removeFromCart(item.id)}>
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <h2>Total: ${totalPrice.toFixed(2)}</h2>
        {error && <p className="form-error">{error}</p>}
        <button className="btn-primary" onClick={handlePlaceOrder} disabled={placing}>
          {placing ? 'Placing order...' : 'Place Order'}
        </button>
      </div>
    </main>
  )
}