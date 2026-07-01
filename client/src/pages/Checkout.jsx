import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import API from '../api';
import GlassCard from '../components/GlassCard';
import GlassButton from '../components/GlassButton';
import { toast } from 'react-toastify';

const Checkout = () => {
    const { cartItems, clearCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();

    const [address, setAddress] = useState('');
    const [deliveryMethod, setDeliveryMethod] = useState('delivery');

    const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
    const tax = subtotal * 0.05;
    const shippingPrice = deliveryMethod === 'delivery' ? 40 : 0;
    const totalPrice = subtotal + tax + shippingPrice;

    // Get restaurantId from the first item in the cart (assuming single-restaurant checkout)
    const restaurantId = cartItems.length > 0 ? cartItems[0].restaurantId : null;

    const handlePlaceOrder = async (e) => {
        e.preventDefault();
        
        if (cartItems.length === 0) {
            toast.error('Your cart is empty');
            return;
        }

        try {
            const orderItems = cartItems.map(item => ({
                foodId: item._id, // This requires _id in menuData to be valid 24-char hex strings if mongoose validates it
                name: item.name,
                quantity: item.qty,
                price: item.price
            }));

            // We need to send restaurantId so the backend assigns it to the correct admin
            await API.post('/orders', {
                orderItems,
                deliveryAddress: address,
                deliveryMethod,
                totalPrice,
                shippingPrice,
                restaurantId
            });

            toast.success('Order placed successfully!');
            clearCart();
            navigate('/orders');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to place order');
        }
    };

    if (!user) {
        navigate('/login');
        return null;
    }

    return (
        <div className="container mx-auto px-4 max-w-2xl py-10">
            <h1 className="text-3xl font-bold mb-8">Checkout</h1>
            <form onSubmit={handlePlaceOrder}>
                <GlassCard className="mb-6">
                    <h2 className="text-xl font-bold mb-4">Delivery Options</h2>
                    <div className="flex gap-4 mb-4">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input 
                                type="radio" 
                                name="deliveryMethod" 
                                value="delivery" 
                                checked={deliveryMethod === 'delivery'} 
                                onChange={(e) => setDeliveryMethod(e.target.value)}
                            />
                            Home Delivery
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input 
                                type="radio" 
                                name="deliveryMethod" 
                                value="pickup" 
                                checked={deliveryMethod === 'pickup'} 
                                onChange={(e) => setDeliveryMethod(e.target.value)}
                            />
                            Store Pickup
                        </label>
                    </div>

                    {deliveryMethod === 'delivery' && (
                        <div>
                            <label className="block mb-2">Delivery Address</label>
                            <textarea 
                                className="glass-input p-3 rounded-xl w-full"
                                rows="3"
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                                required
                            />
                        </div>
                    )}
                </GlassCard>

                <GlassCard>
                    <h2 className="text-xl font-bold mb-4">Order Summary</h2>
                    <div className="space-y-2 mb-4 border-b border-white/10 pb-4">
                        <div className="flex justify-between">
                            <span>Subtotal</span>
                            <span>₹{subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Tax (5%)</span>
                            <span>₹{tax.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Delivery Charge</span>
                            <span>₹{shippingPrice.toFixed(2)}</span>
                        </div>
                    </div>
                    <div className="flex justify-between text-2xl font-bold mb-6">
                        <span>Total to Pay</span>
                        <span>₹{totalPrice.toFixed(2)}</span>
                    </div>

                    <GlassButton type="submit" className="w-full !bg-primary text-black font-bold">
                        Place Order
                    </GlassButton>
                </GlassCard>
            </form>
        </div>
    );
};

export default Checkout;
