import React, { useState } from "react";
import { X } from "lucide-react";
import { useCart } from "../context/CartContext";
import upiQR from "../assets/upi.png";

export default function CheckoutModal({ onClose }) {
  const { cart, subscriptions, getTotal, clearCart } = useCart();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    landmark: "",
    pincode: "",
  });

  const [paymentMode, setPaymentMode] = useState("cod"); 
  const [paymentDone, setPaymentDone] = useState(true);   // COD default = true

  const ADMIN_NUMBER = "919901930674";  
  const UPI_ID = "chandan@upi";

  // -------------------- SUBMIT ORDER ------------------------------------
  const submit = () => {
    if (!form.name || !form.phone || !form.address || !form.pincode) {
      alert("Please fill all required fields");
      return;
    }

    if (paymentMode === "upi" && !paymentDone) {
      alert("Please complete UPI payment first.");
      return;
    }

    let msg = "";

    // 🔥 Merge Payment + Order in ONE message
    if (paymentMode === "upi") {
      msg += `💸 *Payment Completed*\n`;
      msg += `Name: ${form.name}\n`;
      msg += `Amount Paid: ₹${getTotal()}\n`;
      msg += `Please attach payment screenshot 👇\n\n`;
    }

    msg += `🛒 *New Order - Green Basket*\n\n`;

    msg += `*Customer Details:*\n`;
    msg += `Name: ${form.name}\n`;
    msg += `Phone: ${form.phone}\n`;
    msg += `Address: ${form.address}\n`;
    if (form.landmark) msg += `Landmark: ${form.landmark}\n`;
    msg += `Pincode: ${form.pincode}\n\n`;

    msg += `*Payment Mode:* ${
      paymentMode === "cod" ? "Cash on Delivery (COD)" : "UPI (Paid)"
    }\n\n`;

    if (subscriptions.length > 0) {
      msg += `📦 *Daily Subscriptions*\n`;
      subscriptions.forEach((item) => {
        msg += `• ${item.name} x${item.quantity} → ₹${
          item.price * item.quantity
        }/day\n`;
      });
      msg += `\n`;
    }

    if (cart.length > 0) {
      msg += `🛍 *One-time Order*\n`;
      cart.forEach((item) => {
        msg += `• ${item.name} x${item.quantity} → ₹${
          item.price * item.quantity
        }\n`;
      });
      msg += `\n`;
    }

    msg += `💰 *Total:* ₹${getTotal()}\n\n`;
    msg += `📍 *Please share your live location.*\n`;
    msg += `Thank you 🙏`;

    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/${ADMIN_NUMBER}?text=${encoded}`, "_blank");

    clearCart();
  };

  // ----------------------------------------------------------------------

  return (
    <div className="fixed inset-0 z-50 bg-white overflow-y-auto">

      {/* HEADER */}
      <div className="sticky top-0 bg-white border-b p-4 flex items-center gap-3">
        <button onClick={onClose} className="p-2">
          <X className="w-6 h-6" />
        </button>
        <h2 className="text-xl font-bold text-gray-800">Checkout</h2>
      </div>

      <div className="p-4 space-y-4">

        {/* FORM FIELDS */}
        <div>
          <label className="block text-sm font-semibold mb-2">Name *</label>
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full px-4 py-3 border-2 rounded-xl"
            placeholder="Your name"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">Phone *</label>
          <input
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full px-4 py-3 border-2 rounded-xl"
            placeholder="Phone number"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">Address *</label>
          <textarea
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            rows="3"
            className="w-full px-4 py-3 border-2 rounded-xl"
            placeholder="House number, Street, Area"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">Landmark</label>
          <input
            value={form.landmark}
            onChange={(e) => setForm({ ...form, landmark: e.target.value })}
            className="w-full px-4 py-3 border-2 rounded-xl"
            placeholder="Nearby landmark"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">Pincode *</label>
          <input
            value={form.pincode}
            onChange={(e) => setForm({ ...form, pincode: e.target.value })}
            className="w-full px-4 py-3 border-2 rounded-xl"
            placeholder="Pincode"
          />
        </div>

        {/* ORDER SUMMARY */}
        <div className="bg-green-50 rounded-2xl p-4 mt-6">
          <h3 className="font-semibold text-gray-800 mb-3">Order Summary</h3>

          {subscriptions.length > 0 && (
            <>
              <p className="text-xs font-bold text-blue-600 mb-1">
                Daily Subscriptions
              </p>
              {subscriptions.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between text-sm mb-1"
                >
                  <span>
                    {item.name} x{item.quantity}
                  </span>
                  <span>₹{item.price * item.quantity}/day</span>
                </div>
              ))}
            </>
          )}

          {cart.length > 0 && (
            <>
              <p className="text-xs font-bold text-green-600 mt-3 mb-1">
                One-time Items
              </p>
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between text-sm mb-1"
                >
                  <span>
                    {item.name} x{item.quantity}
                  </span>
                  <span>₹{item.price * item.quantity}</span>
                </div>
              ))}
            </>
          )}

          <div className="border-t pt-3 mt-3 flex justify-between">
            <span className="font-bold">Total</span>
            <span className="text-xl font-bold text-green-600">
              ₹{getTotal()}
            </span>
          </div>
        </div>

        {/* PAYMENT MODE SECTION */}
        <div className="bg-gray-50 p-4 rounded-2xl mt-4">
          <h3 className="text-lg font-bold mb-3 text-gray-800">
            Select Payment Method
          </h3>

          <div className="space-y-3">
            {/* COD */}
            <div
              onClick={() => {
                setPaymentMode("cod");
                setPaymentDone(true);
              }}
              className={`p-3 rounded-xl border cursor-pointer ${
                paymentMode === "cod"
                  ? "border-green-600 bg-green-50"
                  : "border-gray-300"
              }`}
            >
              <p className="font-medium text-gray-800">Cash On Delivery</p>
              <p className="text-xs text-gray-600">
                Pay after receiving your items
              </p>
            </div>

            {/* UPI */}
            <div
              onClick={() => {
                setPaymentMode("upi");
                setPaymentDone(false);
              }}
              className={`p-3 rounded-xl border cursor-pointer ${
                paymentMode === "upi"
                  ? "border-green-600 bg-green-50"
                  : "border-gray-300"
              }`}
            >
              <p className="font-medium text-gray-800">UPI Payment</p>
              <p className="text-xs text-gray-600">Pay now using UPI QR</p>
            </div>
          </div>
        </div>

        {/* UPI QR SECTION */}
        {paymentMode === "upi" && (
          <div className="bg-white border p-4 mt-4 rounded-2xl">
            <h3 className="text-lg font-bold mb-3 text-gray-800">
              Pay Using UPI
            </h3>

            <img
              src={upiQR}
              alt="UPI QR"
              className="w-52 h-52 mx-auto rounded-xl mb-4 border"
            />

            <p className="text-center text-lg font-semibold text-green-600">
              ₹{getTotal()}
            </p>
            <p className="text-center text-gray-600 text-sm mb-2">
              UPI ID: {UPI_ID}
            </p>

            {/* MARK PAYMENT PAID */}
            <button
              onClick={() => {
                setPaymentDone(true);
                alert("Payment Marked as Completed. Now click PLACE ORDER.");
              }}
              className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold text-sm"
            >
              I Have Paid
            </button>
          </div>
        )}

        {/* PLACE ORDER BUTTON */}
        <button
          onClick={submit}
          disabled={!paymentDone}
          className={`w-full py-4 mb-10 rounded-2xl font-bold text-lg ${
            paymentDone
              ? "bg-green-600 text-white"
              : "bg-gray-300 text-gray-600"
          }`}
        >
          Place Order
        </button>
      </div>
    </div>
  );
}
