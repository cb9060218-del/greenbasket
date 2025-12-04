import React from 'react'
import { Plus, Minus, Trash2 } from 'lucide-react'
import { useCart } from '../context/CartContext'


export default function SubscriptionCard({ item }){
const { toggleSubscription, updateSubscriptionQuantity, subscriptions } = useCart()
const subscribed = subscriptions.find(s => s.id === item.id)
const qty = subscribed ? subscribed.quantity : 0


return (
<div className="bg-white rounded-2xl shadow-sm p-4">
<img src={item.image} alt={item.name} className="w-full h-28 object-cover rounded-lg mb-3" />
<h3 className="font-semibold text-sm text-gray-800 mb-1">{item.name}</h3>
<div className="flex items-baseline gap-2 mb-1">
<span className="text-lg font-bold text-blue-600">₹{item.price}</span>
<span className="text-xs text-gray-500">/ {item.unit}</span>
</div>
<p className="text-xs text-blue-600 mb-3">{item.frequency}</p>
{qty === 0 ? (
<button onClick={() => toggleSubscription(item)} className="w-full bg-blue-500 text-white py-2 rounded-xl">Subscribe</button>
) : (
<div className="space-y-2">
<div className="flex items-center justify-between gap-2 bg-blue-50 rounded-xl p-2">
<button onClick={() => updateSubscriptionQuantity(item.id, -1)} className="w-8 h-8 bg-white border-2 border-blue-500 rounded-lg">-</button>
<div className="font-bold text-blue-600">{qty}</div>
<button onClick={() => updateSubscriptionQuantity(item.id, 1)} className="w-8 h-8 bg-blue-500 text-white rounded-lg">+</button>
</div>
<button onClick={() => toggleSubscription(item)} className="w-full bg-red-50 text-red-600 py-2 rounded-xl flex items-center justify-center gap-2"><Trash2 /> Unsubscribe</button>
</div>
)}
</div>
)
}