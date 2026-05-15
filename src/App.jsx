import React, { useState, useEffect } from 'react';
import { Menu, X, MapPin, Phone, MessageCircle } from 'lucide-react';

const ShreeEventsWebsite = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [activeGalleryFilter, setActiveGalleryFilter] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);
  const [visibleElements, setVisibleElements] = useState({});
  const [counters, setCounters] = useState({ events: 0, clients: 0, years: 0 });
  const [navbarSolid, setNavbarSolid] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      setNavbarSolid(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Animated counters
  useEffect(() => {
    const interval = setInterval(() => {
      setCounters(prev => ({
        events: Math.min(prev.events + 8, 250),
        clients: Math.min(prev.clients + 4, 100),
        years: Math.min(prev.years + 0.2, 5)
      }));
    }, 30);
    return () => clearInterval(interval);
  }, []);

  // Image data - using placeholder structure that you'll replace with actual images
  const galleryImages = [
    { id: 1, category: 'weddings', title: 'Wedding Reception', image: '/gallery-wedding-01.jpg' },
    { id: 2, category: 'haldi', title: 'Haldi Ceremony', image: '/gallery-haldi-01.jpg' },
    { id: 3, category: 'weddings', title: 'Grand Wedding Setup', image: '/gallery-wedding-02.jpg' },
    { id: 4, category: 'stage', title: 'Stage Decoration', image: '/gallery-stage-01.jpg' },
    { id: 5, category: 'floral', title: 'Floral Styling', image: '/gallery-floral-01.jpg' },
    { id: 6, category: 'receptions', title: 'Reception Decor', image: '/gallery-reception-01.jpg' },
    { id: 7, category: 'weddings', title: 'Wedding Elegance', image: '/gallery-wedding-03.jpg' },
    { id: 8, category: 'haldi', title: 'Mehendi Setup', image: '/gallery-haldi-02.jpg' },
    { id: 9, category: 'corporate', title: 'Corporate Event', image: '/gallery-corporate-01.jpg' },
    { id: 10, category: 'stage', title: 'Sangeet Night', image: '/gallery-stage-02.jpg' },
    { id: 11, category: 'floral', title: 'Floral Arch', image: '/gallery-floral-02.jpg' },
    { id: 12, category: 'receptions', title: 'Reception Elegance', image: '/gallery-reception-02.jpg' },
  ];

  const services = [
    { id: 1, name: 'Wedding Planning', description: 'Complete wedding management from concept to execution with seamless coordination and attention to every detail.', icon: '💍' },
    { id: 2, name: 'Haldi Decor', description: 'Vibrant, elegant haldi setups that celebrate tradition with modern aesthetics and custom floral arrangements.', icon: '✨' },
    { id: 3, name: 'Mehendi Events', description: 'Colorful and joyful mehendi celebrations with traditional themes and contemporary design elements.', icon: '🎨' },
    { id: 4, name: 'Sangeet Nights', description: 'Grand stage setups for sangeet performances with premium lighting and acoustics for unforgettable moments.', icon: '🎭' },
    { id: 5, name: 'Reception Decor', description: 'Sophisticated reception setups that blend elegance with comfort, creating memorable dining experiences.', icon: '✨' },
    { id: 6, name: 'Engagement Events', description: 'Intimate yet elegant engagement celebrations with personalized decor and premium styling.', icon: '💎' },
    { id: 7, name: 'Corporate Events', description: 'Professional event management for conferences, awards, and corporate celebrations with premium execution.', icon: '🏢' },
    { id: 8, name: 'Floral Styling', description: 'Artistic floral arrangements and premium styling that transforms any venue into a visual masterpiece.', icon: '🌸' },
  ];

  const testimonials = [
    {
      id: 1,
      name: 'Bhuvana',
      event: 'Wedding & Reception',
      review: 'I highly recommend Shree Events and Decor. Their passion truly reflects in every detail of their work. The team is highly dedicated, professional, and ensures everything is executed neatly and beautifully.',
      rating: 5,
    },
    {
      id: 2,
      name: 'Deepika Acharya',
      event: 'Housewarming Ceremony',
      review: 'We had an amazing experience with the flower decoration. The team did a fantastic job—everything looked elegant, vibrant, and perfectly arranged. Highly recommend their services!',
      rating: 5,
    },
    {
      id: 3,
      name: 'Rutiventi Narasimha Rao',
      event: 'Wedding & Haldi',
      review: 'The décor was vibrant, elegant, and beautifully arranged. The wedding hall and mandap were the highlight. The team was punctual, respectful, and very nice to work with.',
      rating: 5,
    },
  ];

  const whyChooseUs = [
    { title: 'Artistic Creativity', description: 'Unique designs that reflect your vision and personality' },
    { title: 'Personalized Designs', description: 'Tailored concepts for every event and celebration' },
    { title: 'Elegant Execution', description: 'Flawless implementation with premium quality materials' },
    { title: 'Professional Team', description: '5+ years of expertise in luxury event management' },
    { title: 'Trend-Focused', description: 'Modern concepts blended with traditional aesthetics' },
    { title: 'Premium Quality', description: 'Only the finest decorations and styling materials' },
  ];

  const filteredGallery = activeGalleryFilter === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeGalleryFilter);

  return (
    <div className="min-h-screen bg-white overflow-hidden" style={{ fontFamily: "'Poppins', sans-serif" }}>
      {/* Sticky Navigation */}
      <nav 
        className={`fixed w-full top-0 z-50 transition-all duration-300 ${
          navbarSolid 
            ? 'bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-md' 
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2">
              <div className="text-2xl font-bold" style={{ color: '#8B6F47' }}>
                Shree Events
              </div>
              <div className="text-sm" style={{ color: '#D4A574' }}>& Decors</div>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              <a href="#home" className={`transition text-sm font-medium ${navbarSolid ? 'text-gray-700 hover:text-gray-900' : 'text-white hover:text-gray-100'}`}>Home</a>
              <a href="#about" className={`transition text-sm font-medium ${navbarSolid ? 'text-gray-700 hover:text-gray-900' : 'text-white hover:text-gray-100'}`}>About</a>
              <a href="#services" className={`transition text-sm font-medium ${navbarSolid ? 'text-gray-700 hover:text-gray-900' : 'text-white hover:text-gray-100'}`}>Services</a>
              <a href="#gallery" className={`transition text-sm font-medium ${navbarSolid ? 'text-gray-700 hover:text-gray-900' : 'text-white hover:text-gray-100'}`}>Gallery</a>
              <a href="#contact" className="px-6 py-2 rounded-full text-white transition" style={{ background: '#8B6F47' }}>
                Book Event
              </a>
            </div>

            <button 
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {isMenuOpen && (
            <div className="md:hidden pb-4 border-t border-gray-100 bg-white">
              <a href="#home" className="block py-2 text-gray-700 text-sm">Home</a>
              <a href="#about" className="block py-2 text-gray-700 text-sm">About</a>
              <a href="#services" className="block py-2 text-gray-700 text-sm">Services</a>
              <a href="#gallery" className="block py-2 text-gray-700 text-sm">Gallery</a>
              <a href="#contact" className="block mt-4 px-6 py-2 rounded-full text-white text-center" style={{ background: '#8B6F47' }}>
                Book Event
              </a>
            </div>
          )}
        </div>
      </nav>

      {/* Fixed Action Buttons - WhatsApp & Call */}
      <div className="fixed bottom-8 right-8 z-40 flex flex-col gap-4">
        {/* WhatsApp Button */}
        <a
          href="https://wa.me/919177000200?text=Hello%20Shree%20Events%2C%20I%20would%20like%20to%20inquire%20about%20your%20services"
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 rounded-full text-white shadow-lg transition-all hover:scale-110"
          style={{ background: '#25D366' }}
          title="Chat on WhatsApp"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004c-1.713 0-3.391.655-4.623 1.833-1.234 1.179-1.912 2.747-1.912 4.406 0 1.052.205 2.071.6 3.019l.089.161 1.394 3.114 3.643-1.423-.094-.06c.844.531 1.821.818 2.843.818 1.713 0 3.391-.655 4.623-1.833 1.234-1.179 1.912-2.747 1.912-4.406s-.678-3.227-1.912-4.406c-1.232-1.178-2.91-1.833-4.623-1.833z"/>
            <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 22c-5.523 0-10-4.477-10-10S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
          </svg>
        </a>

        {/* Call Button */}
        <a
          href="tel:088855 01600"
          className="p-4 rounded-full text-white shadow-lg transition-all hover:scale-110"
          style={{ background: '#8B6F47' }}
          title="Call Us"
        >
          <Phone size={24} />
        </a>
      </div>

      {/* HERO SECTION - Full Screen */}
      <section id="home" className="relative w-full h-screen flex items-center justify-center overflow-hidden">
        {/* Video/Image Background */}
        <div 
          className="absolute inset-0 w-full h-full"
          style={{
            backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url("/hero-bg.jpg")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed',
            transform: `translateY(${scrollY * 0.5}px)`,
          }}
        >
          <div className="absolute inset-0 bg-black/30"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 
            className="text-5xl md:text-7xl font-bold mb-6 leading-tight animate-fade-in-up"
            style={{
              opacity: 1 - scrollY / 500,
              transform: `translateY(${scrollY * 0.3}px)`
            }}
          >
            Crafting Moments That Whisper Beauty
          </h1>
          <p 
            className="text-xl md:text-2xl mb-12 text-gray-200 animate-fade-in-up"
            style={{
              opacity: 1 - scrollY / 500,
              transform: `translateY(${scrollY * 0.3}px)`,
              animationDelay: '0.2s'
            }}
          >
            Luxury Event Management & Decor in Hyderabad
          </p>
          <div className="flex gap-6 justify-center flex-wrap" style={{
            opacity: 1 - scrollY / 500,
            transform: `translateY(${scrollY * 0.3}px)`
          }}>
            <a
              href="#contact"
              className="px-8 py-3 rounded-full text-white font-bold transition-all hover:scale-110"
              style={{ background: '#8B6F47' }}
            >
              Book Your Event
            </a>
            <a
              href="#gallery"
              className="px-8 py-3 rounded-full border-2 text-white font-bold border-white hover:bg-white/20 transition"
            >
              View Gallery
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
          <div className="text-white text-center">
            <p className="text-sm mb-2">Scroll to explore</p>
            <svg className="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </section>

      {/* Event Counter Animation - Box Layout */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Events Created */}
            <div 
              className="p-8 rounded-lg border transition-all hover:shadow-lg hover:scale-105"
              style={{ 
                background: 'rgba(255, 255, 255, 0.7)',
                border: '1px solid rgba(139, 111, 71, 0.2)',
                backdropFilter: 'blur(10px)'
              }}
            >
              <div className="text-5xl font-bold mb-2" style={{ color: '#8B6F47' }}>
                {Math.floor(counters.events)}+
              </div>
              <p className="text-gray-700 font-semibold text-lg">Events Created</p>
              <p className="text-gray-600 text-sm mt-2">Premium celebrations curated with perfection</p>
            </div>

            {/* Happy Clients */}
            <div 
              className="p-8 rounded-lg border transition-all hover:shadow-lg hover:scale-105"
              style={{ 
                background: 'rgba(255, 255, 255, 0.7)',
                border: '1px solid rgba(139, 111, 71, 0.2)',
                backdropFilter: 'blur(10px)'
              }}
            >
              <div className="text-5xl font-bold mb-2" style={{ color: '#8B6F47' }}>
                {Math.floor(counters.clients)}+
              </div>
              <p className="text-gray-700 font-semibold text-lg">Happy Clients</p>
              <p className="text-gray-600 text-sm mt-2">Trusted by families across Hyderabad</p>
            </div>

            {/* Years Experience */}
            <div 
              className="p-8 rounded-lg border transition-all hover:shadow-lg hover:scale-105"
              style={{ 
                background: 'rgba(255, 255, 255, 0.7)',
                border: '1px solid rgba(139, 111, 71, 0.2)',
                backdropFilter: 'blur(10px)'
              }}
            >
              <div className="text-5xl font-bold mb-2" style={{ color: '#8B6F47' }}>
                {Math.floor(counters.years)}
              </div>
              <p className="text-gray-700 font-semibold text-lg">Years Experience</p>
              <p className="text-gray-600 text-sm mt-2">Expertise in luxury event management</p>
            </div>

            {/* Google Reviews */}
            <div 
              className="p-8 rounded-lg border transition-all hover:shadow-lg hover:scale-105"
              style={{ 
                background: 'rgba(255, 255, 255, 0.7)',
                border: '1px solid rgba(139, 111, 71, 0.2)',
                backdropFilter: 'blur(10px)'
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="text-4xl font-bold" style={{ color: '#8B6F47' }}>4.5</div>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5"
                      fill={i < 4 ? '#FFB800' : '#E0E0E0'}
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
              </div>
              <p className="text-gray-700 font-semibold text-lg">Google Reviews</p>
              <p className="text-gray-600 text-sm mt-2">Highly rated on Google by verified clients</p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div 
            className="rounded-lg overflow-hidden h-96 md:h-full shadow-2xl"
            style={{
              transform: `translateY(${Math.max(scrollY - 800, 0) * 0.1}px)`,
              transition: 'transform 0.3s ease-out'
            }}
          >
            <div
              className="w-full h-full bg-cover bg-center"
              style={{ backgroundImage: 'url("/about-main.jpg")' }}
              aria-label="Event overview"
            />
          </div>

          <div className="space-y-6" style={{
            opacity: Math.min((scrollY - 800) / 300, 1),
            transform: `translateX(${Math.max(-50 + (scrollY - 800) / 20, -50)}px)`
          }}>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight" style={{ color: '#2C1810' }}>
              Crafting Moments That Last Forever
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed">
              With over 5 years in the event industry, Shree Events 'N' Decors has established itself as a premier luxury event management and decoration company in Hyderabad.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              We specialize in creating extraordinary celebrations that blend traditional elegance with contemporary aesthetics. Every event is a masterpiece—a story told through design, decor, and unforgettable moments.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              Our passion is delivering excellence that exceeds expectations. Your dream celebration deserves nothing but perfection.
            </p>
          </div>
        </div>

        {/* Close-up image */}
        <div 
          className="mt-12 rounded-lg overflow-hidden h-80 shadow-2xl"
          style={{
            opacity: Math.min((scrollY - 1200) / 300, 1),
            transform: `scale(${0.9 + Math.min((scrollY - 1200) / 3000, 0.1)})`
          }}
        >
            <div
              className="w-full h-full bg-cover bg-center"
              style={{ backgroundImage: 'url("/about-detail.jpg")' }}
              aria-label="Decor detail"
            />
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 sm:px-6 lg:px-8" style={{ background: '#FBF8F3' }}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16" style={{ color: '#2C1810' }}>
            Why Choose Shree Events
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'Artistic Creativity', description: 'Unique designs that reflect your vision and personality' },
              { title: 'Personalized Designs', description: 'Tailored concepts for every event and celebration' },
              { title: 'Elegant Execution', description: 'Flawless implementation with premium quality materials' },
              { title: 'Professional Team', description: '5+ years of expertise in luxury event management' },
              { title: 'Trend-Focused', description: 'Modern concepts blended with traditional aesthetics' },
              { title: 'Premium Quality', description: 'Only the finest decorations and styling materials' },
            ].map((item, idx) => (
              <div 
                key={idx}
                className="p-8 rounded-lg backdrop-blur-sm transition transform hover:scale-105"
                style={{ 
                  background: 'rgba(255, 255, 255, 0.7)',
                  border: '1px solid rgba(139, 111, 71, 0.1)'
                }}
              >
                <h3 className="text-xl font-bold mb-3" style={{ color: '#8B6F47' }}>
                  {item.title}
                </h3>
                <p className="text-gray-700">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section - Auto Scrolling Carousel with Controls */}
      <section id="services" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4" style={{ color: '#2C1810' }}>
            Our Premium Services
          </h2>
          <p className="text-center text-gray-600 mb-16 text-lg">
            Comprehensive event solutions tailored to your celebration
          </p>

          {/* Carousel with Controls */}
          <div className="relative group">
            {/* Left Arrow */}
            <button
              onClick={() => {
                const carousel = document.querySelector('.services-carousel');
                carousel.scrollBy({ left: -400, behavior: 'smooth' });
              }}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition -ml-6 opacity-0 group-hover:opacity-100"
              style={{ color: '#8B6F47' }}
            >
              ❮
            </button>

            {/* Right Arrow */}
            <button
              onClick={() => {
                const carousel = document.querySelector('.services-carousel');
                carousel.scrollBy({ left: 400, behavior: 'smooth' });
              }}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition -mr-6 opacity-0 group-hover:opacity-100"
              style={{ color: '#8B6F47' }}
            >
              ❯
            </button>

            {/* Carousel Container */}
            <div className="relative overflow-hidden">
              <style>{`
                @keyframes autoScroll {
                  0% { transform: translateX(0); }
                  100% { transform: translateX(calc(-100% - 24px)); }
                }
                .services-carousel {
                  scroll-behavior: smooth;
                }
                .services-carousel:hover .carousel-item {
                  animation-play-state: paused;
                }
              `}</style>

              <div className="services-carousel flex gap-6 overflow-x-auto pb-4 scroll-smooth" style={{ scrollBehavior: 'smooth' }}>
                {[...services, ...services].map((service, idx) => (
                  <div
                    key={idx}
                    className="carousel-item group p-8 rounded-2xl border transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 cursor-pointer backdrop-blur-md flex-shrink-0 w-96 relative overflow-hidden"
                    style={{
                      borderColor: '#D4A574',
                      background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(251, 248, 243, 0.9)), url("data:image/svg+xml,%3Csvg width=\'100\' height=\'100\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cdefs%3E%3Cpattern id=\'pattern\' x=\'0\' y=\'0\' width=\'100\' height=\'100\' patternUnits=\'userSpaceOnUse\'%3E%3Ccircle cx=\'50\' cy=\'50\' r=\'40\' fill=\'rgba(139,111,71,0.05)\'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width=\'100\' height=\'100\' fill=\'url(%23pattern)\'/%3E%3C/svg%3E")',
                      backgroundSize: '100px 100px',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'linear-gradient(135deg, #FBF8F3, #FFE5F0), url("data:image/svg+xml,%3Csvg width=\'100\' height=\'100\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cdefs%3E%3Cpattern id=\'pattern\' x=\'0\' y=\'0\' width=\'100\' height=\'100\' patternUnits=\'userSpaceOnUse\'%3E%3Ccircle cx=\'50\' cy=\'50\' r=\'40\' fill=\'rgba(139,111,71,0.05)\'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width=\'100\' height=\'100\' fill=\'url(%23pattern)\'/%3E%3C/svg%3E")';
                      e.currentTarget.style.borderColor = '#8B6F47';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(251, 248, 243, 0.9)), url("data:image/svg+xml,%3Csvg width=\'100\' height=\'100\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cdefs%3E%3Cpattern id=\'pattern\' x=\'0\' y=\'0\' width=\'100\' height=\'100\' patternUnits=\'userSpaceOnUse\'%3E%3Ccircle cx=\'50\' cy=\'50\' r=\'40\' fill=\'rgba(139,111,71,0.05)\'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width=\'100\' height=\'100\' fill=\'url(%23pattern)\'/%3E%3C/svg%3E")';
                      e.currentTarget.style.borderColor = '#D4A574';
                    }}
                  >
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition" style={{ background: 'radial-gradient(circle, rgba(139,111,71,0.1), transparent)' }}></div>
                    <div className="relative z-10">
                      <div className="text-5xl mb-6 group-hover:scale-125 transition-transform">{service.icon}</div>
                      <h3 className="text-lg font-bold mb-3" style={{ color: '#2C1810' }}>
                        {service.name}
                      </h3>
                      <p className="text-sm text-gray-700 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4" style={{ color: '#2C1810' }}>
          Our Portfolio
        </h2>
        <p className="text-center text-gray-600 mb-12 text-lg">
          Explore our finest creations and transformations
        </p>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {['all', 'weddings', 'haldi', 'receptions', 'stage', 'floral', 'corporate'].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveGalleryFilter(filter)}
              className={`px-6 py-2 rounded-full font-medium transition-all capitalize ${
                activeGalleryFilter === filter
                  ? 'text-white shadow-lg scale-105'
                  : 'text-gray-700 border border-gray-300 hover:border-gray-400'
              }`}
              style={{
                background: activeGalleryFilter === filter ? '#8B6F47' : 'transparent',
              }}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Masonry Gallery */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGallery.map((image, idx) => (
            <div
              key={image.id}
              className="group relative overflow-hidden rounded-xl cursor-pointer h-72 bg-gray-200 shadow-lg transition-all hover:shadow-2xl hover:scale-105"
              onClick={() => setSelectedImage(image)}
              style={{
                opacity: 0,
                animation: `slideUp 0.6s ease-out ${idx * 0.1}s forwards`
              }}
            >
              <style>{`
                @keyframes slideUp {
                  from {
                    opacity: 0;
                    transform: translateY(30px);
                  }
                  to {
                    opacity: 1;
                    transform: translateY(0);
                  }
                }
              `}</style>
              <img
                src={image.image}
                alt={image.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="text-white text-center">
                    <p className="text-lg font-bold">{image.title}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedImage && (
          <div 
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 cursor-pointer animate-fade-in"
            onClick={() => setSelectedImage(null)}
          >
            <style>{`
              @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
              }
              .animate-fade-in {
                animation: fadeIn 0.3s ease-out;
              }
            `}</style>
            <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
              <button
                className="absolute -top-10 right-0 text-white text-2xl hover:scale-110 transition"
                onClick={() => setSelectedImage(null)}
              >
                ✕
              </button>
              <div className="bg-gray-200 rounded-xl overflow-hidden h-96 md:h-[500px] flex items-center justify-center shadow-2xl">
                <p className="text-gray-600">{selectedImage.title}</p>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Testimonials - Auto Scrolling Carousel */}
      <section className="py-20 px-4 sm:px-6 lg:px-8" style={{ background: '#FBF8F3' }}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4" style={{ color: '#2C1810' }}>
            Loved by Our Clients
          </h2>
          <p className="text-center text-gray-600 mb-16 text-lg">
            Real stories from celebrations we've created
          </p>

          {/* Auto-scrolling testimonials carousel */}
          <div className="relative overflow-hidden">
            <style>{`
              @keyframes testimonialsScroll {
                0% { transform: translateX(0); }
                100% { transform: translateX(calc(-100% - 32px)); }
              }
              .testimonials-container {
                animation: testimonialsScroll 15s linear infinite;
              }
              .testimonials-container:hover {
                animation-play-state: paused;
              }
            `}</style>

            <div className="testimonials-container flex gap-8">
              {[...testimonials, ...testimonials].map((testimonial, idx) => (
                <div
                  key={idx}
                  className="p-8 rounded-lg bg-white border transition-transform hover:shadow-lg flex-shrink-0 w-96"
                  style={{ borderColor: '#D4A574' }}
                >
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} style={{ color: '#8B6F47' }}>★</span>
                    ))}
                  </div>
                  <p className="text-gray-700 mb-6 italic text-sm leading-relaxed">
                    "{testimonial.review}"
                  </p>
                  <div>
                    <p className="font-bold" style={{ color: '#2C1810' }}>
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-gray-600">
                      {testimonial.event}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section - Above Maps */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4" style={{ color: '#2C1810' }}>
            Let's Create Your Dream Celebration
          </h2>
          <p className="text-gray-700 text-lg mb-12">
            Ready to transform your vision into reality? Get in touch with our team to discuss your event.
          </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="https://wa.me/919177000200?text=Hello%20Shree%20Events%2C%20I%20would%20like%20to%20inquire%20about%20your%20services"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full text-white font-bold text-lg transition-all hover:scale-110"
              style={{ background: '#25D366' }}
            >
              💬 Chat on WhatsApp
            </a>
            <a
              href="tel:+918885501600"
              className="px-8 py-4 rounded-full text-white font-bold text-lg transition-all hover:scale-110"
              style={{ background: '#8B6F47' }}
            >
              ☎️ Call Us
            </a>
            <a
              href="https://www.instagram.com/shreeeventsanddecors/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full text-white font-bold text-lg transition-all hover:scale-110"
              style={{ background: '#8B6F47' }}
              title="Instagram"
            >
              📸 Instagram
            </a>
          </div>
        </div>
      </section>

      {/* FULL WIDTH MAPS SECTION - At Bottom */}
      <section className="w-full" style={{ background: '#FBF8F3' }}>
        <div className="max-w-full">
          <div className="py-12 px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-4" style={{ color: '#2C1810' }}>
              Visit Us
            </h2>
            <p className="text-center text-gray-600 mb-8 text-lg">
              Located in the heart of Hyderabad
            </p>
          </div>

          {/* Map Container - Full Width */}
          <div className="w-full h-96 border-t border-b border-gray-300">
            <iframe
              title="Shree Events Location"
              className="w-full h-full border-none"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.4372697841236!2d78.4735854!3d17.3850!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9b2d94729737%3A0x1b69a9082278258e!2sShree%20Events%20%26%20Decors!5e0!3m2!1sen!2sin!4v1234567890123"
              allowFullScreen=""
              aria-hidden="false"
              tabIndex="0"
            ></iframe>
          </div>

          {/* Address Info Below Map */}
          <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-12">
            <div className="flex items-start gap-4">
              <MapPin size={24} style={{ color: '#8B6F47', flexShrink: 0, marginTop: '4px' }} />
              <div>
                <p className="font-bold text-lg" style={{ color: '#2C1810' }}>Address</p>
                <p className="text-gray-700 text-base mb-4">
                  Plot no. 35, Chandrapuri Colony Rd, Nethaji Nagar, Ashok Manipuri, Kapra, Hyderabad, Secunderabad, Telangana 500103
                </p>
                <p className="text-gray-600 text-sm">
                  <strong>Hours:</strong> Mon-Wed 9 AM - 10:30 PM | Thu-Sat 9 AM - 10 PM | Sun 10 AM - 8 PM
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-gray-200" style={{ background: '#FBF8F3' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <p className="text-gray-700 font-bold mb-2">Shree Events 'N' Decors</p>
            <p className="text-gray-600 text-sm mb-4">
              Premium Event Management & Decoration Services
            </p>
            <p className="text-gray-500 text-xs">
              © 2024 Shree Events 'N' Decors. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ShreeEventsWebsite;