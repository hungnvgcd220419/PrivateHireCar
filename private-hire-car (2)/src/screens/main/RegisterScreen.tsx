import React, { useState } from 'react';
import { Screen } from '@/types';

interface Props {
    onNavigate: (screen: Screen) => void;
}

const RegisterScreen: React.FC<Props> = ({ onNavigate }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState(''); // Additional field for confirmation

    const handleRegister = () => {
        if (!name || !email || !password || !confirmPassword) {
            alert('Please fill all fields');
            return;
        }

        // Check password match
        if (password !== confirmPassword) {
            alert('Passwords do not match');
            return;
        }

        const user = {
            name,
            email,
            password
        };

        localStorage.setItem('user', JSON.stringify(user));
        localStorage.setItem('currentUser', JSON.stringify(user));

        onNavigate(Screen.HOME);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-black flex items-center justify-center text-white px-6">
            <div className="w-full max-w-md">

                {/* Logo */}
                <div className="text-center mb-10">
                    <div className="w-14 h-14 flex items-center justify-center mx-auto mb-4">
                        <img
                            className="rounded-full"
                            src="./assets/logo.jpeg"
                            alt="app logo"
                        />
                    </div>

                    <h1 className="italic text-4xl mb-2">PrivateHire</h1>
                    <p className="text-white/60 text-sm">Create your account</p>
                </div>

                {/* Heading */}
                <h2 className="text-3xl font-semibold mb-2">Register</h2>
                <p className="text-white/60 mb-8">
                    Join us and start your journey
                </p>

                {/* Form */}
                <div className="space-y-5">

                    <input
                        type="text"
                        placeholder="Full Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-6 py-4 rounded-full bg-white/10 placeholder-white/60 text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />

                    <input
                        type="email"
                        placeholder="Email Address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-6 py-4 rounded-full bg-white/10 placeholder-white/60 text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-6 py-4 rounded-full bg-white/10 placeholder-white/60 text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />

                    {/* ✅ NEW: Confirm Password */}
                    <input
                        type="password"
                        placeholder="Confirm Password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full px-6 py-4 rounded-full bg-white/10 placeholder-white/60 text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />

                    <button
                        onClick={handleRegister}
                        className="w-full bg-blue-900 hover:bg-blue-800 py-4 rounded-full text-lg font-semibold transition transform hover:-translate-y-1 duration-300"
                    >
                        Create Account
                    </button>
                </div>

                {/* Login */}
                <p className="text-center text-white/60 mt-8 text-sm">
                    Already have an account?{' '}
                    <button
                        onClick={() => onNavigate(Screen.LOGIN)}
                        className="font-semibold text-white hover:underline"
                    >
                        Sign In
                    </button>
                </p>

            </div>
        </div>
    );
};

export default RegisterScreen;