import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import GlassCard from '../components/GlassCard';
import GlassButton from '../components/GlassButton';
import { Trash2, ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
    const { cartItems, removeFromCart, clearCart, updateQty } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();

    const total = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

    const handleCheckout = () => {
        if (!user) {
            navigate('/login');
            return;
        }
        navigate('/checkout');
    };

    if (cartItems.length === 0) {
        return (
            <div className="relative min-h-[75vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden rounded-3xl mx-4 mt-6">
                {/* Immersive Background */}
                <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                    <img 
                        src="/black-friday-sales-sign-neon-light.jpg" 
                        alt="Cart Background" 
                        className="w-full h-full object-cover opacity-55 scale-105"
                    />
                    <div className="absolute inset-0 bg-black/45 backdrop-blur-[2px]" />
                </div>

                <div className="relative z-10 flex flex-col items-center">
                    <ShoppingBag size={64} className="text-primary mb-4 opacity-75 animate-bounce" />
                    <h2 className="text-2xl font-bold text-white mb-2">Your cart is empty</h2>
                    <p className="text-gray-400 text-sm max-w-xs mb-6 px-4">
                        Looks like you haven't booked any delicious parcels yet. Let's skip some restaurant queues today!
                    </p>
                    <GlassButton onClick={() => navigate('/menu')} className="!bg-primary text-black font-extrabold px-6">
                        Browse Parcel Hubs
                    </GlassButton>
                </div>
            </div>
        );
    }

    return (
        <div className="relative min-h-[85vh] py-10 px-4 md:px-8 overflow-hidden rounded-3xl mx-4 mt-6">
            {/* Immersive Background */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                <img 
                    src="/black-friday-sales-sign-neon-light.jpg" 
                    alt="Cart Background" 
                    className="w-full h-full object-cover opacity-65 scale-105"
                />
                <div className="absolute inset-0 bg-black/45 backdrop-blur-[2px]" />
            </div>

            {/* Cart Content */}
            <div className="relative z-10 container mx-auto max-w-4xl">
                <h1 className="text-3xl font-extrabold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-primary to-orange-400">
                    Your Cart
                </h1>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-2 space-y-4">
                        {cartItems.map((item) => (
                            <GlassCard key={item._id} className="flex items-center gap-4 !p-4 border border-white/5 hover:border-white/10 transition-colors">
                                <img src={item.image} alt={item.name} className="w-20 h-20 rounded-lg object-cover" />
                                <div className="flex-1">
                                    <h3 className="font-bold text-lg text-white">{item.name}</h3>
                                    <p className="text-primary text-sm font-semibold">₹{item.price} each</p>
                                    <div className="flex items-center gap-3 mt-3">
                                        <button
                                            onClick={() => updateQty(item._id, -1)}
                                            className="w-8 h-8 rounded-full border border-white/10 hover:border-primary hover:text-primary hover:bg-white/5 active:scale-95 flex items-center justify-center font-black transition-all duration-150"
                                            title="Decrease quantity"
                                        >
                                            -
                                        </button>
                                        <span className="font-bold text-sm min-w-[20px] text-center text-white">{item.qty}</span>
                                        <button
                                            onClick={() => updateQty(item._id, 1)}
                                            className="w-8 h-8 rounded-full border border-white/10 hover:border-primary hover:text-primary hover:bg-white/5 active:scale-95 flex items-center justify-center font-black transition-all duration-150"
                                            title="Increase quantity"
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-lg text-white mb-3">₹{(item.price * item.qty).toFixed(2)}</p>
                                    <button
                                        onClick={() => removeFromCart(item._id)}
                                        className="p-2 text-red-400 hover:text-red-500 hover:bg-red-500/10 rounded-full transition"
                                    >
                                        <Trash2 size={20} />
                                    </button>
                                </div>
                            </GlassCard>
                        ))}
                    </div>

                    <div className="md:col-span-1">
                        <GlassCard className="sticky top-24 border border-white/5">
                            <h2 className="text-xl font-bold mb-4 border-b border-white/10 pb-2 text-white">Order Summary</h2>
                            <div className="flex justify-between mb-2 text-gray-300 text-sm">
                                <span>Subtotal</span>
                                <span className="font-semibold text-white">₹{total.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between mb-4 text-sm text-gray-400">
                                <span>Tax (5%)</span>
                                <span className="font-semibold text-white">₹{(total * 0.05).toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-xl font-bold mb-6 border-t border-white/10 pt-4 text-white">
                                <span>Total</span>
                                <span className="text-primary font-black">₹{(total * 1.05).toFixed(2)}</span>
                            </div>
                            <GlassButton
                                onClick={handleCheckout}
                                className="w-full !bg-primary text-black font-extrabold hover:scale-[1.02] active:scale-[0.98] transition-transform"
                            >
                                Proceed to Checkout
                            </GlassButton>
                        </GlassCard>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
