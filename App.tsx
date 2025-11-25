import React, { useMemo, useState } from 'react';
import { Menu, X, MapPin, Phone, Clock, Facebook, Star, ChefHat, Sandwich, Croissant } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { BAKERY_INFO, PRODUCTS, REVIEWS, BUSY_HOURS } from './constants';
import AIChat from './components/AIChat';

const logo = new URL('./src/logo.png', import.meta.url).href;
const heroImage = new URL('./src/5848337253799758864.jpg', import.meta.url).href;
const aboutImage = new URL('./src/5848337253799758854.jpg', import.meta.url).href;

const App: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const chartGradient = useMemo(
    () => ({
      strong: '#1e594d',
      soft: '#5e8f83',
      text: '#133e36',
    }),
    []
  );

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-2 border border-brand-200 shadow-md rounded text-sm text-brand-800">
          <p className="font-semibold">{`${label}`}</p>
          <p>{`Affluence: ${payload[0].value}%`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-brand-900 bg-brand-50">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-brand-100 shadow-sm">
        <div className="container mx-auto px-4 lg:px-8 h-20 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Secrets de Pains" className="w-12 h-12 object-contain drop-shadow-sm" />
            <div className="flex flex-col">
              <h1 className="text-2xl font-bold tracking-tight text-brand-800 uppercase">{BAKERY_INFO.name}</h1>
              <span className="text-xs text-brand-500 font-medium tracking-wider">Sète · Depuis toujours</span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 text-sm font-semibold uppercase tracking-wide text-brand-700">
            <a href="#home" className="hover:text-brand-500 transition">Accueil</a>
            <a href="#about" className="hover:text-brand-500 transition">À Propos</a>
            <a href="#products" className="hover:text-brand-500 transition">Nos Produits</a>
            <a href="#location" className="hover:text-brand-500 transition">Nous Trouver</a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-brand-800"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Ouvrir le menu"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-brand-100 absolute w-full">
            <div className="flex flex-col p-4 space-y-4 text-center font-medium">
              <a href="#home" onClick={() => setIsMobileMenuOpen(false)} className="text-brand-800">Accueil</a>
              <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="text-brand-800">À Propos</a>
              <a href="#products" onClick={() => setIsMobileMenuOpen(false)} className="text-brand-800">Nos Produits</a>
              <a href="#location" onClick={() => setIsMobileMenuOpen(false)} className="text-brand-800">Contact</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-[80vh] flex items-center justify-center text-center px-4 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Secrets de Pains" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-brand-900/70 via-brand-800/55 to-brand-600/45"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto text-white space-y-6">
          <div className="inline-flex items-center gap-3 bg-white/10 border border-white/20 px-4 py-2 rounded-full text-sm uppercase tracking-[0.3em]">
            <span>Secret de goût</span>
            <div className="h-1 w-12 bg-white/70 rounded-full"></div>
            <span>Proche des Halles</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold leading-tight drop-shadow-lg">
            Boulangerie, pâtisserie et snacking aux saveurs du Sud
          </h2>
          <p className="text-xl md:text-2xl font-light opacity-90">
            Pains de campagne, viennoiseries artisanales et formules déjeuner à deux pas des Halles de Sète.
          </p>
          <div className="pt-8 flex flex-col md:flex-row gap-4 justify-center">
            <a href="#products" className="bg-brand-500 hover:bg-brand-600 text-white px-8 py-3 rounded-full font-semibold transition shadow-lg">
              Découvrir nos produits
            </a>
            <a href="#location" className="bg-white hover:bg-gray-100 text-brand-800 px-8 py-3 rounded-full font-semibold transition shadow-lg">
              Nous trouver
            </a>
          </div>
        </div>
      </section>

      {/* Features / Intro */}
      <section id="about" className="py-20 bg-brand-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/2">
              <img 
                src={aboutImage} 
                alt="Équipe Secrets de Pains" 
                className="rounded-2xl shadow-xl w-full h-auto object-cover"
              />
            </div>
            <div className="w-full md:w-1/2 space-y-6">
              <span className="text-brand-500 font-bold tracking-widest uppercase text-sm">Notre Histoire</span>
              <h3 className="text-3xl font-bold text-brand-900">Un savoir-faire artisanal au cœur de Sète</h3>
              <p className="text-lg text-brand-700 leading-relaxed">
                Chez <strong>{BAKERY_INFO.name}</strong>, nous croyons que le bon pain se mérite. Située près des Halles centrales, notre équipe souriante et attentionnée vous accueille dès l'aube.
              </p>
              <ul className="space-y-4 mt-4">
                <li className="flex items-center gap-3 text-brand-800">
                  <ChefHat className="text-brand-500" />
                  <span>Pains spéciaux et traditionnels pétris chaque jour</span>
                </li>
                <li className="flex items-center gap-3 text-brand-800">
                  <Croissant className="text-brand-500" />
                  <span>Viennoiseries pur beurre et pâtisseries fines</span>
                </li>
                <li className="flex items-center gap-3 text-brand-800">
                  <Sandwich className="text-brand-500" />
                  <span>Snacking frais : tielles, sandwichs, salades</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section id="products" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-brand-900 mb-4">Nos Gourmandises</h3>
            <p className="text-brand-600 max-w-2xl mx-auto">Une offre diversifiée pour tous les moments de la journée, du petit-déjeuner au dîner.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRODUCTS.map((product) => (
              <div key={product.id} className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-brand-100 overflow-hidden">
                <div className="h-56 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-bold text-brand-500 uppercase tracking-wider">{product.category}</span>
                  </div>
                  <h4 className="text-xl font-bold text-brand-900 mb-2">{product.name}</h4>
                  <p className="text-brand-600 text-sm">{product.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-16 bg-brand-800 text-white">
        <div className="container mx-auto px-4">
          <h3 className="text-2xl font-bold text-center mb-12">Ce que disent nos clients</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.map((review) => (
              <div key={review.id} className="bg-brand-700/50 p-6 rounded-2xl backdrop-blur-sm">
                <div className="flex text-yellow-400 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill={i < Math.floor(review.rating) ? "currentColor" : "none"} strokeWidth={i < Math.floor(review.rating) ? 0 : 2} />
                  ))}
                </div>
                <p className="italic text-brand-100 mb-4">"{review.text}"</p>
                <div className="flex justify-between items-end text-sm text-brand-300">
                  <span className="font-semibold text-white">{review.author}</span>
                  <span>Source: {review.source}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <span className="inline-block bg-white text-brand-800 px-6 py-2 rounded-full font-bold text-sm shadow-lg">
              Note moyenne : 4.5/5
            </span>
          </div>
        </div>
      </section>

      {/* Location & Contact */}
      <section id="location" className="py-20 bg-brand-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Info Column */}
            <div className="space-y-8">
              <div>
                <h3 className="text-3xl font-bold text-brand-900 mb-6">Nous trouver</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <MapPin className="text-brand-500 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-brand-900">Adresse principale</p>
                      <p className="text-brand-700">{BAKERY_INFO.address}</p>
                      <p className="text-brand-500 text-sm mt-1">Autre accès : {BAKERY_INFO.altAddress}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Phone className="text-brand-500 flex-shrink-0" />
                    <p className="text-brand-700 font-semibold">{BAKERY_INFO.phone}</p>
                  </div>
                  <div className="flex items-start gap-4">
                    <Clock className="text-brand-500 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-brand-900">Horaires d'ouverture</p>
                      <p className="text-brand-700">{BAKERY_INFO.hours}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Busy Hours Chart */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-brand-100">
                <h4 className="text-lg font-bold text-brand-900 mb-4">Affluence moyenne</h4>
                <div className="h-48 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={BUSY_HOURS}>
                      <XAxis 
                        dataKey="time" 
                        tick={{fontSize: 10, fill: chartGradient.text}} 
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis hide />
                      <Tooltip content={<CustomTooltip />} cursor={{fill: 'transparent'}} />
                      <Bar dataKey="busyness" radius={[4, 4, 0, 0]}>
                        {BUSY_HOURS.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.busyness > 80 ? chartGradient.strong : chartGradient.soft} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Map Column */}
            <div className="h-[400px] lg:h-auto rounded-2xl overflow-hidden shadow-lg border border-brand-200 bg-white">
              <iframe 
                src={BAKERY_INFO.googleMapUrl}
                width="100%" 
                height="100%" 
                style={{border:0}} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Map Secrets de Pains"
              ></iframe>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-900 text-brand-100 pt-14 pb-10">
        <div className="container mx-auto px-4 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <img src={logo} alt="Secrets de Pains" className="w-11 h-11 object-contain" />
                <div>
                  <h4 className="text-2xl font-bold text-white">{BAKERY_INFO.name}</h4>
                  <p className="text-sm text-brand-200">Boulangerie artisanale à Sète</p>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-brand-200/90">
                Pains spéciaux, viennoiseries pur beurre et snacking frais préparés à deux pas des Halles centrales.
              </p>
            </div>

            <div className="space-y-3">
              <h5 className="text-white font-semibold uppercase tracking-wide text-sm">Coordonnées</h5>
              <div className="flex items-start gap-3">
                <MapPin className="text-brand-400 mt-1" size={18} />
                <div className="text-sm">
                  <p className="font-semibold text-white">Adresse principale</p>
                  <p>{BAKERY_INFO.address}</p>
                  <p className="text-brand-300">Accès : {BAKERY_INFO.altAddress}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="text-brand-400" size={18} />
                <span>{BAKERY_INFO.phone}</span>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <Clock className="text-brand-400 mt-1" size={18} />
                <span>{BAKERY_INFO.hours}</span>
              </div>
              <a 
                href={BAKERY_INFO.googleMapUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-brand-600 hover:bg-brand-500 px-4 py-2 rounded-full transition"
              >
                Ouvrir dans Google Maps
              </a>
            </div>

            <div className="space-y-3">
              <h5 className="text-white font-semibold uppercase tracking-wide text-sm">Découvrir</h5>
              <ul className="text-sm space-y-2">
                <li><a href="#home" className="hover:text-white transition">Accueil</a></li>
                <li><a href="#about" className="hover:text-white transition">Notre histoire</a></li>
                <li><a href="#products" className="hover:text-white transition">Nos produits</a></li>
                <li><a href="#location" className="hover:text-white transition">Nous trouver</a></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h5 className="text-white font-semibold uppercase tracking-wide text-sm">Suivez-nous</h5>
              <div className="flex gap-4">
                <a href="#" className="hover:text-white transition" aria-label="Facebook"><Facebook /></a>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-sm text-brand-200">
                <p className="font-semibold text-white mb-1">Tip fraîcheur</p>
                <p>Commandez vos tielles et pains spéciaux avant 11h pour être sûr d'en avoir.</p>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-brand-300">
            <span>&copy; {new Date().getFullYear()} Secrets de Pains. Tous droits réservés.</span>
            <span>Conçu pour l'amour du pain.</span>
          </div>
        </div>
      </footer>

      {/* AI Assistant Chat Bubble */}
      <AIChat />

    </div>
  );
}

export default App;
