import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, PlusCircle, Search, Moon, Sun, MessageSquare, Bookmark, Users } from 'lucide-react';
import { Button } from './ui/Button';
import { useTheme } from '../hooks/useTheme';
import { ProfileMenu } from './ProfileMenu';
import { NotificationDropdown } from './NotificationDropdown';
import { useAuth } from '../hooks/useAuth';
import { useMessages } from '../hooks/useMessages';
import { LanguageSelector } from './LanguageSelector';
export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const {
    theme,
    toggleTheme
  } = useTheme();
  const {
    user
  } = useAuth();
  const {
    unreadTotal
  } = useMessages();
  const isActive = (path: string) => location.pathname === path;
  return <header className="sticky top-0 z-50 w-full bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border-b border-gray-200/40 dark:border-gray-800/40 transition-colors duration-300 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <img src="/colored-logo.png" alt="Opener" className="h-8 w-auto transition-transform duration-300 group-hover:scale-105" />
            <span className="hidden sm:inline text-xl font-semibold text-gray-900 dark:text-white tracking-tight">
              Opener
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-2">
            <Link to="/browse" className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isActive('/browse') ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400' : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800/50'}`}>
              <Search className="w-4 h-4 mr-2" />
              Browse
            </Link>

            <Link to="/community" className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isActive('/community') ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400' : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800/50'}`}>
              <Users className="w-4 h-4 mr-2" />
              Community
            </Link>

            {user && <Link to="/saved" className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isActive('/saved') ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400' : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800/50'}`}>
                <Bookmark className="w-4 h-4 mr-2" />
                Saved
              </Link>}

            {user?.type === 'promoter' && <Link to="/post">
                <Button variant={isActive('/post') ? 'primary' : 'outline'} size="sm" className="flex items-center h-9 px-4 text-sm font-medium shadow-sm">
                  <PlusCircle className="w-4 h-4 mr-2" />
                  Post
                </Button>
              </Link>}

            {/* Theme Toggle */}
            <button onClick={toggleTheme} className="p-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all duration-200" aria-label="Toggle dark mode">
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>

            {/* Language Selector */}
            <LanguageSelector variant="header" />

            {/* Messages & Notifications (only when logged in) */}
            {user && <>
                <Link to="/messages" className="relative p-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all duration-200">
                  <MessageSquare className="w-4 h-4" />
                  {unreadTotal > 0 && <span className="absolute top-1 right-1 inline-flex items-center justify-center min-w-[16px] h-[16px] px-1 text-[10px] font-bold text-white bg-indigo-600 rounded-full shadow-sm">
                      {unreadTotal}
                    </span>}
                </Link>
                <NotificationDropdown />
              </>}

            {/* Profile Menu */}
            <ProfileMenu />
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden space-x-1">
            <button onClick={toggleTheme} className="p-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all duration-200" aria-label="Toggle dark mode">
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>

            <LanguageSelector variant="header" />

            {user && <>
                <Link to="/messages" className="relative p-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800/50">
                  <MessageSquare className="w-4 h-4" />
                  {unreadTotal > 0 && <span className="absolute top-1 right-1 inline-flex items-center justify-center min-w-[14px] h-[14px] text-[10px] font-bold text-white bg-indigo-600 rounded-full">
                      {unreadTotal}
                    </span>}
                </Link>
                <NotificationDropdown />
              </>}

            <ProfileMenu />

            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800/50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500/20 transition-all duration-200">
              <span className="sr-only">Open menu</span>
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && <div className="md:hidden bg-white/98 dark:bg-gray-900/98 backdrop-blur-xl border-t border-gray-200/40 dark:border-gray-800/40 animate-fade-in shadow-lg">
          <div className="px-4 pt-4 pb-6 space-y-2">
            <Link to="/browse" className={`block px-4 py-3 rounded-xl text-base font-medium transition-all duration-200 ${isActive('/browse') ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300' : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800/50'}`} onClick={() => setIsMenuOpen(false)}>
              Browse Openings
            </Link>
            <Link to="/community" className={`block px-4 py-3 rounded-xl text-base font-medium transition-all duration-200 ${isActive('/community') ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300' : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800/50'}`} onClick={() => setIsMenuOpen(false)}>
              Community
            </Link>
            {user && <Link to="/saved" className={`block px-4 py-3 rounded-xl text-base font-medium transition-all duration-200 ${isActive('/saved') ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300' : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800/50'}`} onClick={() => setIsMenuOpen(false)}>
                Saved Items
              </Link>}
            {user?.type === 'promoter' && <Link to="/post" className={`block px-4 py-3 rounded-xl text-base font-medium transition-all duration-200 ${isActive('/post') ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300' : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800/50'}`} onClick={() => setIsMenuOpen(false)}>
                Post Opening
              </Link>}
            {user && <Link to="/messages" className={`block px-4 py-3 rounded-xl text-base font-medium transition-all duration-200 ${isActive('/messages') ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300' : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800/50'}`} onClick={() => setIsMenuOpen(false)}>
                Messages {unreadTotal > 0 && `(${unreadTotal})`}
              </Link>}
          </div>
        </div>}
    </header>;
}