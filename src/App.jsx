import { useState } from 'react'
import Header from './components/Header'
import FruitGrid from './components/FruitGrid'
import CartDrawer from './components/CartDrawer'

export default function App() {
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)

  function addToCart(fruit) {
    setCart(prev => {
      const existing = prev.find(i => i.id === fruit.id)
      if (existing) {
        return prev.map(i => i.id === fruit.id ? { ...i, qty: i.qty + 1 } : i)
      }
      return [...prev, { ...fruit, qty: 1 }]
    })
  }

  function removeFromCart(id) {
    setCart(prev => prev.filter(i => i.id !== id))
  }

  function updateQty(id, delta) {
    setCart(prev =>
      prev
        .map(i => i.id === id ? { ...i, qty: i.qty + delta } : i)
        .filter(i => i.qty > 0)
    )
  }

  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0)

  return (
    <div className="min-h-screen bg-amber-50">
      <Header totalItems={totalItems} onCartClick={() => setCartOpen(true)} />
      <main className="max-w-7xl mx-auto px-4 py-10">
        <h2 className="text-3xl font-bold text-green-800 mb-2">Fresh Fruits</h2>
        <p className="text-gray-500 mb-8">Farm-fresh fruits delivered to your door</p>
        <FruitGrid onAdd={addToCart} cart={cart} />
      </main>
      <CartDrawer
        open={cartOpen}
        cart={cart}
        onClose={() => setCartOpen(false)}
        onRemove={removeFromCart}
        onUpdateQty={updateQty}
      />
    </div>
  )
}
