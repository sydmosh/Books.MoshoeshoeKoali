'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Menu, X, Book, User, LogOut, LayoutDashboard, Search, Sun, Moon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';
import { SITE_NAME } from '@/lib/constants';

const navLinks = [
  { href: '/books', label: 'Books' },
  { href: '/categories', label: 'Categories' },
  {
    href: '#',
    label: 'Labs',
    dropdown: [
      { href: '/education/chemistry', label: 'Chemistry Lab' },
      { href: '/education/physics', label: 'Physics Lab' },
      { href: '/education/biology', label: 'Biology Lab' },
      { href: '/education/mathematics', label: 'Maths Lab' },
    ],
  },
  { href: '/certifications', label: 'Certifications' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

function DropdownLink({ dropdown }: { dropdown: Array<{ href: string; label: string }> }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <motion.span
        whileHover={{ scale: 1.1, backgroundColor: 'rgba(59, 130, 246, 0.1)' }}
        whileTap={{ scale: 0.95 }}
        className="rounded-xl px-4 py-2 text-sm font-medium text-slate-600 transition-all duration-200 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100 inline-block cursor-pointer"
        onClick={(e) => {
          e.stopPropagation();
          setOpen(!open);
        }}
        style={{
          display: 'inline-block',
          cursor: 'pointer',
        }}
      >
        <span className="text-slate-700 dark:text-slate-300">Labs</span>
        <svg className="ml-1 h-3.5 w-3.5 transition-transform duration-200" viewBox="0 0 24 24" fill="currentColor">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </motion.span>

      {open && (
        <motion.div
          className={`absolute right-0 mt-2 w-44 rounded-md bg-slate-950 py-1 shadow-xl border border-slate-700/50 z-50`}
          animate={{ opacity: [0, 1], y: [12, 0], scale: [0.95, 1] }}
          transition={{ duration: 0.25, type: 'spring', stiffness: 300, damping: 30 }}
        >
          {dropdown.map((item) => (
            <motion.a
              key={item.href}
              href={item.href}
              whileHover={{ backgroundColor: 'rgba(255,255,255,0.08)', transform: 'translateX(4px)' }}
              className="flex items-center rounded-sm px-4 py-2.5 text-sm text-slate-400 hover:text-slate-900 dark:text-slate-300 hover:bg-slate-900/20 transition-all duration-150 group"
              onClick={() => setOpen(false)}
            >
              <span className="w-3 h-3 rounded-full bg-emerald-500 mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-150"></span>
              <span>{item.label}</span>
              <svg className="ml-2 h-3.5 w-3.5 transition-transform duration-200 group-transform" viewBox="0 0 24 24" fill="currentColor" style={{ opacity: 0 }}><path d="M6 9l6 6 6-6" /></svg>
            </motion.a>
          ))}
        </motion.div>
      )}
    </div>
  );
}

export default function Header() {
  const { user, isAdmin, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
      const el = document.documentElement;
      const scrolled = el.scrollTop || document.body.scrollTop;
      const total = el.scrollHeight - el.clientHeight;
      setProgress(total > 0 ? (scrolled / total) * 100 : 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 w-full border-b backdrop-blur-xl transition-all duration-300 ${scrolled ? 'border-slate-200/80 bg-white/90 shadow-sm dark:border-slate-800/80 dark:bg-slate-950/90' : 'border-transparent bg-white/70 dark:bg-slate-950/70'}`}>
      {/* Scroll progress bar */}
      <div
        className="absolute inset-x-0 bottom-0 h-0.5 bg-blue-500 dark:bg-blue-400 origin-left transition-transform"
        style={{ transform: `scaleX(${progress / 100})`, transformOrigin: 'left' }}
        aria-hidden="true"
      />
      <div className={`mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 transition-all duration-300 ${scrolled ? 'h-14' : 'h-16'}`}>
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white transition-transform group-hover:scale-105">
            <Book className="h-5 w-5" />
          </div>
          <span className="text-lg font-semibold tracking-tight">{SITE_NAME}</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            if (link.dropdown) {
              return (
                <DropdownLink
                  key={link.label}
                  dropdown={link.dropdown}
                />
              );
            }
            return (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-xl px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/search">
            <Button variant="ghost" size="icon" aria-label="Search">
              <Search className="h-5 w-5" />
            </Button>
          </Link>

          {/* Dark / Light mode toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>

          {user ? (
            <div className="hidden md:flex items-center gap-2">
              {isAdmin && (
                <Link href="/admin">
                  <Button variant="ghost" size="sm">
                    <LayoutDashboard className="mr-2 h-4 w-4" />
                    Admin
                  </Button>
                </Link>
              )}
              <Link href="/profile">
                <Button variant="ghost" size="icon" aria-label="Profile">
                  <User className="h-5 w-5" />
                </Button>
              </Link>
              <Button variant="ghost" size="icon" onClick={logout} aria-label="Logout">
                <LogOut className="h-5 w-5" />
              </Button>
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-2">
              <Link href="/login">
                <Button variant="ghost" size="sm">Login</Button>
              </Link>
              <Link href="/register">
                <Button size="sm">Register</Button>
              </Link>
            </div>
          )}

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-slate-200 dark:border-slate-800 md:hidden overflow-hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-4 py-3 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                >
                  {link.label}
                </Link>
              ))}
              <hr className="my-2 border-slate-200 dark:border-slate-800" />
              {user ? (
                <>
                  {isAdmin && (
                    <Link href="/admin" onClick={() => setMobileOpen(false)} className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800">
                      <LayoutDashboard className="h-4 w-4" /> Admin Dashboard
                    </Link>
                  )}
                  <Link href="/profile" onClick={() => setMobileOpen(false)} className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800">
                    <User className="h-4 w-4" /> Profile
                  </Link>
                  <button onClick={() => { logout(); setMobileOpen(false); }} className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950">
                    <LogOut className="h-4 w-4" /> Logout
                  </button>
                </>
              ) : (
                <div className="flex gap-2 pt-2">
                  <Link href="/login" className="flex-1" onClick={() => setMobileOpen(false)}>
                    <Button variant="outline" className="w-full">Login</Button>
                  </Link>
                  <Link href="/register" className="flex-1" onClick={() => setMobileOpen(false)}>
                    <Button className="w-full">Register</Button>
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}