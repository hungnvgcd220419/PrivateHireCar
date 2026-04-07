import React from 'react';
import { Screen } from '@/types';

interface Props {
    onNavigate: (screen: Screen) => void;
}

const SplashScreen: React.FC<Props> = ({ onNavigate }) => {
    const handleStart = () => {
        const currentUser = localStorage.getItem('currentUser');
        onNavigate(currentUser ? Screen.HOME : Screen.LOGIN);
    };

    return (
        <div
            className="relative h-screen w-full bg-cover bg-center"
            style={{ backgroundImage: "url('/assets/car.png')" }}
        >
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/85"></div>

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">

                {/* Logo */}
                <h1 className="italic text-4xl md:text-5xl mb-10 font-serif">
                    PrivateHire
                </h1>

                {/* Tagline */}
                <p className="tracking-[3px] text-xs opacity-80 mb-3 uppercase">
                    Plan Your Journey
                </p>

                {/* Headline */}
                <h2 className="text-3xl md:text-5xl font-semibold leading-snug mb-12">
                    Luxury Travel <br />
                    at Your Fingertips
                </h2>

                {/* CTA */}
                <button
                    onClick={handleStart}
                    className="w-full max-w-sm bg-blue-900 hover:bg-blue-800 py-4 text-lg font-semibold rounded-full transition transform hover:-translate-y-1 duration-300"
                >
                    Book Now
                </button>

            </div>
        </div>
    );
};

export default SplashScreen;