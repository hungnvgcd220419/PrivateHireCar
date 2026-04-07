import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface HeaderProps {
  title: string;
  rightContent?: React.ReactNode;
  onBack?: () => void;
  showBack?: boolean;
}

const Header: React.FC<HeaderProps> = ({ title, rightContent, onBack, showBack = true }) => {
  const handleBack = () => {
    if (onBack) {
      onBack();
      return;
    }
    window.history.back();
  };

  return (
    <header className="flex-none px-6 pt-6 pb-4 bg-white/95 backdrop-blur-md z-20 shadow-sm border-b border-gray-100">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          {showBack && (
            <button
              onClick={handleBack}
              aria-label="Go back"
              className="h-9 w-9 rounded-full border border-gray-200 bg-white flex items-center justify-center text-midnight hover:bg-gray-50 transition-colors"
            >
              <ArrowLeft size={18} />
            </button>
          )}

          <h1 className="text-2xl font-bold tracking-tight text-midnight truncate">
            {title}
          </h1>
        </div>

        {rightContent && rightContent}
      </div>
    </header>
  );
};

export default Header;

