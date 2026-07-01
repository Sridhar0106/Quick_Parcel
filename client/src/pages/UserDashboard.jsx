import { useEffect, useState } from 'react';
import API from '../api';
import { useAuth } from '../context/AuthContext';
import GlassCard from '../components/GlassCard';
import GlassButton from '../components/GlassButton';
import { Package, Clock, CheckCircle, User, MapPin, Phone, Mail, Edit3, Save, X, Plus, Trash2, Star } from 'lucide-react';
import CityDropdown from '../components/CityDropdown';
import { toast } from 'react-toastify';

const STATUS_COLORS = {
    Completed: 'text-green-400 bg-green-500/10 border-green-500/30',
    Pending: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30',
    Cancelled: 'text-red-400 bg-red-500/10 border-red-500/30',
    Confirmed: 'text-blue-400 bg-blue-500/10 border-blue-500/30',
    Preparing: 'text-orange-400 bg-orange-500/10 border-orange-500/30',
    Ready: 'text-purple-400 bg-purple-500/10 border-purple-500/30',
};

const ADDRESS_LABELS = ['🏠 Home', '💼 Work', '🏨 Hotel', '👨‍👩‍👧 Family', '📍 Other'];

const BLANK_ADDRESS = { label: '🏠 Home', street: '', area: '', city: '', pincode: '', landmark: '', state: 'Tamil Nadu' };

const AddressForm = ({ addr, onChange, onSave, onCancel }) => (
    <div className="mt-4 p-4 bg-white/5 border border-white/10 rounded-2xl space-y-3">
        <div>
            <label className="block text-xs text-gray-400 mb-1">Label</label>
            <div className="flex flex-wrap gap-2">
                {ADDRESS_LABELS.map(lbl => (
                    <button
                        key={lbl}
                        type="button"
                        onClick={() => onChange({ ...addr, label: lbl })}
                        className={`text-xs px-3 py-1 rounded-full border transition ${addr.label === lbl ? 'bg-primary text-black border-primary font-bold' : 'border-white/10 text-gray-300 hover:border-orange-400'}`}
                    >
                        {lbl}
                    </button>
                ))}
            </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="md:col-span-2">
                <label className="block text-xs text-gray-400 mb-1">Street / Flat / Building</label>
                <input value={addr.street} onChange={e => onChange({ ...addr, street: e.target.value })}
                    placeholder="e.g. 12/A, Gandhi Nagar" className="glass-input p-2.5 rounded-xl w-full text-sm" />
            </div>
            <div>
                <label className="block text-xs text-gray-400 mb-1">Area / Locality</label>
                <input value={addr.area} onChange={e => onChange({ ...addr, area: e.target.value })}
                    placeholder="e.g. RS Puram" className="glass-input p-2.5 rounded-xl w-full text-sm" />
            </div>
            <div>
                <label className="block text-xs text-gray-400 mb-1">City</label>
                <CityDropdown
                    value={addr.city}
                    onChange={city => onChange({ ...addr, city })}
                    placeholder="Select City"
                    className="w-full"
                />
            </div>
            <div>
                <label className="block text-xs text-gray-400 mb-1">PIN Code</label>
                <input value={addr.pincode} onChange={e => onChange({ ...addr, pincode: e.target.value })}
                    placeholder="e.g. 641002" maxLength={6} className="glass-input p-2.5 rounded-xl w-full text-sm" />
            </div>
            <div>
                <label className="block text-xs text-gray-400 mb-1">Landmark (Optional)</label>
                <input value={addr.landmark} onChange={e => onChange({ ...addr, landmark: e.target.value })}
                    placeholder="e.g. Near GH Signal" className="glass-input p-2.5 rounded-xl w-full text-sm" />
            </div>
        </div>
        <div className="flex gap-2 justify-end pt-1">
            <GlassButton onClick={onCancel} className="!bg-white/5 text-gray-300 text-sm px-4 py-2">Cancel</GlassButton>
            <GlassButton onClick={onSave} className="!bg-primary text-black font-bold text-sm px-4 py-2 flex items-center gap-1">
                <Save size={14} /> Save Address
            </GlassButton>
        </div>
    </div>
);

const UserDashboard = () => {
    const { user } = useAuth();
    const [orders, setOrders] = useState([]);
    const [activeTab, setActiveTab] = useState('orders');
    const [editingInfo, setEditingInfo] = useState(false);
    const [saving, setSaving] = useState(false);

    const [profile, setProfile] = useState({
        name: user?.name || '',
        phone: user?.phone || '',
        email: user?.email || '',
    });

    // Multiple addresses
    const [addresses, setAddresses] = useState([]); // [{label, street, area, city, pincode, landmark, state, isDefault}]
    const [defaultAddrIdx, setDefaultAddrIdx] = useState(0);
    const [showAddForm, setShowAddForm] = useState(false);
    const [editingAddrIdx, setEditingAddrIdx] = useState(null);
    const [draftAddr, setDraftAddr] = useState({ ...BLANK_ADDRESS });

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const { data } = await API.get('/orders/myorders');
                setOrders(data);
            } catch (error) {
                console.error('Error fetching orders:', error);
            }
        };
        fetchOrders();

        // Load saved profile & addresses from localStorage
        const saved = localStorage.getItem('userProfile');
        if (saved) {
            try {
                const { profile: p, addresses: a, defaultAddrIdx: d } = JSON.parse(saved);
                if (p) setProfile(prev => ({ ...prev, ...p }));
                if (a) setAddresses(a);
                if (typeof d === 'number') setDefaultAddrIdx(d);
            } catch (_) {}
        }
    }, []);

    const persistAll = (newProfile, newAddrs, newDefault) => {
        localStorage.setItem('userProfile', JSON.stringify({
            profile: newProfile ?? profile,
            addresses: newAddrs ?? addresses,
            defaultAddrIdx: newDefault ?? defaultAddrIdx,
        }));
    };

    const handleSaveProfile = () => {
        setSaving(true);
        persistAll(profile, null, null);
        toast.success('Profile updated!');
        setEditingInfo(false);
        setSaving(false);
    };

    // ── Address handlers ──
    const openAddNew = () => {
        setDraftAddr({ ...BLANK_ADDRESS });
        setEditingAddrIdx(null);
        setShowAddForm(true);
    };

    const openEditAddr = (idx) => {
        setDraftAddr({ ...addresses[idx] });
        setEditingAddrIdx(idx);
        setShowAddForm(true);
    };

    const handleSaveAddress = () => {
        if (!draftAddr.street || !draftAddr.city) {
            toast.error('Please fill in at least Street and City.');
            return;
        }
        let updated;
        if (editingAddrIdx !== null) {
            updated = addresses.map((a, i) => i === editingAddrIdx ? draftAddr : a);
        } else {
            updated = [...addresses, draftAddr];
        }
        setAddresses(updated);
        persistAll(null, updated, null);
        setShowAddForm(false);
        setEditingAddrIdx(null);
        toast.success(editingAddrIdx !== null ? 'Address updated!' : 'Address saved!');
    };

    const handleDeleteAddress = (idx) => {
        const updated = addresses.filter((_, i) => i !== idx);
        const newDefault = defaultAddrIdx >= updated.length ? Math.max(0, updated.length - 1) : defaultAddrIdx;
        setAddresses(updated);
        setDefaultAddrIdx(newDefault);
        persistAll(null, updated, newDefault);
        toast.info('Address removed.');
    };

    const handleSetDefault = (idx) => {
        setDefaultAddrIdx(idx);
        persistAll(null, null, idx);
        toast.success('Default address updated!');
    };

    const formatAddr = (a) => [a.street, a.area, a.city, a.state, a.pincode].filter(Boolean).join(', ');

    return (
        <div className="container mx-auto px-4 pb-20 max-w-5xl">
            {/* Tabs */}
            <div className="flex gap-2 my-6">
                {[
                    { id: 'orders', label: '📦 My Orders' },
                    { id: 'profile', label: '👤 My Profile' },
                ].map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-5 py-2 rounded-full text-sm font-bold border transition-all ${activeTab === tab.id
                            ? 'bg-primary text-black border-primary'
                            : 'bg-white/5 border-white/10 text-gray-300 hover:border-orange-500'}`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* ── ORDERS TAB ── */}
            {activeTab === 'orders' && (
                <div className="space-y-5">
                    <h1 className="text-2xl font-bold text-white mb-4">Order History</h1>
                    {orders.length === 0 && (
                        <GlassCard className="text-center py-16">
                            <Package size={48} className="mx-auto text-gray-600 mb-4" />
                            <p className="text-gray-400">No orders yet. Go order some delicious food!</p>
                        </GlassCard>
                    )}
                    {orders.map((order) => (
                        <GlassCard key={order._id} className="relative overflow-hidden">
                            <div className="flex flex-col md:flex-row justify-between gap-4">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-1">
                                        <Package size={18} className="text-primary" />
                                        <span className="font-bold text-lg">Order #{order._id.slice(-6).toUpperCase()}</span>
                                    </div>
                                    <p className="text-xs text-gray-400 mb-3 flex items-center gap-1">
                                        <Clock size={12} />
                                        {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {order.items.map((item, idx) => (
                                            <span key={idx} className="bg-white/10 px-2 py-1 rounded-lg text-sm">
                                                {item.quantity}× {item.name || 'Item'}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <div className="flex flex-col items-end justify-between gap-2">
                                    <p className="text-2xl font-bold">₹{order.totalAmount?.toFixed(0)}</p>
                                    <span className={`text-xs font-bold px-3 py-1 rounded-full border ${STATUS_COLORS[order.status] || 'text-gray-400 bg-gray-500/10 border-gray-500/30'}`}>
                                        {order.status === 'Completed' ? <CheckCircle size={12} className="inline mr-1" /> : null}
                                        {order.status}
                                    </span>
                                    {order.address && (
                                        <p className="text-xs text-gray-500 flex items-center gap-1 max-w-[180px] text-right">
                                            <MapPin size={11} /> {order.address}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </GlassCard>
                    ))}
                </div>
            )}

            {/* ── PROFILE TAB ── */}
            {activeTab === 'profile' && (
                <div className="space-y-6">
                    {/* Profile Header */}
                    <GlassCard className="flex items-center gap-5">
                        <div className="w-16 h-16 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center text-3xl font-bold text-primary">
                            {(profile.name || 'U')[0].toUpperCase()}
                        </div>
                        <div className="flex-1">
                            <h2 className="text-xl font-bold">{profile.name || 'Your Name'}</h2>
                            <p className="text-gray-400 text-sm">{profile.email}</p>
                            <p className="text-gray-500 text-xs mt-1">{addresses.length} saved address{addresses.length !== 1 ? 'es' : ''}</p>
                        </div>
                        {!editingInfo ? (
                            <GlassButton onClick={() => setEditingInfo(true)} className="flex items-center gap-2 text-sm">
                                <Edit3 size={15} /> Edit Info
                            </GlassButton>
                        ) : (
                            <div className="flex gap-2">
                                <GlassButton onClick={() => setEditingInfo(false)} className="!bg-red-500/20 border-red-500/30 text-red-400 text-sm px-3">
                                    <X size={15} />
                                </GlassButton>
                                <GlassButton onClick={handleSaveProfile} disabled={saving} className="!bg-green-500/20 border-green-500/30 text-green-400 text-sm flex items-center gap-1">
                                    <Save size={15} /> {saving ? 'Saving…' : 'Save'}
                                </GlassButton>
                            </div>
                        )}
                    </GlassCard>

                    {/* Personal Info */}
                    <GlassCard>
                        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                            <User size={18} className="text-primary" /> Personal Information
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs text-gray-400 mb-1">Full Name</label>
                                <input name="name" value={profile.name} onChange={e => setProfile({ ...profile, name: e.target.value })}
                                    disabled={!editingInfo} className="glass-input p-3 rounded-xl w-full disabled:opacity-60" />
                            </div>
                            <div>
                                <label className="block text-xs text-gray-400 mb-1 flex items-center gap-1"><Phone size={11} /> Phone</label>
                                <input name="phone" value={profile.phone} onChange={e => setProfile({ ...profile, phone: e.target.value })}
                                    disabled={!editingInfo} className="glass-input p-3 rounded-xl w-full disabled:opacity-60" />
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-xs text-gray-400 mb-1 flex items-center gap-1"><Mail size={11} /> Email</label>
                                <input value={profile.email} disabled
                                    className="glass-input p-3 rounded-xl w-full opacity-50 cursor-not-allowed" />
                            </div>
                        </div>
                    </GlassCard>

                    {/* ── ADDRESSES ── */}
                    <GlassCard>
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-bold text-lg flex items-center gap-2">
                                <MapPin size={18} className="text-primary" /> Saved Addresses
                            </h3>
                            <GlassButton onClick={openAddNew} className="text-sm flex items-center gap-1 !py-1.5 px-3">
                                <Plus size={14} /> Add New
                            </GlassButton>
                        </div>
                        <p className="text-xs text-gray-500 mb-4">
                            The ⭐ default address is auto-filled at checkout. Add multiple addresses for different locations.
                        </p>

                        {/* Existing addresses */}
                        {addresses.length === 0 && !showAddForm && (
                            <div className="text-center py-8 text-gray-500 border border-dashed border-white/10 rounded-2xl">
                                <MapPin size={32} className="mx-auto mb-2 opacity-30" />
                                <p className="text-sm">No saved addresses yet.</p>
                                <button onClick={openAddNew} className="mt-2 text-primary text-sm underline">+ Add your first address</button>
                            </div>
                        )}

                        <div className="space-y-3">
                            {addresses.map((addr, idx) => (
                                <div key={idx} className={`p-4 rounded-2xl border transition-all ${defaultAddrIdx === idx ? 'border-orange-500/50 bg-orange-500/5' : 'border-white/10 bg-white/3'}`}>
                                    {editingAddrIdx === idx && showAddForm ? (
                                        <AddressForm
                                            addr={draftAddr}
                                            onChange={setDraftAddr}
                                            onSave={handleSaveAddress}
                                            onCancel={() => { setShowAddForm(false); setEditingAddrIdx(null); }}
                                        />
                                    ) : (
                                        <div className="flex items-start gap-3">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className="text-sm font-bold">{addr.label}</span>
                                                    {defaultAddrIdx === idx && (
                                                        <span className="text-xs bg-orange-500/20 border border-orange-500/30 text-orange-300 px-2 py-0.5 rounded-full flex items-center gap-1">
                                                            <Star size={10} fill="currentColor" /> Default
                                                        </span>
                                                    )}
                                                </div>
                                                <p className="text-sm text-gray-300">{formatAddr(addr)}</p>
                                                {addr.landmark && <p className="text-xs text-gray-500 mt-0.5">Near: {addr.landmark}</p>}
                                            </div>
                                            <div className="flex gap-1 shrink-0">
                                                {defaultAddrIdx !== idx && (
                                                    <button
                                                        onClick={() => handleSetDefault(idx)}
                                                        title="Set as default"
                                                        className="p-1.5 text-gray-400 hover:text-orange-400 hover:bg-orange-500/10 rounded-lg transition text-xs"
                                                    >
                                                        <Star size={14} />
                                                    </button>
                                                )}
                                                <button
                                                    onClick={() => openEditAddr(idx)}
                                                    className="p-1.5 text-gray-400 hover:text-blue-400 hover:bg-blue-500/10 rounded-lg transition"
                                                >
                                                    <Edit3 size={14} />
                                                </button>
                                                <button
                                                    onClick={() => handleDeleteAddress(idx)}
                                                    className="p-1.5 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition"
                                                >
                                                    <Trash2 size={14} />
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Add new form */}
                        {showAddForm && editingAddrIdx === null && (
                            <AddressForm
                                addr={draftAddr}
                                onChange={setDraftAddr}
                                onSave={handleSaveAddress}
                                onCancel={() => setShowAddForm(false)}
                            />
                        )}
                    </GlassCard>
                </div>
            )}
        </div>
    );
};

export default UserDashboard;
