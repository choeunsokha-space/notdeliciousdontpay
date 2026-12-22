import React, { useState, useEffect } from 'react';
import {ArrowRight,Clock,UtensilsCrossed,Heart,Leaf,MapPin,Phone} from 'lucide-react';
import { initialMenuItems, translations } from './data/menuData';
import Navbar from './components/Navbar';
import DishDetailModal from './components/DishDetailModal';
import LoginModal from './components/LoginModal';
import AdminModal from './components/AdminModal';
export default function App() {
  const [menuItems, setMenuItems] = useState(initialMenuItems);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFood, setSelectedFood] = useState(null);
  const [lang, setLang] = useState('en');
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);
  const t = translations[lang];
  const categoryLabel = (cat) => t.categories?.[cat] || cat;
  const foodName = (item) => lang === 'km' ? (item.khmer || item.name) : (item.name || item.khmer);
  const filteredMenu = menuItems.filter((item) => {
    const matchCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchSearch =item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||item.khmer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });
  const handleAddFood = (newFood) => {setMenuItems((prev) => [newFood, ...prev]);};
  const handleDeleteFood = (id) => {setMenuItems((prev) => prev.filter((item) => item.id !== id));};
  return (
    <div>
      <Navbar t={t}lang={lang}onToggleLang={() => setLang(lang === 'en' ? 'km' : 'en')}currentUser={currentUser}onOpenLogin={() => setIsLoginOpen(true)} onOpenAdmin={() => { if (currentUser?.role === 'admin') setIsAdminOpen(true); }}onLogout={() => setCurrentUser(null)} theme={theme} onToggleTheme={() => setTheme(theme === 'light' ? 'dark' : 'light')}/>
      <section id="home" className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <span className="hero-tag">{t.hero_tag}</span>
            <h2 className="hero-title">{t.hero_title}</h2>
            <p className="hero-desc"><strong>{t.hero_desc}</strong></p>
            <div className="hero-buttons">
              <a href="#menu" className="btn-gold">
                <span>{t.btn_explore}</span><ArrowRight size={16} />
              </a>
              <a href="#menu" className="btn-outline-light">
                {t.btn_order}
              </a>
            </div>
            <div className="hero-status">
              <span>
                <span className="status-dot" />
                <strong>{t.open_now}</strong>
              </span>
              <span>•</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Clock size={15} /> 07:00 – 21:00
              </span>
            </div>
          </div>
          <div className="hero-badge-circle">
            <UtensilsCrossed size={22} style={{ marginBottom: '9px', color: '#c68b59' }} />
            <span>
              Not delicious Don't pay
            </span>
          </div>
        </div>
      </section>
      <div className="hours-strip">
        <div className="hours-grid">
          <div className="hour-item">
            <div className="hour-info">
              <h4>{t.hour_a}</h4>
              <p>07:00 – 10:00</p>
            </div>
          </div>
          <div className="hour-item">
            <div className="hour-info">
              <h4>{t.hour_b}</h4>
              <p>11:00 – 14:00</p>
            </div>
          </div>
          <div className="hour-item">
            <div className="hour-info">
              <h4>{t.hour_c}</h4>
              <p>17:00 – 21:00</p>
            </div>
          </div>
          <div className="hour-item">
            <div className="hour-info">
              <h4>{t.hour_d}</h4>
              <p>All Day</p>
            </div>
          </div>
        </div>
      </div>
      <section id="menu" className="section">
        <div className="section-header">
          <span className="section-subtitle">{t.our_menu}</span>
          <h2 className="section-tit">{t.featured_dishes}</h2>
          <p className="section-desc">{t.featured_desc}</p>
        </div>
        <div className="menu-controls">
          <div className="filter-tabs">
            {['All', 'Breakfast', 'Lunch', 'Dinner', 'Drinks'].map((cat) => (
              <button
                key={cat}
                className={`tab-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)} >
                {categoryLabel(cat)}
              </button>
            ))}
          </div>
          <div className="search-box">
            <input
              type="text"
              placeholder={t.search_placeholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}/>
          </div>
        </div>
        <div className="food-grid">
          {filteredMenu.length === 0 ? (
            <div className="empty-state">{t.no_food}</div>
          ) : (
            filteredMenu.map((item) => (
              <div className="food-card" key={item.id}>
                <div className="food-img-wrap">
                  <img src={item.image} alt={item.name} />
                  <span className="food-badge">{categoryLabel(item.category)}</span>
                </div>
                <div className="food-body">
                  <div className="food-header">
                    <h3 className="food-title">{foodName(item)}</h3>
                    <span className="food-price">{item.price.toLocaleString()} ៛</span>
                  </div>
                  <p className="food-khmer">{lang === 'km' ? item.name : item.khmer}</p>
                  <button className="add-cart-btn" onClick={() => setSelectedFood(item)}>{t.view_detail}</button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
      <div id="about" className="story-wrapper">
        <section className="section">
          <div className="story-grid">
            <img
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80"
              alt="Our Restaurant Story"
              className="story-img"/>
            <div>
              <span className="section-subtitle">{t.cap_q}</span>
              <h2 className="section-title">{t.cap_w}</h2>
              <p className="section-title" style={{ fontSize: '15px', marginTop: '12px' }}>
                {t.cap_e}<strong>{t.cap_r}</strong>{t.cap_t}
              </p>
              <div className="story-features">
                <div className="story-feat">
                  <Heart size={18} style={{ color: 'rgb(62, 176, 232)' }} />
                  <span>Made with Love</span>
                </div>
                <div className="story-feat">
                  <Leaf size={18} style={{ color: 'rgb(62, 176, 232)' }} />
                  <span>Fresh Ingredients</span>
                </div>
              </div>
              <a href="#contact" className="btn-primary">
                <span>{t.con}</span>
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </section>
      </div>
      <section id="contact" className="section">
        <div className="section-header">
          <span className="section-subtitle">Welcome</span>
          <h2 className="section-titl">Contact Us</h2>
        </div>
        <div className="contact-grid">
          <div className="contact-card">
            <div className="contact-icon">
              <MapPin size={22} />
            </div>
            <h4>Address</h4>
            <p>WU (TK), Phnom Penh, Cambodia</p>
          </div>
          <div className="contact-card">
            <div className="contact-icon">
              <Phone size={22} />
            </div>
            <h4>Phone Number</h4>
            <p>+855 97 918 2743</p>
          </div>
          <div className="contact-card">
            <div className="contact-icon">
              <Clock size={22} />
            </div>
            <h4>Opening Hours</h4>
            <p>07:00 – 21:00</p>
          </div>
        </div>
      </section>
      <footer>
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>Not Delicious Don't Pay</h3>
            <p>Taste and hygiene are the top priorities.</p>
          </div>
          <div className="footer-col">
            <h4>Menu</h4>
            <ul>
              {['Breakfast', 'Lunch', 'Dinner', 'Drinks'].map((cat) => (
                <li
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    document.getElementById('menu').scrollIntoView();
                  }}>
                  {categoryLabel(cat)}
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li>+855 97 918 2743</li>
              <li>Telegram: 0979182743</li>
              <li className='fb'>Facebook: <br />- Pi Kheng <br />- Theara Hou<br />- Kun Sabrina <br />- Aqu chwrynn</li>
              <li>Open Daily: 07:00 – 21:00 Monday to Sunday</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          © All rights reserved by the ក្រុមស្មោះស្នេហ៍
        </div>
      </footer>
      <DishDetailModal food={selectedFood} onClose={() => setSelectedFood(null)} lang={lang} t={t} />
      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLoginSuccess={(user) => {
          setCurrentUser(user);
          setIsLoginOpen(false);
        }}/>
      <AdminModal
        isOpen={isAdminOpen && currentUser?.role === 'admin'}
        onClose={() => setIsAdminOpen(false)}
        menuItems={menuItems}
        onAddFood={handleAddFood}
        onDeleteFood={handleDeleteFood}
        lang={lang}/>
    </div>
  );
}