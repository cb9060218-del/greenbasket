import React from 'react'
import { X, Minus, Plus, Trash2 } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function CartDrawer({ isOpen, onClose, onCheckout }) {
  const { cart, subscriptions, updateQuantity, removeFromCart, updateSubscriptionQuantity, toggleSubscription, getTotal } = useCart()

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50">
      {/* Background overlay */}
      <div
        className="absolute inset-0 bg-black bg-opacity-40"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-2xl max-h-[85vh] flex flex-col">

        {/* Header */}
        <div className="p-4 border-b flex items-center justify-between">
          <h2 className="text-lg font-bold">Your Cart</h2>
          <button onClick={onClose} className="p-2 rounded-full">
            <X />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 p-4 overflow-y-auto">

          {subscriptions.length === 0 && cart.length === 0 && (
            <div className="text-center py-12 text-gray-500">Your cart is empty</div>
          )}

          {/* SUBSCRIPTIONS SECTION */}
          {subscriptions.length > 0 && (
            <div className="mb-4">
              <h3 className="text-sm font-semibold text-blue-600 mb-2">Daily Subscriptions</h3>

              <div className="space-y-3">
                {subscriptions.map(s => (
                  <div key={s.id} className="bg-blue-50 rounded-2xl p-3 border-2 border-blue-100">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-semibold text-sm">{s.name}</p>
                        <p className="text-xs text-gray-500">{s.unit}</p>
                      </div>
                      <p className="text-blue-600 font-bold">₹{s.price * s.quantity}/day</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => updateSubscriptionQuantity(s.id, -1)}
                        className="w-9 h-9 bg-white border-2 border-blue-400 rounded-xl"
                      >
                        <Minus />
                      </button>

                      <span className="w-10 text-center font-bold">{s.quantity}</span>

                      <button
                        onClick={() => updateSubscriptionQuantity(s.id, 1)}
                        className="w-9 h-9 bg-blue-500 text-white rounded-xl"
                      >
                        <Plus />
                      </button>

                      <button
                        onClick={() => toggleSubscription(s)}
                        className="ml-auto text-red-600"
                      >
                        <Trash2 />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ONE-TIME CART ITEMS */}
          {cart.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-green-600 mb-2">One-time Order</h3>

              <div className="space-y-3">
                {cart.map(it => (
                  <div key={it.id} className="bg-gray-50 rounded-2xl p-3">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-semibold text-sm">{it.name}</p>
                        <p className="text-xs text-gray-500">{it.unit}</p>
                      </div>
                      <p className="text-green-600 font-bold">₹{it.price * it.quantity}</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => updateQuantity(it.id, -1)}
                        className="w-9 h-9 bg-white border-2 border-gray-300 rounded-xl"
                      >
                        <Minus />
                      </button>

                      <span className="w-10 text-center font-bold">{it.quantity}</span>

                      <button
                        onClick={() => updateQuantity(it.id, 1)}
                        className="w-9 h-9 bg-white border-2 border-gray-300 rounded-xl"
                      >
                        <Plus />
                      </button>

                      <button
                        onClick={() => removeFromCart(it.id)}
                        className="ml-auto text-red-600"
                      >
                        <Trash2 />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Bottom Bar */}
        {(cart.length > 0 || subscriptions.length > 0) && (
          <div className="p-4 border-t bg-white">
            <div className="flex items-center justify-between mb-4">
              <span className="text-lg font-semibold">Total</span>
              <span className="text-2xl font-bold text-green-600">₹{getTotal()}</span>
            </div>
            <button
              onClick={onCheckout}
              className="w-full bg-green-500 text-white py-4 rounded-2xl font-bold"
            >
              Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
