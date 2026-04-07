import React, { useState } from 'react';
import { Screen } from '@/types';
import { BottomNav } from '@/components';
import {
  SplashScreen,
  HomeScreen,
  BookingLocalScreen,
  BookingHotelScreen,
  BookingChauffeurScreen,
  BookingAirportScreen,
  BookingMapScreen,
  ActivityScreen,
  NotificationsScreen,
  AccountScreen,
  ExploreScreen,
  LoginScreen,
  RegisterScreen
} from '@/screens';

interface BookingData {
  pickup: { name: string; coords: [number, number] };
  destination: { name: string; coords: [number, number] };
  vehicle: string;
  vehicleModel?: string;
  vehicleColor?: string;
  fare: number;
  distance: number;
  duration: number;
  flightNumber?: string;
  terminal?: string;
  pickupDate?: string;
  pickupTime?: string;
  meetGreet?: boolean;
  bookingType?: 'local' | 'airport' | 'hotel' | 'chauffeur';
}

const App: React.FC = () => {
  const [currentUser] = useState(() => {
    const saved = localStorage.getItem('currentUser');
    return saved ? JSON.parse(saved) : null;
  });

  const [currentScreen, setCurrentScreen] = useState<Screen>(
    currentUser ? Screen.HOME : Screen.SPLASH
  );

  const [currentBooking, setCurrentBooking] = useState<BookingData | null>(null);

  const [bookingHistory, setBookingHistory] = useState<BookingData[]>(() => {
    const saved = localStorage.getItem('bookingHistory');
    return saved ? JSON.parse(saved) : [];
  });

  const handleBookingComplete = (bookingData: BookingData) => {
    setCurrentBooking(bookingData);
    setCurrentScreen(Screen.ACTIVITY);
  };

  const handleCancelTrip = () => {
    if (currentBooking) {
      const cancellationFee = 5;
      const adjustedFare = Math.max(0, currentBooking.fare - cancellationFee);
      const updatedHistory = [
        ...bookingHistory,
        { ...currentBooking, fare: adjustedFare, status: 'cancelled' as any }
      ];

      setBookingHistory(updatedHistory);
      localStorage.setItem('bookingHistory', JSON.stringify(updatedHistory));
    }

    setCurrentBooking(null);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case Screen.LOGIN:
        return <LoginScreen onNavigate={setCurrentScreen} />;

      case Screen.REGISTER:
        return <RegisterScreen onNavigate={setCurrentScreen} />;

      case Screen.SPLASH:
        return <SplashScreen onNavigate={setCurrentScreen} />;

      case Screen.HOME:
        return <HomeScreen onNavigate={setCurrentScreen} />;

      case Screen.BOOKING_LOCAL:
        return (
          <BookingLocalScreen
            onNavigate={setCurrentScreen}
            onBookingComplete={handleBookingComplete}
          />
        );

      case Screen.BOOKING_HOTEL:
        return (
          <BookingHotelScreen
            onNavigate={setCurrentScreen}
            onBookingComplete={handleBookingComplete}
          />
        );

      case Screen.BOOKING_CHAUFFEUR:
        return (
          <BookingChauffeurScreen
            onNavigate={setCurrentScreen}
            onBookingComplete={handleBookingComplete}
          />
        );

      case Screen.BOOKING_AIRPORT:
        return (
          <BookingAirportScreen
            onNavigate={setCurrentScreen}
            onBookingComplete={handleBookingComplete}
          />
        );

      case Screen.BOOKING_MAP:
        return <BookingMapScreen onNavigate={setCurrentScreen} />;

      case Screen.ACTIVITY:
        return (
          <ActivityScreen
            onNavigate={setCurrentScreen}
            bookingData={currentBooking}
            onCancelTrip={handleCancelTrip}
          />
        );

      case Screen.NOTIFICATIONS:
        return <NotificationsScreen onNavigate={setCurrentScreen} />;

      case Screen.ACCOUNT:
        return <AccountScreen onNavigate={setCurrentScreen} />;

      case Screen.EXPLORE:
        return <ExploreScreen onNavigate={setCurrentScreen} />;

      default:
        return <SplashScreen onNavigate={setCurrentScreen} />;
    }
  };

  const showNav = ![
    Screen.SPLASH,
    Screen.LOGIN,
    Screen.REGISTER,
    Screen.BOOKING_LOCAL,
    Screen.BOOKING_HOTEL,
    Screen.BOOKING_CHAUFFEUR,
    Screen.BOOKING_AIRPORT,
    Screen.BOOKING_MAP
  ].includes(currentScreen);

  return (
    <div className="min-h-screen bg-bg-light font-body text-slate-900 overflow-hidden">
      {renderScreen()}
      {showNav && (
        <BottomNav
          currentScreen={currentScreen}
          onNavigate={setCurrentScreen}
        />
      )}
    </div>
  );
};

export default App;
