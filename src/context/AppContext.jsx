import { createContext, useContext, useState, useEffect } from 'react';
import {
  INITIAL_PRODUCTS,
  INITIAL_ORDERS,
  INITIAL_INVENTORY,
  MOCK_ARTISANS,
  MOCK_MATERIALS,
  INITIAL_SUPPLIER_POS,
  INITIAL_ATTENDANCE,
  MOCK_ALERTS,
} from '../data/mockData';

const AppContext = createContext(null);

const readLS = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

export function AppProvider({ children }) {
  const [products, setProducts] = useState(() => readLS('erp_products', INITIAL_PRODUCTS));
  const [orders, setOrders] = useState(() => readLS('erp_orders', INITIAL_ORDERS));
  const [inventory, setInventory] = useState(() => readLS('erp_inventory', INITIAL_INVENTORY));
  const [artisans, setArtisans] = useState(() => readLS('erp_artisans', MOCK_ARTISANS));
  const [materials, setMaterials] = useState(() => readLS('erp_materials', MOCK_MATERIALS));
  const [purchaseOrders, setPurchaseOrders] = useState(() => readLS('erp_purchase_orders', INITIAL_SUPPLIER_POS));
  const [attendance, setAttendance] = useState(() => readLS('erp_attendance', INITIAL_ATTENDANCE));
  const [publishedAds, setPublishedAds] = useState(() => readLS('erp_published_ads', []));
  const [appliedOpportunities, setAppliedOpportunities] = useState(() => readLS('erp_applied_opps', []));
  const [alerts, setAlerts] = useState(() => readLS('erp_alerts', MOCK_ALERTS.map(a => ({ ...a, acknowledged: false }))));
  const [cart, setCart] = useState(() => readLS('erp_cart', []));
  const [wishlist, setWishlist] = useState(() => readLS('erp_wishlist', []));
  const [notifications, setNotifications] = useState(() =>
    readLS('erp_notifications', [
      { id: 1, msg: 'New order ORD-007 received', read: false, time: '5m ago' },
      { id: 2, msg: 'Low stock alert: Natural Dyes (8 kg)', read: false, time: '1h ago' },
      { id: 3, msg: 'Payment received for ORD-001', read: true, time: '2h ago' },
    ])
  );

  useEffect(() => { localStorage.setItem('erp_products', JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem('erp_orders', JSON.stringify(orders)); }, [orders]);
  useEffect(() => { localStorage.setItem('erp_inventory', JSON.stringify(inventory)); }, [inventory]);
  useEffect(() => { localStorage.setItem('erp_artisans', JSON.stringify(artisans)); }, [artisans]);
  useEffect(() => { localStorage.setItem('erp_materials', JSON.stringify(materials)); }, [materials]);
  useEffect(() => { localStorage.setItem('erp_purchase_orders', JSON.stringify(purchaseOrders)); }, [purchaseOrders]);
  useEffect(() => { localStorage.setItem('erp_attendance', JSON.stringify(attendance)); }, [attendance]);
  useEffect(() => { localStorage.setItem('erp_published_ads', JSON.stringify(publishedAds)); }, [publishedAds]);
  useEffect(() => { localStorage.setItem('erp_applied_opps', JSON.stringify(appliedOpportunities)); }, [appliedOpportunities]);
  useEffect(() => { localStorage.setItem('erp_alerts', JSON.stringify(alerts)); }, [alerts]);
  useEffect(() => { localStorage.setItem('erp_cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem('erp_wishlist', JSON.stringify(wishlist)); }, [wishlist]);
  useEffect(() => { localStorage.setItem('erp_notifications', JSON.stringify(notifications)); }, [notifications]);

  const addNotification = (msg) => {
    setNotifications(prev => [{ id: Date.now() + Math.random(), msg, read: false, time: 'Just now' }, ...prev].slice(0, 15));
  };

  const markNotificationRead = (id) => setNotifications(prev => prev.map(n => (n.id === id ? { ...n, read: true } : n)));
  const markAllNotificationsRead = () => setNotifications(prev => prev.map(n => ({ ...n, read: true })));

  // Products CRUD
  const addProduct = (product, currentUser) => {
    const newProduct = {
      ...product,
      id: Date.now(),
      artisan: product.artisan || currentUser?.name || 'Ravi Kumar',
      artisanId: product.artisanId || currentUser?.id || 2,
      cluster: product.cluster || currentUser?.cluster || 'Thanjavur',
      rating: 4.5,
      reviews: 0,
    };
    setProducts(prev => [newProduct, ...prev]);
    addNotification(`New product added: ${newProduct.name}`);
    return newProduct;
  };

  const updateProduct = (id, updates) => setProducts(prev => prev.map(p => (p.id === id ? { ...p, ...updates } : p)));
  const deleteProduct = (id) => setProducts(prev => prev.filter(p => p.id !== id));

  // Artisans
  const registerArtisanRecord = (userData) => {
    setArtisans(prev => [
      {
        id: userData.id,
        name: userData.name,
        category: userData.category || 'Handicrafts',
        cluster: userData.cluster || 'Thanjavur',
        products: 0,
        orders: 0,
        earnings: 0,
        status: 'Active',
        joined: userData.joined || new Date().toISOString().split('T')[0],
        attendance: '100%',
      },
      ...prev,
    ]);
  };

  // Cart
  const addToCart = (product, qty = 1) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) return prev.map(i => (i.id === product.id ? { ...i, qty: Math.min(product.stock || 99, i.qty + qty) } : i));
      return [...prev, { ...product, qty }];
    });
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));
  const updateCartQty = (id, qty) => {
    if (qty < 1) return removeFromCart(id);
    setCart(prev => prev.map(i => (i.id === id ? { ...i, qty } : i)));
  };
  const clearCart = () => setCart([]);

  // Wishlist
  const toggleWishlist = (productId) => {
    setWishlist(prev => (prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]));
  };

  // Orders (single or batch)
  const placeOrdersFromCart = ({ items, buyer, buyerId, address, paymentMethod = 'UPI' }) => {
    const today = new Date().toISOString().split('T')[0];
    const maxNum = orders.reduce((max, o) => {
      const num = parseInt((o.id || '').replace('ORD-', ''), 10);
      return Number.isNaN(num) ? max : Math.max(max, num);
    }, 0);

    const created = items.map((item, idx) => ({
      id: `ORD-${String(maxNum + idx + 1).padStart(3, '0')}`,
      product: item.name,
      productId: item.id,
      buyer,
      buyerId,
      artisan: item.artisan,
      artisanId: item.artisanId || 2,
      quantity: item.qty,
      amount: item.price * item.qty,
      status: 'Pending',
      paymentStatus: paymentMethod === 'COD' ? 'Pending' : 'Paid',
      paymentMethod,
      date: today,
      address,
      qcPassed: false,
    }));

    setOrders(prev => [...created, ...prev]);

    // Decrement product stock
    setProducts(prev =>
      prev.map(p => {
        const orderedItem = items.find(i => i.id === p.id);
        return orderedItem ? { ...p, stock: Math.max(0, p.stock - orderedItem.qty) } : p;
      })
    );

    clearCart();
    created.forEach(o => addNotification(`New order ${o.id} placed for ${o.product}`));
    return created;
  };

  const placeOrder = (orderData) => {
    const [created] = placeOrdersFromCart({
      items: [{
        id: orderData.productId || Date.now(),
        name: orderData.product,
        artisan: orderData.artisan,
        artisanId: orderData.artisanId || 2,
        qty: orderData.quantity || 1,
        price: (orderData.amount || 0) / (orderData.quantity || 1),
      }],
      buyer: orderData.buyer,
      buyerId: orderData.buyerId || 3,
      address: orderData.address,
      paymentMethod: orderData.paymentMethod || 'UPI',
    });
    return created;
  };

  const updateOrderStatus = (id, status, extra = {}) => {
    setOrders(prev =>
      prev.map(o => {
        if (o.id !== id) return o;
        const updated = { ...o, status, ...extra };
        if (status === 'Delivered') updated.paymentStatus = 'Paid';
        return updated;
      })
    );
    addNotification(`Order ${id} updated to ${status}`);
  };

  const settleOrderPayment = (id) => {
    setOrders(prev => prev.map(o => (o.id === id ? { ...o, paymentStatus: 'Paid' } : o)));
    addNotification(`Payment settled for ${id}`);
  };

  // Attendance
  const markAttendance = ({ artisanId, artisan, cluster, shift = 'Regular Workshop Shift' }) => {
    const today = new Date().toISOString().split('T')[0];
    const nowTime = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    const existing = attendance.find(a => a.artisanId === artisanId && a.date === today);
    if (existing) {
      setAttendance(prev =>
        prev.map(a => (a.id === existing.id ? { ...a, checkOut: nowTime } : a))
      );
      addNotification(`${artisan} checked out at ${nowTime}`);
      return { action: 'checkout', time: nowTime };
    }
    const newRec = {
      id: Date.now(),
      artisanId,
      artisan,
      cluster: cluster || 'Thanjavur',
      date: today,
      checkIn: nowTime,
      checkOut: '—',
      status: 'Present',
      shift,
    };
    setAttendance(prev => [newRec, ...prev]);
    addNotification(`${artisan} marked present at ${nowTime}`);
    return { action: 'checkin', time: nowTime };
  };

  // Ads & Career
  const publishAd = (ad) => {
    const record = { ...ad, id: Date.now(), publishedAt: new Date().toLocaleString() };
    setPublishedAds(prev => [record, ...prev]);
    addNotification(`AI Ad published for ${ad.productName}`);
    return record;
  };

  const applyForOpportunity = (oppId, title) => {
    if (appliedOpportunities.includes(oppId)) return;
    setAppliedOpportunities(prev => [...prev, oppId]);
    addNotification(`Applied for ${title}`);
  };

  // Alerts
  const toggleAcknowledgeAlert = (id) => {
    setAlerts(prev => prev.map(a => (a.id === id ? { ...a, acknowledged: !a.acknowledged } : a)));
  };

  return (
    <AppContext.Provider
      value={{
        products, addProduct, updateProduct, deleteProduct,
        orders, placeOrder, placeOrdersFromCart, updateOrderStatus, settleOrderPayment,
        inventory, setInventory,
        artisans, setArtisans, registerArtisanRecord,
        materials, setMaterials,
        purchaseOrders, setPurchaseOrders,
        attendance, markAttendance,
        publishedAds, publishAd,
        appliedOpportunities, applyForOpportunity,
        alerts, toggleAcknowledgeAlert,
        cart, addToCart, removeFromCart, updateCartQty, clearCart,
        wishlist, toggleWishlist,
        notifications, addNotification, markNotificationRead, markAllNotificationsRead,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
