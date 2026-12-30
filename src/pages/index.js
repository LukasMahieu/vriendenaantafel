import React, { useState, useEffect } from 'react';
import Layout from '../components/layout/Layout';
import Header from '../components/layout/Header';
import SEO from '../components/SEO';
import HeroBanner from '../components/HeroBanner';
import ActivityIconsSimple from '../components/ActivityIconsSimple';
import AboutSection from '../components/AboutSection';
import NewsSection from '../components/NewsSection';
import GiftCard from '../components/GiftCard';
import ContactSection from '../components/ContactSection';

// Structured data for Google (local business info). The address is the
// kitchen studio; the registered office (Schuttersvest 86) stays in the footer.
const businessStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Aan Tafel',
  alternateName: 'Vrienden aan Tafel',
  legalName: 'Line De Broeck',
  vatID: 'BE0793216708',
  url: 'https://www.komaantafel.be/',
  image: 'https://www.komaantafel.be/images/og-image.jpg',
  logo: 'https://www.komaantafel.be/images/og-image.jpg',
  description:
    'Lokaal en seizoensgebonden koken met veel groenten: kok aan huis, dineren en kookworkshops in het kookatelier, en catering op maat in Mechelen.',
  email: 'komaantafel@outlook.be',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Leermarkt 24',
    postalCode: '2800',
    addressLocality: 'Mechelen',
    addressCountry: 'BE',
  },
  areaServed: 'Mechelen',
  sameAs: ['https://www.instagram.com/kom.aan.tafel/'],
};

export default function Index({ location }) {
  const [showHeader, setShowHeader] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Use requestAnimationFrame to smooth out the transition
        requestAnimationFrame(() => {
          // Show header when activities come into view, hide when hero is back in view
          if (entry.target.id === 'activities' && entry.isIntersecting) {
            setShowHeader(true);
          } else if (entry.target.id === 'hero' && entry.isIntersecting) {
            setShowHeader(false);
          }
        });
      },
      {
        threshold: 0.3, // Lower threshold for smoother experience
        rootMargin: '-10% 0px -10% 0px' // Trigger slightly before/after
      }
    );

    const activitiesElement = document.getElementById('activities');
    const heroElement = document.getElementById('hero');

    if (activitiesElement) {
      observer.observe(activitiesElement);
    }
    if (heroElement) {
      observer.observe(heroElement);
    }

    return () => {
      if (activitiesElement) {
        observer.unobserve(activitiesElement);
      }
      if (heroElement) {
        observer.unobserve(heroElement);
      }
    };
  }, []);

  return (
    <Layout isHomePage={true}>
      <SEO
        pathname={location.pathname}
        title="Aan Tafel - Kok aan huis, kookworkshops en catering in Mechelen"
        structuredData={businessStructuredData}
        description="Ontdek onze culinaire diensten: kok aan huis, dineren in ons kookatelier, workshops en catering op maat. Lokaal en seizoensgebonden koken in Mechelen."
        keywords="aan tafel, kok aan huis, kookatelier, kookworkshops, catering, Mechelen, lokaal koken, seizoensgebonden, groenten"
      />

      {/* Hero Banner Section */}
      <div id="hero">
        <HeroBanner />
      </div>

      {/* Header Navigation - appears when activities are in view */}
      <div className={`sticky top-0 z-50 transform transition-all duration-300 ease-out ${
        showHeader ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
      }`}>
        <Header />
      </div>

      {/* Activity Icons Section */}
      <div id="activities">
        <ActivityIconsSimple />
      </div>

      {/* About Section */}
      <AboutSection />

      {/* News Section */}
      <NewsSection />

      {/* Cadeaubon */}
      <div className="bg-white py-20">
        <div className="container mx-auto px-4">
          <GiftCard title="Geef Aan Tafel cadeau" />
        </div>
      </div>

      {/* Contact Section */}
      <ContactSection />
    </Layout>
  );
};