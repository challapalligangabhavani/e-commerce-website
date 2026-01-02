import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { FaAngleDown, FaAngleUp } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
 
const Checkout = ({setOrder}) => {
  const [billingToggle, setBillingToggle] = useState(true);
  const [shippingToggle, setShippingToggle] = useState(false);
  const [paymentToggle, setPaymentToggle] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("cod");
 
  const [shippingInfo, setShippingInfo] = useState({
    address: '',
    city: '',
    zip: ''
  });
 
  const cart = useSelector(state => state.cart);
   const navigate = useNavigate()
 
  const handleOrder =() =>{
    const newOrder = {
       products: cart.products,
       orderNumber : "12344",
       shippingInformation:shippingInfo,
       totalPrice: cart.totalPrice
    }
    setOrder(newOrder)
    navigate('/order-confirmation')
  }
 
  return (
    <div className="container mx-auto py-8 min-h-96 px-4 md:px-16 lg:px-24">
      <h3 className="text-2xl font-semibold mb-4">CHECKOUT</h3>
 
      <div className="flex flex-col md:flex-row justify-between space-x-10 mt-8">
        <div className="md:w-2/3">
 
          {/* Billing */}
          <div className="border p-2 mb-6">
            <div
              className="flex items-center justify-between"
              onClick={() => setBillingToggle(!billingToggle)}
            >
              <h3 className="text-lg font-semibold mb-2">Billing Information</h3>
              {billingToggle ? <FaAngleUp /> : <FaAngleDown />}
            </div>
 
            <div className={`space-y-4 ${billingToggle ? "" : "hidden"}`}>
              <input className="w-full px-3 py-2 border" placeholder="Enter Name" />
              <input className="w-full px-3 py-2 border" placeholder="Enter Email" />
              <input className="w-full px-3 py-2 border" placeholder="Enter phone #" />
            </div>
          </div>
 
          {/* Shipping */}
          <div className="border p-2 mb-6">
            <div
              className="flex items-center justify-between"
              onClick={() => setShippingToggle(!shippingToggle)}
            >
              <h3 className="text-lg font-semibold mb-2">Shipping Information</h3>
              {shippingToggle ? <FaAngleUp /> : <FaAngleDown />}
            </div>
 
            <div className={`space-y-4 ${shippingToggle ? "" : "hidden"}`}>
              <div>
                <label className="block text-gray-700">Address</label>
                <input
                  type="text"
                  placeholder="Enter Address"
                  className="w-full px-3 py-2 border"
                  onChange={(e) =>
                    setShippingInfo({ ...shippingInfo, address: e.target.value })
                  }
                />
              </div>
 
              <div>
                <label className="block text-gray-700">City</label>
                <input
                  type="text"
                  placeholder="Enter City"
                  className="w-full px-3 py-2 border"
                  onChange={(e) =>
                    setShippingInfo({ ...shippingInfo, city: e.target.value })
                  }
                />
              </div>
 
              <div>
                <label className="block text-gray-700">ZIP-CODE</label>
                <input
                  type="text"
                  placeholder="Enter Zipcode"
                  className="w-full px-3 py-2 border"
                  onChange={(e) =>
                    setShippingInfo({ ...shippingInfo, zip: e.target.value })
                  }
                />
              </div>
            </div>
          </div>
 
          {/* Payment */}
          <div className="border p-2 mb-6">
            <div
              className="flex items-center justify-between"
              onClick={() => setPaymentToggle(!paymentToggle)}
            >
              <h3 className="text-lg font-semibold mb-2">Payment Information</h3>
              {paymentToggle ? <FaAngleUp /> : <FaAngleDown />}
            </div>
 
            <div className={`space-y-4 ${paymentToggle ? "" : "hidden"}`}>
              <div className="flex items-center">
                <input
                  type="radio"
                  checked={paymentMethod === "cod"}
                  onChange={() => setPaymentMethod("cod")}
                />
                <label className="ml-2">Cash on Delivery</label>
              </div>
 
              <div className="flex items-center">
                <input
                  type="radio"
                  checked={paymentMethod === "dc"}
                  onChange={() => setPaymentMethod("dc")}
                />
                <label className="ml-2">Debit Card</label>
              </div>
            </div>
 
            {paymentMethod === "dc" && (
              <div>
                <input className="border p-2 w-full rounded mb-2" placeholder="Card Number" />
                <input className="border p-2 w-full rounded mb-2" placeholder="Card Holder Name" />
                <input className="border p-2 w-full rounded" placeholder="MM/YY" />
              </div>
            )}
          </div>
        </div>
 
        {/* Order Summary */}
        <div className="md:w-1/3 bg-white p-6 rounded-lg shadow-md border">
          <h3>Order Summary</h3>
 
          {cart.products && cart.products.map(product => (
            <div key={product.id} className="flex gap-2 mb-2">
              <img src={product.image} alt="" className="w-12 h-12" />
              <div>
                <h4>{product.name}</h4>
                <p>${product.price} × {product.quantity}</p>
              </div>
            </div>
          ))}
 
          <div className="flex justify-between font-bold mt-4">
            <span>Total Price</span>
            <span>${cart.totalPrice.toFixed(2)}</span>
          </div>
 
          <button className="w-full mt-4 bg-red-600 text-white py-2"
          onClick={handleOrder}
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
};
 
export default Checkout;
 
 