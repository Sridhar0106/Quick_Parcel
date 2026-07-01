import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { ShoppingBag, User, LogOut, Menu, X, ShieldAlert } from 'lucide-react';

const Logo = () => (
    <div className="w-12 h-12 md:w-16 md:h-16 mr-2 md:mr-3 group-hover:scale-110 transition-transform duration-300">
        <img src="/logo.png" alt="QuickParcel Logo" className="w-full h-full object-contain mix-blend-screen" />
    </div>
);

const Navbar = () => {
    const { user, logout } = useAuth();
    const { cartItems } = useCart();
    const navigate = useNavigate();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <nav className="glass-card sticky top-2 mx-4 z-50 rounded-2xl px-4 md:px-6 py-1 md:py-0 flex justify-between items-center mb-2 relative">
            <Link to="/" className="flex items-center group z-50" onClick={() => { setMobileMenuOpen(false); window.scrollTo(0, 0); }}>
                <Logo />
                <span className="text-xl md:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-orange-400">
                    QuickParcel
                </span>
            </Link>

            <div className="flex items-center gap-4">
                {/* Shopping Bag (always visible, except for admin) */}
                {(!user || user.role !== 'admin') && (
                    <Link to="/cart" className="relative p-2 rounded-full hover:bg-white/10 transition z-50" onClick={() => setMobileMenuOpen(false)}>
                        <ShoppingBag size={22} className="text-white hover:text-primary transition-colors" />
                        {cartItems.length > 0 && (
                            <span className="absolute -top-1 -right-1 bg-primary text-[10px] w-5 h-5 flex items-center justify-center rounded-full text-black font-extrabold shadow-md">
                                {cartItems.reduce((acc, item) => acc + item.qty, 0)}
                            </span>
                        )}
                    </Link>
                )}

                {/* Desktop Links (hidden on mobile) */}
                <div className="hidden md:flex items-center gap-6">
                    <Link to="/" className="hover:text-primary transition-colors" onClick={() => window.scrollTo(0, 0)}>Home</Link>
                    <Link to="/about" className="hover:text-primary transition-colors" onClick={() => window.scrollTo(0, 0)}>About</Link>
                    {(!user || user.role !== 'admin') && (
                        <Link to="/menu" className="hover:text-primary transition-colors" onClick={() => window.scrollTo(0, 0)}>Parcel Hubs</Link>
                    )}

                    {user ? (
                        <div className="relative group">
                            {/* Profile Trigger */}
                            <button className="flex items-center gap-2 hover:text-primary transition-colors py-1.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 transition-all duration-200">
                                <User size={16} className="text-primary" />
                                <span className="text-sm font-medium">Profile</span>
                                <span className="text-[10px] opacity-60 group-hover:rotate-180 transition-transform duration-200" style={{ display: 'inline-block' }}>▼</span>
                            </button>

                            {/* Profile Dropdown Menu */}
                            <div className="absolute right-0 top-full mt-2 w-48 bg-[#181818] border border-white/10 rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.5)] py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                                <div className="px-4 py-2 border-b border-white/5 mb-1">
                                    <p className="text-[10px] text-gray-500">Logged in as</p>
                                    <p className="text-sm font-bold text-white truncate">{user.name}</p>
                                </div>
                                
                                <Link to="/orders" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-300 hover:bg-white/5 hover:text-primary transition-colors" onClick={() => window.scrollTo(0, 0)}>
                                    <User size={14} /> My Profile
                                </Link>

                                {user.role === 'admin' && (
                                    <Link to="/admin" className="flex items-center gap-2 px-4 py-2 text-sm text-primary hover:bg-white/5 transition-colors font-medium" onClick={() => window.scrollTo(0, 0)}>
                                        <ShieldAlert size={14} /> Admin Panel
                                    </Link>
                                )}

                                <div className="border-t border-white/5 my-1" />

                                <button
                                    onClick={logout}
                                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors text-left"
                                >
                                    <LogOut size={14} /> Logout
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="flex gap-4 items-center">
                            <Link to="/login" className="hover:text-primary transition-colors">Login</Link>
                            <Link to="/register" className="text-primary hover:underline font-semibold">Register</Link>
                        </div>
                    )}
                </div>

                {/* Mobile Menu Toggle Button */}
                <button
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="flex md:hidden p-2 text-gray-400 hover:text-white transition-colors focus:outline-none z-50"
                    aria-label="Toggle navigation menu"
                >
                    {mobileMenuOpen ? <X size={24} className="text-primary" /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu Dropdown Panel */}
            {mobileMenuOpen && (
                <div className="absolute top-[calc(100%+8px)] left-0 right-0 bg-[#161616]/95 backdrop-blur-xl border border-white/10 rounded-2xl p-6 flex flex-col gap-2 md:hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] z-50 animate-fadeIn">
                    <Link to="/" className="hover:text-primary transition-colors text-base font-bold py-2.5 border-b border-white/5" onClick={() => { setMobileMenuOpen(false); window.scrollTo(0, 0); }}>
                        🏠 Home
                    </Link>
                    <Link to="/about" className="hover:text-primary transition-colors text-base font-bold py-2.5 border-b border-white/5" onClick={() => { setMobileMenuOpen(false); window.scrollTo(0, 0); }}>
                        ℹ️ About
                    </Link>
                    {(!user || user.role !== 'admin') && (
                        <Link to="/menu" className="hover:text-primary transition-colors text-base font-bold py-2.5 border-b border-white/5" onClick={() => { setMobileMenuOpen(false); window.scrollTo(0, 0); }}>
                            🍱 Parcel Hubs
                        </Link>
                    )}
                    
                    {user ? (
                        <div className="flex flex-col gap-2 pt-3">
                            <div className="bg-white/5 p-3 rounded-xl mb-1">
                                <p className="text-[10px] text-gray-500">Logged in as</p>
                                <p className="text-sm font-bold text-white truncate">{user.name}</p>
                            </div>
                            <Link to="/orders" className="hover:text-primary transition-colors text-sm font-semibold py-2" onClick={() => { setMobileMenuOpen(false); window.scrollTo(0, 0); }}>
                                👤 My Profile
                            </Link>
                            {user.role === 'admin' && (
                                <Link to="/admin" className="text-primary hover:text-orange-400 transition-colors text-sm font-semibold py-2" onClick={() => { setMobileMenuOpen(false); window.scrollTo(0, 0); }}>
                                    🏪 Admin Panel
                                </Link>
                            )}
                            <button
                                onClick={() => { setMobileMenuOpen(false); logout(); }}
                                className="flex items-center gap-2 text-sm text-red-400 hover:text-red-300 font-semibold py-2.5 text-left mt-2 border-t border-white/5 pt-4"
                            >
                                <LogOut size={16} /> Logout
                            </button>
                        </div>
                    ) : (
                        <div className="flex flex-col gap-2 pt-3 border-t border-white/5">
                            <Link to="/login" className="hover:text-primary transition-colors text-base font-bold py-2" onClick={() => setMobileMenuOpen(false)}>
                                🔑 Login
                            </Link>
                            <Link to="/register" className="text-primary hover:text-orange-400 transition-colors text-base font-bold py-2" onClick={() => setMobileMenuOpen(false)}>
                                📝 Register
                            </Link>
                        </div>
                    )}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
