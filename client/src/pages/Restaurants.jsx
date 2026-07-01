import { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useNavigate } from 'react-router-dom';
import { RESTAURANTS } from '../data/menuData';
import CityDropdown from '../components/CityDropdown';
import { TN_CITIES } from '../data/citiesData';
import API from '../api';
import {
    MapPin, Star, Clock, ChevronRight, Heart, Eye, Filter,
    ShoppingBag, ChefHat, Package, Users, Shield, Zap, Bike
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Haversine formula
function calcDistance(lat1, lng1, lat2, lng2) {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLng = ((lng2 - lng1) * Math.PI) / 180;
    const a =
        Math.sin(dLat / 2) ** 2 +
        Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLng / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

const SORT_OPTIONS = [
    { id: 'Nearby', label: 'Nearby', icon: <MapPin size={13} /> },
    { id: 'Rating', label: 'Top Rated', icon: <Star size={13} /> },
    { id: 'Delivery Time', label: 'Delivery', icon: <Clock size={13} /> },
];

const HOW_IT_WORKS = [
    { icon: <ShoppingBag size={28} />, title: 'Select Food', desc: 'Choose your favorites' },
    { icon: <Package size={28} />, title: 'Place Order', desc: 'Confirm & pay securely' },
    { icon: <ChefHat size={28} />, title: 'We Prepare', desc: 'Freshly cooked with love' },
    { icon: <Users size={28} />, title: 'You Collect', desc: 'Pick up or get it delivered' },
];

const USP_FEATURES = [
    { icon: <Users size={28} />, title: 'Skip the Queue', desc: 'Pre-order and avoid long waiting times.' },
    { icon: <ChefHat size={28} />, title: 'Fresh & Hot', desc: 'Prepared fresh after you place the order.' },
    { icon: <Shield size={28} />, title: 'Safe & Secure', desc: 'Hygienic packaging and safe handling.' },
    { icon: <Clock size={28} />, title: 'On Time', desc: 'Ready when you arrive, no more delays.' },
    { icon: <Bike size={28} />, title: 'Delivery Option', desc: 'Get it delivered to your doorstep.' },
];

// Individual restaurant card for the horizontal carousel
const CarouselCard = ({ restaurant, userLat, userLng, onViewMenu, isFav, onToggleFav }) => {
    const dist = (userLat && userLng)
        ? calcDistance(userLat, userLng, restaurant.lat, restaurant.lng).toFixed(1)
        : null;

    return (
        <div className="ph-carousel-card">
            <div className="ph-carousel-img-wrap">
                <img src={restaurant.image} alt={restaurant.name} className="ph-carousel-img" />
                <div className="ph-carousel-img-gradient" />
                {/* Rating badge */}
                <div className="ph-carousel-rating">
                    <Star size={11} fill="#ffc947" color="#ffc947" />
                    <span>{restaurant.rating}</span>
                </div>
                {/* Distance */}
                {dist && (
                    <div className="ph-carousel-dist">{dist} km</div>
                )}
                {/* Open badge */}
                <div className="ph-open-badge">Open Now</div>
                {/* Fav button */}
                <button
                    className={`ph-fav-btn ${isFav ? 'active' : ''}`}
                    onClick={(e) => { e.stopPropagation(); onToggleFav(restaurant.id); }}
                    title="Add to wishlist"
                >
                    <Heart size={16} fill={isFav ? '#ff6b6b' : 'none'} color={isFav ? '#ff6b6b' : 'rgba(255,255,255,0.7)'} />
                </button>
            </div>
            <div className="ph-carousel-body">
                <h3 className="ph-carousel-name">{restaurant.name}</h3>
                <p className="ph-carousel-location">
                    <MapPin size={11} className="inline mr-1 text-orange-400" />
                    {restaurant.area}, {restaurant.city}
                </p>
                <p className="ph-carousel-cuisine">
                    {restaurant.cuisine}
                </p>
                <div className="ph-carousel-meta">
                    <span><Clock size={11} className="inline mr-1" />{restaurant.deliveryTime}</span>
                    <span><Zap size={11} className="inline mr-1" />₹{restaurant.priceForTwo > 0 ? Math.round(restaurant.priceForTwo / 10) : 25} for 2 km</span>
                </div>
                <button className="ph-view-menu-btn" onClick={() => onViewMenu(restaurant.id)}>
                    <Eye size={14} />
                    View Menu
                </button>
            </div>
        </div>
    );
};

// Full grid card
const GridCard = ({ restaurant, userLat, userLng, onClick, isFav, onToggleFav }) => {
    const dist = (userLat && userLng)
        ? calcDistance(userLat, userLng, restaurant.lat, restaurant.lng).toFixed(1)
        : null;

    return (
        <div className="ph-grid-card" onClick={onClick}>
            <div className="ph-grid-img-wrap">
                <img src={restaurant.image} alt={restaurant.name} className="ph-grid-img" />
                <div className="ph-grid-img-gradient" />
                <div className="ph-grid-top-badges">
                    <span className="ph-rating-badge">
                        <Star size={11} fill="#ffc947" color="#ffc947" />
                        {restaurant.rating}
                    </span>
                    {dist && <span className="ph-dist-badge">{dist} km</span>}
                </div>
                <div className="ph-grid-open-badge">Open Now</div>
                <button
                    className={`ph-grid-fav-btn ${isFav ? 'active' : ''}`}
                    onClick={(e) => { e.stopPropagation(); onToggleFav(restaurant.id); }}
                >
                    <Heart size={15} fill={isFav ? '#ff6b6b' : 'none'} color={isFav ? '#ff6b6b' : 'rgba(255,255,255,0.7)'} />
                </button>
                <div className="ph-grid-hover-overlay">
                    <span className="ph-hover-hint"><Eye size={14} /> View Menu</span>
                </div>
            </div>
            <div className="ph-grid-body">
                <h3 className="ph-grid-name">{restaurant.name}</h3>
                <p className="ph-grid-location">
                    <MapPin size={11} className="inline mr-1 text-orange-400" />
                    {restaurant.area}, {restaurant.city}
                </p>
                <p className="ph-grid-cuisine">
                    {restaurant.cuisine}
                </p>
                <div className="ph-grid-meta">
                    <span><Clock size={11} className="inline mr-1" />{restaurant.deliveryTime}</span>
                    <span className="ph-meta-sep" />
                    <span>₹{restaurant.priceForTwo} for two</span>
                </div>
            </div>
        </div>
    );
};

const Restaurants = () => {
    const navigate = useNavigate();
    const carouselRef = useRef(null);
    const gridRef = useRef(null);
    const heroRef = useRef(null);

    // ── Coordinates: cached from previous successful detection ──
    const [userLat, setUserLat] = useState(() => {
        const cached = sessionStorage.getItem('userLat');
        return cached ? parseFloat(cached) : null;
    });
    const [userLng, setUserLng] = useState(() => {
        const cached = sessionStorage.getItem('userLng');
        return cached ? parseFloat(cached) : null;
    });

    // Always start fresh — never trust a cached 'denied' status on mount
    const [locationStatus, setLocationStatus] = useState('loading');
    const [locationError, setLocationError] = useState('');
    const [selectedCity, setSelectedCity] = useState(() =>
        sessionStorage.getItem('selectedCity') || ''
    );
    const [sortBy, setSortBy] = useState('Nearby');
    const [search, setSearch] = useState('');
    const [showFilters, setShowFilters] = useState(false);
    const [showBanner, setShowBanner] = useState(false);
    const [dbRestaurants, setDbRestaurants] = useState([]);
    const [favorites, setFavorites] = useState(() => {
        try { return JSON.parse(localStorage.getItem('ph_favorites') || '[]'); } catch { return []; }
    });

    // Fetch DB restaurants
    useEffect(() => {
        API.get('/restaurants')
            .then(({ data }) => setDbRestaurants(data))
            .catch(err => console.error('Failed to fetch restaurants from DB:', err));
    }, []);

    // Merge static + DB
    const allRestaurants = (() => {
        const staticIds = new Set(RESTAURANTS.map(r => r.id));
        const dbOnly = dbRestaurants.filter(r => !staticIds.has(r.id));
        return [...RESTAURANTS, ...dbOnly];
    })();

    // Filter by location (nearby only) if location access is active and no city is manually selected
    const activeRestaurants = (() => {
        if (userLat !== null && userLng !== null && !selectedCity) {
            // Only show hotels within 50 km
            return allRestaurants.filter(r => {
                const dist = calcDistance(userLat, userLng, r.lat, r.lng);
                return dist <= 50;
            });
        }
        return allRestaurants;
    })();

    const GEO_OPTIONS = { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 };

    // ── IP-based geolocation fallback ──
    // Called automatically when browser blocks GPS. Uses ipapi.co (free, no key needed).
    const detectLocationByIP = useCallback(async () => {
        try {
            setLocationStatus('loading');
            const res = await fetch('https://ipapi.co/json/', { signal: AbortSignal.timeout(8000) });
            if (!res.ok) throw new Error('IP lookup failed');
            const data = await res.json();
            if (data.latitude && data.longitude) {
                setUserLat(data.latitude);
                setUserLng(data.longitude);
                setLocationStatus('ip-location');
                setLocationError('');
                setShowBanner(false);
                sessionStorage.setItem('userLat', data.latitude.toString());
                sessionStorage.setItem('userLng', data.longitude.toString());
                return true; // success
            }
        } catch (_) { /* fall through */ }
        return false; // both GPS and IP failed
    }, []);

    const onGeoSuccess = useCallback((pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        setUserLat(lat);
        setUserLng(lng);
        setLocationStatus('granted');
        setLocationError('');
        setShowBanner(false);
        sessionStorage.setItem('userLat', lat.toString());
        sessionStorage.setItem('userLng', lng.toString());
        sessionStorage.removeItem('locationStatus');
    }, []);

    const onGeoError = useCallback(async (err) => {
        // GPS blocked/failed → silently try IP geolocation first
        const ipWorked = await detectLocationByIP();
        if (!ipWorked) {
            // Both failed — show the banner
            setLocationStatus('denied');
            setShowBanner(true);
            sessionStorage.removeItem('userLat');
            sessionStorage.removeItem('userLng');
            sessionStorage.removeItem('locationStatus');
            if (err.code === 1) setLocationError('blocked');
            else if (err.code === 2) setLocationError('unavailable');
            else setLocationError('timeout');
        }
    }, [detectLocationByIP]);

    // ── detectLocation: always call getCurrentPosition directly ──
    // If it fails, onGeoError auto-falls back to IP geolocation.
    const detectLocation = useCallback(() => {
        if (!navigator.geolocation) {
            // No GPS API at all — try IP immediately
            detectLocationByIP().then((worked) => {
                if (!worked) {
                    setLocationStatus('denied');
                    setLocationError('browser-unsupported');
                    setShowBanner(true);
                }
            });
            return;
        }
        setLocationStatus('loading');
        setLocationError('');
        setShowBanner(false);
        sessionStorage.removeItem('locationStatus');
        navigator.geolocation.getCurrentPosition(onGeoSuccess, onGeoError, GEO_OPTIONS);
    }, [onGeoSuccess, onGeoError, detectLocationByIP]);


    // ── On mount: always try to get location directly ──
    useEffect(() => {
        // Clear stale session denial so the UI never starts in an error state
        sessionStorage.removeItem('locationStatus');
        detectLocation();

        // Also watch for permission changes (Chrome / Edge support)
        let permResult = null;
        if (navigator.permissions) {
            navigator.permissions.query({ name: 'geolocation' }).then((result) => {
                permResult = result;
                const onChange = () => {
                    if (result.state === 'granted') {
                        setShowBanner(false);
                        setLocationError('');
                        detectLocation();
                    }
                };
                result.addEventListener('change', onChange);
            }).catch(() => {/* permissions API unsupported — no-op */});
        }

        return () => {
            if (permResult) {
                // cleanup listener on unmount (best-effort)
                try { permResult.removeEventListener('change', () => {}); } catch (_) {}
            }
        };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Effective coordinates
    const cityCoords = selectedCity ? TN_CITIES.find(c => c.name === selectedCity) : null;
    const effLat = userLat ?? cityCoords?.lat ?? null;
    const effLng = userLng ?? cityCoords?.lng ?? null;

    // Filtering + sorting
    const displayed = activeRestaurants
        .filter(r => {
            const nameLower = (r.name || '').toLowerCase();
            const cityLower = (r.city || '').toLowerCase();
            const areaLower = (r.area || '').toLowerCase();
            const tags = Array.isArray(r.tags) ? r.tags : [];
            const searchLower = (search || '').toLowerCase();
            const matchSearch = !searchLower || nameLower.includes(searchLower) ||
                cityLower.includes(searchLower) || areaLower.includes(searchLower) ||
                tags.some(t => (t || '').toLowerCase().includes(searchLower));
            const matchCity = !selectedCity || cityLower === selectedCity.toLowerCase();
            return matchSearch && matchCity;
        })
        .sort((a, b) => {
            if (sortBy === 'Nearby' && effLat && effLng)
                return calcDistance(effLat, effLng, a.lat, a.lng) - calcDistance(effLat, effLng, b.lat, b.lng);
            if (sortBy === 'Rating') return b.rating - a.rating;
            if (sortBy === 'Delivery Time') return parseInt(a.deliveryTime) - parseInt(b.deliveryTime);
            if (sortBy === 'Price') return a.priceForTwo - b.priceForTwo;
            return 0;
        });

    // Popular = top 8 by rating
    const popularHubs = [...activeRestaurants]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 8);

    // Wishlist toggle
    const toggleFav = (id) => {
        setFavorites(prev => {
            const next = prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id];
            localStorage.setItem('ph_favorites', JSON.stringify(next));
            return next;
        });
    };

    // Carousel scroll
    const scrollCarousel = () => {
        if (carouselRef.current) {
            carouselRef.current.scrollBy({ left: 340, behavior: 'smooth' });
        }
    };

    // GSAP hero animation
    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo('.ph-hero-left > *',
                { opacity: 0, y: 40 },
                { opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: 'power2.out' }
            );
            gsap.fromTo('.ph-steps-card',
                { opacity: 0, scale: 0.9 },
                { opacity: 1, scale: 1, duration: 0.6, stagger: 0.1, ease: 'back.out(1.3)', delay: 0.3 }
            );
        }, heroRef);
        return () => ctx.revert();
    }, []);

    // GSAP grid animation
    useEffect(() => {
        const ctx = gsap.context(() => {
            const cards = gridRef.current?.querySelectorAll('.ph-grid-card');
            if (cards && cards.length > 0) {
                gsap.fromTo(cards,
                    { opacity: 0, y: 30 },
                    { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out', stagger: 0.06 }
                );
            }
        });
        return () => ctx.revert();
    }, [displayed.length, selectedCity, sortBy, search]);

    // GSAP scroll animations
    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo('.ph-popular-header', { opacity: 0, y: 30 }, {
                opacity: 1, y: 0, duration: 0.7,
                scrollTrigger: { trigger: '.ph-popular-header', start: 'top 85%' }
            });
            gsap.fromTo('.ph-usp-card', { opacity: 0, y: 30 }, {
                opacity: 1, y: 0, duration: 0.55, stagger: 0.08,
                scrollTrigger: { trigger: '.ph-usp-section', start: 'top 85%' }
            });
        });
        return () => ctx.revert();
    }, []);

    return (
        <div className="ph-page">
            {/* ═══════════════════════════════ HERO ═══════════════════════════════ */}
            <section className="ph-hero" ref={heroRef}>
                {/* Background image */}
                <div className="ph-hero-bg">
                    <img
                        src="/restaurant-with-green-wall-wooden-table-with-row-tables-planter-with-plant-background.jpg"
                        alt="Restaurant background"
                        className="ph-hero-bg-img"
                    />
                    <div className="ph-hero-overlay" />
                </div>

                <div className="ph-hero-inner">
                    {/* Left – heading + CTA */}
                    <div className="ph-hero-left">
                        <h1 className="ph-hero-title">
                            Pack Your Taste,<br />
                            <span className="ph-hero-accent">Skip the Queue!</span>
                            <span className="ph-hero-icon">🛍️</span>
                        </h1>
                        <p className="ph-hero-sub">
                            Pre-order your favorite food from the best local restaurants
                            and pick it up fresh without the wait.
                        </p>
                        <div className="ph-hero-btns">
                            <button className="ph-btn-primary" onClick={() => document.getElementById('all-hubs')?.scrollIntoView({ behavior: 'smooth' })}>
                                Order Now <ChevronRight size={18} />
                            </button>
                            <button className="ph-btn-ghost" onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}>
                                ▷ How It Works
                            </button>
                        </div>
                    </div>

                    {/* Right – How It Works steps */}
                    <div className="ph-steps-grid" id="how-it-works">
                        {HOW_IT_WORKS.map((step, i) => (
                            <div key={i} className="ph-steps-card">
                                <div className="ph-steps-icon">{step.icon}</div>
                                <div className="ph-steps-title">{step.title}</div>
                                <div className="ph-steps-desc">{step.desc}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════ POPULAR HUBS CAROUSEL ═══════════════════════════════ */}
            <section className="ph-popular-section">
                {/* Section header */}
                <div className="ph-popular-header">
                    <div className="ph-popular-header-left">
                        {!selectedCity && (
                            <>
                                <h2 className="ph-popular-title">
                                    🔥 Popular <span className="ph-popular-accent">Parcel Hubs</span> Near You
                                </h2>
                                <span className="ph-hub-count">{activeRestaurants.length}+ Hubs</span>
                            </>
                        )}
                    </div>

                    {/* Filter pills + scroll arrow */}
                    <div className="ph-filters-row">
                        {SORT_OPTIONS.map(opt => (
                            <button
                                key={opt.id}
                                onClick={() => setSortBy(opt.id)}
                                className={`ph-filter-pill ${sortBy === opt.id ? 'active' : ''}`}
                            >
                                {opt.icon} {opt.label}
                            </button>
                        ))}
                        <button
                            className={`ph-filter-pill ph-filter-icon ${showFilters ? 'active' : ''}`}
                            onClick={() => setShowFilters(v => !v)}
                        >
                            <Filter size={13} /> Filters
                        </button>
                    </div>
                </div>

                {/* Collapsible filters drawer */}
                {showFilters && (
                    <div className="ph-filters-drawer">
                        {/* GPS */}
                        <div className="ph-drawer-gps">
                            {locationStatus === 'loading' && (
                                <span className="text-orange-400 text-sm flex items-center gap-2">
                                    <span className="inline-block animate-spin">⏳</span> Detecting your location…
                                </span>
                            )}
                            {locationStatus === 'granted' && (
                                <span className="text-green-400 text-sm flex items-center gap-2">
                                    ✅ Using your GPS location
                                    <button onClick={detectLocation} className="underline text-xs opacity-70 hover:opacity-100">Refresh</button>
                                </span>
                            )}
                            {locationStatus === 'ip-location' && (
                                <span className="text-yellow-400 text-sm flex items-center gap-2">
                                    📡 Using approximate location (IP)
                                    <button onClick={detectLocation} className="underline text-xs opacity-70 hover:opacity-100">Try GPS</button>
                                </span>
                            )}
                            {locationStatus === 'denied' && (
                                <button onClick={detectLocation} className="text-sm bg-red-500/20 border border-red-500/40 text-red-300 px-3 py-1.5 rounded-full hover:bg-red-500/30 transition">
                                    🔒 Location Blocked — Tap to retry
                                </button>
                            )}
                            {locationStatus === 'idle' && (
                                <button onClick={detectLocation} className="text-sm bg-orange-500/20 border border-orange-500/40 text-orange-300 px-3 py-1.5 rounded-full hover:bg-orange-500/40 transition animate-pulse">
                                    📍 Detect My Location
                                </button>
                            )}
                        </div>
                        <span className="text-gray-500 text-sm">or</span>
                        <CityDropdown
                            value={selectedCity}
                            onChange={(city) => {
                                setSelectedCity(city);
                                if (city) {
                                    sessionStorage.setItem('selectedCity', city);
                                    setUserLat(null); setUserLng(null);
                                    setLocationStatus('idle'); setShowBanner(false);
                                    sessionStorage.removeItem('userLat'); sessionStorage.removeItem('userLng');
                                    sessionStorage.removeItem('locationStatus');
                                } else {
                                    sessionStorage.removeItem('selectedCity'); detectLocation();
                                }
                            }}
                            userLat={effLat} userLng={effLng}
                            placeholder="📌 Select a City in Tamil Nadu"
                            className="min-w-[220px]"
                        />
                        {/* Search */}
                        <div className="flex-1 min-w-[200px]">
                            <input
                                type="text"
                                placeholder="🔍 Search restaurant, area, food…"
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                className="w-full bg-black/50 border border-white/10 text-white text-sm px-4 py-2 rounded-full focus:outline-none focus:border-orange-500"
                            />
                        </div>
                        {/* Active filters display */}
                        {selectedCity && (
                            <div className="flex items-center gap-2 bg-orange-500/10 border border-orange-500/30 px-3 py-1.5 rounded-full text-sm">
                                <span className="text-orange-400 font-bold">📍 {selectedCity}</span>
                                <button
                                    onClick={() => { setSelectedCity(''); sessionStorage.removeItem('selectedCity'); detectLocation(); }}
                                    className="text-gray-400 hover:text-red-400 ml-1 text-xs"
                                >✕</button>
                            </div>
                        )}
                    </div>
                )}

                {/* IP location info pill — shown when GPS is blocked but IP lookup succeeded */}
                {locationStatus === 'ip-location' && !showBanner && (
                    <div className="ph-ip-loc-pill">
                        <span>📡</span>
                        <span>Showing results near your approximate location (based on IP address). For precise results, allow location in your browser.</span>
                        <button onClick={detectLocation} className="ph-ip-loc-retry">Try GPS</button>
                    </div>
                )}

                {/* Location error banner — actionable with step-by-step instructions */}
                {showBanner && locationError && (
                    <div className="ph-loc-banner">
                        <div className="ph-loc-banner-icon">
                            {locationError === 'blocked' ? '🔒' : locationError === 'unavailable' ? '📡' : locationError === 'browser-unsupported' ? '🚫' : '⏱️'}
                        </div>
                        <div className="ph-loc-banner-body">
                            <p className="ph-loc-banner-title">
                                {locationError === 'blocked' && 'Location Permission Blocked'}
                                {locationError === 'unavailable' && 'Location Unavailable'}
                                {locationError === 'timeout' && 'Location Request Timed Out'}
                                {locationError === 'browser-unsupported' && 'Location Not Supported'}
                            </p>

                            {locationError === 'blocked' && (
                                <>
                                    <p className="ph-loc-banner-sub">
                                        Your browser has blocked location access. Follow these steps to enable it:
                                    </p>
                                    <div className="ph-loc-steps">
                                        <div className="ph-loc-step">
                                            <span className="ph-loc-step-num">1</span>
                                            <span>Click the <strong>🔒 lock icon</strong> (or ⓘ) in the browser address bar</span>
                                        </div>
                                        <div className="ph-loc-step">
                                            <span className="ph-loc-step-num">2</span>
                                            <span>Find <strong>"Location"</strong> → set it to <strong>"Allow"</strong></span>
                                        </div>
                                        <div className="ph-loc-step">
                                            <span className="ph-loc-step-num">3</span>
                                            <span>Click <strong>Retry</strong> below — no page refresh needed!</span>
                                        </div>
                                    </div>
                                </>
                            )}
                            {locationError === 'unavailable' && (
                                <p className="ph-loc-banner-sub">Your GPS or network is unavailable. Make sure location services are on in your device settings, then retry.</p>
                            )}
                            {locationError === 'timeout' && (
                                <p className="ph-loc-banner-sub">Location detection took too long. Check your connection and try again.</p>
                            )}
                            {locationError === 'browser-unsupported' && (
                                <p className="ph-loc-banner-sub">Your browser doesn't support location. Please select a city manually using the Filters above.</p>
                            )}

                            <div className="ph-loc-banner-actions">
                                <button
                                    onClick={detectLocation}
                                    className="ph-loc-retry-btn"
                                >
                                    🔄 Retry Location
                                </button>
                                <span className="ph-loc-alt-text">or select a city from the Filters menu above</span>
                            </div>
                        </div>
                        <button onClick={() => setShowBanner(false)} className="ph-loc-close-btn" title="Dismiss">×</button>
                    </div>
                )}

                {/* Horizontal carousel */}
                {!selectedCity && (
                    <div className="ph-carousel-wrap">
                        <div className="ph-carousel" ref={carouselRef}>
                            {popularHubs.map(restaurant => (
                                <CarouselCard
                                    key={restaurant.id}
                                    restaurant={restaurant}
                                    userLat={effLat}
                                    userLng={effLng}
                                    onViewMenu={(id) => navigate(`/restaurant/${id}`)}
                                    isFav={favorites.includes(restaurant.id)}
                                    onToggleFav={toggleFav}
                                />
                            ))}
                        </div>
                        {/* Scroll arrow */}
                        <button className="ph-carousel-arrow" onClick={scrollCarousel} aria-label="Scroll right">
                            <ChevronRight size={22} />
                        </button>
                    </div>
                )}
            </section>

            {/* ═══════════════════════════════ ALL HUBS GRID ═══════════════════════════════ */}
            <section className="ph-all-section" id="all-hubs">
                <div className="ph-all-header">
                    <h2 className="ph-all-title">
                        All <span className="ph-popular-accent">Parcel Hubs</span>
                    </h2>
                    <div className="ph-all-count">
                        {selectedCity
                            ? <span className="text-orange-400 text-sm font-semibold">📍 {selectedCity} — {displayed.length} hubs</span>
                            : effLat && effLng
                                ? <span className="text-green-400 text-sm">📍 {displayed.length} hubs near you</span>
                                : <span className="text-gray-400 text-sm">Showing all {displayed.length} parcel hubs</span>
                        }
                    </div>
                </div>

                {displayed.length === 0 ? (
                    <div className="ph-no-results">
                        <span>🏪</span>
                        <p>No parcel hubs found. Try a different city or search!</p>
                    </div>
                ) : (
                    <div className="ph-grid" ref={gridRef}>
                        {displayed.map(restaurant => (
                            <GridCard
                                key={restaurant.id}
                                restaurant={restaurant}
                                userLat={effLat}
                                userLng={effLng}
                                onClick={() => navigate(`/restaurant/${restaurant.id}`)}
                                isFav={favorites.includes(restaurant.id)}
                                onToggleFav={toggleFav}
                            />
                        ))}
                    </div>
                )}
            </section>

            {/* ═══════════════════════════════ USP FEATURES ═══════════════════════════════ */}
            <section className="ph-usp-section">
                {USP_FEATURES.map((feat, i) => (
                    <div key={i} className="ph-usp-card">
                        <div className="ph-usp-icon">{feat.icon}</div>
                        <div>
                            <div className="ph-usp-title">{feat.title}</div>
                            <div className="ph-usp-desc">{feat.desc}</div>
                        </div>
                    </div>
                ))}
            </section>
        </div>
    );
};

export default Restaurants;
