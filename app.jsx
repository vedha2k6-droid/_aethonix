import workshopImg2 from "./assets/workshop/workshop2.png";
import studentImg3 from "./assets/workshop/workshop3.jpg";
import workshopImg3 from "./assets/workshop/workshop3.jpg";
import workshopImg4 from "./assets/workshop/workshop4.png";
import logo from "./assets/logo.png";

import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';

// Shared Toast Component
const Toast = ({ message, onClose }) => (
    <div className={`toast-notification ${message ? 'visible' : ''}`}>
        <span>{message}</span>
        <button onClick={onClose} className="toast-close">×</button>
    </div>
);

const Header = ({ showToast }) => {
    const [activeMenu, setActiveMenu] = React.useState(null);

    const toggleMenu = (menuName) => {
        if (activeMenu === menuName) setActiveMenu(null);
        else setActiveMenu(menuName);
    };

    return (
        <header className="header" onMouseLeave={() => setActiveMenu(null)}>
            <div className="header-container">
                <Link to="/" className="logo-container" onClick={() => setActiveMenu(null)} style={{ cursor: 'pointer', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div className="logo-icon" style={{ width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', overflow: 'hidden', background: '#fff', border: '2px solid var(--primary)', padding: '2px' }}>
                        <img src="/assets/logo.png" alt="Aethonix Logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                    </div>
                    <div className="logo-text-wrapper" style={{ display: 'flex', flexDirection: 'column', lineHeight: '1.1' }}>
                        <span className="logo-text" style={{ fontWeight: 700, fontSize: '20px', letterSpacing: '-0.3px', color: '#fff' }}>Aethonix</span>
                        <span style={{ fontSize: '12px', fontWeight: 500, color: '#aaa', marginTop: '-2px' }}>Solutions</span>
                    </div>
                </Link>

                <nav className="main-nav">
                    <a href="#" onClick={(e) => { e.preventDefault(); showToast('Navigating to Our Suite'); }}>Our Suite</a>
                    <a href="#" onClick={(e) => { e.preventDefault(); toggleMenu('byNeed'); }} className={activeMenu === 'byNeed' ? 'active-dropdown' : ''}>By Need</a>
                    <a href="#" onClick={(e) => { e.preventDefault(); showToast('Navigating to Resources'); }}>Resources</a>
                    <Link to="/collab" onClick={() => setActiveMenu(null)}>Collab</Link>
                    <a href="#" onClick={(e) => { e.preventDefault(); toggleMenu('about'); }} className={`${activeMenu === 'about' ? 'active-dropdown' : ''}`}>About</a>
                </nav>

                <div className="header-actions">
                    <a href="#" className="login-link" onClick={(e) => { e.preventDefault(); showToast('Opening Login panel...'); }} style={{ fontWeight: 600, fontSize: '14px', color: '#fff' }}>Log in</a>
                    <a href="#" className="btn btn-primary" onClick={(e) => { e.preventDefault(); showToast('Opening Demo Request form...'); }}>REQUEST DEMO <span className="arrow">↗</span></a>
                </div>
            </div>

            {/* Mega Menu Dropdowns */}
            {activeMenu === 'byNeed' && (
                <div className="mega-menu">
                    <div className="mega-menu-container container">
                        <div className="mega-column">
                            <h3 className="mega-title">By Role</h3>
                            <ul className="mega-list">
                                <li><a href="#" onClick={(e) => { e.preventDefault(); showToast('Role: Marketing'); setActiveMenu(null); }}>Marketing</a></li>
                                <li><a href="#" onClick={(e) => { e.preventDefault(); showToast('Role: Sales'); setActiveMenu(null); }}>Sales</a></li>
                                <li><a href="#" onClick={(e) => { e.preventDefault(); showToast('Role: C-Suite & Executives'); setActiveMenu(null); }}>C-Suite & Executives</a></li>
                                <li><a href="#" onClick={(e) => { e.preventDefault(); showToast('Role: PR & Communications'); setActiveMenu(null); }}>PR & Communications</a></li>
                                <li><a href="#" onClick={(e) => { e.preventDefault(); showToast('Role: Research & Insights'); setActiveMenu(null); }}>Research & Insights</a></li>
                                <li><a href="#" onClick={(e) => { e.preventDefault(); showToast('Role: Influencer Marketing'); setActiveMenu(null); }}>Influencer Marketing</a></li>
                                <li><a href="#" onClick={(e) => { e.preventDefault(); showToast('Role: Influencers & Creators'); setActiveMenu(null); }}>Influencers & Creators</a></li>
                            </ul>
                        </div>
                        <div className="mega-column">
                            <h3 className="mega-title">By Industry</h3>
                            <ul className="mega-list">
                                <li><a href="#" onClick={(e) => { e.preventDefault(); showToast('Industry: Technology'); setActiveMenu(null); }}>Technology</a></li>
                                <li><a href="#" onClick={(e) => { e.preventDefault(); showToast('Industry: Education'); setActiveMenu(null); }}>Education</a></li>
                                <li><a href="#" onClick={(e) => { e.preventDefault(); showToast('Industry: Public Sector'); setActiveMenu(null); }}>Public Sector</a></li>
                                <li><a href="#" onClick={(e) => { e.preventDefault(); showToast('Industry: Retail & Consumer Goods'); setActiveMenu(null); }}>Retail & Consumer Goods</a></li>
                                <li><a href="#" onClick={(e) => { e.preventDefault(); showToast('Industry: Financial Services'); setActiveMenu(null); }}>Financial Services</a></li>
                            </ul>
                        </div>
                        <div className="mega-column">
                            <h3 className="mega-title">By Company Type</h3>
                            <ul className="mega-list">
                                <li><a href="#" onClick={(e) => { e.preventDefault(); showToast('Company Type: Enterprise'); setActiveMenu(null); }}>Enterprise</a></li>
                                <li><a href="#" onClick={(e) => { e.preventDefault(); showToast('Company Type: Small & Medium Business'); setActiveMenu(null); }}>Small & Medium Business</a></li>
                                <li><a href="#" onClick={(e) => { e.preventDefault(); showToast('Company Type: Agency'); setActiveMenu(null); }}>Agency</a></li>
                            </ul>
                        </div>
                    </div>
                </div>
            )}

            {activeMenu === 'about' && (
                <div className="mega-menu">
                    <div className="mega-grid-container container">
                        <a href="#" className="mega-feature-link" onClick={(e) => { e.preventDefault(); showToast('Navigating to About Us'); setActiveMenu(null); }}>
                            <span className="feature-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /></svg>
                            </span>
                            <div className="feature-content">
                                <strong className="feature-title">About Us</strong>
                                <span className="feature-desc">See our story</span>
                            </div>
                        </a>
                        <a href="#" className="mega-feature-link" onClick={(e) => { e.preventDefault(); showToast('Navigating to Careers'); setActiveMenu(null); }}>
                            <span className="feature-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>
                            </span>
                            <div className="feature-content">
                                <strong className="feature-title">Careers</strong>
                                <span className="feature-desc">Explore opportunities</span>
                            </div>
                        </a>
                        <a href="#" className="mega-feature-link" onClick={(e) => { e.preventDefault(); showToast('Navigating to Contact Us'); setActiveMenu(null); }}>
                            <span className="feature-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" /></svg>
                            </span>
                            <div className="feature-content">
                                <strong className="feature-title">Contact Us</strong>
                                <span className="feature-desc">Get in touch</span>
                            </div>
                        </a>
                        <a href="#" className="mega-feature-link" onClick={(e) => { e.preventDefault(); showToast('Navigating to News'); setActiveMenu(null); }}>
                            <span className="feature-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" /></svg>
                            </span>
                            <div className="feature-content">
                                <strong className="feature-title">News</strong>
                                <span className="feature-desc">Visit the newsroom</span>
                            </div>
                        </a>
                        <a href="#" className="mega-feature-link" onClick={(e) => { e.preventDefault(); showToast('Navigating to Our Impact'); setActiveMenu(null); }}>
                            <span className="feature-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>
                            </span>
                            <div className="feature-content">
                                <strong className="feature-title">Our Impact</strong>
                                <span className="feature-desc">Learn about our initiatives</span>
                            </div>
                        </a>
                        <a href="#" className="mega-feature-link" onClick={(e) => { e.preventDefault(); showToast('Navigating to Partners'); setActiveMenu(null); }}>
                            <span className="feature-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                            </span>
                            <div className="feature-content">
                                <strong className="feature-title">Partners</strong>
                                <span className="feature-desc">Aethonix Partner Program</span>
                            </div>
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
};

const Hero = () => (
    <section className="hero-section">
        <div className="hero-bg-waves"></div>
        <div className="container hero-container">
            <div className="hero-left">
                <div className="large-logo" style={{ animation: 'float 6s ease-in-out infinite' }}>
                    <div className="large-logo-icon" style={{
                        width: '280px',
                        height: '280px',
                        borderRadius: '50%',
                        overflow: 'hidden',
                        background: '#fff',
                        border: '8px solid rgba(255, 193, 7, 0.1)',
                        boxShadow: '0 0 40px rgba(255, 193, 7, 0.2)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '20px'
                    }}>
                        <img src="/assets/logo.png" alt="Aethonix Logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                    </div>
                </div>
            </div>
            <div className="hero-right">
                <h4 className="section-subtitle" style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '18px', marginBottom: '12px' }}>About us</h4>
                <h1 className="hero-title" style={{ fontSize: '72px', fontWeight: 700, marginBottom: '24px', color: '#fff', lineHeight: '1' }}>
                    We're Aethonix<br />Solutions
                </h1>
                <p className="hero-description" style={{ fontSize: '18px', color: '#eee', maxWidth: '500px', lineHeight: '1.6' }}>
                    We are a passionate team focused on creating innovative solutions that help businesses to grow and succeed in the digital world.
                </p>
            </div>
        </div>
    </section >
);

const Guides = () => (
    <section className="guides-section" style={{ background: '#000', padding: '120px 0', borderTop: '1px solid var(--border)' }}>
        <div className="container text-center">
            <h2 className="section-title text-center" style={{ color: '#fff', fontSize: '48px', marginBottom: '80px' }}>What guides us.</h2>
        </div>
        <div className="container guides-container">
            <div className="guides-visuals">
                <div className="shape" style={{ background: 'rgba(255, 193, 7, 0.05)', width: '280px', height: '280px', borderRadius: '50%', border: '1px solid rgba(255, 193, 7, 0.1)', top: '0', left: '0' }}></div>
                <div className="shape yellow-shape" style={{ background: 'var(--primary)', width: '220px', height: '260px', borderRadius: '24px', position: 'absolute', top: '20px', left: '40px' }}>
                    <svg className="rocket-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2C12 2 5 6 5 14C5 17 4 19 4 19H20C20 19 19 17 19 14C19 6 12 2 12 2Z" stroke="black" strokeWidth="1.5" strokeLinejoin="round" />
                        <path d="M9 19V22M15 19V22M12 19V23" stroke="black" strokeWidth="1.5" strokeLinecap="round" />
                        <circle cx="12" cy="10" r="2" fill="black" />
                    </svg>
                </div>
            </div>
            <div className="guides-content">
                <div className="guide-item" style={{ background: 'rgba(255,255,255,0.03)', padding: '40px', borderRadius: '24px', border: '1px solid var(--border)' }}>
                    <h3 className="guide-title" style={{ color: 'var(--primary)', fontSize: '28px', marginBottom: '16px' }}>Our Vision</h3>
                    <p style={{ color: '#aaa', fontSize: '18px' }}>Our vision is to build innovative and accessible technologies that solve real-world problems, empower people, and create a better future for everyone.</p>
                </div>
                <div className="guide-item" style={{ background: 'rgba(255,255,255,0.03)', padding: '40px', borderRadius: '24px', border: '1px solid var(--border)' }}>
                    <h3 className="guide-title" style={{ color: 'var(--primary)', fontSize: '28px', marginBottom: '16px' }}>Our Mission</h3>
                    <p style={{ color: '#aaa', fontSize: '18px' }}>To transform innovative ideas into real-world technological solutions. We aim to continuously research, design, and build products.</p>
                </div>
            </div>
        </div>
    </section>
);

const KnownFor = () => (
    <section className="workshop-section">
        <div className="container">
            <h2 className="section-title text-center">Brainobots Workshop</h2>
            <div className="workshop-gallery">
                <div className="gallery-item">
                    <img src={workshopImg2} alt="Robotics Workshop" />
                    <div className="gallery-card-content">
                        <h2>Workshop 2</h2>
                        <p>Coding for Execution</p>
                    </div>
                </div>
                <div className="gallery-item">
                    <img src={studentImg3} alt="Student Engagement" />
                    <div className="gallery-card-content">
                        <h2>Workshop 3</h2>
                        <p>Hands-on Learning</p>
                    </div>
                </div>
                <div className="gallery-item">
                    <img src={workshopImg3} alt="Tech Seminar" />
                    <div className="gallery-card-content">
                        <h2>Innovation Hub</h2>
                        <p>Future Tech</p>
                    </div>
                </div>
                <div className="gallery-item">
                    <img src={workshopImg4} alt="Bionic Demo" />
                    <div className="gallery-card-content">
                        <h2>Bionic Solutions</h2>
                        <p>Technical Demo</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

const InnovationHub = ({ showToast }) => {
    return (
        <section className="history-section" style={{ background: '#0A0A0A', padding: '120px 0', borderTop: '1px solid var(--border)' }} id="innovation-hub">
            <div className="container">
                <h2 className="section-title text-center" style={{ marginBottom: '80px', color: '#fff' }}>Innovation & Impact</h2>

                <div className="product-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px' }}>
                    <div className="product-card" style={{
                        background: 'rgba(255,255,255,0.02)',
                        padding: '40px',
                        borderRadius: '32px',
                        boxShadow: '0 20px 40px rgba(0,0,0,0.4), 0 0 20px rgba(255, 193, 7, 0.05)',
                        border: '1px solid rgba(255, 193, 7, 0.2)',
                        transition: 'var(--transition)'
                    }}>
                        <span className="product-card-tag" style={{ background: 'var(--primary)', color: '#000', padding: '4px 12px', borderRadius: '20px', fontSize: '10px', textTransform: 'uppercase', fontWeight: 700 }}>Bootcamp</span>
                        <div className="product-card-icon" style={{ fontSize: '40px', margin: '20px 0' }}>🎓</div>
                        <h4 className="product-card-title" style={{ color: '#fff', fontSize: '24px', marginBottom: '16px' }}>PM Shri kendri vidhyala school</h4>
                        <p className="product-card-description" style={{ color: '#aaa', fontSize: '16px', lineHeight: '1.6' }}>
                            We have successfully completed a bootcamp over there, empowering students with hands-on robotics and IoT training.
                        </p>
                        <button className="btn btn-primary" onClick={() => showToast('Viewing Bootcamp gallery...')} style={{ marginTop: '20px' }}>View Gallery</button>
                    </div>

                    <div className="product-card" style={{
                        background: 'rgba(255,255,255,0.02)',
                        padding: '40px',
                        borderRadius: '32px',
                        boxShadow: '0 20px 40px rgba(0,0,0,0.4), 0 0 20px rgba(255, 193, 7, 0.05)',
                        border: '1px solid rgba(255, 193, 7, 0.2)',
                        transition: 'var(--transition)'
                    }}>
                        <span className="product-card-tag" style={{ background: 'var(--primary)', color: '#000', padding: '4px 12px', borderRadius: '20px', fontSize: '10px', textTransform: 'uppercase', fontWeight: 700 }}>Upcoming Products</span>
                        <div className="product-card-icon" style={{ fontSize: '40px', margin: '20px 0' }}>🦾</div>
                        <h4 className="product-card-title" style={{ color: '#fff', fontSize: '24px', marginBottom: '16px' }}>Bionic Arm & Rehab Tracker</h4>
                        <p className="product-card-description" style={{ color: '#aaa', fontSize: '16px', lineHeight: '1.6' }}>
                            Developing high-precision bionic arms and intelligent wearable for real-time recovery monitoring and motion analytics.
                        </p>
                        <button className="btn btn-primary" onClick={() => showToast('Seeing Future products...')} style={{ marginTop: '20px' }}>See Future</button>
                    </div>
                </div>
            </div>
        </section>
    );
};

const Values = () => (
    <section className="values-section" style={{ background: '#000', padding: '120px 0', borderTop: '1px solid var(--border)' }}>
        <div className="container text-center">
            <h2 className="section-title text-center" style={{ color: '#fff', marginBottom: '80px' }}>What we stand for.</h2>
        </div>
        <div className="container values-container">
            <div className="value-card" style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                borderRadius: '32px',
                overflow: 'hidden',
                background: 'rgba(255,255,255,0.02)',
                boxShadow: '0 20px 40px rgba(0,0,0,0.4), 0 0 20px rgba(255, 193, 7, 0.05)',
                border: '1px solid rgba(255, 193, 7, 0.2)'
            }}>
                <div className="value-image" style={{ minHeight: '400px' }}>
                    <img src="/assets/workshop.jpg" alt="Robotics and IoT lab" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div className="value-content" style={{ padding: '60px' }}>
                    <h3 className="value-title" style={{ fontSize: '32px', marginBottom: '24px', color: '#fff' }}>Our Core Pillars</h3>
                    <p style={{ fontSize: '18px', lineHeight: '1.7', marginBottom: '20px', color: '#aaa' }}>
                        In Aethonix Solutions we are offering our services in <strong>Electronics, IoT, Robotics and Biomedical</strong>. Our goal is to develop innovative solutions in these fields and produce by combining these interdisciplinary fields into a valuable one.
                    </p>
                    <p style={{ fontSize: '18px', lineHeight: '1.7', color: '#aaa' }}>
                        Other than this we are committed to empower students through hands-on learning sessions. Through our student boot camp training programs, we provide practical exposure to modern technologies, industry tools, and interdisciplinary research areas.
                    </p>
                </div>
            </div>
        </div>
    </section>
);

const CTA = ({ showToast }) => (
    <section className="cta-section" style={{ background: '#000', padding: '120px 0', borderTop: '1px solid var(--border)' }}>
        <div className="container text-center cta-container">
            <div className="floating-shape shape-blue" style={{ background: 'rgba(255, 193, 7, 0.05)' }}></div>
            <div className="floating-shape shape-pink" style={{ background: 'rgba(255, 193, 7, 0.03)' }}></div>
            <div className="floating-shape shape-yellow" style={{ background: 'rgba(255, 193, 7, 0.05)' }}></div>
            <div className="floating-shape shape-cyan" style={{ background: 'rgba(255, 193, 7, 0.03)' }}></div>

            <h2 className="cta-title" style={{ color: '#fff', fontSize: '56px', fontWeight: 700, marginBottom: '40px' }}>Want to learn more?</h2>
            <a href="#" className="btn btn-primary" onClick={(e) => { e.preventDefault(); showToast('Redirecting to Contact form...'); }} style={{ padding: '16px 40px', fontSize: '14px' }}>GET IN TOUCH</a>
        </div>
    </section>
);

const ChatWidget = ({ showToast }) => {
    const [isOpen, setIsOpen] = React.useState(false);
    const [inputValue, setInputValue] = React.useState('');

    const handleSend = (e) => {
        e.preventDefault();
        if (inputValue.trim()) {
            showToast(`Message sent: "${inputValue}"`);
            setInputValue('');
        }
    };

    return (
        <div className="chat-widget">
            <div className="chat-toggle" onClick={() => setIsOpen(!isOpen)}>
                <svg viewBox="0 0 24 24" fill="white" width="24" height="24">
                    {isOpen ? (
                        <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
                    ) : (
                        <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
                    )}
                </svg>
            </div>
            <div className={`chat-box ${isOpen ? '' : 'hidden'}`}>
                <div className="chat-header">
                    <img src="https://i.pravatar.cc/150?img=47" alt="Nora" className="agent-avatar" />
                    <div className="agent-info">
                        <strong>Nora</strong>
                        <span>AI SDR Agent</span>
                    </div>
                </div>
                <div className="chat-body" style={{ display: 'flex', flexDirection: 'column', gap: '8px', padding: '15px' }}>
                    <p style={{ margin: 0 }}>Hi there! I'm Nora, an AI SDR Agent from Aethonix Solutions. What questions do you have about our services or how we can support your needs?</p>

                    <button className="chat-chip" onClick={() => showToast('Connecting to Sales team...')} style={{ padding: '8px 16px', borderRadius: '20px', border: '1px solid #1ab3a6', color: '#1ab3a6', background: 'transparent', alignSelf: 'flex-start', cursor: 'pointer', fontSize: '12px', fontWeight: 500 }}>
                        Connect with Sales
                    </button>
                </div>
                <form className="chat-input-area" onSubmit={handleSend} style={{ padding: '16px', display: 'flex', gap: '8px', borderTop: '1px solid var(--border)', background: '#111' }}>
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder="Ask a question"
                        style={{ flex: 1, padding: '10px 16px', borderRadius: '20px', border: '1px solid var(--border)', background: '#0A0A0A', color: '#fff', outline: 'none', fontSize: '14px' }}
                    />
                    <button type="submit" className="send-btn" style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontSize: '20px', display: 'flex', alignItems: 'center' }}>➤</button>
                </form>
            </div>
        </div>
    );
};

const HomePage = ({ showToast }) => (
    <main>
        <Hero />
        <Guides />
        <KnownFor />
        <InnovationHub showToast={showToast} />
        <Values />
        <CTA showToast={showToast} />
    </main>
);

const CollabPage = () => (
    <main className="collab-page">
        <section className="hero-section" style={{ background: '#000', padding: '100px 0', textAlign: 'center', borderBottom: '1px solid var(--border)' }}>
            <div className="container">
                <h4 className="section-subtitle" style={{ color: 'var(--primary)', fontWeight: 600 }}>Aethonix Solutions</h4>
                <h1 className="hero-title" style={{ fontSize: '48px', marginBottom: '24px', color: '#fff' }}>Incubation & Collaboration</h1>
                <p className="hero-description" style={{ maxWidth: '800px', margin: '0 auto', color: '#aaa' }}>
                    Driving innovation through strategic partnerships and world-class incubation programs.
                </p>
            </div>
        </section>

        <section className="incubation-section" style={{ padding: '120px 0', background: '#0A0A0A', borderBottom: '1px solid var(--border)' }}>
            <div className="container">
                <h2 className="section-title text-center" style={{ marginBottom: '80px', color: '#fff' }}>Our Incubation Journey</h2>
                <div className="values-container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '40px' }}>
                    <div className="value-card" style={{
                        padding: '50px',
                        background: 'rgba(255,255,255,0.02)',
                        borderRadius: '32px',
                        boxShadow: '0 20px 40px rgba(0,0,0,0.4), 0 0 20px rgba(255, 193, 7, 0.05)',
                        border: '1px solid rgba(255, 193, 7, 0.2)'
                    }}>
                        <div className="feature-icon" style={{ width: '70px', height: '70px', background: 'rgba(255, 193, 7, 0.1)', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '32px' }}>
                            <svg viewBox="0 0 24 24" width="32" height="32" stroke="var(--primary)" strokeWidth="2" fill="none"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /></svg>
                        </div>
                        <h3 className="value-title" style={{ fontSize: '24px', marginBottom: '16px', color: '#fff' }}>Incubated at</h3>
                        <strong style={{ display: 'block', fontSize: '20px', color: 'var(--primary)', marginBottom: '8px' }}>AIC RAISE</strong>
                        <p style={{ color: '#aaa', fontSize: '16px', lineHeight: '1.6' }}>Rathinam College of Arts and Science</p>
                    </div>

                    <div className="value-card" style={{
                        padding: '50px',
                        background: 'rgba(255,255,255,0.02)',
                        borderRadius: '32px',
                        boxShadow: '0 20px 40px rgba(0,0,0,0.4), 0 0 20px rgba(255, 193, 7, 0.05)',
                        border: '1px solid rgba(255, 193, 7, 0.2)'
                    }}>
                        <div className="feature-icon" style={{ width: '70px', height: '70px', background: 'rgba(255, 193, 7, 0.1)', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '32px' }}>
                            <svg viewBox="0 0 24 24" width="32" height="32" stroke="var(--primary)" strokeWidth="2" fill="none"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>
                        </div>
                        <h3 className="value-title" style={{ fontSize: '24px', marginBottom: '16px', color: '#fff' }}>Pre-Incubation at</h3>
                        <strong style={{ display: 'block', fontSize: '20px', color: 'var(--primary)', marginBottom: '8px' }}>SRCAS</strong>
                        <p style={{ color: '#aaa', fontSize: '16px', lineHeight: '1.6' }}>(sri ramakrishna college of arts and science)</p>
                    </div>
                </div>
            </div>
        </section>

        <section className="collaboration-section" style={{ padding: '120px 0', background: '#000', borderBottom: '1px solid var(--border)' }}>
            <div className="container">
                <h2 className="section-title text-center" style={{ color: '#fff', marginBottom: '80px' }}>Our Collaborations</h2>
                <div className="values-container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
                    <div className="value-card" style={{
                        padding: '40px',
                        background: 'rgba(255,255,255,0.02)',
                        borderRadius: '24px',
                        boxShadow: '0 20px 40px rgba(0,0,0,0.4), 0 0 20px rgba(255, 193, 7, 0.05)',
                        border: '1px solid rgba(255, 193, 7, 0.2)',
                        textAlign: 'center'
                    }}>
                        <div className="feature-icon" style={{ width: '60px', height: '60px', background: 'rgba(255,255,255,0.05)', borderRadius: '16px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                            <svg viewBox="0 0 24 24" width="24" height="24" stroke="var(--primary)" strokeWidth="2" fill="none"><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>
                        </div>
                        <h3 className="value-title" style={{ color: '#fff', fontSize: '20px', marginBottom: '8px' }}>Dhyana Lab!</h3>
                        <p style={{ color: '#aaa' }}>Technology & Research Partner</p>
                    </div>

                    <div className="value-card" style={{
                        padding: '40px',
                        background: 'rgba(255,255,255,0.02)',
                        borderRadius: '24px',
                        boxShadow: '0 20px 40px rgba(0,0,0,0.4), 0 0 20px rgba(255, 193, 7, 0.05)',
                        border: '1px solid rgba(255, 193, 7, 0.2)',
                        textAlign: 'center'
                    }}>
                        <div className="feature-icon" style={{ width: '60px', height: '60px', background: 'rgba(255,255,255,0.05)', borderRadius: '16px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                            <svg viewBox="0 0 24 24" width="24" height="24" stroke="var(--primary)" strokeWidth="2" fill="none"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" /></svg>
                        </div>
                        <h3 className="value-title" style={{ color: '#fff', fontSize: '20px', marginBottom: '8px' }}>Moto Link</h3>
                        <p style={{ color: '#aaa' }}>Strategic Connectivity Ally</p>
                    </div>
                </div>
            </div>
        </section>

        <CTA showToast={() => { }} />
    </main>
);

const App = () => {
    const [toastMsg, setToastMsg] = React.useState('');

    const showToast = (msg) => {
        setToastMsg(msg);
        setTimeout(() => setToastMsg(''), 3000); // clear after 3s
    };

    return (
        <div className="app-wrapper">
            <Header showToast={showToast} />
            <Routes>
                <Route path="/" element={<HomePage showToast={showToast} />} />
                <Route path="/collab" element={<CollabPage />} />
            </Routes>
            <ChatWidget showToast={showToast} />
            {toastMsg && <Toast message={toastMsg} onClose={() => setToastMsg('')} />}
        </div>
    );
};

export default App;
