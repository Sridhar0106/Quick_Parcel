import { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { MapPin, Search, X } from 'lucide-react';
import { TN_CITIES } from '../data/citiesData';

function calcDist(lat1, lng1, lat2, lng2) {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLng = ((lng2 - lng1) * Math.PI) / 180;
    const a = Math.sin(dLat / 2) ** 2 +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLng / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

/**
 * CityDropdown — searchable dropdown that renders as a fixed overlay above all content.
 * Props:
 *  - value: string (selected city name)
 *  - onChange: (cityName) => void
 *  - userLat, userLng: numbers | null (for proximity sorting)
 *  - placeholder: string
 *  - className: string
 */
const CityDropdown = ({ value, onChange, userLat, userLng, placeholder = 'Select a City', className = '' }) => {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [triggerRect, setTriggerRect] = useState(null);

    const triggerRef = useRef(null);
    const searchRef = useRef(null);
    const panelRef = useRef(null);

    // Capture trigger position and update on scroll/resize while open
    const updateRect = useCallback(() => {
        if (triggerRef.current) {
            setTriggerRect(triggerRef.current.getBoundingClientRect());
        }
    }, []);

    useEffect(() => {
        if (!open) return;
        updateRect();
        // With absolute position, standard scrolls move the dropdown naturally.
        // We still listen to scroll events in case parent containers or windows have sticky positions.
        window.addEventListener('scroll', updateRect, true);
        window.addEventListener('resize', updateRect);
        return () => {
            window.removeEventListener('scroll', updateRect, true);
            window.removeEventListener('resize', updateRect);
        };
    }, [open, updateRect]);

    // Close on outside click
    useEffect(() => {
        if (!open) return;
        const handler = (e) => {
            if (
                panelRef.current && !panelRef.current.contains(e.target) &&
                triggerRef.current && !triggerRef.current.contains(e.target)
            ) {
                setOpen(false);
                setQuery('');
            }
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, [open]);

    // Escape closes
    useEffect(() => {
        if (!open) return;
        const handler = (e) => {
            if (e.key === 'Escape') { setOpen(false); setQuery(''); }
        };
        document.addEventListener('keydown', handler);
        return () => document.removeEventListener('keydown', handler);
    }, [open]);

    // Focus search on open
    useEffect(() => {
        if (open) setTimeout(() => searchRef.current?.focus(), 40);
    }, [open]);

    const handleToggle = () => {
        if (!open) updateRect();
        setOpen(o => !o);
        if (open) setQuery('');
    };

    const handleSelect = (cityName) => {
        onChange(cityName);
        setOpen(false);
        setQuery('');
    };

    const handleClear = (e) => {
        e.stopPropagation();
        onChange('');
        setOpen(false);
        setQuery('');
    };

    // Sort cities
    const sorted = [...TN_CITIES].sort((a, b) => {
        if (userLat && userLng) {
            return calcDist(userLat, userLng, a.lat, a.lng) - calcDist(userLat, userLng, b.lat, b.lng);
        }
        return a.name.localeCompare(b.name);
    });

    const filtered = sorted.filter(c =>
        c.name.toLowerCase().includes(query.toLowerCase())
    );

    // Calculate panel position — anchor exactly below the trigger option button
    const getPanelStyle = () => {
        const rect = triggerRect || (triggerRef.current ? triggerRef.current.getBoundingClientRect() : null);
        if (!rect) return { top: 0, left: 0, width: 280 };

        const panelWidth = rect.width; // Exact same width as the city search button
        // position: absolute relative to document.body, so add scroll offsets
        const top = rect.bottom + window.scrollY + 4; // Open exactly where the search option button is located
        const left = rect.left + window.scrollX;

        return { top, left, width: panelWidth };
    };

    const panelStyle = getPanelStyle();

    return (
        <>
            {/* Trigger button */}
            <div ref={triggerRef} className={`relative ${className}`}>
                <button
                    type="button"
                    onClick={handleToggle}
                    className={`w-full flex items-center gap-2 glass-input px-3 py-2 rounded-xl text-sm text-left transition-all duration-200 ${open ? 'border-orange-500/60 bg-white/5' : ''}`}
                    aria-haspopup="listbox"
                    aria-expanded={open}
                >
                    <MapPin size={14} className={value ? 'text-primary' : 'text-gray-500'} />
                    <span className={`flex-1 truncate ${value ? 'text-white font-medium' : 'text-gray-400'}`}>
                        {value || placeholder}
                    </span>
                    {value ? (
                        <X
                            size={14}
                            className="text-gray-400 hover:text-red-400 shrink-0 transition-colors"
                            onClick={handleClear}
                        />
                    ) : (
                        <span
                            className="text-gray-400 text-xs shrink-0 transition-transform duration-200"
                            style={{ display: 'inline-block', transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}
                        >▾</span>
                    )}
                </button>
            </div>

            {/* Full-screen backdrop + floating panel — rendered inside a React Portal directly under document.body to escape any parent CSS stacking contexts */}
            {open && createPortal(
                <>
                    {/* Dim backdrop — covers cards beneath */}
                    <div
                        className="fixed inset-0"
                        style={{
                            zIndex: 99998,
                            background: 'rgba(0,0,0,0.55)',
                            backdropFilter: 'blur(2px)',
                            WebkitBackdropFilter: 'blur(2px)',
                        }}
                        onClick={() => { setOpen(false); setQuery(''); }}
                    />

                    {/* Floating panel — positioned absolutely under the trigger button at body level */}
                    <div
                        ref={panelRef}
                        role="listbox"
                        style={{
                            position: 'absolute',
                            top: panelStyle.top,
                            left: panelStyle.left,
                            width: panelStyle.width,
                            zIndex: 99999,
                        }}
                        className="bg-[#181818] border border-white/15 rounded-2xl shadow-[0_24px_80px_rgba(0,0,0,0.7)] overflow-hidden"
                        data-lenis-prevent
                        onWheel={(e) => e.stopPropagation()}
                        onTouchMove={(e) => e.stopPropagation()}
                    >
                        {/* Search row */}
                        <div className="px-3 pt-3 pb-2 border-b border-white/8">
                            <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-3 py-2">
                                <Search size={13} className="text-gray-400 shrink-0" />
                                <input
                                    ref={searchRef}
                                    value={query}
                                    onChange={e => setQuery(e.target.value)}
                                    placeholder="Search city…"
                                    className="flex-1 bg-transparent text-white text-sm outline-none placeholder:text-gray-500"
                                />
                                {query && (
                                    <button type="button" onClick={() => setQuery('')}>
                                        <X size={13} className="text-gray-500 hover:text-white transition-colors" />
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* GPS sort label */}
                        {userLat && userLng && !query && (
                            <div className="px-4 py-1.5 text-xs text-orange-400 bg-orange-500/8 border-b border-white/5 flex items-center gap-1.5">
                                <span>📍</span>
                                <span>Sorted by distance from your location</span>
                            </div>
                        )}

                        {/* City list — taller, clearly visible over cards */}
                        <div
                            className="overflow-y-auto custom-scrollbar"
                            style={{ maxHeight: '300px', overscrollBehavior: 'contain' }}
                            data-lenis-prevent
                            onWheel={(e) => e.stopPropagation()}
                            onTouchMove={(e) => e.stopPropagation()}
                        >
                            {filtered.length === 0 ? (
                                <div className="px-4 py-6 text-center text-gray-500 text-sm">
                                    No cities found for "{query}"
                                </div>
                            ) : (
                                filtered.map(city => {
                                    const dist = (userLat && userLng)
                                        ? calcDist(userLat, userLng, city.lat, city.lng).toFixed(0)
                                        : null;
                                    const isSelected = value === city.name;
                                    return (
                                        <button
                                            key={city.name}
                                            type="button"
                                            role="option"
                                            aria-selected={isSelected}
                                            onClick={() => handleSelect(city.name)}
                                            className={`w-full flex items-center justify-between px-4 py-2.5 text-sm transition-colors text-left border-l-2
                                                ${isSelected
                                                    ? 'text-primary font-bold bg-primary/10 border-primary'
                                                    : 'text-gray-200 hover:bg-white/6 hover:text-white border-transparent'
                                                }`}
                                        >
                                            <span className="flex items-center gap-2">
                                                {isSelected && <span className="text-primary text-xs">✓</span>}
                                                {city.name}
                                            </span>
                                            {dist && (
                                                <span className="text-xs text-gray-500 ml-2 shrink-0 tabular-nums">
                                                    {dist} km
                                                </span>
                                            )}
                                        </button>
                                    );
                                })
                            )}
                        </div>

                        {/* Footer */}
                        <div className="px-4 py-2 border-t border-white/8 flex items-center justify-between">
                            <span className="text-xs text-gray-600">
                                {filtered.length} city{filtered.length !== 1 ? 'ies' : 'y'}
                            </span>
                            <button
                                type="button"
                                onClick={() => { setOpen(false); setQuery(''); }}
                                className="text-xs text-gray-500 hover:text-gray-300 transition-colors px-2 py-1 rounded-lg hover:bg-white/5"
                            >
                                Close ✕
                            </button>
                        </div>
                    </div>
                </>
            , document.body)}
        </>
    );
};

export default CityDropdown;
