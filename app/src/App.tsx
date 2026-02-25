import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { 
  Search, Menu, X, User, ChevronRight, Clock, 
  Globe, Play, Mail, 
  Twitter, Linkedin, Youtube, Instagram, ArrowRight,
  Shield, MapPin, Briefcase,
  Lock, AlertTriangle, Users, BarChart3, Settings,
  Edit3, CheckCircle
} from 'lucide-react';
import './App.css';

// Navigation Component
function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/world', label: 'World' },
    { path: '/business', label: 'Business' },
    { path: '/tech', label: 'Tech' },
    { path: '/live', label: 'Live' },
    { path: '/intel', label: 'Intelligence' },
    { path: '/games', label: 'Games' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-transparent'
    }`}>
      <div className="w-full px-6 lg:px-12">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-xnn-red rounded-lg flex items-center justify-center">
              <span className="text-white font-serif font-bold text-xl">X</span>
            </div>
            <span className={`font-serif font-bold text-xl ${isScrolled ? 'text-xnn-text' : 'text-white'}`}>
              XNN
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors ${
                  isScrolled 
                    ? 'text-xnn-text hover:text-xnn-red' 
                    : 'text-white/90 hover:text-white'
                } ${location.pathname === link.path ? 'text-xnn-red' : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <button className={`p-2 rounded-lg transition-colors ${
              isScrolled ? 'hover:bg-xnn-bg text-xnn-text' : 'hover:bg-white/10 text-white'
            }`}>
              <Search className="w-5 h-5" />
            </button>
            <Link 
              to="/subscribe" 
              className="hidden sm:inline-flex xnn-btn-primary text-sm py-2 px-4"
            >
              Subscribe
            </Link>
            <button 
              className="lg:hidden p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className={`w-6 h-6 ${isScrolled ? 'text-xnn-text' : 'text-white'}`} />
              ) : (
                <Menu className={`w-6 h-6 ${isScrolled ? 'text-xnn-text' : 'text-white'}`} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-lg border-t">
          <div className="px-6 py-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="block py-3 text-xnn-text font-medium hover:text-xnn-red border-b border-xnn-bg"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/subscribe"
              className="block py-3 text-xnn-red font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Subscribe
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

// Breaking News Ticker
function BreakingTicker() {
  const headlines = [
    "Global markets rally as trade talks progress",
    "New climate agreement reached at summit",
    "Tech sector announces major breakthrough",
    "Regional elections show shifting trends",
    "Defense alliance strengthens cooperation"
  ];

  return (
    <div className="bg-xnn-dark text-white py-2 overflow-hidden">
      <div className="flex items-center">
        <div className="flex-shrink-0 px-4 lg:px-6">
          <span className="xnn-badge-breaking">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse-red" />
            BREAKING
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <div className="animate-ticker whitespace-nowrap flex gap-12">
            {[...headlines, ...headlines].map((headline, i) => (
              <span key={i} className="text-sm font-medium flex items-center gap-3">
                {headline}
                <span className="w-1 h-1 bg-xnn-red rounded-full" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Footer Component
function Footer() {
  return (
    <footer className="bg-xnn-dark text-white">
      <div className="px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-xnn-red rounded-lg flex items-center justify-center">
                <span className="text-white font-serif font-bold text-xl">X</span>
              </div>
              <span className="font-serif font-bold text-xl">XNN</span>
            </div>
            <p className="text-white/70 mb-6 max-w-sm">
              The world, delivered with precision. Xana National News provides authoritative coverage 
              of global events with unmatched depth and clarity.
            </p>
            <div className="flex gap-4">
              {[Twitter, Linkedin, Youtube, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-xnn-red transition-colors">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4">Newsroom</h4>
            <ul className="space-y-3 text-white/70">
              <li><Link to="/about" className="hover:text-white transition-colors">About</Link></li>
              <li><Link to="/careers" className="hover:text-white transition-colors">Careers</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              <li><Link to="/ethics" className="hover:text-white transition-colors">Ethics</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Coverage</h4>
            <ul className="space-y-3 text-white/70">
              <li><Link to="/world" className="hover:text-white transition-colors">World</Link></li>
              <li><Link to="/business" className="hover:text-white transition-colors">Business</Link></li>
              <li><Link to="/tech" className="hover:text-white transition-colors">Tech</Link></li>
              <li><Link to="/science" className="hover:text-white transition-colors">Science</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-3 text-white/70">
              <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy</Link></li>
              <li><Link to="/terms" className="hover:text-white transition-colors">Terms</Link></li>
              <li><Link to="/cookies" className="hover:text-white transition-colors">Cookies</Link></li>
              <li><Link to="/accessibility" className="hover:text-white transition-colors">Accessibility</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-sm">
            © {new Date().getFullYear()} Xana National News. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-white/50">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Use</Link>
            <Link to="/sitemap" className="hover:text-white transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Homepage
function Homepage() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const topStories = [
    { image: '/coast_infrastructure.jpg', category: 'Policy', title: 'Coastal cities reimagine infrastructure', time: '6 min' },
    { image: '/tech_hearing.jpg', category: 'Policy', title: 'Tech regulation enters new phase', time: '4 min' },
    { image: '/climate_field.jpg', category: 'Science', title: 'Climate adaptation on the ground', time: '5 min' },
  ];

  const investigativeStories = [
    { image: '/supply_chain_port.jpg', category: 'Business', title: 'Supply chain scrutiny', time: '7 min' },
    { image: '/healthcare_clinic.jpg', category: 'Health', title: 'Healthcare access gaps', time: '6 min' },
    { image: '/energy_wind.jpg', category: 'Energy', title: 'Energy transition realities', time: '8 min' },
    { image: '/security_datacenter.jpg', category: 'Tech', title: 'Security and privacy', time: '5 min' },
  ];

  const latestHeadlines = [
    { title: 'Policy shifts in transport', time: '12 min ago' },
    { title: 'Healthcare innovation roundup', time: '28 min ago' },
    { title: 'Energy markets today', time: '42 min ago' },
    { title: 'Tech regulation notes', time: '1 hr ago' },
    { title: 'Climate adaptation stories', time: '2 hrs ago' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen">
        <div className="absolute inset-0">
          <img 
            src="/hero_skyline.jpg" 
            alt="City skyline" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
        </div>

        <div className="relative h-full flex items-center">
          <div className={`w-full px-6 lg:px-12 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}>
            <div className="max-w-4xl">
              <div className="xnn-card p-8 lg:p-12">
                <span className="xnn-badge-breaking mb-6 inline-flex">
                  <span className="w-2 h-2 bg-white rounded-full animate-pulse-red" />
                  BREAKING
                </span>
                <h1 className="xnn-headline mb-6">
                  Global markets shift as new accords take hold
                </h1>
                <p className="xnn-body text-xnn-muted mb-8 max-w-xl">
                  A comprehensive look at the policies reshaping trade, supply chains, 
                  and opportunity across continents.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link to="/article/global-markets" className="xnn-btn-primary">
                    Read the full story
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                  <Link to="/live" className="xnn-btn-secondary">
                    Explore live briefings
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <BreakingTicker />
      </section>

      {/* Top Stories Section */}
      <section className="py-20 px-6 lg:px-12 bg-xnn-bg">
        <div className="mb-12">
          <span className="xnn-label mb-3 block">Coverage</span>
          <h2 className="xnn-headline-2">Top Stories</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Main Story */}
          <Link to="/article/coastal-cities" className="xnn-card overflow-hidden group row-span-2">
            <div className="h-64 lg:h-80 overflow-hidden">
              <img 
                src={topStories[0].image} 
                alt={topStories[0].title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <span className="xnn-badge-category mb-3 inline-block">{topStories[0].category}</span>
              <h3 className="xnn-headline-3 mb-3 group-hover:text-xnn-red transition-colors">{topStories[0].title}</h3>
              <div className="flex items-center gap-2 text-xnn-muted text-sm">
                <Clock className="w-4 h-4" />
                {topStories[0].time}
              </div>
            </div>
          </Link>

          {/* Side Stories */}
          {topStories.slice(1).map((story, i) => (
            <Link key={i} to={`/article/${story.title.toLowerCase().replace(/\s+/g, '-')}`} className="xnn-card overflow-hidden group flex flex-col sm:flex-row">
              <div className="sm:w-2/5 h-48 sm:h-auto overflow-hidden">
                <img 
                  src={story.image} 
                  alt={story.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-center">
                <span className="xnn-badge-category mb-2 inline-block text-[10px]">{story.category}</span>
                <h3 className="font-serif font-bold text-lg mb-2 group-hover:text-xnn-red transition-colors">{story.title}</h3>
                <div className="flex items-center gap-2 text-xnn-muted text-sm">
                  <Clock className="w-4 h-4" />
                  {story.time}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Investigative Desk Section */}
      <section className="py-20 px-6 lg:px-12 bg-white">
        <div className="mb-12">
          <span className="xnn-label mb-3 block">Depth</span>
          <h2 className="xnn-headline-2">Investigative Desk</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {investigativeStories.map((story, i) => (
            <Link key={i} to={`/article/${story.title.toLowerCase().replace(/\s+/g, '-')}`} className="xnn-card overflow-hidden group">
              <div className="h-48 overflow-hidden">
                <img 
                  src={story.image} 
                  alt={story.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <span className="xnn-badge-category mb-2 inline-block text-[10px]">{story.category}</span>
                <h3 className="font-serif font-bold text-lg mb-2 group-hover:text-xnn-red transition-colors">{story.title}</h3>
                <div className="flex items-center gap-2 text-xnn-muted text-sm">
                  <Clock className="w-4 h-4" />
                  {story.time}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Story Section */}
      <section className="py-20 px-6 lg:px-12 bg-xnn-bg">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <span className="xnn-label mb-3 block">Focus</span>
            <Link to="/article/summit-agreement" className="xnn-card overflow-hidden group block">
              <div className="h-80 lg:h-96 overflow-hidden">
                <img 
                  src="/summit_handshake.jpg" 
                  alt="Summit agreement"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-8">
                <span className="xnn-badge-category mb-3 inline-block">World</span>
                <h2 className="xnn-headline-2 mb-4 group-hover:text-xnn-red transition-colors">
                  Inside the summit: what leaders agreed to
                </h2>
                <p className="xnn-body text-xnn-muted mb-6 max-w-2xl">
                  An exclusive look at the negotiations that shaped the landmark international agreement, 
                  from the opening statements to the final handshake.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xnn-muted text-sm">
                    <Clock className="w-4 h-4" />
                    9 min read
                  </div>
                  <span className="text-xnn-red font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
                    Read the full feature <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </Link>
          </div>

          <div>
            <span className="xnn-label mb-3 block">Latest</span>
            <div className="space-y-4">
              {latestHeadlines.map((item, i) => (
                <Link key={i} to={`/article/${item.title.toLowerCase().replace(/\s+/g, '-')}`} className="block p-4 bg-white rounded-lg border border-[rgba(11,12,16,0.08)] hover:border-xnn-red/30 hover:shadow-md transition-all group">
                  <h4 className="font-serif font-bold text-base mb-1 group-hover:text-xnn-red transition-colors">{item.title}</h4>
                  <span className="text-xnn-muted text-sm">{item.time}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Regional Bureau Section */}
      <section className="py-20 px-6 lg:px-12 bg-white">
        <div className="mb-12">
          <span className="xnn-label mb-3 block">Reach</span>
          <h2 className="xnn-headline-2">Regional Bureaus</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link to="/bureau/asia-pacific" className="xnn-card overflow-hidden group row-span-2">
            <div className="h-80 lg:h-full overflow-hidden">
              <img 
                src="/asia_street.jpg" 
                alt="Asia-Pacific"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-5 absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent">
              <h3 className="font-serif font-bold text-xl text-white mb-1">Asia-Pacific</h3>
              <span className="text-white/70 text-sm">Latest dispatch • 4 min</span>
            </div>
          </Link>

          <Link to="/bureau/europe" className="xnn-card overflow-hidden group md:col-span-2">
            <div className="h-48 overflow-hidden">
              <img 
                src="/europe_parliament.jpg" 
                alt="Europe"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-5">
              <h3 className="font-serif font-bold text-lg mb-1 group-hover:text-xnn-red transition-colors">Europe Desk</h3>
              <span className="text-xnn-muted text-sm">Latest dispatch • 5 min</span>
            </div>
          </Link>

          <Link to="/bureau/americas" className="xnn-card overflow-hidden group">
            <div className="h-48 overflow-hidden">
              <img 
                src="/americas_rally.jpg" 
                alt="Americas"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-5">
              <h3 className="font-serif font-bold text-lg mb-1 group-hover:text-xnn-red transition-colors">Americas</h3>
              <span className="text-xnn-muted text-sm">Latest dispatch • 4 min</span>
            </div>
          </Link>

          <Link to="/bureau/mea" className="xnn-card overflow-hidden group">
            <div className="h-48 overflow-hidden">
              <img 
                src="/mea_diplomacy.jpg" 
                alt="Middle East & Africa"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-5">
              <h3 className="font-serif font-bold text-lg mb-1 group-hover:text-xnn-red transition-colors">Middle East & Africa</h3>
              <span className="text-xnn-muted text-sm">Latest dispatch • 5 min</span>
            </div>
          </Link>
        </div>
      </section>

      {/* Live Broadcast Section */}
      <section className="py-20 px-6 lg:px-12 bg-xnn-dark text-white">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <span className="xnn-label mb-3 block text-white/50">Now</span>
            <Link to="/live" className="block relative rounded-[10px] overflow-hidden group">
              <div className="h-80 lg:h-96 overflow-hidden">
                <img 
                  src="/live_trading_floor.jpg" 
                  alt="Live broadcast"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              </div>
              <div className="absolute top-4 left-4">
                <span className="xnn-badge-breaking">
                  <span className="w-2 h-2 bg-white rounded-full animate-pulse-red" />
                  LIVE
                </span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h2 className="xnn-headline-2 text-white mb-4">
                  Markets close: live analysis
                </h2>
                <p className="text-white/70 mb-6 max-w-xl">
                  Real-time context on the day's moves and what comes next.
                </p>
                <span className="inline-flex items-center gap-2 text-xnn-red font-semibold">
                  Join the live briefing <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          </div>

          <div>
            <span className="xnn-label mb-3 block text-white/50">Upcoming</span>
            <div className="space-y-4">
              {[
                { time: '18:00', title: 'Evening headlines' },
                { time: '19:30', title: 'Global debrief' },
                { time: '21:00', title: 'Weekend preview' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-4 bg-white/5 rounded-lg border border-white/10">
                  <span className="text-xnn-red font-mono font-bold">{item.time}</span>
                  <span className="text-white font-medium">{item.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Subscribe Section */}
      <section className="py-20 px-6 lg:px-12 bg-xnn-bg">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="xnn-headline-2 mb-4">Get the briefing</h2>
          <p className="xnn-body text-xnn-muted mb-8 max-w-xl mx-auto">
            Start your day with clear, curated coverage—no noise, no fluff.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto mb-6">
            <input 
              type="email" 
              placeholder="you@company.com"
              className="flex-1 px-4 py-3 rounded-lg border border-[rgba(11,12,16,0.15)] focus:border-xnn-red focus:ring-2 focus:ring-xnn-red/20 outline-none transition-all"
            />
            <button type="submit" className="xnn-btn-primary">
              Subscribe free
            </button>
          </form>
          <p className="text-sm text-xnn-muted">
            Prefer updates only? <Link to="/alerts" className="text-xnn-red hover:underline">Join the breaking alerts</Link>
          </p>
        </div>
      </section>
    </div>
  );
}

// Article Page
function ArticlePage() {
  return (
    <div className="min-h-screen pt-20">
      <article className="max-w-4xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="xnn-badge-category">World</span>
            <span className="text-xnn-muted text-sm">•</span>
            <span className="text-xnn-muted text-sm flex items-center gap-1">
              <Globe className="w-4 h-4" /> Global
            </span>
          </div>
          <h1 className="xnn-headline mb-4">
            Global markets shift as new accords take hold
          </h1>
          <p className="text-xl text-xnn-muted font-serif italic mb-6">
            A comprehensive look at the policies reshaping trade, supply chains, and opportunity across continents.
          </p>
          <div className="flex items-center justify-between flex-wrap gap-4 pb-8 border-b">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-xnn-bg flex items-center justify-center">
                <User className="w-6 h-6 text-xnn-muted" />
              </div>
              <div>
                <p className="font-semibold">Sarah Mitchell</p>
                <p className="text-sm text-xnn-muted">Senior Economics Correspondent</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm text-xnn-muted">
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" /> 12 min read
              </span>
              <span>•</span>
              <span>Published Feb 26, 2026</span>
            </div>
          </div>
        </div>

        {/* Featured Image */}
        <div className="mb-8">
          <img 
            src="/hero_skyline.jpg" 
            alt="Global markets" 
            className="w-full h-96 object-cover rounded-[10px]"
          />
          <p className="text-sm text-xnn-muted mt-2 text-center">
            Financial districts worldwide are reacting to the new trade agreements. (XNN Photo)
          </p>
        </div>

        {/* Article Content */}
        <div className="prose prose-lg max-w-none">
          <p className="xnn-body text-lg leading-relaxed mb-6">
            In a landmark series of agreements that have sent ripples through global financial markets, 
            world leaders have established a new framework for international trade that promises to 
            reshape supply chains and economic relationships for decades to come.
          </p>
          
          <p className="xnn-body leading-relaxed mb-6">
            The accords, finalized after months of intense negotiations, represent the most significant 
            restructuring of global commerce since the establishment of the World Trade Organization. 
            Key provisions include standardized digital trade protocols, harmonized environmental 
            standards, and a new dispute resolution mechanism designed to prevent the tariff wars 
            that have characterized recent years.
          </p>

          <blockquote className="border-l-4 border-xnn-red pl-6 my-8 italic font-serif text-xl text-xnn-muted">
            "This is not merely a trade agreement—it is a blueprint for sustainable global prosperity 
            in the 21st century," said the lead negotiator during the signing ceremony.
          </blockquote>

          <h2 className="font-serif font-bold text-2xl mb-4 mt-8">Market Response</h2>
          
          <p className="xnn-body leading-relaxed mb-6">
            Financial markets responded positively to the announcement, with major indices posting 
            gains across Asia, Europe, and the Americas. The benchmark global trade index surged 
            4.2% in the first trading session following the news, while currencies of participating 
            nations strengthened against the dollar.
          </p>

          <p className="xnn-body leading-relaxed mb-6">
            Analysts at major investment banks have revised their global growth forecasts upward, 
            with Goldman Sachs now projecting 3.8% global GDP growth for 2026, up from their 
            previous estimate of 3.2%. Morgan Stanley issued a similar upgrade, citing the 
            "transformative potential" of the new trade framework.
          </p>

          <div className="my-8 p-6 bg-xnn-bg rounded-[10px]">
            <h3 className="font-serif font-bold text-lg mb-4">Key Agreement Points</h3>
            <ul className="space-y-3">
              {[
                'Standardized digital trade protocols across all member nations',
                'Harmonized environmental standards for manufacturing',
                'New rapid dispute resolution mechanism',
                'Reduced tariffs on green technology imports',
                'Enhanced labor mobility provisions'
              ].map((point, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-xnn-red flex-shrink-0 mt-0.5" />
                  <span className="xnn-body">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <h2 className="font-serif font-bold text-2xl mb-4 mt-8">Industry Impact</h2>
          
          <p className="xnn-body leading-relaxed mb-6">
            The technology sector stands to benefit significantly from the agreement's digital trade 
            provisions. Major tech companies have already announced plans to expand operations in 
            participating markets, with Amazon, Google, and Microsoft collectively pledging over 
            $50 billion in new investments.
          </p>

          <p className="xnn-body leading-relaxed mb-6">
            Manufacturing industries are also preparing for transformation. The harmonized environmental 
            standards, while initially costly to implement, are expected to create a more level playing 
            field and accelerate the adoption of sustainable practices across global supply chains.
          </p>

          <h2 className="font-serif font-bold text-2xl mb-4 mt-8">Looking Ahead</h2>
          
          <p className="xnn-body leading-relaxed mb-6">
            As implementation begins, all eyes will be on the agreement's real-world effects. The 
            first phase of tariff reductions takes effect next month, with full implementation 
            scheduled over the next three years. Regular review mechanisms built into the accords 
            will allow for adjustments as challenges emerge.
          </p>

          <p className="xnn-body leading-relaxed mb-6">
            For businesses and consumers alike, the new era of global trade promises both opportunities 
            and challenges. While the long-term benefits are projected to be substantial, the transition 
            period will require adaptation across industries and markets worldwide.
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-8 pt-8 border-t">
          {['Trade', 'Economics', 'Global Markets', 'Policy', 'Business'].map((tag) => (
            <Link 
              key={tag} 
              to={`/tag/${tag.toLowerCase()}`}
              className="px-3 py-1 bg-xnn-bg text-xnn-text text-sm rounded-full hover:bg-xnn-red hover:text-white transition-colors"
            >
              {tag}
            </Link>
          ))}
        </div>

        {/* Author Bio */}
        <div className="mt-12 p-6 bg-xnn-bg rounded-[10px]">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center flex-shrink-0">
              <User className="w-8 h-8 text-xnn-muted" />
            </div>
            <div>
              <h4 className="font-serif font-bold text-lg mb-1">About Sarah Mitchell</h4>
              <p className="text-sm text-xnn-muted mb-2">Senior Economics Correspondent</p>
              <p className="xnn-body text-sm">
                Sarah has been covering global markets and trade policy for XNN since 2018. 
                Previously, she worked at the Financial Times and holds an MBA from Harvard Business School.
              </p>
            </div>
          </div>
        </div>

        {/* Related Articles */}
        <div className="mt-12">
          <h3 className="font-serif font-bold text-xl mb-6">Related Stories</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { image: '/coast_infrastructure.jpg', title: 'Coastal cities reimagine infrastructure', category: 'Policy' },
              { image: '/supply_chain_port.jpg', title: 'Supply chain scrutiny intensifies', category: 'Business' },
              { image: '/tech_hearing.jpg', title: 'Tech regulation enters new phase', category: 'Tech' },
            ].map((article, i) => (
              <Link key={i} to={`/article/${article.title.toLowerCase().replace(/\s+/g, '-')}`} className="xnn-card overflow-hidden group">
                <div className="h-40 overflow-hidden">
                  <img src={article.image} alt={article.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-xnn-muted">{article.category}</span>
                  <h4 className="font-serif font-bold mt-1 group-hover:text-xnn-red transition-colors">{article.title}</h4>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}

// Live Broadcast Page
function LivePage() {
  return (
    <div className="min-h-screen pt-20 bg-xnn-dark">
      <div className="px-6 lg:px-12 py-8">
        <div className="flex items-center gap-3 mb-6">
          <span className="xnn-badge-breaking">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse-red" />
            LIVE
          </span>
          <span className="text-white/70">Markets Close: Live Analysis</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Broadcast */}
          <div className="lg:col-span-2">
            <div className="relative aspect-video bg-black rounded-[10px] overflow-hidden">
              <img 
                src="/live_trading_floor.jpg" 
                alt="Live broadcast"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              
              {/* Lower Third */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="bg-xnn-red/90 backdrop-blur-sm text-white px-4 py-2 rounded-lg inline-block mb-3">
                  <span className="font-semibold">LIVE COVERAGE</span>
                </div>
                <h2 className="text-2xl font-serif font-bold text-white">
                  Markets Close: Live Analysis
                </h2>
                <p className="text-white/80 mt-1">
                  Real-time context on the day's moves with our financial experts
                </p>
              </div>

              {/* Controls Overlay */}
              <div className="absolute bottom-6 right-6 flex gap-2">
                <button className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                  <Play className="w-5 h-5 text-white" />
                </button>
                <button className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                  <Volume2 className="w-5 h-5 text-white" />
                </button>
                <button className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                  <Maximize className="w-5 h-5 text-white" />
                </button>
              </div>
            </div>

            {/* Program Info */}
            <div className="mt-6 bg-white/5 rounded-[10px] p-6 border border-white/10">
              <h3 className="font-serif font-bold text-white text-lg mb-2">About This Program</h3>
              <p className="text-white/70">
                Join our team of financial analysts as they break down the day's market movements, 
                analyze key trends, and provide insights on what to expect in the sessions ahead.
              </p>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Anchor Info */}
            <div className="bg-white/5 rounded-[10px] p-6 border border-white/10">
              <div className="flex items-center gap-4 mb-4">
                <img src="/anchor_portrait.jpg" alt="Anchor" className="w-16 h-16 rounded-full object-cover" />
                <div>
                  <h4 className="font-serif font-bold text-white">Michael Chen</h4>
                  <p className="text-white/70 text-sm">Chief Markets Correspondent</p>
                </div>
              </div>
              <p className="text-white/60 text-sm">
                Michael has been covering financial markets for over 15 years, 
                previously with Bloomberg and CNBC.
              </p>
            </div>

            {/* Schedule */}
            <div className="bg-white/5 rounded-[10px] p-6 border border-white/10">
              <h4 className="font-serif font-bold text-white mb-4">Today's Schedule</h4>
              <div className="space-y-3">
                {[
                  { time: '16:00', title: 'Markets Close', status: 'live' },
                  { time: '18:00', title: 'Evening Headlines', status: 'upcoming' },
                  { time: '19:30', title: 'Global Debrief', status: 'upcoming' },
                  { time: '21:00', title: 'Weekend Preview', status: 'upcoming' },
                ].map((item, i) => (
                  <div key={i} className={`flex items-center gap-3 p-3 rounded-lg ${
                    item.status === 'live' ? 'bg-xnn-red/20 border border-xnn-red/30' : 'bg-white/5'
                  }`}>
                    <span className={`font-mono font-bold ${
                      item.status === 'live' ? 'text-xnn-red' : 'text-white/50'
                    }`}>{item.time}</span>
                    <span className="text-white">{item.title}</span>
                    {item.status === 'live' && (
                      <span className="ml-auto text-xs bg-xnn-red text-white px-2 py-0.5 rounded">LIVE</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Breaking Alert */}
            <div className="bg-xnn-red/10 rounded-[10px] p-6 border border-xnn-red/30">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-5 h-5 text-xnn-red" />
                <span className="font-semibold text-xnn-red">Breaking Alert</span>
              </div>
              <p className="text-white/80 text-sm">
                Get instant notifications when major news breaks.
              </p>
              <button className="mt-3 w-full py-2 bg-xnn-red text-white rounded-lg font-semibold text-sm hover:bg-xnn-red/90 transition-colors">
                Enable Alerts
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Intelligence Portal Page
function IntelPage() {
  return (
    <div className="min-h-screen pt-20 bg-xnn-dark">
      <div className="px-6 lg:px-12 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Shield className="w-6 h-6 text-xnn-red" />
              <span className="text-xnn-red font-semibold tracking-wider text-sm">RESTRICTED ACCESS</span>
            </div>
            <h1 className="text-3xl font-serif font-bold text-white">Strategic Intelligence Portal</h1>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-yellow-500/20 border border-yellow-500/30 rounded-lg">
            <Lock className="w-4 h-4 text-yellow-500" />
            <span className="text-yellow-500 text-sm font-semibold">CLEARANCE: LEVEL 3</span>
          </div>
        </div>

        {/* Threat Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {[
            { level: 'CRITICAL', label: 'Cyber Threats', count: 3, color: 'red' },
            { level: 'ELEVATED', label: 'Regional Conflict', count: 7, color: 'yellow' },
            { level: 'MODERATE', label: 'Economic Risk', count: 12, color: 'blue' },
            { level: 'LOW', label: 'Environmental', count: 5, color: 'green' },
          ].map((threat, i) => (
            <div key={i} className="bg-white/5 rounded-[10px] p-4 border border-white/10">
              <div className={`text-xs font-semibold mb-2 ${
                threat.color === 'red' ? 'text-red-500' :
                threat.color === 'yellow' ? 'text-yellow-500' :
                threat.color === 'blue' ? 'text-blue-500' : 'text-green-500'
              }`}>{threat.level}</div>
              <div className="text-2xl font-bold text-white mb-1">{threat.count}</div>
              <div className="text-white/60 text-sm">{threat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Fleet Activity */}
            <div className="bg-white/5 rounded-[10px] p-6 border border-white/10">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-serif font-bold text-white text-lg">Fleet Activity Report</h3>
                <span className="text-xs text-white/50">Updated 15 min ago</span>
              </div>
              <div className="aspect-video bg-black/50 rounded-lg overflow-hidden relative">
                <img 
                  src="/satellite_room.jpg" 
                  alt="Satellite monitoring"
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-8 h-8 text-xnn-red mx-auto mb-2" />
                    <span className="text-white font-mono">LIVE TRACKING ACTIVE</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Intelligence Reports */}
            <div className="bg-white/5 rounded-[10px] p-6 border border-white/10">
              <h3 className="font-serif font-bold text-white text-lg mb-4">Latest Intelligence Reports</h3>
              <div className="space-y-4">
                {[
                  { title: 'Eastern Mediterranean Naval Movements', classification: 'CONFIDENTIAL', date: '2 hrs ago' },
                  { title: 'Pacific Trade Route Analysis', classification: 'RESTRICTED', date: '4 hrs ago' },
                  { title: 'Arctic Resource Exploration Update', classification: 'SECRET', date: '6 hrs ago' },
                  { title: 'Cyber Infrastructure Assessment', classification: 'TOP SECRET', date: '8 hrs ago' },
                ].map((report, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer">
                    <div>
                      <h4 className="text-white font-medium">{report.title}</h4>
                      <span className={`text-xs mt-1 inline-block ${
                        report.classification === 'TOP SECRET' ? 'text-red-500' :
                        report.classification === 'SECRET' ? 'text-orange-500' :
                        report.classification === 'CONFIDENTIAL' ? 'text-yellow-500' : 'text-blue-500'
                      }`}>{report.classification}</span>
                    </div>
                    <span className="text-white/50 text-sm">{report.date}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Region Alerts */}
            <div className="bg-white/5 rounded-[10px] p-6 border border-white/10">
              <h4 className="font-serif font-bold text-white mb-4">Region Alerts</h4>
              <div className="space-y-3">
                {[
                  { region: 'Eastern Europe', status: 'elevated' },
                  { region: 'South China Sea', status: 'critical' },
                  { region: 'Middle East', status: 'elevated' },
                  { region: 'Arctic Circle', status: 'moderate' },
                ].map((alert, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <span className="text-white/80">{alert.region}</span>
                    <span className={`text-xs px-2 py-1 rounded ${
                      alert.status === 'critical' ? 'bg-red-500/20 text-red-500' :
                      alert.status === 'elevated' ? 'bg-yellow-500/20 text-yellow-500' :
                      'bg-blue-500/20 text-blue-500'
                    }`}>{alert.status.toUpperCase()}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Access Control */}
            <div className="bg-yellow-500/10 rounded-[10px] p-6 border border-yellow-500/30">
              <div className="flex items-center gap-2 mb-3">
                <Lock className="w-5 h-5 text-yellow-500" />
                <span className="font-semibold text-yellow-500">Access Restricted</span>
              </div>
              <p className="text-white/70 text-sm mb-4">
                Some reports require higher clearance levels. Contact your security officer for access requests.
              </p>
              <button className="w-full py-2 bg-yellow-500/20 text-yellow-500 rounded-lg font-semibold text-sm hover:bg-yellow-500/30 transition-colors">
                Request Access
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Games Page - Wordle-style
function GamesPage() {
  const [guesses, setGuesses] = useState<string[]>([]);
  const [currentGuess, setCurrentGuess] = useState('');
  const [gameOver, setGameOver] = useState(false);
  const [won, setWon] = useState(false);
  const targetWord = 'XANAS';

  const handleKeyPress = (key: string) => {
    if (gameOver) return;
    if (key === 'ENTER') {
      if (currentGuess.length === 5) {
        const newGuesses = [...guesses, currentGuess];
        setGuesses(newGuesses);
        if (currentGuess === targetWord) {
          setGameOver(true);
          setWon(true);
        } else if (newGuesses.length === 6) {
          setGameOver(true);
        }
        setCurrentGuess('');
      }
    } else if (key === 'BACKSPACE') {
      setCurrentGuess(currentGuess.slice(0, -1));
    } else if (currentGuess.length < 5 && /^[A-Z]$/.test(key)) {
      setCurrentGuess(currentGuess + key);
    }
  };

  const getLetterStatus = (letter: string, index: number) => {
    if (targetWord[index] === letter) return 'correct';
    if (targetWord.includes(letter)) return 'present';
    return 'absent';
  };

  const resetGame = () => {
    setGuesses([]);
    setCurrentGuess('');
    setGameOver(false);
    setWon(false);
  };

  const keyboard = [
    'QWERTYUIOP',
    'ASDFGHJKL',
    'ZXCVBNM'
  ];

  return (
    <div className="min-h-screen pt-20 bg-xnn-bg">
      <div className="max-w-lg mx-auto px-6 py-12">
        <div className="text-center mb-8">
          <h1 className="xnn-headline-2 mb-2">Xana Word Challenge</h1>
          <p className="text-xnn-muted">Guess the 5-letter word in 6 tries</p>
        </div>

        {/* Game Grid */}
        <div className="space-y-2 mb-8">
          {[...Array(6)].map((_, row) => (
            <div key={row} className="flex gap-2 justify-center">
              {[...Array(5)].map((_, col) => {
                const letter = guesses[row]?.[col] || (row === guesses.length ? currentGuess[col] : '');
                const status = guesses[row] ? getLetterStatus(letter, col) : null;
                return (
                  <div
                    key={col}
                    className={`w-14 h-14 flex items-center justify-center text-2xl font-bold rounded-lg border-2 transition-all ${
                      status === 'correct' ? 'bg-green-500 border-green-500 text-white' :
                      status === 'present' ? 'bg-yellow-500 border-yellow-500 text-white' :
                      status === 'absent' ? 'bg-gray-500 border-gray-500 text-white' :
                      letter ? 'border-xnn-text bg-white' : 'border-gray-300 bg-white'
                    }`}
                  >
                    {letter}
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        {/* Game Over Message */}
        {gameOver && (
          <div className={`text-center p-4 rounded-lg mb-6 ${won ? 'bg-green-100' : 'bg-red-100'}`}>
            <p className={`font-bold text-lg ${won ? 'text-green-700' : 'text-red-700'}`}>
              {won ? '🎉 Congratulations!' : `😔 The word was ${targetWord}`}
            </p>
            <button 
              onClick={resetGame}
              className="mt-3 xnn-btn-primary"
            >
              Play Again
            </button>
          </div>
        )}

        {/* Keyboard */}
        <div className="space-y-2">
          {keyboard.map((row, i) => (
            <div key={i} className="flex gap-1 justify-center">
              {i === 2 && (
                <button
                  onClick={() => handleKeyPress('ENTER')}
                  className="px-3 py-3 bg-gray-300 rounded font-semibold text-sm hover:bg-gray-400 transition-colors"
                >
                  ENTER
                </button>
              )}
              {row.split('').map((key) => {
                const usedInGuesses = guesses.flatMap(g => g.split(''));
                const keyStatus = usedInGuesses.includes(key) ? 
                  (targetWord.includes(key) ? (guesses.some(g => g.split('').some((l, i) => l === key && targetWord[i] === key)) ? 'correct' : 'present') : 'absent') : null;
                return (
                  <button
                    key={key}
                    onClick={() => handleKeyPress(key)}
                    className={`w-8 h-10 sm:w-10 rounded font-semibold text-sm transition-colors ${
                      keyStatus === 'correct' ? 'bg-green-500 text-white' :
                      keyStatus === 'present' ? 'bg-yellow-500 text-white' :
                      keyStatus === 'absent' ? 'bg-gray-500 text-white' :
                      'bg-gray-300 hover:bg-gray-400'
                    }`}
                  >
                    {key}
                  </button>
                );
              })}
              {i === 2 && (
                <button
                  onClick={() => handleKeyPress('BACKSPACE')}
                  className="px-3 py-3 bg-gray-300 rounded font-semibold text-sm hover:bg-gray-400 transition-colors"
                >
                  ⌫
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Instructions */}
        <div className="mt-8 p-4 bg-white rounded-lg border border-[rgba(11,12,16,0.08)]">
          <h3 className="font-serif font-bold mb-3">How to Play</h3>
          <div className="space-y-2 text-sm text-xnn-muted">
            <p>• Guess the word in 6 tries</p>
            <p>• Each guess must be a valid 5-letter word</p>
            <p>• Green = correct letter in correct position</p>
            <p>• Yellow = correct letter in wrong position</p>
            <p>• Gray = letter not in the word</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Subscribe Page
function SubscribePage() {
  return (
    <div className="min-h-screen pt-20 bg-xnn-bg">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h1 className="xnn-headline mb-4">Choose Your Coverage</h1>
          <p className="xnn-body text-xnn-muted max-w-xl mx-auto">
            Get unlimited access to XNN's award-winning journalism, exclusive analysis, and breaking news alerts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { name: 'Basic', price: 'Free', features: ['5 articles per month', 'Breaking news alerts', 'Weekly newsletter'], cta: 'Get Started' },
            { name: 'Premium', price: '$9.99/mo', features: ['Unlimited articles', 'Ad-free experience', 'Exclusive analysis', 'Podcast access'], cta: 'Start Free Trial', highlighted: true },
            { name: 'Enterprise', price: 'Custom', features: ['Multiple users', 'API access', 'Custom reports', 'Dedicated support'], cta: 'Contact Sales' },
          ].map((plan, i) => (
            <div key={i} className={`xnn-card p-8 ${plan.highlighted ? 'ring-2 ring-xnn-red relative' : ''}`}>
              {plan.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-xnn-red text-white text-xs font-semibold px-3 py-1 rounded-full">
                  MOST POPULAR
                </span>
              )}
              <h3 className="font-serif font-bold text-xl mb-2">{plan.name}</h3>
              <p className="text-3xl font-bold mb-6">{plan.price}</p>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-xnn-red" />
                    {feature}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                plan.highlighted ? 'bg-xnn-red text-white hover:bg-xnn-red/90' : 'bg-xnn-bg text-xnn-text hover:bg-gray-200'
              }`}>
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <div className="bg-white rounded-[10px] p-8 border border-[rgba(11,12,16,0.08)]">
          <h2 className="font-serif font-bold text-2xl mb-6">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: 'Can I cancel my subscription anytime?', a: 'Yes, you can cancel your subscription at any time. Your access will continue until the end of your billing period.' },
              { q: 'What payment methods do you accept?', a: 'We accept all major credit cards, PayPal, and bank transfers for enterprise accounts.' },
              { q: 'Is there a student discount?', a: 'Yes, students can get 50% off Premium with a valid .edu email address.' },
            ].map((faq, i) => (
              <div key={i} className="border-b border-xnn-bg pb-4 last:border-0">
                <h4 className="font-semibold mb-2">{faq.q}</h4>
                <p className="text-xnn-muted text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// About Page
function AboutPage() {
  return (
    <div className="min-h-screen pt-20 bg-xnn-bg">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="xnn-headline mb-8">About XNN</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="xnn-body text-lg leading-relaxed mb-6">
            Xana National News (XNN) is a premier global media organization committed to delivering 
            accurate, timely, and comprehensive news coverage to audiences worldwide. Founded on the 
            principles of journalistic integrity and editorial excellence, XNN has established itself 
            as a trusted source of information in an increasingly complex world.
          </p>

          <h2 className="font-serif font-bold text-2xl mb-4 mt-8">Our Mission</h2>
          <p className="xnn-body leading-relaxed mb-6">
            To inform, educate, and empower our audience with news coverage that matters. We believe 
            in the fundamental importance of a free press in maintaining democratic societies and 
            fostering informed citizenship.
          </p>

          <h2 className="font-serif font-bold text-2xl mb-4 mt-8">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {[
              { title: 'Accuracy', desc: 'We verify every fact before publication' },
              { title: 'Independence', desc: 'Our reporting is free from external influence' },
              { title: 'Fairness', desc: 'We present multiple perspectives on every story' },
              { title: 'Transparency', desc: 'We correct errors promptly and openly' },
            ].map((value, i) => (
              <div key={i} className="p-4 bg-white rounded-lg border border-[rgba(11,12,16,0.08)]">
                <h4 className="font-serif font-bold text-lg mb-1">{value.title}</h4>
                <p className="text-xnn-muted text-sm">{value.desc}</p>
              </div>
            ))}
          </div>

          <h2 className="font-serif font-bold text-2xl mb-4 mt-8">Leadership</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
            {[
              { name: 'James Morrison', role: 'Editor-in-Chief', bio: '30 years in journalism' },
              { name: 'Elena Vasquez', role: 'Managing Director', bio: 'Former BBC executive' },
              { name: 'David Chen', role: 'Head of Digital', bio: 'Tech industry veteran' },
            ].map((leader, i) => (
              <div key={i} className="text-center p-6 bg-white rounded-lg border border-[rgba(11,12,16,0.08)]">
                <div className="w-20 h-20 rounded-full bg-xnn-bg mx-auto mb-4 flex items-center justify-center">
                  <User className="w-10 h-10 text-xnn-muted" />
                </div>
                <h4 className="font-serif font-bold">{leader.name}</h4>
                <p className="text-xnn-red text-sm font-semibold">{leader.role}</p>
                <p className="text-xnn-muted text-sm mt-1">{leader.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Contact Page
function ContactPage() {
  return (
    <div className="min-h-screen pt-20 bg-xnn-bg">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="xnn-headline mb-8">Contact Us</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="font-serif font-bold text-xl mb-4">Get in Touch</h2>
            <p className="xnn-body text-xnn-muted mb-6">
              Have a question, comment, or news tip? We'd love to hear from you. 
              Fill out the form and our team will get back to you as soon as possible.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-xnn-red" />
                <span>contact@xnn.com</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-xnn-red" />
                <span>1 News Plaza, New York, NY 10001</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-xnn-red" />
                <span>+1 (212) 555-0100</span>
              </div>
            </div>
          </div>

          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Name</label>
              <input type="text" className="w-full px-4 py-3 rounded-lg border border-[rgba(11,12,16,0.15)] focus:border-xnn-red focus:ring-2 focus:ring-xnn-red/20 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input type="email" className="w-full px-4 py-3 rounded-lg border border-[rgba(11,12,16,0.15)] focus:border-xnn-red focus:ring-2 focus:ring-xnn-red/20 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Subject</label>
              <select className="w-full px-4 py-3 rounded-lg border border-[rgba(11,12,16,0.15)] focus:border-xnn-red focus:ring-2 focus:ring-xnn-red/20 outline-none">
                <option>General Inquiry</option>
                <option>News Tip</option>
                <option>Technical Support</option>
                <option>Advertising</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Message</label>
              <textarea rows={4} className="w-full px-4 py-3 rounded-lg border border-[rgba(11,12,16,0.15)] focus:border-xnn-red focus:ring-2 focus:ring-xnn-red/20 outline-none"></textarea>
            </div>
            <button type="submit" className="xnn-btn-primary w-full">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

// Privacy Policy Page
function PrivacyPage() {
  return (
    <div className="min-h-screen pt-20 bg-xnn-bg">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="xnn-headline mb-8">Privacy Policy</h1>
        <p className="text-xnn-muted mb-8">Last updated: February 26, 2026</p>
        
        <div className="prose prose-lg max-w-none">
          <p className="xnn-body leading-relaxed mb-6">
            Xana National News ("XNN," "we," "us," or "our") is committed to protecting your privacy. 
            This Privacy Policy explains how we collect, use, disclose, and safeguard your information 
            when you visit our website or use our services.
          </p>

          <h2 className="font-serif font-bold text-2xl mb-4 mt-8">Information We Collect</h2>
          <p className="xnn-body leading-relaxed mb-6">
            We collect information that you provide directly to us, such as when you create an account, 
            subscribe to our newsletter, or contact us. This may include your name, email address, 
            postal address, phone number, and payment information.
          </p>

          <h2 className="font-serif font-bold text-2xl mb-4 mt-8">How We Use Your Information</h2>
          <ul className="list-disc pl-6 space-y-2 mb-6">
            <li>To provide and maintain our services</li>
            <li>To process your subscriptions and payments</li>
            <li>To send you newsletters and updates</li>
            <li>To respond to your inquiries and provide customer support</li>
            <li>To improve our website and services</li>
            <li>To comply with legal obligations</li>
          </ul>

          <h2 className="font-serif font-bold text-2xl mb-4 mt-8">Cookies and Tracking</h2>
          <p className="xnn-body leading-relaxed mb-6">
            We use cookies and similar tracking technologies to track activity on our website and 
            hold certain information. You can instruct your browser to refuse all cookies or to 
            indicate when a cookie is being sent.
          </p>

          <h2 className="font-serif font-bold text-2xl mb-4 mt-8">Data Security</h2>
          <p className="xnn-body leading-relaxed mb-6">
            We implement appropriate technical and organizational measures to protect your personal 
            data against unauthorized or unlawful processing, accidental loss, destruction, or damage.
          </p>

          <h2 className="font-serif font-bold text-2xl mb-4 mt-8">Your Rights</h2>
          <p className="xnn-body leading-relaxed mb-6">
            Depending on your location, you may have certain rights regarding your personal information, 
            including the right to access, correct, delete, or restrict processing of your data.
          </p>

          <h2 className="font-serif font-bold text-2xl mb-4 mt-8">Contact Us</h2>
          <p className="xnn-body leading-relaxed mb-6">
            If you have any questions about this Privacy Policy, please contact us at privacy@xnn.com 
            or through our Contact page.
          </p>
        </div>
      </div>
    </div>
  );
}

// Terms of Use Page
function TermsPage() {
  return (
    <div className="min-h-screen pt-20 bg-xnn-bg">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="xnn-headline mb-8">Terms of Use</h1>
        <p className="text-xnn-muted mb-8">Last updated: February 26, 2026</p>
        
        <div className="prose prose-lg max-w-none">
          <p className="xnn-body leading-relaxed mb-6">
            Welcome to Xana National News ("XNN"). By accessing or using our website, mobile applications, 
            or any other services we provide (collectively, the "Services"), you agree to be bound by these 
            Terms of Use.
          </p>

          <h2 className="font-serif font-bold text-2xl mb-4 mt-8">Use of Services</h2>
          <p className="xnn-body leading-relaxed mb-6">
            You may use our Services only for lawful purposes and in accordance with these Terms. 
            You agree not to use our Services in any way that could damage, disable, overburden, 
            or impair our servers or networks.
          </p>

          <h2 className="font-serif font-bold text-2xl mb-4 mt-8">Intellectual Property</h2>
          <p className="xnn-body leading-relaxed mb-6">
            All content published on XNN, including articles, images, videos, and graphics, is protected 
            by copyright and other intellectual property laws. You may not reproduce, distribute, modify, 
            or create derivative works without our prior written consent.
          </p>

          <h2 className="font-serif font-bold text-2xl mb-4 mt-8">User Content</h2>
          <p className="xnn-body leading-relaxed mb-6">
            By submitting any content to XNN, including comments or feedback, you grant us a non-exclusive, 
            royalty-free, perpetual, and worldwide license to use, modify, and display such content.
          </p>

          <h2 className="font-serif font-bold text-2xl mb-4 mt-8">Disclaimer</h2>
          <p className="xnn-body leading-relaxed mb-6">
            Our Services are provided "as is" without warranties of any kind, either express or implied. 
            We do not guarantee the accuracy, completeness, or timeliness of any content.
          </p>

          <h2 className="font-serif font-bold text-2xl mb-4 mt-8">Limitation of Liability</h2>
          <p className="xnn-body leading-relaxed mb-6">
            To the fullest extent permitted by law, XNN shall not be liable for any indirect, incidental, 
            special, consequential, or punitive damages arising out of or relating to your use of our Services.
          </p>

          <h2 className="font-serif font-bold text-2xl mb-4 mt-8">Governing Law</h2>
          <p className="xnn-body leading-relaxed mb-6">
            These Terms shall be governed by and construed in accordance with the laws of the State of New York, 
            without regard to its conflict of law provisions.
          </p>
        </div>
      </div>
    </div>
  );
}

// FAQ Page
function FAQPage() {
  const faqs = [
    { q: 'How do I subscribe to XNN?', a: 'Visit our Subscribe page and choose the plan that best fits your needs. You can start with a free trial of our Premium plan.' },
    { q: 'Can I access XNN content offline?', a: 'Premium subscribers can download articles and podcasts for offline access through our mobile app.' },
    { q: 'How do I cancel my subscription?', a: 'You can cancel anytime from your Account Settings. Your access will continue until the end of your billing period.' },
    { q: 'Is there a student discount?', a: 'Yes, students with a valid .edu email address can get 50% off our Premium subscription.' },
    { q: 'How do I submit a news tip?', a: 'Use our Contact page and select "News Tip" as the subject. Our editorial team reviews all submissions.' },
    { q: 'Can I share XNN articles?', a: 'Basic subscribers can share up to 5 articles per month. Premium subscribers have unlimited sharing.' },
    { q: 'How do I update my email preferences?', a: 'Go to Account Settings > Notifications to customize your email alerts and newsletter subscriptions.' },
    { q: 'What devices support the XNN app?', a: 'Our app is available for iOS 14+, Android 8+, and through web browsers on desktop and mobile.' },
    { q: 'How do I report a technical issue?', a: 'Contact our support team through the Contact page or email support@xnn.com.' },
    { q: 'Does XNN have a corrections policy?', a: 'Yes, we correct errors promptly and transparently. See our Ethics page for more details.' },
    { q: 'Can I advertise on XNN?', a: 'Yes, visit our Advertise page or contact our sales team at advertising@xnn.com.' },
    { q: 'How is my personal data protected?', a: 'We use industry-standard encryption and security measures. See our Privacy Policy for complete details.' },
    { q: 'Does XNN offer API access?', a: 'Enterprise customers can access our API for custom integrations. Contact sales for more information.' },
    { q: 'How do I apply for a job at XNN?', a: 'Visit our Careers page to see open positions and submit your application.' },
    { q: 'Can I republish XNN content?', a: 'Republication requires a license. Contact licensing@xnn.com for syndication options.' },
  ];

  return (
    <div className="min-h-screen pt-20 bg-xnn-bg">
      <div className="max-w-3xl mx-auto px-6 py-16">
        <h1 className="xnn-headline mb-8">Frequently Asked Questions</h1>
        
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-lg border border-[rgba(11,12,16,0.08)] overflow-hidden">
              <details className="group">
                <summary className="flex items-center justify-between p-4 cursor-pointer hover:bg-xnn-bg transition-colors">
                  <span className="font-semibold pr-4">{faq.q}</span>
                  <ChevronRight className="w-5 h-5 flex-shrink-0 transition-transform group-open:rotate-90" />
                </summary>
                <div className="px-4 pb-4 text-xnn-muted">
                  {faq.a}
                </div>
              </details>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Error Pages
function NotFoundPage() {
  return (
    <div className="min-h-screen pt-20 bg-xnn-bg flex items-center justify-center">
      <div className="text-center px-6">
        <div className="w-24 h-24 bg-xnn-red/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <AlertTriangle className="w-12 h-12 text-xnn-red" />
        </div>
        <h1 className="xnn-headline-2 mb-4">404 - Page Not Found</h1>
        <p className="xnn-body text-xnn-muted mb-8 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/" className="xnn-btn-primary">
          Return to Homepage
        </Link>
      </div>
    </div>
  );
}

// World News Page
function WorldPage() {
  const articles = [
    { image: '/summit_handshake.jpg', title: 'Inside the summit: what leaders agreed to', category: 'World', time: '9 min' },
    { image: '/europe_parliament.jpg', title: 'European Union announces new climate targets', category: 'Europe', time: '6 min' },
    { image: '/mea_diplomacy.jpg', title: 'Middle East peace talks resume', category: 'Middle East', time: '8 min' },
    { image: '/asia_street.jpg', title: 'Asia-Pacific trade agreement signed', category: 'Asia', time: '5 min' },
  ];

  return (
    <div className="min-h-screen pt-20 bg-xnn-bg">
      <div className="px-6 lg:px-12 py-12">
        <div className="mb-12">
          <span className="xnn-label mb-3 block">Coverage</span>
          <h1 className="xnn-headline">World News</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article, i) => (
            <Link key={i} to={`/article/${article.title.toLowerCase().replace(/\s+/g, '-')}`} className="xnn-card overflow-hidden group">
              <div className="h-48 overflow-hidden">
                <img src={article.image} alt={article.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="p-5">
                <span className="xnn-badge-category mb-2 inline-block text-[10px]">{article.category}</span>
                <h3 className="font-serif font-bold text-lg mb-2 group-hover:text-xnn-red transition-colors">{article.title}</h3>
                <div className="flex items-center gap-2 text-xnn-muted text-sm">
                  <Clock className="w-4 h-4" />
                  {article.time}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

// Business Page
function BusinessPage() {
  return (
    <div className="min-h-screen pt-20 bg-xnn-bg">
      <div className="px-6 lg:px-12 py-12">
        <div className="mb-12">
          <span className="xnn-label mb-3 block">Coverage</span>
          <h1 className="xnn-headline">Business</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Link to="/article/global-markets" className="xnn-card overflow-hidden group row-span-2">
            <div className="h-64 lg:h-80 overflow-hidden">
              <img src="/hero_skyline.jpg" alt="Global markets" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="p-6">
              <span className="xnn-badge-category mb-3 inline-block">Markets</span>
              <h3 className="xnn-headline-3 mb-3 group-hover:text-xnn-red transition-colors">Global markets shift as new accords take hold</h3>
              <div className="flex items-center gap-2 text-xnn-muted text-sm">
                <Clock className="w-4 h-4" />
                12 min
              </div>
            </div>
          </Link>

          <Link to="/article/supply-chain" className="xnn-card overflow-hidden group flex flex-col sm:flex-row">
            <div className="sm:w-2/5 h-48 sm:h-auto overflow-hidden">
              <img src="/supply_chain_port.jpg" alt="Supply chain" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="p-5 flex-1 flex flex-col justify-center">
              <span className="xnn-badge-category mb-2 inline-block text-[10px]">Logistics</span>
              <h3 className="font-serif font-bold text-lg mb-2 group-hover:text-xnn-red transition-colors">Supply chain scrutiny intensifies</h3>
              <div className="flex items-center gap-2 text-xnn-muted text-sm">
                <Clock className="w-4 h-4" />
                7 min
              </div>
            </div>
          </Link>

          <Link to="/article/energy-transition" className="xnn-card overflow-hidden group flex flex-col sm:flex-row">
            <div className="sm:w-2/5 h-48 sm:h-auto overflow-hidden">
              <img src="/energy_wind.jpg" alt="Energy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="p-5 flex-1 flex flex-col justify-center">
              <span className="xnn-badge-category mb-2 inline-block text-[10px]">Energy</span>
              <h3 className="font-serif font-bold text-lg mb-2 group-hover:text-xnn-red transition-colors">Energy transition realities</h3>
              <div className="flex items-center gap-2 text-xnn-muted text-sm">
                <Clock className="w-4 h-4" />
                8 min
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}

// Tech Page
function TechPage() {
  return (
    <div className="min-h-screen pt-20 bg-xnn-bg">
      <div className="px-6 lg:px-12 py-12">
        <div className="mb-12">
          <span className="xnn-label mb-3 block">Coverage</span>
          <h1 className="xnn-headline">Technology</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link to="/article/tech-regulation" className="xnn-card overflow-hidden group">
            <div className="h-48 overflow-hidden">
              <img src="/tech_hearing.jpg" alt="Tech regulation" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="p-5">
              <span className="xnn-badge-category mb-2 inline-block text-[10px]">Policy</span>
              <h3 className="font-serif font-bold text-lg mb-2 group-hover:text-xnn-red transition-colors">Tech regulation enters new phase</h3>
              <div className="flex items-center gap-2 text-xnn-muted text-sm">
                <Clock className="w-4 h-4" />
                4 min
              </div>
            </div>
          </Link>

          <Link to="/article/security-privacy" className="xnn-card overflow-hidden group">
            <div className="h-48 overflow-hidden">
              <img src="/security_datacenter.jpg" alt="Security" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="p-5">
              <span className="xnn-badge-category mb-2 inline-block text-[10px]">Security</span>
              <h3 className="font-serif font-bold text-lg mb-2 group-hover:text-xnn-red transition-colors">Security and privacy in the digital age</h3>
              <div className="flex items-center gap-2 text-xnn-muted text-sm">
                <Clock className="w-4 h-4" />
                5 min
              </div>
            </div>
          </Link>

          <Link to="/article/healthcare-innovation" className="xnn-card overflow-hidden group">
            <div className="h-48 overflow-hidden">
              <img src="/healthcare_clinic.jpg" alt="Healthcare" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="p-5">
              <span className="xnn-badge-category mb-2 inline-block text-[10px]">Health Tech</span>
              <h3 className="font-serif font-bold text-lg mb-2 group-hover:text-xnn-red transition-colors">Healthcare innovation roundup</h3>
              <div className="flex items-center gap-2 text-xnn-muted text-sm">
                <Clock className="w-4 h-4" />
                6 min
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}

// Careers Page
function CareersPage() {
  const jobs = [
    { title: 'Senior Political Correspondent', location: 'Washington, DC', type: 'Full-time' },
    { title: 'Data Journalist', location: 'New York, NY', type: 'Full-time' },
    { title: 'Foreign Bureau Chief - Asia', location: 'Tokyo, Japan', type: 'Full-time' },
    { title: 'Video Producer', location: 'London, UK', type: 'Full-time' },
    { title: 'Software Engineer', location: 'Remote', type: 'Full-time' },
    { title: 'Social Media Editor', location: 'New York, NY', type: 'Full-time' },
  ];

  return (
    <div className="min-h-screen pt-20 bg-xnn-bg">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="xnn-headline mb-4">Careers at XNN</h1>
        <p className="xnn-body text-xnn-muted mb-12 max-w-xl">
          Join our team of award-winning journalists and industry professionals. 
          Help us tell the stories that matter.
        </p>

        <div className="space-y-4">
          {jobs.map((job, i) => (
            <div key={i} className="xnn-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-serif font-bold text-lg mb-1">{job.title}</h3>
                <div className="flex items-center gap-4 text-sm text-xnn-muted">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" /> {job.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Briefcase className="w-4 h-4" /> {job.type}
                  </span>
                </div>
              </div>
              <button className="xnn-btn-secondary text-sm">
                Apply Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Admin Dashboard
function AdminPage() {
  return (
    <div className="min-h-screen pt-20 bg-xnn-dark">
      <div className="px-6 lg:px-12 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-serif font-bold text-white">Admin Dashboard</h1>
            <p className="text-white/50">Manage content, users, and system settings</p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-xnn-red/20 border border-xnn-red/30 rounded-lg">
            <Shield className="w-4 h-4 text-xnn-red" />
            <span className="text-xnn-red text-sm font-semibold">ADMIN ACCESS</span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Articles', value: '12,847', change: '+156 this week' },
            { label: 'Active Users', value: '2.4M', change: '+12% vs last month' },
            { label: 'Page Views', value: '8.2M', change: '+8% vs yesterday' },
            { label: 'Subscribers', value: '485K', change: '+2,340 this week' },
          ].map((stat, i) => (
            <div key={i} className="bg-white/5 rounded-[10px] p-4 border border-white/10">
              <p className="text-white/50 text-sm mb-1">{stat.label}</p>
              <p className="text-2xl font-bold text-white mb-1">{stat.value}</p>
              <p className="text-green-400 text-xs">{stat.change}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Article Management */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white/5 rounded-[10px] p-6 border border-white/10">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-serif font-bold text-white text-lg">Article Queue</h3>
                <button className="text-xnn-red text-sm hover:underline">View All</button>
              </div>
              <div className="space-y-3">
                {[
                  { title: 'Markets React to New Trade Data', status: 'pending', author: 'Sarah Mitchell' },
                  { title: 'Climate Summit: Day 3 Recap', status: 'review', author: 'James Wilson' },
                  { title: 'Tech Giants Report Earnings', status: 'published', author: 'Lisa Chen' },
                  { title: 'Regional Elections: Early Results', status: 'draft', author: 'Michael Brown' },
                ].map((article, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <div>
                      <p className="text-white font-medium">{article.title}</p>
                      <p className="text-white/50 text-sm">{article.author}</p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded ${
                      article.status === 'published' ? 'bg-green-500/20 text-green-500' :
                      article.status === 'review' ? 'bg-yellow-500/20 text-yellow-500' :
                      article.status === 'pending' ? 'bg-blue-500/20 text-blue-500' :
                      'bg-gray-500/20 text-gray-500'
                    }`}>{article.status.toUpperCase()}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Breaking Ticker Editor */}
            <div className="bg-white/5 rounded-[10px] p-6 border border-white/10">
              <h3 className="font-serif font-bold text-white text-lg mb-4">Breaking Ticker</h3>
              <div className="space-y-3">
                <input 
                  type="text" 
                  placeholder="Enter breaking news headline..."
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:border-xnn-red outline-none"
                />
                <div className="flex gap-3">
                  <button className="flex-1 py-2 bg-xnn-red text-white rounded-lg font-semibold hover:bg-xnn-red/90 transition-colors">
                    Add to Ticker
                  </button>
                  <button className="flex-1 py-2 bg-white/10 text-white rounded-lg font-semibold hover:bg-white/20 transition-colors">
                    Clear All
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-white/5 rounded-[10px] p-6 border border-white/10">
              <h4 className="font-serif font-bold text-white mb-4">Quick Actions</h4>
              <div className="space-y-2">
                {[
                  { label: 'New Article', icon: Edit3 },
                  { label: 'Manage Users', icon: Users },
                  { label: 'Analytics', icon: BarChart3 },
                  { label: 'Settings', icon: Settings },
                ].map((action, i) => (
                  <button key={i} className="w-full flex items-center gap-3 p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors text-white text-left">
                    <action.icon className="w-5 h-5 text-xnn-red" />
                    {action.label}
                  </button>
                ))}
              </div>
            </div>

            {/* System Status */}
            <div className="bg-white/5 rounded-[10px] p-6 border border-white/10">
              <h4 className="font-serif font-bold text-white mb-4">System Status</h4>
              <div className="space-y-3">
                {[
                  { service: 'Website', status: 'operational' },
                  { service: 'API', status: 'operational' },
                  { service: 'CDN', status: 'operational' },
                  { service: 'Database', status: 'operational' },
                ].map((service, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <span className="text-white/70">{service.service}</span>
                    <span className="flex items-center gap-1 text-green-400 text-sm">
                      <CheckCircle className="w-4 h-4" /> {service.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Additional icon components
function Volume2(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
    </svg>
  );
}

function Maximize(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 3H5a2 2 0 0 0-2 2v3" />
      <path d="M21 8V5a2 2 0 0 0-2-2h-3" />
      <path d="M3 16v3a2 2 0 0 0 2 2h3" />
      <path d="M16 21h3a2 2 0 0 0 2-2v-3" />
    </svg>
  );
}

function Phone(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

// Main App Component
function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Navigation />
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/article/:slug" element={<ArticlePage />} />
          <Route path="/live" element={<LivePage />} />
          <Route path="/intel" element={<IntelPage />} />
          <Route path="/games" element={<GamesPage />} />
          <Route path="/subscribe" element={<SubscribePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/world" element={<WorldPage />} />
          <Route path="/business" element={<BusinessPage />} />
          <Route path="/tech" element={<TechPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <Footer />
        <div className="grain-overlay" />
      </div>
    </Router>
  );
}

export default App;
