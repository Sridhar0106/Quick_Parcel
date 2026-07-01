import { createContext, useState, useContext, useEffect } from 'react';
import { toast } from 'react-toastify';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {
        const savedCart = localStorage.getItem('cartItems');
        if (savedCart) {
            setCartItems(JSON.parse(savedCart));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
    }, [cartItems]);

    const addToCart = (food) => {
        const existingItem = cartItems.find((x) => x._id === food._id);
        if (existingItem) {
            setCartItems(
                cartItems.map((x) =>
                    x._id === existingItem._id ? { ...existingItem, qty: existingItem.qty + 1 } : x
                )
            );
        } else {
            setCartItems([...cartItems, { ...food, qty: 1 }]);
        }
        toast.success(`Added ${food.name} to cart`);
    };

    const removeFromCart = (id) => {
        setCartItems(cartItems.filter((x) => x._id !== id));
    };

    const updateQty = (id, change) => {
        setCartItems(
            cartItems
                .map((x) => (x._id === id ? { ...x, qty: x.qty + change } : x))
                .filter((x) => x.qty > 0)
        );
    };

    const clearCart = () => {
        setCartItems([]);
    };

    return (
        <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart, updateQty }}>
            {children}
        </CartContext.Provider>
    );
};
