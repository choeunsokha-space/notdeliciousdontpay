
import React, { useState } from 'react';
import {
  Globe,
  User,
  LayoutDashboard,
  LogOut,
  Sun,
  Moon,
  Menu as MenuIcon,
  X
} from 'lucide-react';

export default function Navbar({
  t,
  lang,
  onToggleLang,
  currentUser,
  onOpenLogin,
  onOpenAdmin,
  onLogout,
  theme,
  onToggleTheme
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header>
      <div className="nav-container">
        <a href="#home" className="brand" onClick={closeMenu}>
          <div className="brand-logo">
            <img
              src={`${import.meta.env.BASE_URL}logo.png`}
              alt="Not Delicious Don't Pay logo"
            />
          </div>

          <div className="brand-text">
            <h1>Not Delicious Don't Pay</h1>
            <span>{t.tagline}</span>
          </div>
        </a>

        <nav
          id="primary-navigation"
          className={`nav-links ${menuOpen ? 'is-open' : ''}`}
          aria-label="Main navigation"
        >
          <a href="#home" className="active" onClick={closeMenu}>
            {t.nav_home}
          </a>

          <a href="#menu" onClick={closeMenu}>
            {t.nav_menu}
          </a>

          <a href="#about" onClick={closeMenu}>
            {t.nav_about}
          </a>

          <a href="#contact" onClick={closeMenu}>
            {t.nav_contact}
          </a>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            title="Toggle theme"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </button>

          <button
            type="button"
            className="icon-btn lang-btn"
            onClick={onToggleLang}
            aria-label="Change language"
          >
            <Globe size={16} />
            <span>{lang === 'en' ? 'ខ្មែរ' : 'EN'}</span>
          </button>

          {currentUser?.role === 'admin' ? (
            <>
              <span className="user-chip admin-user-chip">
                Admin: {currentUser.name}
              </span>

              <button
                type="button"
                className="icon-btn admin-pill"
                onClick={onOpenAdmin}
              >
                <LayoutDashboard size={15} />
                <span>Admin Dashboard</span>
              </button>

              <button
                type="button"
                className="icon-btn"
                onClick={onLogout}
                title="Logout"
                aria-label="Logout"
              >
                <LogOut size={15} />
              </button>
            </>
          ) : (
            <button
              type="button"
              className="icon-btn login-btn"
              onClick={onOpenLogin}
            >
              <User size={16} />
              <span>Admin Login</span>
            </button>
          )}

          <button
            type="button"
            className="icon-btn mobile-menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={
              menuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-controls="primary-navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <MenuIcon size={20} />}
            <span className="menu-toggle-label">
              {menuOpen ? 'Close' : 'Menu'}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
