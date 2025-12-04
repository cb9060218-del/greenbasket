import React from 'react'
import CustomerHome from './pages/CustomerHome'
import { CartProvider } from './context/CartContext'


export default function App(){
return (
<CartProvider>
<CustomerHome />
</CartProvider>
)
}