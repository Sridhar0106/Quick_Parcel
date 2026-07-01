import { useState, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import GlassCard from '../components/GlassCard';
import GlassButton from '../components/GlassButton';
import CityDropdown from '../components/CityDropdown';
import { TN_CITIES } from '../data/citiesData';

const CUISINE_OPTIONS = [
    'South Indian', 'North Indian', 'Multi-Cuisine', 'Biryani & Non-Veg',
    'Pure Veg', 'Parotta & Egg', 'Chinese & Fast Food', 'Bakery & Sweets', 'Cafe & Snacks'
];

const TAG_OPTIONS = [
    'Pure Veg', 'Non-Veg', 'Meals', 'Biryani', 'Parotta', 'Idli', 'Dosa',
    'Chicken', 'Mutton', 'Egg', 'Tiffin', 'Kuzhambu', 'Sweets', 'Fast Food',
    'Local', 'Kothu', 'Buffet', 'Cafe', 'North Indian', 'Multi-Cuisine'
];

const DEFAULT_SHOP_IMAGE = '/hotel-images/traditional_hotel_front.png';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        role: 'user',
        // Restaurant identity
        restaurantName: '',
        fssaiCertNo: '',
        cuisine: 'South Indian',
        // Full address
        city: '',
        lat: 0,
        lng: 0,
        area: '',
        doorNo: '',
        street: '',
        pincode: '',
        landmark: '',
    });

    const [selectedTags, setSelectedTags] = useState([]);

    // Shop image
    const [shopImagePreview, setShopImagePreview] = useState('');
    const [shopImageDragOver, setShopImageDragOver] = useState(false);
    const shopImageRef = useRef(null);

    // FSSAI cert file
    const [certFile, setCertFile] = useState(null);
    const [certDragOver, setCertDragOver] = useState(false);
    const certFileRef = useRef(null);

    const { register } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const setRole = (role) => {
        setFormData(prev => ({
            ...prev, role,
            restaurantName: '', fssaiCertNo: '', cuisine: 'South Indian',
            city: '', lat: 0, lng: 0, area: '', doorNo: '', street: '', pincode: '', landmark: ''
        }));
        setSelectedTags([]);
        setShopImagePreview('');
        setCertFile(null);
    };

    const handleCityChange = (cityName) => {
        const cityObj = TN_CITIES.find(c => c.name === cityName);
        setFormData(prev => ({
            ...prev,
            city: cityName,
            lat: cityObj?.lat ?? 0,
            lng: cityObj?.lng ?? 0,
        }));
    };

    const toggleTag = (tag) => {
        setSelectedTags(prev =>
            prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
        );
    };

    // Convert file to base64 data URL
    const fileToDataUrl = (file) => new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.readAsDataURL(file);
    });

    const handleShopImageFile = async (file) => {
        if (!file) return;
        if (file.size > 5 * 1024 * 1024) { alert('Image must be under 5 MB'); return; }
        const dataUrl = await fileToDataUrl(file);
        setShopImagePreview(dataUrl);
    };

    const handleShopImageDrop = (e) => {
        e.preventDefault();
        setShopImageDragOver(false);
        handleShopImageFile(e.dataTransfer.files[0]);
    };

    const handleCertFile = (file) => {
        if (!file) return;
        if (file.size > 5 * 1024 * 1024) { alert('Certificate must be under 5 MB'); return; }
        setCertFile(file);
    };

    const handleCertDrop = (e) => {
        e.preventDefault();
        setCertDragOver(false);
        handleCertFile(e.dataTransfer.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.role === 'admin') {
            if (!formData.restaurantName) { alert('Please enter your restaurant/hotel name.'); return; }
            if (!formData.fssaiCertNo) { alert('Please enter your FSSAI certificate number.'); return; }
            if (!formData.city) { alert('Please select your city.'); return; }
            if (!formData.area.trim()) { alert('Please enter your area / locality name.'); return; }
        }

        const payload = {
            ...formData,
            tags: selectedTags.length > 0 ? selectedTags : ['Local', 'Meals'],
            shopImage: shopImagePreview || DEFAULT_SHOP_IMAGE,
        };

        const success = await register(payload);
        if (success) {
            navigate(formData.role === 'admin' ? '/menu' : '/');
        }
    };

    return (
        <div className="flex justify-center items-center min-h-[80vh] py-10 px-4">
            <div className="w-full max-w-lg flex flex-col items-center">

                {/* Role Toggle */}
                <div className="flex p-1 bg-black/40 backdrop-blur-md rounded-full mb-6 border border-white/10 w-full max-w-xs relative">
                    <div
                        className="absolute top-1 bottom-1 w-[calc(50%-4px)] bg-primary rounded-full transition-all duration-300 ease-out"
                        style={{ left: formData.role === 'user' ? '4px' : 'calc(50%)' }}
                    />
                    <button type="button" onClick={() => setRole('user')}
                        className={`flex-1 py-2 text-sm font-bold z-10 rounded-full transition-colors ${formData.role === 'user' ? 'text-black' : 'text-gray-400 hover:text-white'}`}>
                        👤 Customer
                    </button>
                    <button type="button" onClick={() => setRole('admin')}
                        className={`flex-1 py-2 text-sm font-bold z-10 rounded-full transition-colors ${formData.role === 'admin' ? 'text-black' : 'text-gray-400 hover:text-white'}`}>
                        🏪 Parcel Hub
                    </button>
                </div>

                <GlassCard className="w-full">
                    <h2 className="text-3xl font-bold mb-2 text-center text-primary">
                        {formData.role === 'user' ? 'Create Account' : 'Partner Registration'}
                    </h2>
                    <p className="text-center text-gray-400 text-sm mb-6">
                        {formData.role === 'user'
                            ? 'Join QuickParcel to book and track your parcels'
                            : 'Register your dispatch hub to start receiving bookings'}
                    </p>

                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">

                        {/* ── Common Fields ── */}
                        <input type="text" name="name"
                            placeholder={formData.role === 'user' ? 'Full Name' : 'Owner / Manager Name'}
                            value={formData.name} onChange={handleChange}
                            className="glass-input p-3 rounded-xl" required />
                        <input type="email" name="email" placeholder="Email Address"
                            value={formData.email} onChange={handleChange}
                            className="glass-input p-3 rounded-xl" required />
                        <input type="tel" name="phone" placeholder="Phone Number"
                            value={formData.phone} onChange={handleChange}
                            className="glass-input p-3 rounded-xl" required />
                        <input type="password" name="password" placeholder="Password"
                            value={formData.password} onChange={handleChange}
                            className="glass-input p-3 rounded-xl" required />

                        {/* ── Restaurant-Specific Fields ── */}
                        {formData.role === 'admin' && (
                            <div className="flex flex-col gap-5 mt-1 p-4 bg-white/5 rounded-2xl border border-orange-500/20">

                                {/* Section header */}
                                <div className="flex items-center gap-2">
                                    <span className="text-orange-400 text-lg">🏪</span>
                                    <span className="text-sm font-semibold text-orange-300 uppercase tracking-wider">Restaurant Details</span>
                                </div>

                                {/* Restaurant Name */}
                                <input type="text" name="restaurantName"
                                    placeholder="Restaurant / Hotel Name"
                                    value={formData.restaurantName} onChange={handleChange}
                                    className="glass-input p-3 rounded-xl" required />

                                {/* ── Shop Image Upload ── */}
                                <div>
                                    <label className="block text-xs text-gray-400 mb-2 ml-1">
                                        Shop / Restaurant Photo <span className="text-gray-600">(used on the listing card)</span>
                                    </label>
                                    <div
                                        onDragOver={(e) => { e.preventDefault(); setShopImageDragOver(true); }}
                                        onDragLeave={() => setShopImageDragOver(false)}
                                        onDrop={handleShopImageDrop}
                                        onClick={() => shopImageRef.current?.click()}
                                        className={`relative border-2 border-dashed rounded-xl overflow-hidden cursor-pointer transition-all duration-200
                                            ${shopImageDragOver ? 'border-orange-400 bg-orange-500/10'
                                                : shopImagePreview ? 'border-green-500/50 bg-transparent'
                                                    : 'border-white/10 hover:border-orange-500/40 hover:bg-white/5'}`}
                                        style={{ minHeight: shopImagePreview ? 0 : '120px' }}
                                    >
                                        {shopImagePreview ? (
                                            <div className="relative">
                                                <img
                                                    src={shopImagePreview}
                                                    alt="Shop preview"
                                                    className="w-full h-40 object-cover rounded-xl"
                                                />
                                                <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center rounded-xl">
                                                    <span className="text-white text-sm font-medium bg-black/60 px-3 py-1.5 rounded-full">
                                                        Click to change photo
                                                    </span>
                                                </div>
                                                <div className="absolute top-2 right-2 bg-green-500 rounded-full p-1">
                                                    <span className="text-xs text-white">✓</span>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="flex flex-col items-center justify-center gap-2 p-6">
                                                <span className="text-4xl">📸</span>
                                                <span className="text-sm text-gray-300 font-medium">Drag & drop or click to upload</span>
                                                <span className="text-xs text-gray-500">JPG, PNG, WEBP — Max 5 MB</span>
                                                <span className="text-xs text-orange-400/70 mt-1">This photo appears on your restaurant card</span>
                                            </div>
                                        )}
                                        <input ref={shopImageRef} type="file"
                                            accept=".jpg,.jpeg,.png,.webp"
                                            className="hidden"
                                            onChange={(e) => handleShopImageFile(e.target.files[0])} />
                                    </div>
                                </div>

                                {/* ── Full Address ── */}
                                <div>
                                    <div className="flex items-center gap-2 mb-3">
                                        <span className="text-orange-400 text-sm">📍</span>
                                        <span className="text-xs font-semibold text-orange-300 uppercase tracking-wider">Shop Address</span>
                                    </div>

                                    <div className="flex flex-col gap-3">
                                        {/* Door No + Street in one row */}
                                        <div className="flex gap-3">
                                            <input type="text" name="doorNo"
                                                placeholder="Door No / Flat"
                                                value={formData.doorNo} onChange={handleChange}
                                                className="glass-input p-3 rounded-xl w-1/3 text-sm" />
                                            <input type="text" name="street"
                                                placeholder="Street Name"
                                                value={formData.street} onChange={handleChange}
                                                className="glass-input p-3 rounded-xl flex-1 text-sm" />
                                        </div>

                                        {/* Area */}
                                        <input type="text" name="area"
                                            placeholder="Area / Locality (e.g. Gandhipuram, RS Puram)"
                                            value={formData.area} onChange={handleChange}
                                            className="glass-input p-3 rounded-xl text-sm" required />

                                        {/* City Dropdown */}
                                        <div>
                                            <label className="block text-xs text-gray-400 mb-1 ml-1">City *</label>
                                            <CityDropdown
                                                value={formData.city}
                                                onChange={handleCityChange}
                                                placeholder="📌 Select your city in Tamil Nadu"
                                                className="w-full"
                                            />
                                        </div>

                                        {/* Pincode + Landmark in one row */}
                                        <div className="flex gap-3">
                                            <input type="text" name="pincode"
                                                placeholder="Pincode"
                                                value={formData.pincode} onChange={handleChange}
                                                className="glass-input p-3 rounded-xl w-1/3 text-sm font-mono"
                                                maxLength={6} />
                                            <input type="text" name="landmark"
                                                placeholder="Landmark (optional)"
                                                value={formData.landmark} onChange={handleChange}
                                                className="glass-input p-3 rounded-xl flex-1 text-sm" />
                                        </div>
                                    </div>
                                </div>

                                {/* ── Cuisine Type ── */}
                                <div>
                                    <label className="block text-xs text-gray-400 mb-1 ml-1">Cuisine Type</label>
                                    <select name="cuisine" value={formData.cuisine} onChange={handleChange}
                                        className="glass-input p-3 rounded-xl w-full text-sm"
                                        style={{ background: 'rgba(255,255,255,0.03)', color: 'white' }}>
                                        {CUISINE_OPTIONS.map(c => (
                                            <option key={c} value={c} style={{ background: '#1c1c1c' }}>{c}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* ── Food Tags ── */}
                                <div>
                                    <label className="block text-xs text-gray-400 mb-2 ml-1">
                                        Food Tags <span className="text-gray-600">(select all that apply)</span>
                                    </label>
                                    <div className="flex flex-wrap gap-2">
                                        {TAG_OPTIONS.map(tag => (
                                            <button key={tag} type="button" onClick={() => toggleTag(tag)}
                                                className={`text-xs px-3 py-1.5 rounded-full border transition-all duration-150 ${selectedTags.includes(tag)
                                                    ? 'bg-primary text-black border-primary font-semibold'
                                                    : 'border-white/10 text-gray-400 hover:border-orange-500/50 hover:text-white'}`}>
                                                {tag}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* ── FSSAI Certificate ── */}
                                <div className="pt-1 border-t border-white/5">
                                    <div className="flex items-center gap-2 mb-3">
                                        <span className="text-orange-400 text-sm">📋</span>
                                        <span className="text-xs font-semibold text-orange-300 uppercase tracking-wider">FSSAI Certification</span>
                                    </div>

                                    <input type="text" name="fssaiCertNo"
                                        placeholder="14-digit FSSAI License No. (e.g. 10020042015543)"
                                        value={formData.fssaiCertNo} onChange={handleChange}
                                        className="glass-input p-3 rounded-xl w-full font-mono tracking-wider text-sm"
                                        required maxLength={14} />
                                    <p className="text-xs text-gray-600 mt-1 ml-1">14-digit FSSAI license number issued by FSSAI authority</p>

                                    {/* FSSAI File Upload */}
                                    <div className="mt-3">
                                        <label className="block text-xs text-gray-400 mb-2 ml-1">Attach FSSAI Certificate <span className="text-gray-600">(optional)</span></label>
                                        <div
                                            onDragOver={(e) => { e.preventDefault(); setCertDragOver(true); }}
                                            onDragLeave={() => setCertDragOver(false)}
                                            onDrop={handleCertDrop}
                                            onClick={() => certFileRef.current?.click()}
                                            className={`border-2 border-dashed rounded-xl p-4 flex flex-col items-center gap-1.5 cursor-pointer transition-all duration-200
                                                ${certDragOver ? 'border-orange-400 bg-orange-500/10'
                                                    : certFile ? 'border-green-500/50 bg-green-500/5'
                                                        : 'border-white/10 hover:border-orange-500/40 hover:bg-white/5'}`}>
                                            {certFile ? (
                                                <>
                                                    <span className="text-2xl">✅</span>
                                                    <span className="text-sm text-green-400 font-medium">{certFile.name}</span>
                                                    <span className="text-xs text-gray-500">{(certFile.size / 1024).toFixed(1)} KB — Click to change</span>
                                                </>
                                            ) : (
                                                <>
                                                    <span className="text-2xl">📎</span>
                                                    <span className="text-sm text-gray-300">Drag & drop or click to upload</span>
                                                    <span className="text-xs text-gray-500">PDF, JPG, PNG — Max 5 MB</span>
                                                </>
                                            )}
                                            <input ref={certFileRef} type="file"
                                                accept=".pdf,.jpg,.jpeg,.png"
                                                className="hidden"
                                                onChange={(e) => handleCertFile(e.target.files[0])} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        <GlassButton type="submit" className="mt-2 !py-3 font-bold text-base">
                            {formData.role === 'user' ? '🚀 Sign Up as Customer' : '🏪 Register Restaurant'}
                        </GlassButton>

                        {formData.role === 'admin' && (
                            <p className="text-xs text-center text-gray-500 mt-1">
                                Your restaurant will be listed on QuickParcel and visible to customers after registration.
                            </p>
                        )}
                    </form>
                </GlassCard>
            </div>
        </div>
    );
};

export default Register;
