import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { LogOut, MapPin, Menu, Music, Phone, UserCircle, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './HomePage.css';

const NAV_ITEMS = [
  { href: '#about', label: '关于布噜' },
  { href: '#courses', label: '课程体系' },
  { href: '#environment', label: '校区环境' },
  { href: '#activities', label: '活动与演出' },
  { href: '#contact', label: '联系我们' },
] as const;

const COURSES = [
  {
    name: '钢琴课',
    description: '培养扎实的基本功与音乐表现力',
    image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=800&auto=format&fit=crop',
    alt: 'Piano',
  },
  {
    name: '民谣吉他',
    description: '轻松弹唱，随时随地分享音乐',
    image: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?q=80&w=800&auto=format&fit=crop',
    alt: 'Guitar',
  },
  {
    name: '尤克里里',
    description: '小巧可爱，适合低龄儿童启蒙',
    image: 'https://images.unsplash.com/photo-1556942154-006c061d4561?q=80&w=800&auto=format&fit=crop',
    alt: 'Ukulele',
  },
  {
    name: '古筝',
    description: '传承国乐经典，培养古典气质',
    image: 'https://images.unsplash.com/photo-1621617497258-47bc6471676f?q=80&w=800&auto=format&fit=crop',
    alt: 'Guzheng',
  },
] as const;

const ENVIRONMENT_ITEMS = [
  {
    label: '布噜琴行门店',
    image: 'https://images.unsplash.com/photo-1524230659092-07f99a75c013?q=80&w=1200&auto=format&fit=crop',
    alt: 'Storefront',
  },
  {
    label: '温馨琴房',
    image: 'https://images.unsplash.com/photo-1571974599782-87624638275e?q=80&w=800&auto=format&fit=crop',
    alt: 'Piano Room',
  },
  {
    label: '荣誉奖杯',
    image: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?q=80&w=800&auto=format&fit=crop',
    alt: 'Trophies',
  },
] as const;

const ACTIVITY_IMAGES = [
  {
    image: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?q=80&w=800&auto=format&fit=crop',
    alt: 'Concert',
  },
  {
    image: 'https://images.unsplash.com/photo-1525926472898-93666b6186b5?q=80&w=800&auto=format&fit=crop',
    alt: 'Group Photo',
  },
  {
    image: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=800&auto=format&fit=crop',
    alt: 'Performance',
  },
  {
    image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=800&auto=format&fit=crop',
    alt: 'Festival',
  },
] as const;

function HeaderAuthControls({ compact = false }: { readonly compact?: boolean }) {
  const { user, setLoginModalOpen, logout } = useAuth();
  const sizeClass = compact ? 'btn-compact' : '';

  if (user) {
    return (
      <div className="homepage-auth">
        <span className="homepage-user">
          <UserCircle size={18} />
          {user.nickname}
        </span>
        <button type="button" className={`btn-secondary ${sizeClass}`} onClick={logout}>
          <LogOut size={16} />
          退出
        </button>
      </div>
    );
  }

  return (
    <button type="button" className={`btn-secondary ${sizeClass}`} onClick={() => setLoginModalOpen(true)}>
      <UserCircle size={16} />
      学员登录
    </button>
  );
}

function HeaderNav({ mobileMenuOpen }: { readonly mobileMenuOpen: boolean }) {
  return (
    <nav className={`header-nav ${mobileMenuOpen ? 'mobile-open' : ''}`}>
      {NAV_ITEMS.map(item => (
        <a key={item.href} href={item.href}>
          {item.label}
        </a>
      ))}
      <div className="mobile-auth-entry">
        <HeaderAuthControls compact />
      </div>
    </nav>
  );
}

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="homepage-header">
      <div className="header-logo">
        <Music size={28} color="#55a8e0" />
        <span>布噜琴行 Blue Music</span>
      </div>

      <HeaderNav mobileMenuOpen={mobileMenuOpen} />

      <div className="header-actions">
        <div className="desktop-auth-entry">
          <HeaderAuthControls />
        </div>
        <Link to="/activity" className="btn-accent" id="desktop-cta">
          进入团购活动
        </Link>
        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={mobileMenuOpen ? '关闭菜单' : '打开菜单'}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen(isOpen => !isOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

function PromoBanner() {
  return (
    <section className="promo-banner homepage-promo">
      <div className="promo-text">
        <h2>6.18年中大促特惠</h2>
        <p>298元组队抢购，最高可享10节精品课！快来开启音乐之旅吧。</p>
      </div>
      <Link to="/activity" className="btn-accent promo-action">
        立即开团
      </Link>
    </section>
  );
}

function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-overlay" />
      <div className="hero-content">
        <h1>布噜琴行 Blue Music</h1>
        <p>让孩子在音乐的世界里快乐成长，在学习中找到乐趣</p>
        <div className="hero-buttons">
          <a href="#contact" className="btn-primary">预约试听</a>
          <Link to="/activity" className="btn-secondary">了解团购活动</Link>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="about-section">
      <div className="about-content">
        <h2>源自音乐之岛的温暖</h2>
        <p>厦门布噜琴行成立于2016年，创办人来自厦门音乐之岛鼓浪屿。拥有一支专业的音乐教师团队，为学生提供优质的教学服务。</p>
        <br />
        <p>我们注重音乐思维能力培养，强调“以学生为本”，从音乐的角度去了解学生的内心世界，真正地理解孩子。以音乐为纽带，用爱心传递温暖，用智慧点燃梦想，让音乐成为一种生活方式。</p>
      </div>
      <div className="about-image">
        <img src="https://images.unsplash.com/photo-1552422535-c45813c61732?q=80&w=2000&auto=format&fit=crop" alt="Teacher and student" />
      </div>
    </section>
  );
}

function CoursesSection() {
  return (
    <section id="courses" className="section">
      <h2 className="section-title">课程体系</h2>
      <p className="section-subtitle">涵盖多种乐器，为不同年龄段孩子提供专业、系统的音乐教育</p>
      <div className="courses-grid">
        {COURSES.map(course => (
          <div className="course-card" key={course.name}>
            <img src={course.image} alt={course.alt} className="course-img" />
            <div className="course-info">
              <h3>{course.name}</h3>
              <p>{course.description}</p>
              <a href="#contact" className="btn-secondary course-link">了解详情</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function EnvironmentSection() {
  return (
    <section id="environment" className="section environment-section">
      <h2 className="section-title">校区环境</h2>
      <p className="section-subtitle">舒适、明亮、专业的学习空间</p>
      <div className="env-grid">
        {ENVIRONMENT_ITEMS.map(item => (
          <div className="env-item" key={item.label}>
            <img src={item.image} alt={item.alt} />
            <div className="env-label">{item.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ActivitiesSection() {
  return (
    <section id="activities" className="section">
      <h2 className="section-title">精彩活动与演出</h2>
      <p className="section-subtitle">丰富的音乐活动、有趣的音乐会，为您开启一扇通往音乐世界的大门</p>
      <div className="activities-carousel">
        {ACTIVITY_IMAGES.map(item => (
          <div className="activity-item" key={item.alt}>
            <img src={item.image} alt={item.alt} />
          </div>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="footer-content">
        <div className="footer-info">
          <h3>布噜琴行 Blue Music</h3>
          <p><MapPin size={18} /> 厦门市思明区鹭江道254号店面之一</p>
          <p><Phone size={18} /> 186 5000 0107 (郑老师)</p>
        </div>
        <div className="footer-qr">
          <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=bluemusic" alt="QR Code" />
          <p className="footer-qr-note">扫码联系我们</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} 布噜琴行 Blue Music. All rights reserved.</p>
      </div>
    </footer>
  );
}

const HomePage: React.FC = () => (
  <div className="homepage-container">
    <Header />
    <PromoBanner />
    <HeroSection />
    <AboutSection />
    <CoursesSection />
    <EnvironmentSection />
    <ActivitiesSection />
    <Footer />
  </div>
);

export default HomePage;
