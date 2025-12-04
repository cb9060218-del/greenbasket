import React, { useState } from 'react'
import Header from '../components/Header'
import ProductCard from '../components/ProductCard'
import SubscriptionCard from '../components/SubscriptionCard'
import CartDrawer from '../components/CartDrawer'
import CheckoutModal from '../components/CheckoutModal'
import SuccessPopup from '../components/SuccessPopup'
import { products } from '../data/products'
import { subscriptions as subsData } from '../data/subscriptions'


export default function CustomerHome(){
const [cartOpen, setCartOpen] = useState(false)
const [checkoutOpen, setCheckoutOpen] = useState(false)
const [orderSuccess, setOrderSuccess] = useState(false)


return (
<div className="min-h-screen bg-gray-50">
<Header onOpenCart={() => setCartOpen(true)} />


<main className="px-4 pb-24">
<section className="mt-4">
<div className="bg-gradient-to-br from-green-400 to-green-500 text-white p-5 rounded-2xl">
<h2 className="text-2xl font-bold">Fresh Fruits & Vegetables</h2>
<p className="text-sm mt-1">Locally sourced · Delivered fast</p>
</div>
</section>


<section className="mt-6">
<h3 className="font-semibold text-gray-800 mb-3">Daily Subscriptions</h3>
<div className="grid grid-cols-2 gap-3">
{subsData.map(s => <SubscriptionCard key={s.id} item={s} />)}
</div>
</section>


<section className="mt-6">
<h3 className="font-semibold text-gray-800 mb-3">Available Products</h3>
<div className="grid grid-cols-2 gap-3">
{products.map(p => <ProductCard key={p.id} product={p} />)}
</div>
</section>
</main>


<CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} onCheckout={() => { setCartOpen(false); setCheckoutOpen(true) }} />


{checkoutOpen && <CheckoutModal onClose={() => setCheckoutOpen(false)} onSuccess={() => { setCheckoutOpen(false); setOrderSuccess(true) }} />}


{orderSuccess && <SuccessPopup onClose={() => setOrderSuccess(false)} />}
</div>
)
}