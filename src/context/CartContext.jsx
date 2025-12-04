import React, { createContext, useContext, useState } from 'react'


const CartContext = createContext()


export function CartProvider({ children }){
const [cart, setCart] = useState([])
const [subscriptions, setSubscriptions] = useState([])


const addToCart = (product) => {
setCart(prev => {
const found = prev.find(p => p.id === product.id)
if(found) return prev.map(p => p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p)
return [...prev, { ...product, quantity: 1 }]
})
}


const updateQuantity = (id, delta) => {
setCart(prev => prev.map(p => p.id === id ? { ...p, quantity: p.quantity + delta } : p).filter(p => p.quantity > 0))
}


const removeFromCart = (id) => setCart(prev => prev.filter(p => p.id !== id))


const toggleSubscription = (item) => {
setSubscriptions(prev => {
const found = prev.find(s => s.id === item.id)
if(found) return prev.filter(s => s.id !== item.id)
return [...prev, { ...item, quantity: 1 }]
})
}


const updateSubscriptionQuantity = (id, delta) => {
setSubscriptions(prev => prev.map(s => s.id === id ? { ...s, quantity: s.quantity + delta } : s).filter(s => s.quantity > 0))
}


const clearCart = () => { setCart([]); setSubscriptions([]) }


const getTotal = () => cart.reduce((sum, it) => sum + it.price * it.quantity, 0)
const getTotalItems = () => cart.reduce((sum, it) => sum + it.quantity, 0)


return (
<CartContext.Provider value={{ cart, subscriptions, addToCart, updateQuantity, removeFromCart, toggleSubscription, updateSubscriptionQuantity, clearCart, getTotal, getTotalItems }}>
{children}
</CartContext.Provider>
)
}


export function useCart(){
return useContext(CartContext)
}