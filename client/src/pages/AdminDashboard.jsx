import { useEffect, useState, useRef } from 'react';
import API from '../api';
import GlassCard from '../components/GlassCard';
import GlassButton from '../components/GlassButton';
import { useAuth } from '../context/AuthContext';
import { Check, X, Truck, ChefHat, Plus, Trash2, Sparkles, Image, Flame } from 'lucide-react';
import { toast } from 'react-toastify';

const CATEGORIES = [
    'Breakfast', 'Meals & Biryani', 'Egg', 'Parotta & Breads', 'Idli & Dosa', 
    'Appam & Sandhavai', 'Indian Curries', 'Rice & Noodles', 'Fry', 'Starters', 'Beverages', 'Desserts'
];

const DEFAULT_FOOD_IMAGE = '/food-images/meals.jpg';

const AdminDashboard = () => {
    const { user } = useAuth();
    const [orders, setOrders] = useState([]);
    const [menuItems, setMenuItems] = useState([]);
    const [activeTab, setActiveTab] = useState('orders'); // 'orders' or 'menu'
    
    // Welcome Dialog & Add Food Modal states
    const [showWelcome, setShowWelcome] = useState(false);
    const [showAddModal, setShowAddModal] = useState(false);

    // Form data
    const [newFood, setNewFood] = useState({
        name: '',
        description: '',
        price: '',
        category: 'Breakfast',
        veg: true,
        popular: false,
        spice: 1,
    });

    const [foodImagePreview, setFoodImagePreview] = useState('');
    const [imageDragOver, setImageDragOver] = useState(false);
    const fileInputRef = useRef(null);

    useEffect(() => {
        fetchOrders();
    }, []);

    useEffect(() => {
        if (user?.restaurantId) {
            fetchMenu();
        }
    }, [user]);

    // Triggers Welcome alert after 1.5 seconds if they haven't seen it yet
    useEffect(() => {
        if (!user) return;
        const timer = setTimeout(() => {
            const hasSeen = localStorage.getItem(`welcome_seen_${user._id}`);
            if (!hasSeen) {
                setShowWelcome(true);
            }
        }, 1500);
        return () => clearTimeout(timer);
    }, [user]);

    const fetchOrders = async () => {
        try {
            const { data } = await API.get('/orders');
            setOrders(data);
        } catch (error) {
            console.error('Error fetching orders:', error);
        }
    };

    const fetchMenu = async () => {
        try {
            if (!user?.restaurantId) return;
            const { data } = await API.get(`/food?restaurantId=${user.restaurantId}`);
            setMenuItems(data);
        } catch (error) {
            console.error('Error fetching menu items:', error);
        }
    };

    const updateStatus = async (id, status) => {
        try {
            await API.put(`/orders/${id}/status`, { status });
            toast.success(`Order marked as ${status}`);
            fetchOrders();
        } catch (error) {
            toast.error('Failed to update status');
        }
    };

    const handleFormChange = (e) => {
        const { name, value, type, checked } = e.target;
        setNewFood(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    // Convert file to base64
    const handleImageFile = (file) => {
        if (!file) return;
        if (file.size > 5 * 1024 * 1024) {
            toast.error('Food photo must be under 5 MB');
            return;
        }
        const reader = new FileReader();
        reader.onload = (e) => setFoodImagePreview(e.target.result);
        reader.readAsDataURL(file);
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        if (!newFood.name.trim() || !newFood.description.trim() || !newFood.price) {
            toast.error('Please enter all required fields.');
            return;
        }

        try {
            const payload = {
                ...newFood,
                price: Number(newFood.price),
                image: foodImagePreview || DEFAULT_FOOD_IMAGE,
                restaurantId: user.restaurantId
            };

            await API.post('/food', payload);
            toast.success('Food item successfully added to menu!');
            
            // Reset
            setNewFood({
                name: '',
                description: '',
                price: '',
                category: 'Breakfast',
                veg: true,
                popular: false,
                spice: 1,
            });
            setFoodImagePreview('');
            setShowAddModal(false);
            fetchMenu();
        } catch (error) {
            console.error('Error adding food item:', error);
            toast.error(error.response?.data?.message || 'Failed to add food item');
        }
    };

    const handleDeleteFood = async (id) => {
        if (!window.confirm('Are you sure you want to delete this food item from your menu?')) return;
        try {
            await API.delete(`/food/${id}`);
            toast.success('Food item removed successfully.');
            fetchMenu();
        } catch (error) {
            toast.error('Failed to delete food item');
        }
    };

    const dismissWelcome = () => {
        setShowWelcome(false);
        if (user) {
            localStorage.setItem(`welcome_seen_${user._id}`, 'true');
        }
    };

    const welcomeAction = () => {
        dismissWelcome();
        setActiveTab('menu');
        setTimeout(() => setShowAddModal(true), 300);
    };

    return (
        <div className="container mx-auto px-4 pb-20 pt-6 max-w-5xl">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                <div>
                    <h1 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-primary to-orange-400">
                        Admin Console
                    </h1>
                    <p className="text-gray-400 text-sm mt-1">Manage incoming guest orders and curate your restaurant's digital menu.</p>
                </div>
                {activeTab === 'menu' && (
                    <GlassButton 
                        onClick={() => setShowAddModal(true)} 
                        className="!bg-primary text-black font-bold flex items-center gap-2 hover:scale-105 transition-transform"
                    >
                        <Plus size={16} /> Add Food Item
                    </GlassButton>
                )}
            </div>

            {/* Tab navigation */}
            <div className="flex p-1 bg-black/30 backdrop-blur-md rounded-full border border-white/5 w-full max-w-sm mb-8 relative">
                <div
                    className="absolute top-1 bottom-1 w-[calc(50%-4px)] bg-white/10 rounded-full transition-all duration-300 ease-out"
                    style={{ left: activeTab === 'orders' ? '4px' : 'calc(50%)' }}
                />
                <button 
                    onClick={() => setActiveTab('orders')}
                    className={`flex-1 py-2 text-sm font-bold z-10 rounded-full transition-colors flex items-center justify-center gap-2 ${activeTab === 'orders' ? 'text-primary' : 'text-gray-400 hover:text-white'}`}
                >
                    📥 Orders {orders.length > 0 && <span className="bg-primary text-black text-xs font-extrabold w-5 h-5 flex items-center justify-center rounded-full scale-90">{orders.length}</span>}
                </button>
                <button 
                    onClick={() => setActiveTab('menu')}
                    className={`flex-1 py-2 text-sm font-bold z-10 rounded-full transition-colors flex items-center justify-center gap-2 ${activeTab === 'menu' ? 'text-primary' : 'text-gray-400 hover:text-white'}`}
                >
                    🍽️ Menu Management
                </button>
            </div>

            {/* Orders Tab */}
            {activeTab === 'orders' && (
                <div className="space-y-6">
                    {orders.length === 0 ? (
                        <div className="text-center py-20 bg-white/2 border border-white/5 rounded-2xl">
                            <span className="text-5xl">🥡</span>
                            <h3 className="text-xl font-bold text-gray-300 mt-4">No active orders</h3>
                            <p className="text-gray-500 text-sm mt-1">Incoming orders from hungry customers will appear here in real time.</p>
                        </div>
                    ) : (
                        orders.map((order) => (
                            <GlassCard key={order._id} className="relative overflow-hidden border border-white/10 hover:border-white/20 transition-all duration-300">
                                <div className="flex flex-col md:flex-row justify-between mb-4 gap-4">
                                    <div>
                                        <h3 className="font-extrabold text-xl mb-1 text-white">Order #{order._id.slice(-6).toUpperCase()}</h3>
                                        <p className="text-sm text-gray-400">User: <span className="text-gray-200 font-semibold">{order.userId?.name || 'Guest'}</span></p>
                                        <p className="text-sm text-gray-400">Type: <span className="uppercase font-extrabold text-primary">{order.deliveryType}</span></p>
                                    </div>
                                    <div className="text-left md:text-right">
                                        <p className="text-2xl font-black text-primary">₹{order.totalAmount}</p>
                                        <p className="text-xs text-gray-500">{new Date(order.createdAt).toLocaleString()}</p>
                                    </div>
                                </div>

                                <div className="bg-white/5 p-4 rounded-xl mb-4 border border-white/5">
                                    {order.items.map((item, idx) => (
                                        <div key={idx} className="flex justify-between py-2 border-b border-white/5 last:border-0 text-sm">
                                            <span className="text-gray-200"><span className="text-primary font-bold mr-1.5">{item.quantity}x</span> {item.name || 'Signature Dish'}</span>
                                            <span className="text-white font-mono">₹{((item.price || 0) * item.quantity)}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="flex flex-wrap gap-2 justify-end">
                                    {order.status === 'Pending' && (
                                        <>
                                            <GlassButton onClick={() => updateStatus(order._id, 'Confirmed')} className="!bg-green-500/20 text-green-400 border border-green-500/30 hover:!bg-green-500/35">
                                                <Check size={18} className="mr-1" /> Confirm
                                            </GlassButton>
                                            <GlassButton onClick={() => updateStatus(order._id, 'Cancelled')} className="!bg-red-500/20 text-red-400 border border-red-500/30 hover:!bg-red-500/35">
                                                <X size={18} className="mr-1" /> Reject
                                            </GlassButton>
                                        </>
                                    )}
                                    {order.status === 'Confirmed' && (
                                        <GlassButton onClick={() => updateStatus(order._id, 'Preparing')} className="!bg-orange-500/20 text-orange-400 border border-orange-500/30 hover:!bg-orange-500/35">
                                            <ChefHat size={18} className="mr-1" /> Start Preparing
                                        </GlassButton>
                                    )}
                                    {order.status === 'Preparing' && (
                                        <GlassButton onClick={() => updateStatus(order._id, 'Ready')} className="!bg-blue-500/20 text-blue-400 border border-blue-500/30 hover:!bg-blue-500/35">
                                            <Check size={18} className="mr-1" /> Mark Ready
                                        </GlassButton>
                                    )}
                                    {(order.status === 'Ready' || order.status === 'Out for Delivery') && (
                                        <GlassButton onClick={() => updateStatus(order._id, 'Completed')} className="!bg-primary text-black font-bold">
                                            Complete Order
                                        </GlassButton>
                                    )}
                                </div>

                                <div className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold bg-white/5 border border-white/10 text-orange-400 uppercase tracking-wider">
                                    {order.status}
                                </div>
                            </GlassCard>
                        ))
                    )}
                </div>
            )}

            {/* Menu Management Tab */}
            {activeTab === 'menu' && (
                <div>
                    {menuItems.length === 0 ? (
                        <div className="text-center py-20 bg-white/2 border border-white/5 rounded-2xl flex flex-col items-center">
                            <span className="text-6xl animate-bounce duration-1000">🍳</span>
                            <h3 className="text-2xl font-bold text-gray-200 mt-5">Your Menu is empty!</h3>
                            <p className="text-gray-400 text-sm max-w-sm mt-2 mb-6">
                                Add tasty dishes, regional appetizers, beverages, or meals to start taking orders from local diners.
                            </p>
                            <GlassButton onClick={() => setShowAddModal(true)} className="!bg-primary text-black font-bold flex items-center gap-2 hover:scale-105 transition-transform">
                                <Plus size={16} /> Add Your First Dish
                            </GlassButton>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {menuItems.map((item) => (
                                <div key={item._id} className="bg-[#1c1c1c] border border-white/10 rounded-2xl overflow-hidden shadow-xl flex flex-col hover:border-orange-500/30 transition-all duration-300 group">
                                    {/* Item Photo */}
                                    <div className="relative h-44 w-full overflow-hidden bg-black/40">
                                        <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                        <div className="absolute top-3 right-3 flex gap-2">
                                            <span className={`text-xs px-2.5 py-1 rounded-full font-bold shadow-md border ${item.veg ? 'bg-green-500/20 text-green-300 border-green-500/30' : 'bg-red-500/20 text-red-300 border-red-500/30'}`}>
                                                {item.veg ? '🟢 Veg' : '🔴 Non-Veg'}
                                            </span>
                                            {item.popular && (
                                                <span className="bg-orange-500 text-black text-[10px] font-extrabold px-2 py-1 rounded-full flex items-center gap-0.5 shadow-md uppercase">
                                                    <Flame size={10} fill="black" /> Best Seller
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Item Body */}
                                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                                        <div>
                                            <span className="text-[10px] uppercase tracking-wider text-orange-400 font-semibold">{item.category}</span>
                                            <h3 className="text-lg font-bold text-white mt-1 group-hover:text-primary transition-colors">{item.name}</h3>
                                            <p className="text-gray-400 text-xs mt-1.5 line-clamp-2 leading-relaxed">{item.description}</p>
                                        </div>

                                        <div className="flex items-center justify-between pt-3 border-t border-white/5">
                                            <div>
                                                <p className="text-[10px] text-gray-500">Price</p>
                                                <p className="text-xl font-black text-white font-mono">₹{item.price}</p>
                                            </div>
                                            <button 
                                                onClick={() => handleDeleteFood(item._id)}
                                                className="bg-red-500/10 hover:bg-red-500/25 border border-red-500/20 hover:border-red-500/40 text-red-400 p-2.5 rounded-xl transition-all"
                                                title="Delete Food Item"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}

            {/* ── WELCOME BUSINESS PROMOTION ALERT MODAL ── */}
            {showWelcome && (
                <div className="fixed inset-0 flex items-center justify-center z-[99999] px-4">
                    {/* Dark Blurry Backdrop */}
                    <div className="fixed inset-0 bg-black/75 backdrop-blur-md" onClick={dismissWelcome} />
                    
                    {/* Alert Card */}
                    <div className="bg-[#181818] border border-orange-500/30 rounded-3xl p-6 md:p-8 max-w-md w-full relative z-10 shadow-[0_24px_80px_rgba(255,100,0,0.25)] text-center animate-in fade-in zoom-in-95 duration-200">
                        <button 
                            onClick={dismissWelcome} 
                            className="absolute top-4 right-4 text-gray-400 hover:text-white bg-white/5 rounded-full p-1.5 transition-colors"
                        >
                            <X size={16} />
                        </button>
                        
                        <div className="inline-flex p-4 rounded-full bg-gradient-to-tr from-primary/20 to-orange-500/10 border border-orange-500/30 text-primary mb-5 relative">
                            <Sparkles size={36} className="animate-pulse" />
                        </div>
                        
                        <h2 className="text-2xl font-black text-white mb-2 leading-snug">
                            Welcome, Partner! 🚀
                        </h2>
                        <h3 className="text-sm font-bold text-orange-400 uppercase tracking-widest mb-4">
                            Start Your Business on QuickParcel
                        </h3>
                        
                        <p className="text-gray-300 text-sm leading-relaxed mb-6">
                            Your restaurant registration is complete and live! The final step to start receiving orders is to add delicious food items to your menu. Paired with our fast delivery system, you are ready to delight local diners.
                        </p>
                        
                        <div className="flex flex-col gap-3">
                            <button 
                                onClick={welcomeAction} 
                                className="w-full bg-gradient-to-r from-primary to-orange-500 text-black font-extrabold py-3.5 px-6 rounded-2xl hover:brightness-110 transition active:scale-[0.98] shadow-lg shadow-orange-500/10 flex items-center justify-center gap-2"
                            >
                                🍳 Add Food Items Now
                            </button>
                            <button 
                                onClick={dismissWelcome} 
                                className="w-full bg-white/5 hover:bg-white/10 text-gray-300 font-bold py-3.5 px-6 rounded-2xl border border-white/10 hover:border-white/20 transition"
                            >
                                Maybe Later
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* ── ADD NEW FOOD ITEM MODAL ── */}
            {showAddModal && (
                <div className="fixed inset-0 flex items-center justify-center z-[99999] px-4 overflow-y-auto py-10">
                    <div className="fixed inset-0 bg-black/75 backdrop-blur-md" onClick={() => setShowAddModal(false)} />
                    
                    <div className="bg-[#181818] border border-white/10 rounded-3xl p-6 max-w-lg w-full relative z-10 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-black text-white flex items-center gap-2">
                                <Sparkles size={20} className="text-primary" /> Add Dish to Menu
                            </h2>
                            <button 
                                onClick={() => setShowAddModal(false)}
                                className="text-gray-400 hover:text-white bg-white/5 rounded-full p-1.5 transition-colors"
                            >
                                <X size={16} />
                            </button>
                        </div>

                        <form onSubmit={handleFormSubmit} className="space-y-4">
                            {/* Food Name */}
                            <div>
                                <label className="block text-xs text-gray-400 mb-1 ml-1 font-semibold">Dish Name *</label>
                                <input 
                                    type="text" 
                                    name="name" 
                                    placeholder="e.g. Special Ghee Roast Dosa"
                                    value={newFood.name} 
                                    onChange={handleFormChange}
                                    className="glass-input p-3 rounded-xl w-full text-sm"
                                    required 
                                />
                            </div>

                            {/* Description */}
                            <div>
                                <label className="block text-xs text-gray-400 mb-1 ml-1 font-semibold">Description / Ingredients *</label>
                                <textarea 
                                    name="description" 
                                    placeholder="Briefly describe the taste, toppings, or ingredients included..."
                                    value={newFood.description} 
                                    onChange={handleFormChange}
                                    className="glass-input p-3 rounded-xl w-full text-sm resize-none h-20"
                                    required 
                                />
                            </div>

                            {/* Price + Category in one row */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs text-gray-400 mb-1 ml-1 font-semibold">Price (₹) *</label>
                                    <input 
                                        type="number" 
                                        name="price" 
                                        placeholder="e.g. 120"
                                        value={newFood.price} 
                                        onChange={handleFormChange}
                                        className="glass-input p-3 rounded-xl w-full text-sm font-mono"
                                        required 
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs text-gray-400 mb-1 ml-1 font-semibold">Category *</label>
                                    <select 
                                        name="category" 
                                        value={newFood.category} 
                                        onChange={handleFormChange}
                                        className="glass-input p-3 rounded-xl w-full text-sm"
                                        style={{ background: '#1c1c1c', color: 'white' }}
                                    >
                                        {CATEGORIES.map(cat => (
                                            <option key={cat} value={cat} style={{ background: '#181818' }}>{cat}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* Veg / Non-Veg + Spice Level + Popularity */}
                            <div className="bg-white/5 p-4 rounded-xl border border-white/5 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                                {/* Veg/Non-Veg Checkbox */}
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input 
                                        type="checkbox" 
                                        name="veg" 
                                        checked={newFood.veg} 
                                        onChange={handleFormChange}
                                        className="w-4 h-4 accent-green-500 rounded"
                                    />
                                    <span className="text-xs text-gray-200 font-semibold">{newFood.veg ? '🟢 Veg Item' : '🔴 Non-Veg'}</span>
                                </label>

                                {/* Best Seller Checkbox */}
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input 
                                        type="checkbox" 
                                        name="popular" 
                                        checked={newFood.popular} 
                                        onChange={handleFormChange}
                                        className="w-4 h-4 accent-orange-500 rounded"
                                    />
                                    <span className="text-xs text-gray-200 font-semibold">🔥 Best Seller</span>
                                </label>

                                {/* Spice Level */}
                                <div>
                                    <label className="block text-[10px] text-gray-400 mb-1 font-bold">Spice Level (0-3)</label>
                                    <select 
                                        name="spice" 
                                        value={newFood.spice} 
                                        onChange={handleFormChange}
                                        className="glass-input px-2.5 py-1.5 rounded-lg w-full text-xs font-semibold"
                                        style={{ background: '#1c1c1c', color: 'white' }}
                                    >
                                        <option value="0" style={{ background: '#181818' }}>Mild ⚪</option>
                                        <option value="1" style={{ background: '#181818' }}>Spicy 🔥</option>
                                        <option value="2" style={{ background: '#181818' }}>Medium 🔥🔥</option>
                                        <option value="3" style={{ background: '#181818' }}>Hot 🔥🔥🔥</option>
                                    </select>
                                </div>
                            </div>

                            {/* Food Photo Drag and Drop */}
                            <div>
                                <label className="block text-xs text-gray-400 mb-1.5 ml-1 font-semibold">Dish Photo (Optional)</label>
                                <div 
                                    onDragOver={(e) => { e.preventDefault(); setImageDragOver(true); }}
                                    onDragLeave={() => setImageDragOver(false)}
                                    onDrop={(e) => { e.preventDefault(); setImageDragOver(false); handleImageFile(e.dataTransfer.files[0]); }}
                                    onClick={() => fileInputRef.current?.click()}
                                    className={`border-2 border-dashed rounded-2xl overflow-hidden cursor-pointer transition-all duration-200 flex flex-col items-center justify-center gap-2 p-4 text-center min-h-[100px]
                                        ${imageDragOver ? 'border-orange-500 bg-orange-500/10'
                                            : foodImagePreview ? 'border-green-500/50 bg-transparent'
                                                : 'border-white/10 hover:border-orange-500/40 hover:bg-white/5'}`}
                                >
                                    {foodImagePreview ? (
                                        <div className="relative w-full h-24 rounded-lg overflow-hidden">
                                            <img src={foodImagePreview} alt="Preview" className="w-full h-full object-cover" />
                                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-white text-xs opacity-0 hover:opacity-100 transition-opacity">
                                                Click to change photo
                                            </div>
                                        </div>
                                    ) : (
                                        <>
                                            <Image size={24} className="text-gray-500" />
                                            <span className="text-xs text-gray-300 font-medium">Drag & drop or click to upload dish image</span>
                                            <span className="text-[10px] text-gray-500">JPG, PNG, WEBP — Max 5 MB</span>
                                        </>
                                    )}
                                    <input 
                                        ref={fileInputRef}
                                        type="file" 
                                        accept=".jpg,.jpeg,.png,.webp" 
                                        className="hidden" 
                                        onChange={(e) => handleImageFile(e.target.files[0])} 
                                    />
                                </div>
                            </div>

                            {/* Submit */}
                            <div className="flex gap-3 pt-2">
                                <button 
                                    type="button" 
                                    onClick={() => setShowAddModal(false)}
                                    className="flex-1 bg-white/5 hover:bg-white/10 text-gray-300 font-bold py-3 px-4 rounded-xl border border-white/10 hover:border-white/20 transition text-sm"
                                >
                                    Cancel
                                </button>
                                <button 
                                    type="submit" 
                                    className="flex-1 bg-primary text-black font-extrabold py-3 px-4 rounded-xl hover:brightness-110 active:scale-95 transition text-sm flex items-center justify-center gap-1.5 shadow-lg shadow-orange-500/5"
                                >
                                    🍳 Add to Menu
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
