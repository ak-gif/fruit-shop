import { useState } from 'react'
import FruitCard from './FruitCard'
import { fruits } from '../data/fruits'

const filters = ['All', 'Popular', 'Seasonal', 'Organic', 'Sale', 'Exotic', 'Premium', 'Best Value']

export default function FruitGrid({ onAdd, cart }) {
  const [active, setActive] = useState('All')

  const displayed = active === 'All'
    ? fruits
    : fruits.filter(f => f.badge === active)

  function cartQty(id) {
    return cart.find(i => i.id === id)?.qty ?? 0
  }

  return (
    <div>
      {/* Filter chips */}
      <div className="flex flex-wrap gap-2 mb-6">
        {filters.map(f => (
          <button
            key={f}
            onClick={() => setActive(f)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors duration-200 ${
              active === f
                ? 'bg-green-700 text-white shadow'
                : 'bg-white text-gray-600 border border-gray-200 hover:border-green-400 hover:text-green-700'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Grid */}
      {displayed.length === 0 ? (
        <div className="text-center py-20 text-gray-400">No fruits match this filter.</div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {displayed.map(fruit => (
            <FruitCard
              key={fruit.id}
              fruit={fruit}
              onAdd={onAdd}
              cartQty={cartQty(fruit.id)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
