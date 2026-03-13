export default function FruitCard({ fruit, onAdd, cartQty }) {
  return (
    <div className={`relative flex flex-col rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 ${fruit.color} border border-white`}>
      {/* Badge */}
      {fruit.badge && (
        <span className={`absolute top-3 left-3 text-xs font-bold px-2 py-0.5 rounded-full ${fruit.badgeColor}`}>
          {fruit.badge}
        </span>
      )}

      {/* Emoji */}
      <div className="flex items-center justify-center pt-8 pb-4 text-7xl select-none">
        {fruit.emoji}
      </div>

      {/* Info */}
      <div className="flex flex-col gap-3 px-4 pb-4">
        <div>
          <h3 className="text-lg font-bold text-gray-800">{fruit.name}</h3>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-extrabold text-green-700">${fruit.price.toFixed(2)}</span>
            <span className="text-xs text-gray-400">{fruit.unit}</span>
          </div>
        </div>

        {cartQty > 0 ? (
          <div className="flex items-center justify-between bg-green-700 rounded-xl px-3 py-2">
            <span className="text-white text-sm font-medium">{cartQty} in cart</span>
            <button
              onClick={() => onAdd(fruit)}
              className="bg-white text-green-700 text-xs font-bold px-2 py-1 rounded-lg hover:bg-green-50 transition-colors"
            >
              + Add more
            </button>
          </div>
        ) : (
          <button
            onClick={() => onAdd(fruit)}
            className="w-full bg-green-700 hover:bg-green-600 active:bg-green-800 text-white font-semibold py-2.5 rounded-xl transition-colors duration-200"
          >
            Add to Cart
          </button>
        )}
      </div>
    </div>
  )
}
