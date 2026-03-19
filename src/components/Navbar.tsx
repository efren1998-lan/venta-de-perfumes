"use client";

import Link from 'next/link';
import {
  ShoppingBag,
  User,
  Search as SearchIcon,
  X,
  Menu as List,
  LogOut as SignOut,
  Flower2 as FlowerLotus
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { useCartStore } from '@/store/useCartStore';
import { useAuthStore } from '@/store/useAuthStore';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import SearchOverlay from './SearchOverlay';

const navLinks = [
  { href: '/catalog', label: 'Colección' },
  { href: '/about', label: 'Historia' },
  { href: '/admin/products/new', label: 'Admin' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const cartItems = useCartStore((state) => state.items);
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const toggleCart = useCartStore((state) => state.toggleDrawer);
  const { user, logout } = useAuthStore();
  const pathname = usePathname();
  const isAuthPage = pathname === '/login' || pathname === '/register';

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setUserMenuOpen(false);
  }, [pathname]);

  // if (isAuthPage) return null; // Remove this!

  return (
    <>
      <motion.nav
        className={`fixed w-full z-50 top-0 transition-all duration-700 ${
          isScrolled 
            ? 'bg-black/90 backdrop-blur-xl border-b border-white/5 py-4 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.8)]' 
            : 'bg-transparent py-8'
        }`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between">
            {/* Left: Mobile Toggle & Desktop Search */}
            <div className="flex items-center gap-6 flex-1">
              <button
                className="md:hidden text-cream hover:text-gold-base transition-colors"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X size={20} strokeWidth={1.5} /> : <List size={20} strokeWidth={1.5} />}
              </button>

              <button
                onClick={() => setSearchOpen(true)}
                className="text-cream/50 hover:text-gold-base transition-all hidden md:flex items-center gap-3 group bg-white/5 hover:bg-white/10 px-5 py-2 rounded-full border border-white/10"
              >
                <SearchIcon size={14} strokeWidth={1.5} />
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold group-hover:text-gold-light">Explorar</span>
              </button>
            </div>

            {/* Center: Brand Identity (Hidden on Auth pages to avoid redundancy) */}
            {!isAuthPage && (
              <div className="flex-none">
                <Link href="/" className="flex flex-col items-center group relative">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.05 }}
                    className="relative mb-1"
                  >
                    <FlowerLotus size={22} strokeWidth={1.5} className="text-gold-base" />
                    <div className="absolute inset-0 bg-gold-base/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.div>
                  <div className="text-center">
                    <motion.span
                      initial={{ letterSpacing: "0px", opacity: 0 }}
                      animate={{ letterSpacing: "0.4em", opacity: 1 }}
                      transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                      className="text-2xl font-bold text-gradient-gold block uppercase leading-none"
                    >
                      L'ESSENCE
                    </motion.span>
                    <div className="flex items-center justify-center gap-2 mt-1 px-1 overflow-hidden">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 1, delay: 1 }}
                        className="h-[1px] w-4 bg-gold-dark/30 origin-right"
                      />
                      <span className="text-[7px] tracking-[0.4em] text-muted uppercase font-bold whitespace-nowrap">Grasse · France</span>
                      <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 1, delay: 1 }}
                        className="h-[1px] w-4 bg-gold-dark/30 origin-left"
                      />
                    </div>
                  </div>
                </Link>
              </div>
            )}
            
            {/* Minimalist Brand Tag for Auth Pages */}
            {isAuthPage && (
              <div className="flex-none">
                <Link href="/" className="text-[10px] tracking-[0.4em] text-gold-base font-bold uppercase opacity-60 hover:opacity-100 transition-opacity">
                  Maison L'Essence
                </Link>
              </div>
            )}

            {/* Right: Actions & Desktop Nav */}
            <div className="flex items-center justify-end gap-10 flex-1">
              {/* Desktop Links - Subtle & Integrated */}
              <div className="hidden lg:flex items-center gap-8 mr-4">
                {navLinks.map((link, i) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative text-[10px] font-bold uppercase tracking-[0.25em] transition-all hover:translate-y-[-1px] ${
                      pathname === link.href ? 'text-gold-base' : 'text-cream/60 hover:text-gold-light'
                    }`}
                  >
                    <motion.span
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.8 + i * 0.1 }}
                    >
                      {link.label}
                    </motion.span>
                    {pathname === link.href && (
                      <motion.div layoutId="nav-underline" className="absolute -bottom-2 left-0 right-0 h-[1px] bg-gold-base/50" />
                    )}
                  </Link>
                ))}
              </div>

              <div className="flex items-center gap-5">
                {/* User Concierge */}
                <div className="hidden md:block">
                  {user ? (
                    <button
                      onClick={() => setUserMenuOpen(!userMenuOpen)}
                      className="w-8 h-8 rounded-full border border-gold-base/30 flex items-center justify-center text-gold-base text-[10px] font-bold glass-dark hover:border-gold-base/60 transition-all gold-glow-hover"
                    >
                      {user.name[0].toUpperCase()}
                    </button>
                  ) : (
                    <Link href="/login" className="text-muted hover:text-gold-base transition-colors group">
                      <User size={20} strokeWidth={1.5} />
                    </Link>
                  )}
                </div>

                {/* Cart Experience */}
                <button
                  onClick={toggleCart}
                  className="relative p-2 group"
                >
                  <ShoppingBag size={20} strokeWidth={1.5} className="text-muted group-hover:text-gold-base transition-colors" />
                  <AnimatePresence>
                    {cartCount > 0 && (
                      <motion.span
                        key={cartCount}
                        className="absolute top-1 right-1 bg-gradient-to-br from-gold-light to-gold-dark text-black-deep text-[7px] w-4 h-4 rounded-full flex items-center justify-center font-bold shadow-[0_2px_10px_rgba(201,169,110,0.3)]"
                        initial={{ scale: 0, rotate: -45 }}
                        animate={{ scale: 1, rotate: 0 }}
                        exit={{ scale: 0 }}
                        transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                      >
                        {cartCount}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* User Dropdown Refined */}
        <AnimatePresence>
          {userMenuOpen && user && (
            <motion.div
              className="absolute right-12 top-[95%] mt-2 w-56 glass-dark rounded-sm border border-white/5 shadow-3xl overflow-hidden"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <div className="p-6 border-b border-white/5">
                <p className="text-[9px] uppercase tracking-widest text-gold-base font-bold mb-1 italic">Maison Member</p>
                <p className="text-sm text-cream font-medium">{user.name}</p>
              </div>
              <div className="p-2">
                <button
                  onClick={() => { logout(); setUserMenuOpen(false); }}
                  className="w-full flex items-center justify-between px-4 py-3 text-[10px] uppercase tracking-widest text-error hover:bg-error/5 transition-all rounded-sm group"
                >
                  <span>Cerrar Sesión</span>
                  <SignOut size={14} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              className="md:hidden glass border-t border-white/5 px-6 py-8 space-y-6"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              <div className="flex flex-col gap-5">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                  >
                    <Link href={link.href} className={`text-sm uppercase tracking-widest font-medium transition-colors ${pathname === link.href ? 'text-gold-base' : 'text-cream'}`}>
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </div>
              <div className="border-t border-white/5 pt-6 flex flex-col gap-5">
                <button
                  onClick={() => { setSearchOpen(true); setMobileMenuOpen(false); }}
                  className="flex items-center gap-3 text-cream text-sm uppercase tracking-widest"
                >
                  <SearchIcon size={18} strokeWidth={1.5} /> Buscar
                </button>
                {user ? (
                  <>
                    <p className="text-sm text-cream font-medium">{user.name}</p>
                    <button onClick={logout} className="flex items-center gap-3 text-error text-sm uppercase tracking-widest">
                      <SignOut size={18} strokeWidth={1.5} /> Cerrar Sesión
                    </button>
                  </>
                ) : (
                  <Link href="/login" className="flex items-center gap-3 text-gold-base text-sm uppercase tracking-widest">
                    <User size={18} strokeWidth={1.5} /> Iniciar Sesión
                  </Link>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      {userMenuOpen && <div className="fixed inset-0 z-40" onClick={() => setUserMenuOpen(false)} />}
    </>
  );
}
