import React from 'react'
import { Plus, Minus, Trash2 } from 'lucide-react'
import { useCart } from '../context/CartContext'


export default function ProductCard({ product }){
const { addToCart, updateQuantity, removeFromCart } = useCart()


return (
<div className="bg-white rounded-2xl shadow-sm p-4">
<img src={product.image} alt={product.name} className="w-full h-28 object-cover rounded-lg mb-3" />
<h3 className="font-semibold text-sm text-gray-800 mb-1">{product.name}</h3>
<div className="flex items-baseline gap-2 mb-3">
<span className="text-lg font-bold text-green-600">₹{product.price}</span>
<span className="text-xs text-gray-500">/ {product.unit}</span>
</div>
<div className="flex gap-2">
<button onClick={() => addToCart(product)} className="flex-1 bg-green-500 text-white py-2 rounded-xl font-medium">Add to Cart</button>
<button onClick={() => removeFromCart(product.id)} className="p-2 bg-red-50 text-red-600 rounded-xl"><Trash2 className="w-4 h-4" /></button>
</div>
</div>
)
}