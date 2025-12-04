import React from 'react'
export default function SuccessPopup({ onClose }){
return (
<div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
<div className="bg-white rounded-3xl p-8 text-center max-w-sm w-full">
<div className="text-6xl mb-4">✅</div>
<h3 className="text-2xl font-bold mb-2">Order Placed!</h3>
<p className="text-gray-600 mb-4">Thanks — we will deliver soon.</p>
<button onClick={onClose} className="bg-green-500 text-white px-6 py-2 rounded-xl font-bold">OK</button>
</div>
</div>
)
}