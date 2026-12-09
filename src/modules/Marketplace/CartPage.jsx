import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, Trash2, Plus, Minus, CheckCircle, CreditCard } from 'lucide-react';
import { Toast } from '../../components/UI';

export default function CartPage() {
  const { cart, removeFromCart, updateCartQty, placeOrdersFromCart } = useApp();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [address, setAddress] = useState(user?.address || '22 Anna Nagar, Chennai, Tamil Nadu');
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [placedOrders, setPlacedOrders] = useState([]);
  const [ordered, setOrdered] = useState(false);
  const [toast, setToast] = useState(null);

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  const handleOrder = () => {
    if (!address.trim()) {
      setToast({ msg: 'Please enter a delivery address', type: 'error' });
      return;
    }
    if (cart.length === 0) {
      setToast({ msg: 'Your cart is empty', type: 'error' });
      return;
    }
    const created = placeOrdersFromCart({
      items: cart,
      buyer: user?.name || 'Priya Sharma',
      buyerId: user?.id || 3,
      address,
      paymentMethod,
    });
    setPlacedOrders(created);
    setOrdered(true);
  };

  if (ordered) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center max-w-lg mx-auto">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
          <CheckCircle size={40} className="text-green-500" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Order Placed Successfully!</h2>
        <p className="text-gray-500 mb-4">
          {placedOrders.length} order(s) sent to the RuralERP artisan & cluster workflow ({placedOrders.map(o => o.id).join(', ')}).
        </p>
        <div className="bg-purple-50 border border-purple-100 rounded-xl p-3 text-xs text-purple-700 mb-6 w-full">
          Payment Mode: <strong>{paymentMethod}</strong> · Status: <strong>{paymentMethod === 'COD' ? 'Pending (Pay on Delivery)' : 'Paid'}</strong>
        </div>
        <div className="flex gap-3">
          <button onClick={() => navigate('/buyer/orders')} className="btn-primary">Track Orders</button>
          <button onClick={() => { setOrdered(false); navigate('/buyer'); }} className="btn-secondary">Continue Shopping</button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-gray-800">Shopping Cart ({cart.length} items)</h2>

      {cart.length === 0 ? (
        <div className="card text-center py-16">
          <ShoppingCart size={40} className="text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 mb-4">Your cart is empty</p>
          <button onClick={() => navigate('/buyer')} className="btn-primary">Browse Products</button>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {cart.map(item => (
              <div key={item.id} className="card flex gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-xl flex-shrink-0"
                  onError={e => { e.target.src = 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400&q=80'; }}
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-800 text-sm">{item.name}</h3>
                  <p className="text-xs text-gray-400">by {item.artisan}</p>
                  <p className="text-purple-700 font-bold mt-1">₹{item.price.toLocaleString()}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
                      <button onClick={() => updateCartQty(item.id, item.qty - 1)} className="w-6 h-6 flex items-center justify-center hover:bg-white rounded transition-colors"><Minus size={12} /></button>
                      <span className="text-sm font-medium w-6 text-center">{item.qty}</span>
                      <button onClick={() => updateCartQty(item.id, item.qty + 1)} className="w-6 h-6 flex items-center justify-center hover:bg-white rounded transition-colors"><Plus size={12} /></button>
                    </div>
                    <span className="text-sm font-semibold text-gray-700">₹{(item.price * item.qty).toLocaleString()}</span>
                  </div>
                </div>
                <button onClick={() => removeFromCart(item.id)} className="text-red-400 hover:text-red-600 p-1 self-start"><Trash2 size={16} /></button>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <div className="card">
              <h3 className="font-semibold text-gray-800 mb-4">Order Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-gray-600"><span>Subtotal</span><span>₹{total.toLocaleString()}</span></div>
                <div className="flex justify-between text-gray-600"><span>Shipping</span><span className="text-green-600 font-medium">Free Cluster Delivery</span></div>
                <div className="flex justify-between font-bold text-gray-800 text-base border-t border-gray-100 pt-2 mt-2"><span>Total</span><span>₹{total.toLocaleString()}</span></div>
              </div>
            </div>

            <div className="card">
              <h3 className="font-semibold text-gray-800 mb-3">Delivery Address</h3>
              <textarea
                className="input-field resize-none"
                rows={3}
                value={address}
                onChange={e => setAddress(e.target.value)}
                placeholder="Enter full delivery address"
              />
            </div>

            <div className="card">
              <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <CreditCard size={16} className="text-purple-600" /> Payment Method
              </h3>
              <div className="space-y-2 text-sm">
                {[
                  { id: 'UPI', label: 'UPI (GPay / PhonePe / BHIM)' },
                  { id: 'Card', label: 'Credit / Debit Card' },
                  { id: 'COD', label: 'Cash on Delivery (Pay after Delivery)' },
                ].map(pm => (
                  <label key={pm.id} className={`flex items-center gap-2.5 p-2.5 rounded-xl border cursor-pointer ${paymentMethod === pm.id ? 'border-purple-500 bg-purple-50' : 'border-gray-200'}`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === pm.id}
                      onChange={() => setPaymentMethod(pm.id)}
                      className="accent-purple-600"
                    />
                    <span className="font-medium text-gray-700">{pm.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <button onClick={handleOrder} className="btn-primary w-full py-3 text-base">Place Order (₹{total.toLocaleString()})</button>
          </div>
        </div>
      )}
      {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
