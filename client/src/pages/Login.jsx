import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import GlassCard from '../components/GlassCard';
import GlassButton from '../components/GlassButton';

const Login = () => {
    const [role, setRole] = useState('user');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const loggedInUser = await login(email, password);
        if (loggedInUser) {
            // Automatically route to the correct dashboard based on actual account role
            if (loggedInUser.role === 'admin') {
                navigate('/admin');
            } else {
                navigate('/');
            }
        }
    };

    return (
        <div className="flex justify-center items-center min-h-[80vh] py-10 px-4">
            <div className="w-full max-w-md flex flex-col items-center">
                
                {/* Role Toggle */}
                <div className="flex p-1 bg-black/40 backdrop-blur-md rounded-full mb-6 border border-white/10 w-full max-w-xs relative">
                    <div
                        className="absolute top-1 bottom-1 w-[calc(50%-4px)] bg-primary rounded-full transition-all duration-300 ease-out"
                        style={{ left: role === 'user' ? '4px' : 'calc(50%)' }}
                    />
                    <button type="button" onClick={() => setRole('user')}
                        className={`flex-1 py-2 text-sm font-bold z-10 rounded-full transition-colors ${role === 'user' ? 'text-black' : 'text-gray-400 hover:text-white'}`}>
                        👤 Customer
                    </button>
                    <button type="button" onClick={() => setRole('admin')}
                        className={`flex-1 py-2 text-sm font-bold z-10 rounded-full transition-colors ${role === 'admin' ? 'text-black' : 'text-gray-400 hover:text-white'}`}>
                        🏪 Parcel Hub
                    </button>
                </div>

                <GlassCard className="w-full">
                    <h2 className="text-3xl font-bold mb-2 text-center text-primary">
                        {role === 'user' ? 'Welcome Back' : 'Hub Portal Login'}
                    </h2>
                    <p className="text-center text-gray-400 text-sm mb-6 px-2">
                        {role === 'user'
                            ? 'Log in to your customer account to pre-order food parcels'
                            : 'Log in to your parcel hub dashboard to manage counter orders'}
                    </p>
                    
                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                        <input
                            type="email"
                            placeholder="Email Address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="glass-input p-3 rounded-xl"
                            required
                        />
                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="glass-input p-3 rounded-xl"
                            required
                        />
                        <GlassButton type="submit" className="mt-4">
                            Login
                        </GlassButton>
                    </form>

                    <div className="text-center mt-6 text-sm text-gray-400 border-t border-white/5 pt-4">
                        Don't have an account?{' '}
                        <span
                            onClick={() => navigate('/register')}
                            className="text-primary hover:underline cursor-pointer font-semibold transition-colors"
                        >
                            Register here
                        </span>
                    </div>
                </GlassCard>
            </div>
        </div>
    );
};

export default Login;
