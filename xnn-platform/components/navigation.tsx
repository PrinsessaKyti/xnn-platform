'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Menu, X, Bell, User } from 'lucide-react';
import { cn } from '@/lib/utils';

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/world', label: 'World' },
  { path: '/business', label: 'Business' },
  { path: '/tech', label: 'Tech' },
  { path: '/politics', label: 'Politics' },
  { path: '/science', label: 'Science' },
  { path: '/live', label: 'Live' },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled
            ? 'bg-white/95 dark:bg-xnn-dark/95 backdrop-blur-md shadow-sm'
            : 'bg-transparent'
        )}
      >
        <div className="w-full px-6 lg:px-12">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-xnn-red rounded-lg flex items-center justify-center">
                <span className="text-white font-serif font-bold text-xl">X</span>
              </div>
              <span
                className={cn(
                  'font-serif font-bold text-xl transition-colors',
                  isScrolled ? 'text-xnn-text dark:text-white' : 'text-white'
                )}
              >
                XNN
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  className={cn(
                    'text-sm font-medium transition-colors relative',
                    isScrolled
                      ? 'text-xnn-text dark:text-white/90 hover:text-xnn-red dark:hover:text-xnn-red'
                      : 'text-white/90 hover:text-white',
                    pathname === link.path && 'text-xnn-red'
                  )}
                >
                  {link.label}
                  {pathname === link.path && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-xnn-red"
                    />
                  )}
                </Link>
              ))}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-4">
              <button
                className={cn(
                  'p-2 rounded-lg transition-colors',
                  isScrolled
                    ? 'hover:bg-xnn-bg dark:hover:bg-white/10 text-xnn-text dark:text-white'
                    : 'hover:bg-white/10 text-white'
                )}
              >
                <Search className="w-5 h-5" />
              </button>
              
              <button
                className={cn(
                  'p-2 rounded-lg transition-colors hidden sm:flex',
                  isScrolled
                    ? 'hover:bg-xnn-bg dark:hover:bg-white/10 text-xnn-text dark:text-white'
                    : 'hover:bg-white/10 text-white'
                )}
              >
                <Bell className="w-5 h-5" />
              </button>
              
              <Link
                href="/subscribe"
                className="hidden sm:inline-flex xnn-btn-primary text-sm py-2 px-4"
              >
                Subscribe
              </Link>
              
              <button
                className="lg:hidden p-2"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? (
                  <X
                    className={cn(
                      'w-6 h-6',
                      isScrolled ? 'text-xnn-text dark:text-white' : 'text-white'
                    )}
                  />
                ) : (
                  <Menu
                    className={cn(
                      'w-6 h-6',
                      isScrolled ? 'text-xnn-text dark:text-white' : 'text-white'
                    )}
                  />
                )}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden fixed top-16 left-0 right-0 bg-white dark:bg-xnn-dark shadow-lg border-t z-40"
          >
            <div className="px-6 py-4 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  className={cn(
                    'block py-3 font-medium border-b border-xnn-bg dark:border-white/10',
                    pathname === link.path
                      ? 'text-xnn-red'
                      : 'text-xnn-text dark:text-white hover:text-xnn-red'
                  )}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/subscribe"
                className="block py-3 text-xnn-red font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Subscribe
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
