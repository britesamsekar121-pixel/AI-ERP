import { useState } from 'react';
import { Search, Heart, ShoppingCart, Star, Eye, MapPin } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { Toast, Modal } from '../../components/UI';
import { useNavigate } from 'react-router-dom';
import { PRODUCT_CATEGORIES } from '../../data/mockData';

const CATEGORIES = ['All', ...PRODUCT_CATEGORIES];

export default function Marketplace() {
  const { products, cart, addToCart, wishlist, toggleWishlist } = useApp();
  const { user } = useAuth();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('default');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [toast, setToast] = useState(null);
  const navigate = useNavigate();

  let filtered = products.filter(p => {
    const ms =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.artisan.toLowerCase().includes(search.toLowerCase()) ||
      (p.cluster || '').toLowerCase().includes(search.toLowerCase());
    const mc = category === 'All' || p.category === category;
    return ms && mc;
  });

  if (sort === 'price-asc') filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sort === 'rating') filtered = [...filtered].sort((a, b) => b.rating - a.rating);

  const handleAddToCart = (p, count = 1) => {
    addToCart(p, count);
    setToast({ msg: `${p.name} (×${count}) added to cart!`, type: 'success' });
  };

  const openDetail = (p) => {
    setQty(1);
    setSelectedProduct(p);
  };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 text-white">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold mb-1">Artisan Marketplace</h2>
            <p className="text-white/85 text-sm">Browse & buy authentic handcrafted products directly from rural clusters</p>
          </div>
          {user?.role === 'buyer' && (
            <button
              onClick={() => navigate('/buyer/cart')}
              className="bg-white text-purple-700 font-semibold text-sm px-4 py-2.5 rounded-xl flex items-center gap-2 hover:bg-purple-50 transition-colors self-start sm:self-auto"
            >
              <ShoppingCart size={16} /> View Cart ({cartCount})
            </button>
          )}
        </div>
        <div className="mt-4 relative">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            className="w-full pl-11 pr-4 py-3 rounded-xl text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-white/50"
            placeholder="Search products, artisans, or clusters..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex gap-2 flex-wrap">
          {CATEGORIES.map(c => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${category === c ? 'bg-blue-600 text-white shadow-sm' : 'bg-white text-gray-600 border border-gray-200 hover:border-blue-300'}`}
            >
              {c}
            </button>
          ))}
        </div>
        <select className="input-field w-44" value={sort} onChange={e => setSort(e.target.value)}>
          <option value="default">Sort: Default</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      <p className="text-sm text-gray-500">{filtered.length} products found</p>

      {/* Products Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filtered.map(p => (
          <div key={p.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-200 group flex flex-col">
            <div className="relative overflow-hidden cursor-pointer" onClick={() => openDetail(p)}>
              <img
                src={p.image}
                alt={p.name}
                className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-300"
                onError={e => { e.target.src = 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400&q=80'; }}
              />
              <button
                onClick={e => { e.stopPropagation(); toggleWishlist(p.id); }}
                className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center shadow-sm transition-colors ${wishlist.includes(p.id) ? 'bg-red-500 text-white' : 'bg-white text-gray-400 hover:text-red-500'}`}
                aria-label="Toggle wishlist"
              >
                <Heart size={15} className={wishlist.includes(p.id) ? 'fill-current' : ''} />
              </button>
              <span className="absolute top-3 left-3 bg-white/95 text-xs font-medium px-2.5 py-1 rounded-full text-gray-700">{p.category}</span>
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <h3 onClick={() => openDetail(p)} className="font-semibold text-gray-800 text-sm mb-1 line-clamp-1 cursor-pointer hover:text-purple-600">
                  {p.name}
                </h3>
                <p className="text-xs text-gray-400 mb-2">by {p.artisan} · {p.cluster}</p>
                <p className="text-xs text-gray-500 line-clamp-2 mb-3">{p.description}</p>
                <div className="flex items-center gap-1 mb-3">
                  <Star size={13} className="text-yellow-400 fill-current" />
                  <span className="text-xs font-medium text-gray-700">{p.rating}</span>
                  <span className="text-xs text-gray-400">({p.reviews})</span>
                </div>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-gray-50">
                <div>
                  <p className="text-lg font-bold text-purple-700">₹{p.price.toLocaleString()}</p>
                  <p className="text-xs text-gray-400">{p.stock > 0 ? `Stock: ${p.stock}` : 'Out of stock'}</p>
                </div>
                <div className="flex gap-1.5">
                  <button onClick={() => openDetail(p)} className="bg-gray-100 hover:bg-gray-200 text-gray-700 p-2.5 rounded-xl transition-colors" title="View Product">
                    <Eye size={16} />
                  </button>
                  <button
                    onClick={() => handleAddToCart(p, 1)}
                    disabled={p.stock === 0}
                    className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white p-2.5 rounded-xl transition-colors"
                    title="Add to Cart"
                  >
                    <ShoppingCart size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16">
          <Search size={40} className="text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">No products found. Try a different search or category.</p>
        </div>
      )}

      {/* Product Detail Modal */}
      <Modal open={!!selectedProduct} onClose={() => setSelectedProduct(null)} title={selectedProduct?.name || 'Product Details'}>
        {selectedProduct && (
          <div className="space-y-4">
            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              className="w-full h-56 object-cover rounded-xl"
              onError={e => { e.target.src = 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400&q=80'; }}
            />
            <div className="flex items-center justify-between">
              <span className="badge bg-purple-100 text-purple-700">{selectedProduct.category}</span>
              <div className="flex items-center gap-1">
                <Star size={14} className="text-yellow-400 fill-current" />
                <span className="text-sm font-semibold">{selectedProduct.rating}</span>
                <span className="text-xs text-gray-400">({selectedProduct.reviews} reviews)</span>
              </div>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">{selectedProduct.description}</p>
            <div className="bg-gray-50 rounded-xl p-3 text-sm space-y-1">
              <p><span className="text-gray-500">Artisan:</span> <strong>{selectedProduct.artisan}</strong></p>
              <p className="flex items-center gap-1"><MapPin size={14} className="text-purple-600" /> <span className="text-gray-500">Cluster:</span> <strong>{selectedProduct.cluster}</strong></p>
              <p><span className="text-gray-500">Availability:</span> <strong>{selectedProduct.stock} units in stock</strong></p>
            </div>
            <div className="flex items-center justify-between pt-2">
              <div>
                <p className="text-xs text-gray-400">Unit Price</p>
                <p className="text-2xl font-bold text-purple-700">₹{selectedProduct.price.toLocaleString()}</p>
              </div>
              <div className="flex items-center gap-2">
                <label className="text-xs text-gray-500">Qty:</label>
                <input
                  type="number"
                  min={1}
                  max={Math.max(1, selectedProduct.stock)}
                  value={qty}
                  onChange={e => setQty(Math.max(1, Math.min(selectedProduct.stock || 1, Number(e.target.value) || 1)))}
                  className="input-field w-20 py-1.5 text-center"
                />
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => {
                  handleAddToCart(selectedProduct, qty);
                  setSelectedProduct(null);
                }}
                disabled={selectedProduct.stock === 0}
                className="btn-primary flex-1 flex items-center justify-center gap-2"
              >
                <ShoppingCart size={16} /> Add to Cart
              </button>
              {user?.role === 'buyer' && (
                <button
                  onClick={() => {
                    handleAddToCart(selectedProduct, qty);
                    setSelectedProduct(null);
                    navigate('/buyer/cart');
                  }}
                  disabled={selectedProduct.stock === 0}
                  className="btn-success flex-1"
                >
                  Buy Now
                </button>
              )}
            </div>
          </div>
        )}
      </Modal>

      {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
