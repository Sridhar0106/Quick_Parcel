import { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCart } from '../context/CartContext';

import { SOUTH_INDIAN_MENU, CATEGORIES } from '../data/menuData';

gsap.registerPlugin(ScrollTrigger);

const SpiceIndicator = ({ level }) => (
    <div className="spice-dots">
        {[1, 2, 3].map(n => (
            <span key={n} className={`spice-dot ${n <= level ? 'active' : ''}`} />
        ))}
    </div>
);

const Menu = () => {
    const { addToCart } = useCart();
    const [activeCategory, setActiveCategory] = useState('All');
    const [search, setSearch] = useState('');
    const [addedId, setAddedId] = useState(null);
    const gridRef = useRef(null);
    const animTweenRef = useRef(null);

    const filtered = SOUTH_INDIAN_MENU.filter(item => {
        let matchCat = false;
        if (activeCategory === 'All') {
            matchCat = true;
        } else if (activeCategory === 'Veg') {
            matchCat = item.veg === true;
        } else {
            matchCat = item.category === activeCategory;
        }

        const matchSearch = item.name.toLowerCase().includes(search.toLowerCase()) ||
            item.description.toLowerCase().includes(search.toLowerCase());
        return matchCat && matchSearch;
    });

    // Animate hero on mount only
    useEffect(() => {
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
    }, []);

    // Animate cards when filter/search changes — kill previous tween first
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

    return (
        <div className="menu-page">
            {/* Hero */}
            <div className="menu-hero">
                <div className="menu-hero-bg">
                    <img src="/food-images/meals.jpg" alt="South Indian spread" className="menu-hero-img" />
                    <div className="menu-hero-overlay" />
                </div>
                <div className="menu-hero-content">
                    <h1 className="menu-hero-title">
                        {['Our', 'Menu'].map((w, i) => (
                            <span key={i} className="word-wrap"><span className="word">{w}</span></span>
                        ))}
                    </h1>
                    <p className="menu-hero-sub">Authentic dishes & more — from crispy Dosas to royal Biryanis</p>
                </div>
            </div>

            {/* Controls */}
            <div className="menu-controls">
                <div className="menu-search-wrap">
                    <span className="search-icon">🔍</span>
                    <input
                        type="text"
                        placeholder="Search dosa, biryani, coffee..."
                        className="menu-search"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                </div>
                <div className="cat-filter">
                    {CATEGORIES.map(cat => (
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

            {/* Grid */}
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

export default Menu;
