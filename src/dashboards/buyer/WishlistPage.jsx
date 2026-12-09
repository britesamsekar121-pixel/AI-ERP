import { useApp } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { Heart, ShoppingCart } from 'lucide-react';

export default function WishlistPage() {
  const { products, wishlist, toggleWishlist, addToCart } = useApp();
  const navigate = useNavigate();
  const wishlistProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-gray-800">My Wishlist ({wishlistProducts.length})</h2>
      {wishlistProducts.length === 0 ? (
        <div className="card text-center py-16">
          <Heart size={40} className="text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 mb-4">Your wishlist is empty</p>
          <button onClick={()=>navigate('/buyer')} className="btn-primary">Browse Products</button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {wishlistProducts.map(p => (
            <div key={p.id} className="card p-0 overflow-hidden hover:shadow-md transition-shadow">
              <div className="relative">
                <img src={p.image} alt={p.name} className="w-full h-40 object-cover" />
                <button onClick={()=>toggleWishlist(p.id)} className="absolute top-2 right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm">
                  <Heart size={16} className="text-red-500 fill-current" />
                </button>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-800 text-sm">{p.name}</h3>
                <p className="text-lg font-bold text-purple-700 mt-1">₹{p.price.toLocaleString()}</p>
                <button onClick={()=>{ addToCart(p); navigate('/buyer/cart'); }} className="btn-primary w-full mt-3 text-sm py-2 flex items-center justify-center gap-2">
                  <ShoppingCart size={15} /> Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
