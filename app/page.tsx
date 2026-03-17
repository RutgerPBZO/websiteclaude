"use client"
// Projectburo Zo! Website - Last updated: 17 maart 2026

import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Users, Lightbulb, Target, UserPlus, Zap, Home, Briefcase, Building2, Heart, Network, ArrowRight, Smile, TrendingUp, CheckCircle, Link2, Compass } from 'lucide-react';

type PageType = 'home' | 'werkwijze' | 'diensten' | 'team' | 'portfolio' | 'blog' | 'contact';
type TeamMemberType = 'heidi' | 'rutger' | 'loes' | null;

export default function ProjectburoZoWebsite() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [selectedTeamMember, setSelectedTeamMember] = useState<TeamMemberType>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slideshowImages = [
    { src: '/images/slideshow-1.jpg', alt: 'Heidi presenteert bij EnergieVitaal bijeenkomst', position: 'center' },
    { src: '/images/slideshow-2.jpg', alt: 'Heidi in gesprek met bewoners in Laageinde Tuindorp', position: 'center' },
    { src: '/images/slideshow-3.jpg', alt: 'Team Zo! met VV Ophemert sponsorshirt', position: 'top' },
    { src: '/images/slideshow-4.jpg', alt: 'Team Zo! wandelend in de wijk', position: 'center' },
  ];
  
  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slideshowImages.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slideshowImages.length) % slideshowImages.length);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const navigateTo = (page: PageType) => {
    setCurrentPage(page);
    setSelectedTeamMember(null);
    window.scrollTo(0, 0);
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    alert('Bedankt voor je bericht! We nemen zo snel mogelijk contact met je op.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };
 
  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Header */}
      <header className="sticky top-0 z-50" style={{ backgroundColor: '#FFCC00' }}>
        <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
          <img
            src="/images/logo-projectburo-zo.png"
            alt="Projectburo Zo!"
            className="h-14 w-auto cursor-pointer hover:opacity-80 transition"
            onClick={() => navigateTo('home')}
          />
          <nav className="hidden md:flex space-x-4 xl:space-x-6 text-base">
            <button onClick={() => navigateTo('home')} className="hover:opacity-70 transition" style={{ color: '#5A0E2A', fontWeight: currentPage === 'home' ? 'bold' : 'normal' }}>Home</button>
            <button onClick={() => navigateTo('werkwijze')} className="hover:opacity-70 transition" style={{ color: '#5A0E2A', fontWeight: currentPage === 'werkwijze' ? 'bold' : 'normal' }}>Hoe wij werken</button>
            <button onClick={() => navigateTo('diensten')} className="hover:opacity-70 transition" style={{ color: '#5A0E2A', fontWeight: currentPage === 'diensten' ? 'bold' : 'normal' }}>Diensten</button>
            <button onClick={() => navigateTo('team')} className="hover:opacity-70 transition" style={{ color: '#5A0E2A', fontWeight: currentPage === 'team' ? 'bold' : 'normal' }}>Ons team & ervaring</button>
            <button onClick={() => navigateTo('portfolio')} className="hover:opacity-70 transition" style={{ color: '#5A0E2A', fontWeight: currentPage === 'portfolio' ? 'bold' : 'normal' }}>Portfolio</button>
            <button onClick={() => navigateTo('blog')} className="hover:opacity-70 transition" style={{ color: '#5A0E2A', fontWeight: currentPage === 'blog' ? 'bold' : 'normal' }}>Blog</button>
            <button onClick={() => navigateTo('contact')} className="hover:opacity-70 transition" style={{ color: '#5A0E2A', fontWeight: currentPage === 'contact' ? 'bold' : 'normal' }}>Contact</button>
          </nav>
        </div>
      </header>
 
      {/* Page Content */}
      {currentPage === 'home' && (
        <>
          {/* Hero Section */}
          <section className="max-w-6xl mx-auto px-6 py-20">
            <div className="max-w-4xl">
              <h1 className="text-5xl md:text-6xl font-bold mb-4 leading-tight" style={{ color: '#5A0E2A' }}>
                Projectburo Zo!
              </h1>
              <p className="text-2xl mb-8 font-medium" style={{ color: '#B16D59' }}>
                Organiseren voor mens, organisatie én samenleving
              </p>
              <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                <p>
                  Complex maatschappelijk vraagstuk? Projectburo Zo! helpt verder. We duiken in de kern van het probleem en bedenken oplossingen die écht werken: voor de mensen om wie het gaat, voor de samenleving, en voor de organisatie die het vraagstuk aanpakt. We luisteren, verbinden en organiseren wat nodig is om het voor elkaar te krijgen.
                </p>
                <p>
                  Denk aan vraagstukken als energiearmoede, wijkverbetering of de verbinding tussen mensen en de arbeidsmarkt.
                </p>
                <p>
                  Dat doen we op eigen initiatief, of voor (semi)overheden, bewonersorganisaties en bedrijven die écht impact willen maken.
                </p>
                <p>
                  Onze aanpak? Nuchter, nieuwsgierig en praktisch. We brengen organisaties en mensen samen, doorbreken schotten en verbinden losse delen tot een samenhangend geheel.
                </p>
                <p>
                  We zetten mensen centraal: de mensen met wie we het doen, en de mensen voor wie we het doen. Want verandering begint bij mensen. Daarna volgen de plannen en systemen.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 mt-10">
                <button
                  onClick={() => navigateTo('portfolio')}
                  className="text-white px-8 py-3 rounded-lg font-medium transition hover:opacity-90"
                  style={{ backgroundColor: '#5A0E2A' }}
                >
                  Bekijk onze projecten
                </button>
                <button
                  onClick={() => navigateTo('contact')}
                  className="px-8 py-3 rounded-lg font-medium transition hover:text-white"
                  style={{
                    borderWidth: '2px',
                    borderColor: '#5A0E2A',
                    color: '#5A0E2A'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#5A0E2A';
                    e.currentTarget.style.color = 'white';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.color = '#5A0E2A';
                  }}
                >
                  Neem contact op
                </button>
              </div>
            </div>
          </section>
 
          {/* Team Photo Section */}
          <section className="max-w-7xl mx-auto px-6 pb-20">
            <div className="rounded-lg overflow-hidden shadow-xl">
              <img 
                src="/images/teamfoto.jpg" 
                alt="Het team van Projectburo Zo! - Rutger, Loes en Heidi lachend samen"
                className="w-full h-auto object-cover"
              />
            </div>
            <p className="text-center mt-4 text-gray-600 italic">
              Het team van Projectburo Zo!
            </p>
          </section>
 
          {/* Services Section */}
          <section className="bg-gray-50 py-20">
            <div className="max-w-7xl mx-auto px-6">
              <h2 className="text-4xl font-bold mb-12" style={{ color: '#5A0E2A' }}>Wat we voor je doen</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition">
                  <Users className="w-12 h-12 mb-4" style={{ color: '#B16D59' }} />
                  <h3 className="text-xl font-bold mb-3" style={{ color: '#5A0E2A' }}>Mensgericht projectmanagement</h3>
                  <p className="text-gray-600">Projecten organiseren die werken voor mensen én resultaat opleveren.</p>
                </div>
                <div className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition">
                  <Lightbulb className="w-12 h-12 mb-4" style={{ color: '#B16D59' }} />
                  <h3 className="text-xl font-bold mb-3" style={{ color: '#5A0E2A' }}>Organisatieontwikkeling</h3>
                  <p className="text-gray-600">Teams helpen groeien vanuit vertrouwen en verantwoordelijkheid.</p>
                </div>
                <div className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition">
                  <Target className="w-12 h-12 mb-4" style={{ color: '#B16D59' }} />
                  <h3 className="text-xl font-bold mb-3" style={{ color: '#5A0E2A' }}>Kwartier maken voor verandering</h3>
                  <p className="text-gray-600">Ruimte creëren waar beweging en verandering mogelijk worden.</p>
                </div>
                <div className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition">
                  <UserPlus className="w-12 h-12 mb-4" style={{ color: '#B16D59' }} />
                  <h3 className="text-xl font-bold mb-3" style={{ color: '#5A0E2A' }}>Tijdelijke versterking</h3>
                  <p className="text-gray-600">Interim ondersteuning die overzicht en rust brengt.</p>
                </div>
              </div>
              <div className="mt-8 text-center">
                <button
                  onClick={() => navigateTo('diensten')}
                  className="font-medium inline-flex items-center hover:opacity-80"
                  style={{ color: '#B16D59' }}
                >
                  Bekijk alle diensten →
                </button>
              </div>
            </div>
          </section>
 
          {/* Dit is Zo! - Slideshow */}
          <section className="py-20">
            <div className="max-w-6xl mx-auto px-6">
              <h2 className="text-4xl font-bold mb-12 text-center" style={{ color: '#5A0E2A' }}>Dit is Zo!</h2>
             
              <div className="relative mb-8 max-w-4xl mx-auto">
                <div className="h-96 bg-gray-200 rounded-lg overflow-hidden">
                  <img 
                    src={slideshowImages[currentSlide].src} 
                    alt={slideshowImages[currentSlide].alt}
                    className="w-full h-full object-contain"
                    style={{ objectPosition: slideshowImages[currentSlide].position }}
                  />
                </div>
               
                <button
                  onClick={prevSlide}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 rounded-full p-3 shadow-lg hover:bg-white transition"
                  aria-label="Vorige foto"
                >
                  <svg className="w-6 h-6" style={{ color: '#5A0E2A' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
               
                <button
                  onClick={nextSlide}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 rounded-full p-3 shadow-lg hover:bg-white transition"
                  aria-label="Volgende foto"
                >
                  <svg className="w-6 h-6" style={{ color: '#5A0E2A' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
             
              <div className="flex justify-center gap-2 mb-10">
                {slideshowImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-3 h-3 rounded-full transition ${index === currentSlide ? '' : 'bg-gray-300'}`}
                    style={index === currentSlide ? { backgroundColor: '#B16D59' } : {}}
                    aria-label={`Ga naar foto ${index + 1}`}
                  />
                ))}
              </div>
             
              <div className="text-center">
                <button
                  onClick={() => navigateTo('team')}
                  className="text-white px-10 py-4 rounded-lg font-medium text-lg transition hover:opacity-90 inline-flex items-center gap-2"
                  style={{ backgroundColor: '#5A0E2A' }}
                >
                  Meer over ons team en onze ervaring
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </section>
 
          {/* Opdrachtgevers Section */}
          <section className="bg-gray-50 py-20">
            <div className="max-w-7xl mx-auto px-6">
              <h2 className="text-4xl font-bold mb-12" style={{ color: '#5A0E2A' }}>Wij werkten voor:</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                <div className="h-20 rounded-lg flex items-center justify-center bg-white p-3 shadow-sm">
                  <img src="/images/logos/esr-logo.png" alt="Energie Samen Rivierenland" className="max-h-full max-w-full object-contain" />
                </div>
                <div className="h-20 rounded-lg flex items-center justify-center bg-white p-3 shadow-sm">
                  <img src="/images/logos/het-nieuwe-wonen-logo.jpg" alt="Het Nieuwe Wonen" className="max-h-full max-w-full object-contain" />
                </div>
                <div className="h-20 rounded-lg flex items-center justify-center bg-white p-3 shadow-sm">
                  <img src="/images/logos/elr-logo.png" alt="Energieloket Rivierenland" className="max-h-full max-w-full object-contain" />
                </div>
                <div className="h-20 rounded-lg flex items-center justify-center bg-white p-3 shadow-sm">
                  <img src="/images/logos/green-trust-logo.png" alt="Green Trust" className="max-h-full max-w-full object-contain" />
                </div>
                <div className="h-20 rounded-lg flex items-center justify-center bg-white p-3 shadow-sm">
                  <img src="/images/logos/energiehulp-dordrecht-logo.png" alt="Energiehulp Dordrecht" className="max-h-full max-w-full object-contain" />
                </div>
                <div className="h-20 rounded-lg flex items-center justify-center bg-white p-3 shadow-sm">
                  <img src="/images/logos/s-tec-logo.png" alt="S-tec Huis vol energie" className="max-h-full max-w-full object-contain" />
                </div>
              </div>
            </div>
          </section>
 
          {/* Blog Section */}
          <section className="py-16">
            <div className="max-w-7xl mx-auto px-6">
              <h2 className="text-4xl font-bold mb-8" style={{ color: '#5A0E2A' }}>
                Uit onze blog
              </h2>
             
              <div className="grid grid-cols-3 gap-6 mb-8">
                <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition group">
                  <div className="h-40 bg-gray-200 flex items-center justify-center">
                    <div className="text-gray-400 text-sm">📷 Foto placeholder</div>
                  </div>
                  <div className="p-5">
                    <p className="text-xs text-gray-500 mb-2">15 januari 2026</p>
                    <h3 className="text-lg font-bold mb-2 group-hover:opacity-80 transition" style={{ color: '#5A0E2A' }}>
                      Titel van blogpost 1
                    </h3>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                      Korte introductie of samenvatting van de blogpost...
                    </p>
                    <a href="#" className="text-sm font-semibold hover:underline inline-flex items-center gap-1" style={{ color: '#B16D59' }}>
                      Lees meer <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
 
                <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition group">
                  <div className="h-40 bg-gray-200 flex items-center justify-center">
                    <div className="text-gray-400 text-sm">📷 Foto placeholder</div>
                  </div>
                  <div className="p-5">
                    <p className="text-xs text-gray-500 mb-2">10 januari 2026</p>
                    <h3 className="text-lg font-bold mb-2 group-hover:opacity-80 transition" style={{ color: '#5A0E2A' }}>
                      Titel van blogpost 2
                    </h3>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                      Korte introductie of samenvatting van de blogpost...
                    </p>
                    <a href="#" className="text-sm font-semibold hover:underline inline-flex items-center gap-1" style={{ color: '#B16D59' }}>
                      Lees meer <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
 
                <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition group">
                  <div className="h-40 bg-gray-200 flex items-center justify-center">
                    <div className="text-gray-400 text-sm">📷 Foto placeholder</div>
                  </div>
                  <div className="p-5">
                    <p className="text-xs text-gray-500 mb-2">3 januari 2026</p>
                    <h3 className="text-lg font-bold mb-2 group-hover:opacity-80 transition" style={{ color: '#5A0E2A' }}>
                      Titel van blogpost 3
                    </h3>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                      Korte introductie of samenvatting van de blogpost...
                    </p>
                    <a href="#" className="text-sm font-semibold hover:underline inline-flex items-center gap-1" style={{ color: '#B16D59' }}>
                      Lees meer <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
 
              <div className="text-center">
                <button
                  className="text-white px-8 py-3 rounded-lg font-medium transition hover:opacity-90"
                  style={{ backgroundColor: '#5A0E2A' }}
                >
                  Zie al onze blogs
                </button>
              </div>
            </div>
          </section>
        </>
      )}
 
      {currentPage === 'werkwijze' && (
        <>
          <section className="max-w-6xl mx-auto px-6 py-20">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight" style={{ color: '#5A0E2A' }}>
              Hoe wij werken
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl leading-relaxed">
              Onderstaande principes vormen de basis van onze aanpak. Zo doen wij dat!
            </p>
          </section>
 
          <section className="max-w-6xl mx-auto px-6 pb-12">
            <div className="space-y-12">
              <div className="flex gap-8 items-start">
                <div className="w-20 flex-shrink-0">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: '#B16D59' }}>
                    <Users className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-3" style={{ color: '#5A0E2A' }}>De mens centraal</h2>
                  <p className="text-base text-gray-700 leading-relaxed mb-3">
                    Mensgericht organiseren betekent: uitgaan van de mens, niet van het systeem. We kijken naar wat mensen in het team nodig hebben. Dat gaat om ruimte om mee te denken, invloed op beslissingen en vertrouwen.
                  </p>
                  <p className="text-base text-gray-700 leading-relaxed mb-3">
                    Organisaties die dat goed doen, hebben niet alleen minder verzuim. Hun medewerkers hebben meer werkplezier én ze presteren ook beter. Mensen raken gemotiveerd als ze autonomie, verbondenheid en waardering ervaren. Als mensen zien hoe hun werk bijdraagt aan het grotere geheel, voelen ze dat het er toe doet, en ontstaat er ruimte om zich in hun werk te ontwikkelen. Teams worden creatiever en nemen meer verantwoordelijkheid. Eigenaarschap werkt ook door als het gaat om verandering: het is voor mensen veel prettiger als ze dat zelf, of samen als team, hebben gerealiseerd en daar goede inspraak in hebben gehad.
                  </p>
                  <p className="text-base text-gray-700 leading-relaxed mb-3">
                    Het resultaat? Betere samenwerking, scherpere oplossingen en meer kwaliteit in het werk. Niet omdat het moet of omdat het geld oplevert, maar omdat mensen het goed willen doen. En dat straalt naar buiten. Een organisatie die van binnen sterk georganiseerd is, kan meer betekenen voor de maatschappij.
                  </p>
                  <p className="text-base text-gray-700 leading-relaxed">
                    Mensgericht organiseren betekent voor ons ook kijken naar wat nodig is om de mensen waarvoor je het doet écht waarde te leveren. Door in hun schoenen te gaan staan, en aan te sluiten bij hun belevingswereld. Zo zorgen we voor oplossingen die goed aansluiten bij de mensen om wie het gaat.
                  </p>
                </div>
              </div>
 
              <div className="flex gap-8 items-start">
                <div className="w-20 flex-shrink-0">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: '#5A0E2A' }}>
                    <TrendingUp className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-3" style={{ color: '#5A0E2A' }}>Een nieuw perspectief op waarde</h2>
                  <p className="text-base text-gray-700 leading-relaxed mb-3">
                    Ons vertrekpunt is een nieuw perspectief op waarde. De druk neemt toe: te weinig medewerkers, razendsnelle technologie, en een samenleving die vraagt om ecologische en sociale keuzes. De oude manier van denken, waarin waarde vooral ging over groei, winst en efficiëntie, schiet tekort. Wij geloven dat het anders kan. Als je zó organiseert dat een project goed is voor mensen, goed voor de organisatie én bijdraagt aan de samenleving, levert het meer op dan de som der delen. Dat is de basis van alles wat we doen.
                  </p>
                  <p className="text-base text-gray-700 leading-relaxed mb-4">
                    Hoe we dat in de praktijk uitwerken, zie je in ons model van waarde op drie niveaus.
                  </p>
                  <button
                    onClick={() => document.getElementById('waarde-drie-niveaus')?.scrollIntoView({ behavior: 'smooth' })}
                    className="font-medium inline-flex items-center hover:opacity-80 px-5 py-2 rounded-lg transition"
                    style={{ color: '#5A0E2A', borderWidth: '2px', borderColor: '#5A0E2A' }}
                  >
                    Waarde op drie niveaus →
                  </button>
                </div>
              </div>
 
              <div className="flex gap-8 items-start">
                <div className="w-20 flex-shrink-0">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: '#B16D59' }}>
                    <Smile className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-3" style={{ color: '#5A0E2A' }}>Werkplezier als brandstof</h2>
                  <p className="text-base text-gray-700 leading-relaxed">
                    We willen dat mensen met energie, vertrouwen en trots werken. Dat teams leren, groeien en plezier hebben in wat ze doen. Want werkplezier is de brandstof voor kwaliteit.
                  </p>
                </div>
              </div>
 
              <div className="flex gap-8 items-start">
                <div className="w-20 flex-shrink-0">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: '#5A0E2A' }}>
                    <CheckCircle className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-3" style={{ color: '#5A0E2A' }}>Concrete resultaten</h2>
                  <p className="text-base text-gray-700 leading-relaxed">
                    We brengen structuur, helderheid en beweging. Geen dikke plannen die in de kast blijven liggen, maar resultaten die werken in de praktijk — gedragen door de mensen die ze uitvoeren.
                  </p>
                </div>
              </div>
 
              <div className="flex gap-8 items-start">
                <div className="w-20 flex-shrink-0">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: '#B16D59' }}>
                    <Link2 className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-3" style={{ color: '#5A0E2A' }}>Ontschotten</h2>
                  <p className="text-base text-gray-700 leading-relaxed">
                    Eilandjes verbinden we tot een geheel. Schotten breken we af. Tegengestelde belangen maken we bespreekbaar. Zo ontstaat samenwerking die verder reikt dan de eigen afdeling of organisatie.
                  </p>
                </div>
              </div>
 
              <div className="flex gap-8 items-start">
                <div className="w-20 flex-shrink-0">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: '#5A0E2A' }}>
                    <Compass className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-3" style={{ color: '#5A0E2A' }}>Ontwerpgericht werken</h2>
                  <p className="text-base text-gray-700 leading-relaxed">
                    We werken ontwerpgericht. Dat begint met actief luisteren en begrijpen wat mensen nodig hebben. We stellen scherpe vragen, kijken met verschillende brillen, vertalen complexe vraagstukken naar duidelijke keuzes, en gaan vooral snel aan de slag in de praktijk. We werken met pilots en prototypes om te leren wat in de praktijk wél en niet werkt. Vanuit die ervaringen bouwen we samen verder — stap voor stap, ontwikkelend en verbeterend.
                  </p>
                </div>
              </div>
            </div>
          </section>
 
          <section id="waarde-drie-niveaus" className="py-16" style={{ backgroundColor: '#F9FAFB' }}>
            <div className="max-w-6xl mx-auto px-6">
              <h2 className="text-3xl font-bold mb-8 text-center" style={{ color: '#5A0E2A' }}>
                Waarde op drie niveaus
              </h2>
              <p className="text-lg text-gray-700 text-center mb-12 max-w-3xl mx-auto">
                Bij elk project bekijken we waarde op drie niveaus:
              </p>
 
              <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-white p-8 rounded-lg shadow-sm border-t-4" style={{ borderColor: '#B16D59' }}>
                  <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: '#B16D59' }}>
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-4" style={{ color: '#5A0E2A' }}>Mens</h3>
                  <ul className="space-y-3 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-lg" style={{ color: '#B16D59' }}>•</span>
                      <span><strong>Menselijke groei</strong> — hoe groeien mensen en teams?</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-lg" style={{ color: '#B16D59' }}>•</span>
                      <span><strong>Sociaal-relationeel</strong> — hoe versterkt het vertrouwen en samenwerking?</span>
                    </li>
                  </ul>
                </div>
 
                <div className="bg-white p-8 rounded-lg shadow-sm border-t-4" style={{ borderColor: '#5A0E2A' }}>
                  <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: '#5A0E2A' }}>
                    <Building2 className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-4" style={{ color: '#5A0E2A' }}>Organisatie</h3>
                  <ul className="space-y-3 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-lg" style={{ color: '#5A0E2A' }}>•</span>
                      <span><strong>Menselijke kracht</strong> — welke competenties en kennis doen mensen op?</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-lg" style={{ color: '#5A0E2A' }}>•</span>
                      <span><strong>Bedrijfseconomisch</strong> — wat kost het en levert het op?</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-lg" style={{ color: '#5A0E2A' }}>•</span>
                      <span><strong>Materieel</strong> — wat gebruikt en produceert het?</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-lg" style={{ color: '#5A0E2A' }}>•</span>
                      <span><strong>Intellectueel</strong> — welke kennis en innovatie ontstaat?</span>
                    </li>
                  </ul>
                </div>
 
                <div className="bg-white p-8 rounded-lg shadow-sm border-t-4" style={{ borderColor: '#FDD446' }}>
                  <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: '#FDD446' }}>
                    <svg className="w-6 h-6" style={{ color: '#5A0E2A' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold mb-4" style={{ color: '#5A0E2A' }}>Samenleving</h3>
                  <ul className="space-y-3 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-lg" style={{ color: '#FDD446' }}>•</span>
                      <span><strong>Maatschappelijk-economisch</strong> — wat kost het en levert het de samenleving op?</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-lg" style={{ color: '#FDD446' }}>•</span>
                      <span><strong>Natuurlijk</strong> — wat betekent het voor de leefomgeving en ecologie?</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>
 
          <section className="py-16">
            <div className="max-w-4xl mx-auto px-6 text-center">
              <p className="text-2xl text-gray-800 leading-relaxed italic">
                "Projecten die op meerdere fronten winnen, zijn veerkrachtiger en innovatiever. In plaats van te kiezen tussen belangen (en ja, die kunnen schuren), zoeken we naar manieren waarop ze elkaar versterken."
              </p>
            </div>
          </section>
 
          <section className="py-20" style={{ backgroundColor: '#FFCC00' }}>
            <div className="max-w-4xl mx-auto px-6 text-center">
              <h2 className="text-4xl font-bold mb-6" style={{ color: '#5A0E2A' }}>
                Benieuwd hoe we dit toepassen in jouw project?
              </h2>
              <button
                onClick={() => navigateTo('contact')}
                className="text-white px-10 py-4 rounded-lg font-medium text-lg transition hover:opacity-90"
                style={{ backgroundColor: '#5A0E2A' }}
              >
                Neem contact op
              </button>
            </div>
          </section>
        </>
      )}
 
      {currentPage === 'diensten' && (
        <>
          <section className="max-w-6xl mx-auto px-6 py-20">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight" style={{ color: '#5A0E2A' }}>
              Diensten
            </h1>
            <p className="text-2xl font-medium" style={{ color: '#B16D59' }}>
              Wat we voor je kunnen doen
            </p>
          </section>
 
          <section className="max-w-6xl mx-auto px-6 pb-20">
            <div className="space-y-12">
              <div className="flex gap-8 items-start">
                <div className="w-20 flex-shrink-0">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: '#B16D59' }}>
                    <Users className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-3" style={{ color: '#5A0E2A' }}>Mensgericht projectmanagement</h2>
                  <p className="text-base text-gray-700 leading-relaxed mb-3">
                    We helpen en bouwen teams om projecten slim en realistisch te organiseren. Met een helder doel en goed plan, efficiënte processen, grip op tijd en budget, en betrokken medewerkers en stakeholders. We doorbreken schotten en zorgen dat iedereen aan hetzelfde doel werkt.
                  </p>
                  <p className="text-base text-gray-700 leading-relaxed mb-4">
                    Maar we sturen niet alleen op tijd en budget. Bij elk project kijken we naar wat het kan opleveren voor mens, organisatie én samenleving.
                  </p>
                  <p className="text-base font-semibold mb-2" style={{ color: '#5A0E2A' }}>Wat we bieden:</p>
                  <ul className="space-y-2 text-base text-gray-700 mb-4">
                    <li className="flex items-start gap-2">
                      <span className="text-lg mt-0.5" style={{ color: '#B16D59' }}>•</span>
                      <span>Een duidelijk projectplan met kloppende begroting</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-lg mt-0.5" style={{ color: '#B16D59' }}>•</span>
                      <span>Stakeholders die meegenomen worden in het proces</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-lg mt-0.5" style={{ color: '#B16D59' }}>•</span>
                      <span>Grip op voortgang en budget</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-lg mt-0.5" style={{ color: '#B16D59' }}>•</span>
                      <span>Structuur en concrete doelen, altijd met aandacht voor de mensen die het moeten doen</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-lg mt-0.5" style={{ color: '#B16D59' }}>•</span>
                      <span>Mensgericht aansturen van het team</span>
                    </li>
                  </ul>
                  <p className="text-base text-gray-700 leading-relaxed italic">
                    We zetten AI slim in om werk eenvoudiger te maken en tijd vrij te spelen voor samenwerking en verbetering. Niet om mensen te vervangen, maar om ze te ondersteunen en samen te verbeteren.
                  </p>
                </div>
              </div>
 
              <div className="flex gap-8 items-start">
                <div className="w-20 flex-shrink-0">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: '#5A0E2A' }}>
                    <Lightbulb className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-3" style={{ color: '#5A0E2A' }}>Organisatieontwikkeling</h2>
                  <p className="text-base text-gray-700 leading-relaxed mb-3">
                    We begeleiden organisaties die willen werken vanuit vertrouwen, eigenaarschap en maatschappelijke verantwoordelijkheid.
                  </p>
                  <p className="text-base text-gray-700 leading-relaxed mb-3">
                    Samen onderzoeken we wat mensen nodig hebben om goed samen te werken en verantwoordelijkheid te nemen. Zo bouwen we aan teams die samen leren en ontwikkelen, en aan een manier van werken die past bij de organisatie.
                  </p>
                  <p className="text-base text-gray-700 leading-relaxed font-medium" style={{ color: '#5A0E2A' }}>
                    Want als mensen zich goed voelen in hun werk, groeit niet alleen het individu, maar ook de organisatie. En een sterke organisatie kan meer betekenen voor de samenleving.
                  </p>
                </div>
              </div>
 
              <div className="flex gap-8 items-start">
                <div className="w-20 flex-shrink-0">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: '#B16D59' }}>
                    <Compass className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-3" style={{ color: '#5A0E2A' }}>Kwartier maken voor verandering</h2>
                  <p className="text-base text-gray-700 leading-relaxed mb-3">
                    Soms is er nog geen helder pad of voldoende draagvlak, maar wel de wens om iets in beweging te brengen.
                  </p>
                  <p className="text-base text-gray-700 leading-relaxed mb-3">
                    Dan maken we kwartier: we verkennen het speelveld, doorbreken schotten en brengen de juiste mensen bij elkaar. Samen gaan we op zoek naar de richting die beweging mogelijk maakt. Niet altijd de kortste weg, maar de weg die werkt voor mens, organisatie en samenleving. Vervolgens creëren we de omgeving waarin verandering kan landen.
                  </p>
                </div>
              </div>
 
              <div className="flex gap-8 items-start">
                <div className="w-20 flex-shrink-0">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: '#5A0E2A' }}>
                    <UserPlus className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-3" style={{ color: '#5A0E2A' }}>Tijdelijke versterking</h2>
                  <p className="text-base text-gray-700 leading-relaxed mb-3">
                    Soms is er gewoon iemand nodig die tijdelijk meedraait. Wij springen in wanneer je organisatie tijdelijk extra ondersteuning nodig heeft: bij ziekte of verlof, tijdens een drukke periode, of voor een project met een duidelijk begin en einde.
                  </p>
                  <p className="text-base text-gray-700 leading-relaxed mb-3">
                    We nemen dan interim-projectleiding, management of communicatie op ons. Eerst verkennen we wat er al is: welke kennis, ervaring en energie er in de organisatie zit. Zo zorgen we dat tijdelijke inzet aansluit bij wat er al leeft.
                  </p>
                  <p className="text-base text-gray-700 leading-relaxed">
                    We brengen overzicht, tempo en rust in het werk, en zorgen dat projecten verder komen. Altijd met de mensgerichte aanpak van Zo! als basis.
                  </p>
                </div>
              </div>
            </div>
          </section>
 
          <section className="py-16" style={{ backgroundColor: '#FFCC00' }}>
            <div className="max-w-4xl mx-auto px-6 text-center">
              <h2 className="text-3xl font-bold mb-6" style={{ color: '#5A0E2A' }}>
                Klaar om aan de slag te gaan?
              </h2>
              <p className="text-lg text-gray-700 mb-8">
                We denken graag met je mee over wat jouw organisatie nodig heeft.
              </p>
              <button
                onClick={() => navigateTo('contact')}
                className="text-white px-10 py-4 rounded-lg font-medium text-lg transition hover:opacity-90"
                style={{ backgroundColor: '#5A0E2A' }}
              >
                Neem contact op
              </button>
            </div>
          </section>
        </>
      )}
 
      {currentPage === 'team' && (
        <>
          <section className="max-w-6xl mx-auto px-6 py-20">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight" style={{ color: '#5A0E2A' }}>
              Ons team & ervaring
            </h1>
            <p className="text-2xl font-medium" style={{ color: '#B16D59' }}>
              Wie we zijn
            </p>
          </section>
 
          <section className="max-w-6xl mx-auto px-6 pb-20">
            <div className="grid grid-cols-3 gap-8 mb-8">
              <div
                className="cursor-pointer transition hover:opacity-80"
                onClick={() => setSelectedTeamMember(selectedTeamMember === 'heidi' ? null : 'heidi')}
              >
                <div className="w-full aspect-square rounded-lg mb-4 relative overflow-hidden group">
                  <img 
                    src="/images/team/heidi-1.jpg" 
                    alt="Heidi Verschoor" 
                    className="w-full h-full object-cover object-top absolute inset-0 transition-opacity duration-300 group-hover:opacity-0"
                  />
                  <img 
                    src="/images/team/heidi-2.jpg" 
                    alt="Heidi Verschoor" 
                    className="w-full h-full object-cover object-top absolute inset-0 transition-opacity duration-300 opacity-0 group-hover:opacity-100"
                  />
                </div>
                <h3 className="text-2xl font-bold text-center" style={{ color: '#5A0E2A' }}>Heidi Verschoor</h3>
                <p className="text-sm text-center text-gray-600 mt-2">Meer over Heidi</p>
              </div>
 
              <div
                className="cursor-pointer transition hover:opacity-80"
                onClick={() => setSelectedTeamMember(selectedTeamMember === 'rutger' ? null : 'rutger')}
              >
                <div className="w-full aspect-square rounded-lg mb-4 relative overflow-hidden group">
                  <img 
                    src="/images/team/rutger-1.jpg" 
                    alt="Rutger Fuchs" 
                    className="w-full h-full object-cover object-top absolute inset-0 transition-opacity duration-300 group-hover:opacity-0"
                  />
                  <img 
                    src="/images/team/rutger-2.jpg" 
                    alt="Rutger Fuchs" 
                    className="w-full h-full object-cover object-top absolute inset-0 transition-opacity duration-300 opacity-0 group-hover:opacity-100"
                  />
                </div>
                <h3 className="text-2xl font-bold text-center" style={{ color: '#5A0E2A' }}>Rutger Fuchs</h3>
                <p className="text-sm text-center text-gray-600 mt-2">Meer over Rutger</p>
              </div>
 
              <div
                className="cursor-pointer transition hover:opacity-80"
                onClick={() => setSelectedTeamMember(selectedTeamMember === 'loes' ? null : 'loes')}
              >
                <div className="w-full aspect-square rounded-lg mb-4 relative overflow-hidden group">
                  <img 
                    src="/images/team/loes-1.jpg" 
                    alt="Loes van Genderen" 
                    className="w-full h-full object-cover object-top absolute inset-0 transition-opacity duration-300 group-hover:opacity-0"
                  />
                  <img 
                    src="/images/team/loes-2.jpg" 
                    alt="Loes van Genderen" 
                    className="w-full h-full object-cover object-top absolute inset-0 transition-opacity duration-300 opacity-0 group-hover:opacity-100"
                  />
                </div>
                <h3 className="text-2xl font-bold text-center" style={{ color: '#5A0E2A' }}>Loes van Genderen</h3>
                <p className="text-sm text-center text-gray-600 mt-2">Meer over Loes</p>
              </div>
            </div>
 
            {selectedTeamMember && (
              <div className="bg-gray-50 p-8 rounded-lg relative">
                <button
                  onClick={() => setSelectedTeamMember(null)}
                  className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl"
                  aria-label="Sluiten"
                >
                  ×
                </button>
               
                {selectedTeamMember === 'heidi' && (
                  <div>
                    <h3 className="text-2xl font-bold mb-4" style={{ color: '#5A0E2A' }}>Heidi Verschoor</h3>
                    <div className="text-base text-gray-700 leading-relaxed space-y-3 mb-6">
                      <p>
                        Hallo! Ik ben Heidi. Als veranderkundige en programmamanager breng ik structuur zonder alles op z'n kop te zetten. In complexe organisaties creëer ik helderheid, richting en ruimte voor eigenaarschap. Ik verbind strategie met uitvoering, en beleid met gedrag. Altijd met oog voor mensen, processen en resultaat.
                      </p>
                      <p>
                        Ik heb een open, mensgerichte stijl, waarmee ik teams help om ontwikkeling te laten landen in het dagelijks werk. Is er een ontwikkelrichting, maar nog geen duidelijk plan? Dan ga ik met betrokkenen in gesprek om te onderzoeken waar de mogelijkheden liggen. Door te sturen op het proces en concrete afspraken te maken, komen mensen in beweging.
                      </p>
                      <p>
                        Is er weerstand? Door te luisteren, zoek ik de gemeenschappelijke deler. Mijn werkwijze: empathisch, daadkrachtig, praktisch en gericht op blijvende verbetering.
                      </p>
                    </div>
                    <a
                      href="/documents/cv-heidi-verschoor.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-white px-6 py-3 rounded-lg font-medium transition hover:opacity-90"
                      style={{ backgroundColor: '#5A0E2A' }}
                    >
                      Bekijk het CV van Heidi
                    </a>
                  </div>
                )}
 
                {selectedTeamMember === 'rutger' && (
                  <div>
                    <h3 className="text-2xl font-bold mb-4" style={{ color: '#5A0E2A' }}>Rutger Fuchs</h3>
                    <p className="text-base text-gray-700 leading-relaxed italic mb-6">
                      [Hier komt het persoonlijke verhaal van Rutger]
                    </p>
                    <a
                      href="/documents/cv-rutger-fuchs.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-white px-6 py-3 rounded-lg font-medium transition hover:opacity-90"
                      style={{ backgroundColor: '#5A0E2A' }}
                    >
                      Bekijk het CV van Rutger
                    </a>
                  </div>
                )}
 
                {selectedTeamMember === 'loes' && (
                  <div>
                    <h3 className="text-2xl font-bold mb-4" style={{ color: '#5A0E2A' }}>Loes van Genderen</h3>
                    <div className="text-base text-gray-700 leading-relaxed space-y-3 mb-6">
                      <p>
                        Bij projectburo Zo! werk ik als projectmaker, - leider en -doener op het vlak van maatschappelijke verandering. Ik haal voldoening uit projecten die mensen, dieren en onze leefomgeving vooruithelpen.
                      </p>
                      <p>
                        Waar nodig vertaal ik complexe maatschappelijke vraagstukken naar concrete, uitvoerbare plannen. Ik steek ook graag de handen uit de mouwen om te zorgen dat de dingen goed geregeld zijn, en dat er helder gecommuniceerd wordt.
                      </p>
                      <p>
                        Ik werk graag ontwerpgericht. Dat wil zeggen: goed verdiepen in wat er nodig is voor degene om wie het gaat. Om vervolgens snel in praktijk aan de slag te gaan om op kleine schaal te ontdekken wat werkt, en steeds verbeteren waar dat kan. Ik word blij van samen met een groep mensen aan een concreet doel of project werken. Bijvoorbeeld met bewoners, een team inhoudelijke experts, of betrokken organisaties. Ik besteed veel aandacht aan wat mensen en organisaties nodig hebben om daadwerkelijk in beweging te komen.
                      </p>
                      <p>
                        Mijn bachelor Kunst & Economie leerde me ontwerpgericht werken aan sociale uitdagingen. Met mijn master Sociologie verdiepte ik me in mechanismen van duurzame maatschappelijke verandering. De afgelopen jaren werkte ik veel op gebied van energietransitie, en hield ik me met name bezig met de 'menskant': zorgen dat mensen mee kunnen doen, en samen met overheid, organisaties en bewoners goed organiseren.
                      </p>
                    </div>
                    <a
                      href="/documents/cv-loes-van-genderen.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-white px-6 py-3 rounded-lg font-medium transition hover:opacity-90"
                      style={{ backgroundColor: '#5A0E2A' }}
                    >
                      Bekijk het CV van Loes
                    </a>
                  </div>
                )}
              </div>
            )}
          </section>
 
          <section className="py-16" style={{ backgroundColor: '#F9FAFB' }}>
            <div className="max-w-6xl mx-auto px-6">
              <h2 className="text-3xl font-bold mb-6" style={{ color: '#5A0E2A' }}>
                Waar we ervaring mee hebben
              </h2>
              <p className="text-lg text-gray-700 mb-12 leading-relaxed">
                We werken op het snijvlak van organisatieontwikkeling en maatschappelijke verandering. Dit zijn projecten en trajecten waar we aan gewerkt hebben en nog steeds aan werken:
              </p>
 
              <div className="space-y-12">
                <div className="flex gap-8 items-start">
                  <div className="w-20 flex-shrink-0">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: '#B16D59' }}>
                      <Zap className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-3" style={{ color: '#5A0E2A' }}>Mensgerichte energietransitie</h3>
                    <p className="text-base text-gray-700 leading-relaxed">
                      Met speciale aandacht voor energiearmoede. We hebben verschillende trajecten begeleid om mensen en wijken mee te laten doen in de energietransitie en woningverduurzaming. Door hen actief mee te laten denken aan oplossingen, of juist door te ontzorgen.
                    </p>
                  </div>
                </div>
 
                <div className="flex gap-8 items-start">
                  <div className="w-20 flex-shrink-0">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: '#5A0E2A' }}>
                      <Home className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-3" style={{ color: '#5A0E2A' }}>Wijkgerichte aanpakken</h3>
                    <p className="text-base text-gray-700 leading-relaxed">
                      Bij renovatie, participatie en cultuurprojecten. We zorgen voor verbinding tussen beleid en bewoners, en brengen energie in samenwerking. We maken werkende praktijk van papieren doelen en abstracte ideeën.
                    </p>
                  </div>
                </div>
 
                <div className="flex gap-8 items-start">
                  <div className="w-20 flex-shrink-0">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: '#B16D59' }}>
                      <Briefcase className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-3" style={{ color: '#5A0E2A' }}>Arbeidsmarktprojecten</h3>
                    <p className="text-base text-gray-700 leading-relaxed">
                      Creëren van een omgeving waarbinnen mensen met een afstand tot de arbeidsmarkt kunnen leren, groeien en werken naar en binnen een betaalde baan.
                    </p>
                  </div>
                </div>
 
                <div className="flex gap-8 items-start">
                  <div className="w-20 flex-shrink-0">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: '#5A0E2A' }}>
                      <Building2 className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-3" style={{ color: '#5A0E2A' }}>Bewonersbegeleiding bij verbouw en renovatie</h3>
                    <p className="text-base text-gray-700 leading-relaxed">
                      We luisteren naar bewoners, opdrachtgever en uitvoerder en organiseren wat nodig is voor soepele uitvoering. We zorgen voor vertrouwen en de juiste informatie op het juiste moment, zodat doelen kunnen worden gerealiseerd. Sociaal en techniek in optimale samenwerking.
                    </p>
                  </div>
                </div>
 
                <div className="flex gap-8 items-start">
                  <div className="w-20 flex-shrink-0">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: '#B16D59' }}>
                      <Network className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-3" style={{ color: '#5A0E2A' }}>Samenwerking tussen partijen</h3>
                    <p className="text-base text-gray-700 leading-relaxed mb-3">
                      We brengen verschillende partijen bij elkaar om samen te komen tot één gedragen resultaat. Denk aan overheden die met bewoners en ondernemers willen optrekken bij een gebiedsontwikkeling. Of maatschappelijke organisaties die samen met gemeente en zorgaanbieders een nieuw initiatief willen starten.
                    </p>
                    <p className="text-base text-gray-700 leading-relaxed">
                      We bouwen bruggen waardoor eilanden met elkaar worden verbonden. Zo doorbreken we eilandjesculturen tussen makers en gebruikers, tussen beleid en praktijk, tussen duurzaamheid en economie, en tussen sociaal en techniek.
                    </p>
                  </div>
                </div>
 
                <div className="flex gap-8 items-start">
                  <div className="w-20 flex-shrink-0">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: '#5A0E2A' }}>
                      <Heart className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-3" style={{ color: '#5A0E2A' }}>Organisaties en teams versterken</h3>
                    <p className="text-base text-gray-700 leading-relaxed mb-3">
                      We optimaliseren bedrijfsprocessen met de mensen die daarmee werken. We helpen leidinggevenden om hun werk beter af te stemmen op de mensen die het doen. En we bevorderen een cultuur van samen leren, ontwikkelen en verbeteren.
                    </p>
                    <p className="text-base text-gray-700 leading-relaxed">
                      Bij verandering, groei of herinrichting begeleiden we teams. We brengen overzicht, ritme en vertrouwen terug in het werk. Zodat teams niet alleen presteren, maar ook groeien.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
 
          <section className="py-16">
            <div className="max-w-4xl mx-auto px-6 text-center">
              <h2 className="text-3xl font-bold mb-6" style={{ color: '#5A0E2A' }}>
                Benieuwd wat we voor jou kunnen betekenen?
              </h2>
              <button
                onClick={() => navigateTo('contact')}
                className="text-white px-10 py-4 rounded-lg font-medium text-lg transition hover:opacity-90"
                style={{ backgroundColor: '#5A0E2A' }}
              >
                Neem contact op
              </button>
            </div>
          </section>
        </>
      )}
 
      {currentPage === 'portfolio' && (
        <>
          <section className="max-w-6xl mx-auto px-6 py-20">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight" style={{ color: '#5A0E2A' }}>
              Portfolio
            </h1>
            <p className="text-xl text-gray-700 leading-relaxed">
              Op deze pagina komen de projecten waar Zo! aan heeft gewerkt
            </p>
          </section>
 
          <section className="max-w-6xl mx-auto px-6 pb-20">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition">
                <div className="h-48 bg-gray-200 flex items-center justify-center">
                  <div className="text-gray-400 text-sm">📷 Project foto</div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2" style={{ color: '#5A0E2A' }}>
                    EnergieVitaal
                  </h3>
                  <p className="text-sm font-medium mb-3" style={{ color: '#B16D59' }}>
                    Projectontwikkeling
                  </p>
                  <p className="text-sm text-gray-600 mb-3 italic">
                    Wij zijn in ontwikkeling, beschrijving volgt :)
                  </p>
                </div>
              </div>
 
              <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition">
                <div className="h-48 bg-gray-200 flex items-center justify-center">
                  <div className="text-gray-400 text-sm">📷 Project foto</div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2" style={{ color: '#5A0E2A' }}>
                    Energiehulp Dordrecht
                  </h3>
                  <p className="text-sm font-medium mb-3" style={{ color: '#B16D59' }}>
                    Organisatieontwikkeling
                  </p>
                  <p className="text-sm text-gray-600 mb-3 italic">
                    Wij zijn in ontwikkeling, beschrijving volgt :)
                  </p>
                </div>
              </div>
 
              <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition">
                <div className="h-48 bg-gray-200 flex items-center justify-center">
                  <div className="text-gray-400 text-sm">📷 Project foto</div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2" style={{ color: '#5A0E2A' }}>
                    DOE Rivierenland
                  </h3>
                  <p className="text-sm font-medium mb-3" style={{ color: '#B16D59' }}>
                    Uitvoerende coördinatie
                  </p>
                  <p className="text-sm text-gray-600 mb-3 italic">
                    Wij zijn in ontwikkeling, beschrijving volgt :)
                  </p>
                </div>
              </div>
 
              <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition">
                <div className="h-48 bg-gray-200 flex items-center justify-center">
                  <div className="text-gray-400 text-sm">📷 Project foto</div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2" style={{ color: '#5A0E2A' }}>
                    Citizens Led Renovation
                  </h3>
                  <p className="text-sm font-medium mb-3" style={{ color: '#B16D59' }}>
                    Buurtbegeleiding
                  </p>
                  <p className="text-sm text-gray-600 mb-3 italic">
                    Wij zijn in ontwikkeling, beschrijving volgt :)
                  </p>
                </div>
              </div>
 
              <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition">
                <div className="h-48 bg-gray-200 flex items-center justify-center">
                  <div className="text-gray-400 text-sm">📷 Project foto</div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2" style={{ color: '#5A0E2A' }}>
                    Burgerwindpark A2 Lage Rooijen
                  </h3>
                  <p className="text-sm font-medium mb-3" style={{ color: '#B16D59' }}>
                    Communicatie
                  </p>
                  <p className="text-sm text-gray-600 mb-3 italic">
                    Wij zijn in ontwikkeling, beschrijving volgt :)
                  </p>
                </div>
              </div>
 
              <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition">
                <div className="h-48 bg-gray-200 flex items-center justify-center">
                  <div className="text-gray-400 text-sm">📷 Project foto</div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2" style={{ color: '#5A0E2A' }}>
                    Het Nieuwe Wonen
                  </h3>
                  <p className="text-sm font-medium mb-3" style={{ color: '#B16D59' }}>
                    Projectleiding
                  </p>
                  <p className="text-sm text-gray-600 mb-3 italic">
                    Wij zijn in ontwikkeling, beschrijving volgt :)
                  </p>
                </div>
              </div>
            </div>
          </section>
        </>
      )}
 
      {currentPage === 'blog' && (
        <>
          <section className="max-w-6xl mx-auto px-6 py-20">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight" style={{ color: '#5A0E2A' }}>
              Blog
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl leading-relaxed">
              Inzichten, ervaringen en verhalen uit onze projecten. We delen wat we leren over mensgericht werken, organisatieontwikkeling en maatschappelijke vraagstukken.
            </p>
          </section>
 
          <section className="max-w-6xl mx-auto px-6 pb-20">
            <div className="grid md:grid-cols-3 gap-8">
              <article className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition">
                <div className="h-48 bg-gray-200 flex items-center justify-center">
                  <div className="text-gray-400 text-sm">📷 Blog afbeelding</div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-semibold px-3 py-1 rounded-full" style={{ backgroundColor: '#FDD446', color: '#5A0E2A' }}>
                      Categorie
                    </span>
                    <span className="text-xs text-gray-500">Datum</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3" style={{ color: '#5A0E2A' }}>
                    Blog titel
                  </h3>
                  <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                    Korte beschrijving van de blogpost...
                  </p>
                  <a href="#" className="text-sm font-semibold hover:underline inline-flex items-center gap-1" style={{ color: '#B16D59' }}>
                    Lees meer <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </article>
 
              <article className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition">
                <div className="h-48 bg-gray-200 flex items-center justify-center">
                  <div className="text-gray-400 text-sm">📷 Blog afbeelding</div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-semibold px-3 py-1 rounded-full" style={{ backgroundColor: '#B16D59', color: 'white' }}>
                      Categorie
                    </span>
                    <span className="text-xs text-gray-500">Datum</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3" style={{ color: '#5A0E2A' }}>
                    Blog titel
                  </h3>
                  <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                    Korte beschrijving van de blogpost...
                  </p>
                  <a href="#" className="text-sm font-semibold hover:underline inline-flex items-center gap-1" style={{ color: '#B16D59' }}>
                    Lees meer <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </article>
 
              <article className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition">
                <div className="h-48 bg-gray-200 flex items-center justify-center">
                  <div className="text-gray-400 text-sm">📷 Blog afbeelding</div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-semibold px-3 py-1 rounded-full" style={{ backgroundColor: '#5A0E2A', color: 'white' }}>
                      Categorie
                    </span>
                    <span className="text-xs text-gray-500">Datum</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3" style={{ color: '#5A0E2A' }}>
                    Blog titel
                  </h3>
                  <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                    Korte beschrijving van de blogpost...
                  </p>
                  <a href="#" className="text-sm font-semibold hover:underline inline-flex items-center gap-1" style={{ color: '#B16D59' }}>
                    Lees meer <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </article>
            </div>
          </section>
 
          <section className="py-20" style={{ backgroundColor: '#FFCC00' }}>
            <div className="max-w-4xl mx-auto px-6 text-center">
              <h2 className="text-4xl font-bold mb-6" style={{ color: '#5A0E2A' }}>
                Wil je op de hoogte blijven?
              </h2>
              <p className="text-lg mb-8 text-gray-800">
                Neem contact met ons op en ontvang updates over nieuwe blogs en inzichten.
              </p>
              <button
                onClick={() => navigateTo('contact')}
                className="text-white px-10 py-4 rounded-lg font-medium text-lg transition hover:opacity-90"
                style={{ backgroundColor: '#5A0E2A' }}
              >
                Neem contact op
              </button>
            </div>
          </section>
        </>
      )}
 
      {currentPage === 'contact' && (
        <>
          <section className="max-w-6xl mx-auto px-6 py-20">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight" style={{ color: '#5A0E2A' }}>
              Benieuwd wat Projectburo Zo! voor jou kan betekenen?
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl leading-relaxed">
              We denken graag met je mee over jouw project of vraagstuk.
            </p>
          </section>
 
          <section className="max-w-6xl mx-auto px-6 pb-12">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold mb-6" style={{ color: '#5A0E2A' }}>
                  Neem contact op met Heidi
                </h2>
               
                <div className="mb-6">
                  <img 
                    src="/images/heidi-contact.jpg" 
                    alt="Heidi Verschoor - Projectburo Zo!" 
                    className="w-48 h-48 rounded-lg object-cover object-top"
                  />
                </div>
               
                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-3">
                    <svg className="w-6 h-6 mt-1" style={{ color: '#B16D59' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <div>
                      <p className="font-semibold text-gray-900">Email</p>
                      <a href="mailto:hallo@projectburozo.nl" className="text-gray-600 hover:underline">
                        hallo@projectburozo.nl
                      </a>
                    </div>
                  </div>
 
                  <div className="flex items-start gap-3">
                    <svg className="w-6 h-6 mt-1" style={{ color: '#B16D59' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <div>
                      <p className="font-semibold text-gray-900">Telefoon</p>
                      <a href="tel:0642238286" className="text-gray-600 hover:underline">
                        06 4223 8286
                      </a>
                    </div>
                  </div>
 
                  <div className="flex items-start gap-3">
                    <svg className="w-6 h-6 mt-1" style={{ color: '#B16D59' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <div>
                      <p className="font-semibold text-gray-900">Adres</p>
                      <p className="text-gray-600">
                        Zandvoorde 20<br />
                        4105RK Culemborg
                      </p>
                    </div>
                  </div>
                </div>
              </div>
 
              <div>
                <h3 className="text-2xl font-bold mb-6" style={{ color: '#5A0E2A' }}>
                  Stuur ons een bericht
                </h3>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                      Naam *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50"
                    />
                  </div>
 
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50"
                    />
                  </div>
 
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                      Telefoon
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50"
                    />
                  </div>
 
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                      Bericht *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50"
                    ></textarea>
                  </div>
 
                  <button
                    onClick={handleSubmit}
                    className="w-full text-white px-6 py-3 rounded-lg font-medium transition hover:opacity-90"
                    style={{ backgroundColor: '#5A0E2A' }}
                  >
                    Verstuur bericht
                  </button>
                </div>
              </div>
            </div>
          </section>
        </>
      )}
 
      {/* Footer */}
      <footer className="text-white py-12" style={{ backgroundColor: '#5A0E2A' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Projectburo Zo!</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Organiseren voor mens, organisatie én samenleving
              </p>
            </div>
 
            <div>
              <h3 className="text-lg font-bold mb-4">Contact</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>
                  <a href="mailto:hallo@projectburozo.nl" className="hover:text-white transition">
                    hallo@projectburozo.nl
                  </a>
                </li>
                <li>
                  <a href="tel:0642238286" className="hover:text-white transition">
                    06 4223 8286
                  </a>
                </li>
                <li className="pt-2">
                  Zandvoorde 20<br/>
                  4105RK Culemborg
                </li>
              </ul>
             
              <div className="mt-4">
                <h4 className="font-semibold mb-2 text-sm">Volg ons</h4>
                <div className="flex gap-3">
                  <a href="https://www.linkedin.com/company/106212437/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition" aria-label="LinkedIn">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
 
          <div className="border-t border-gray-600 pt-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-300">
              <div>
                Copyright - © 2026 Projectburo Zo! | KvK: 95819142
              </div>
              <div className="flex gap-4">
                <a href="#" className="hover:text-white transition">Privacy</a>
                <span>|</span>
                <a href="#" className="hover:text-white transition">Cookies</a>
                <span>|</span>
                <a href="#" className="hover:text-white transition">Algemene voorwaarden</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
