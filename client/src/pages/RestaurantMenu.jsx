import { useEffect, useRef, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCart } from '../context/CartContext';
import { SOUTH_INDIAN_MENU, CATEGORIES, RESTAURANTS } from '../data/menuData';
import API from '../api';

gsap.registerPlugin(ScrollTrigger);

const SpiceIndicator = ({ level }) => (
    <div className="spice-dots">
        {[1, 2, 3].map(n => (
            <span key={n} className={`spice-dot ${n <= level ? 'active' : ''}`} />
        ))}
    </div>
);

const RestaurantMenu = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    
    const [restaurant, setRestaurant] = useState(() => {
        return RESTAURANTS.find(r => r.id === id) || null;
    });
    const [loading, setLoading] = useState(() => {
        return !RESTAURANTS.some(r => r.id === id);
    });
    
    const [activeCategory, setActiveCategory] = useState('All');
    const [search, setSearch] = useState('');
    const [addedId, setAddedId] = useState(null);
    const [dbMenu, setDbMenu] = useState([]);
    const gridRef = useRef(null);
    const animTweenRef = useRef(null);

    // Fetch restaurant details (static or dynamic database)
    useEffect(() => {
        const fetchRestaurant = async () => {
            const staticRes = RESTAURANTS.find(r => r.id === id);
            if (staticRes) {
                setRestaurant(staticRes);
                setLoading(false);
                return;
            }
            try {
                const { data } = await API.get('/restaurants');
                const dbRes = data.find(r => r.id === id);
                if (dbRes) {
                    setRestaurant(dbRes);
                } else {
                    console.warn(`Restaurant not found for ID: ${id}`);
                    navigate('/menu');
                }
            } catch (err) {
                console.error('Error fetching restaurant details:', err);
                navigate('/menu');
            } finally {
                setLoading(false);
            }
        };
        fetchRestaurant();
    }, [id, navigate]);

    useEffect(() => {
        const fetchDbMenu = async () => {
            try {
                const { data } = await API.get(`/food?restaurantId=${id}`);
                setDbMenu(data);
            } catch (err) {
                console.error('Failed to load menu items:', err);
            }
        };
        fetchDbMenu();
    }, [id]);

    // Filter menu to only include items for this restaurant
    const staticMenu = SOUTH_INDIAN_MENU.filter(item => item.restaurantId === id);
    let restaurantMenu = [...dbMenu, ...staticMenu];

    // If it's a dynamic/new restaurant with no items yet, seed it with sample food items for instant testing/viewing!
    if (restaurantMenu.length === 0 && !loading && restaurant) {
        restaurantMenu = [
            {
                _id: `seed-1-${id}`,
                category: 'Meals & Biryani',
                name: 'Delicious Chicken Biryani',
                description: 'Aromatic basmati rice cooked with succulent chicken and special regional spices, served with raita.',
                price: 220,
                spice: 2,
                veg: false,
                popular: true,
                image: '/food-images/Chicken briyani.avif',
                restaurantId: id
            },
            {
                _id: `seed-2-${id}`,
                category: 'Breakfast',
                name: 'Crispy Masala Dosa',
                description: 'Golden-brown crispy crepe stuffed with spiced mashed potato masala, served with sambar and chutneys.',
                price: 80,
                spice: 1,
                veg: true,
                popular: true,
                image: '/food-images/Masala dosa.jpeg',
                restaurantId: id
            },
            {
                _id: `seed-3-${id}`,
                category: 'Parotta & Breads',
                name: 'Flaky Malabar Parotta (2 Pcs)',
                description: 'Classic flaky, layered soft flatbread made of refined wheat flour. Perfect companion for spicy curries.',
                price: 50,
                spice: 0,
                veg: true,
                popular: true,
                image: '/food-images/Parotta.jpeg',
                restaurantId: id
            },
            {
                _id: `seed-4-${id}`,
                category: 'Starters',
                name: 'Spicy Chicken 65',
                description: 'Crispy deep-fried chicken bites marinated in yogurt, curry leaves, and local hot spices.',
                price: 180,
                spice: 3,
                veg: false,
                popular: true,
                image: '/food-images/Chicken 65.png',
                restaurantId: id
            },
            {
                _id: `seed-5-${id}`,
                category: 'Beverages',
                name: 'Authentic Filter Coffee',
                description: 'Traditional hot and frothy South Indian filter coffee brewed to perfection.',
                price: 40,
                spice: 0,
                veg: true,
                popular: false,
                image: '/food-images/Filter Coffee.jpeg',
                restaurantId: id
            }
        ];
    }

    // Get categories available in this restaurant
    const availableCategories = ['All', 'Veg'];
    restaurantMenu.forEach(item => {
        if (item.category && !availableCategories.includes(item.category)) {
            availableCategories.push(item.category);
        }
    });

    const filtered = restaurantMenu.filter(item => {
        let matchCat = false;
        if (activeCategory === 'All') {
            matchCat = true;
        } else if (activeCategory === 'Veg') {
            matchCat = item.veg === true;
        } else {
            matchCat = item.category === activeCategory;
        }

        const nameMatch = item.name ? item.name.toLowerCase().includes(search.toLowerCase()) : false;
        const descMatch = item.description ? item.description.toLowerCase().includes(search.toLowerCase()) : false;
        return matchCat && (nameMatch || descMatch);
    });

    useEffect(() => {
        if (loading) return;
        if (!restaurant) {
            navigate('/menu'); // fallback if invalid
            return;
        }
        const ctx = gsap.context(() => {
            gsap.fromTo('.menu-hero-title .word',
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.12 }
            );
            gsap.fromTo('.menu-hero-sub',
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.7, delay: 0.4, ease: 'power2.out' }
            );
            gsap.fromTo('.cat-btn',
                { opacity: 0, y: 15 },
                { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out', stagger: 0.05, delay: 0.6 }
            );
        });
        return () => ctx.revert();
    }, [restaurant, navigate, loading]);

    useEffect(() => {
        if (animTweenRef.current) {
            animTweenRef.current.kill();
        }
        const cards = gridRef.current?.querySelectorAll('.menu-card');
        if (!cards || cards.length === 0) return;

        gsap.set(cards, { opacity: 0, y: 30 });
        animTweenRef.current = gsap.to(cards, {
            opacity: 1, y: 0,
            duration: 0.45, ease: 'power2.out',
            stagger: { amount: 0.35 },
        });
    }, [activeCategory, search, filtered.length]);

    const handleAddToCart = useCallback((item) => {
        addToCart(item);
        setAddedId(item._id);
        setTimeout(() => setAddedId(null), 1200);

        const card = document.getElementById(`card-${item._id}`);
        if (card) {
            gsap.to(card, { scale: 1.03, duration: 0.12, ease: 'power2.out', yoyo: true, repeat: 1 });
        }
    }, [addToCart]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-black text-white">
                <div className="text-orange-400 text-lg flex items-center gap-2">
                    <span className="inline-block animate-spin">⏳</span> Loading menu...
                </div>
            </div>
        );
    }

    if (!restaurant) return null;

    return (
        <div className="menu-page">
            <div className="menu-hero">
                <div className="menu-hero-bg">
                    <img src={restaurant.image} alt={restaurant.name} className="menu-hero-img" />
                    <div className="menu-hero-overlay" />
                </div>
                <div className="menu-hero-content">
                    <button 
                        className="mb-4 text-orange-400 hover:text-orange-300 transition-colors flex items-center gap-2"
                        onClick={() => navigate('/menu')}
                    >
                        <span>←</span> Back to Parcel Hubs
                    </button>
                    <h1 className="menu-hero-title">
                        {restaurant.name.split(' ').map((w, i) => (
                            <span key={i} className="word-wrap"><span className="word">{w}</span></span>
                        ))}
                    </h1>
                    <p className="menu-hero-sub">{restaurant.cuisine} • ⭐ {restaurant.rating} • 🕒 {restaurant.deliveryTime}</p>
                </div>
            </div>

            <div className="menu-controls">
                <div className="menu-search-wrap">
                    <span className="search-icon">🔍</span>
                    <input
                        type="text"
                        placeholder="Search menu..."
                        className="menu-search"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                </div>
                <div className="cat-filter overflow-x-auto whitespace-nowrap scrollbar-hide pb-2">
                    {availableCategories.map(cat => (
                        <button
                            key={cat}
                            className={`cat-btn ${activeCategory === cat ? 'active' : ''}`}
                            onClick={() => setActiveCategory(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            <div className="menu-grid-wrap">
                {filtered.length === 0 ? (
                    <div className="no-results"><span>🍽️</span><p>No dishes found. Try a different search!</p></div>
                ) : (
                    <div className="menu-grid" ref={gridRef}>
                        {filtered.map((item) => (
                            <div key={item._id} id={`card-${item._id}`} className="menu-card">
                                <div className="menu-card-img-wrap">
                                    <img src={item.image} alt={item.name} className="menu-card-img" />
                                    <div className="menu-card-img-gradient" />
                                    <div className="menu-card-badges">
                                        {item.popular && <span className="badge badge-hot">🔥 Popular</span>}
                                        <span className={`badge ${item.veg ? 'badge-veg' : 'badge-nonveg'}`}>{item.veg ? '🟢' : '🔴'}</span>
                                    </div>
                                    <div className="menu-card-spice"><SpiceIndicator level={item.spice} /></div>
                                    <div className="menu-card-hover-overlay">
                                        <span className="hover-order-hint">Add to cart</span>
                                    </div>
                                </div>
                                <div className="menu-card-body">
                                    <div className="menu-card-category">{item.category}</div>
                                    <h3 className="menu-card-name">{item.name}</h3>
                                    <p className="menu-card-desc">{item.description}</p>
                                    <div className="menu-card-footer">
                                        <span className="menu-card-price">₹{item.price}</span>
                                        <button
                                            className={`add-btn ${addedId === item._id ? 'added' : ''}`}
                                            onClick={() => handleAddToCart(item)}
                                        >
                                            {addedId === item._id ? '✓ Added!' : '+ Add'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default RestaurantMenu;
