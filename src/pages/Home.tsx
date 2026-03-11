import React, { useState } from 'react';
import { 
  ChevronRight, 
  Settings, 
  ShieldCheck, 
  MapPin, 
  Stethoscope, 
  Wrench, 
  Utensils, 
  Sparkles, 
  CheckCircle2, 
  Phone, 
  Mail,
  Plus,
  Minus
} from 'lucide-react';
import { motion } from 'motion/react';

const Home: React.FC = () => {
  const [formState, setFormState] = useState({
    name: '',
    branche: '',
    telefon: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState)
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitMessage({ type: 'success', text: data.message || 'Ihre Anfrage wurde erfolgreich gesendet!' });
        setFormState({ name: '', branche: '', telefon: '' });
      } else {
        setSubmitMessage({ type: 'error', text: data.error || 'Es gab ein Problem beim Senden der Nachricht.' });
      }
    } catch (error) {
      setSubmitMessage({ type: 'error', text: 'Netzwerkfehler. Bitte versuchen Sie es später erneut.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      question: "Wie setzen sich Ihre Kosten zusammen?",
      answer: "Wir bieten transparente Festpreise für unsere Webdesign-Pakete an. Eine professionelle Basis-Website startet bei uns bereits ab 690€ (zzgl. MwSt.). In diesem Preis ist die komplette Erstellung und Einrichtung enthalten – es gibt keine versteckten Entwicklungskosten. Sie wissen von Anfang an genau, was Ihr Projekt kostet."
    },
    {
      question: "Was genau beinhalten Ihre Angebote?",
      answer: "Unsere Angebote sind Komplettpakete: Wir übernehmen das Webdesign, die technische Umsetzung (Responsive Design für Smartphones), grundlegende Suchmaschinenoptimierung (Local SEO) und die Einrichtung von Kontaktformularen. Je nach Paket sind auch Texterstellung und Buchungssysteme inklusive. Wir schneidern jedes Paket individuell auf die Bedürfnisse Ihres Unternehmens zu."
    },
    {
      question: "Was ist Hosting und warum braucht jede Website diesen Service?",
      answer: "Stellen Sie sich Ihre Website wie ein digitales Ladenlokal vor. Das Design ist die Einrichtung, aber das Hosting ist das Grundstück und das Gebäude, in dem alles steht. Damit Ihre Website 24/7 weltweit erreichbar ist, müssen die Daten auf einem speziellen Hochleistungsrechner (Server) liegen, der permanent mit dem Internet verbunden ist. Ohne Hosting ist Ihre Website im Netz nicht existent. Jede Website weltweit benötigt diesen Platz und eine Adresse (Domain), um zu funktionieren."
    },
    {
      question: "Was unterscheidet ein Profi-Hosting von Billig-Angeboten?",
      answer: "Bei einfachen Massen-Hostern mieten Sie oft nur den „nackten“ Speicherplatz. Um Updates, Sicherheitslücken, Backups und rechtliche Anpassungen müssen Sie sich selbst kümmern. Wenn die Seite gehackt wird oder nach einem Update nicht mehr lädt, stehen Sie allein da. Ein Profi-Hosting ist dagegen wie ein voll verwaltetes Objekt: Es ist schneller, sicherer und wird ständig überwacht."
    },
    {
      question: "Was beinhaltet Ihr \"Digitaler Hausmeister\"-Service (Wartungspaket)?",
      answer: (
        <div className="space-y-3">
          <p>Wir hosten Ihre Website bei netcup in einem der modernsten Rechenzentren Deutschlands. Aber wir gehen einen Schritt weiter: Unser monatliches Paket für 39€ ist eine Rundum-Sorglos-Lösung.</p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Sicherheit:</strong> Wir spielen wöchentlich Updates ein, damit Hacker keine Chance haben.</li>
            <li><strong>Backup:</strong> Wir sichern Ihre Daten täglich. Wenn etwas schiefgeht, ist alles mit einem Klick wieder da.</li>
            <li><strong>Rechtssicherheit:</strong> Wir aktualisieren Ihre Datenschutzerklärung und das Impressum automatisch bei Gesetzesänderungen.</li>
            <li><strong>Support:</strong> Sie haben einen persönlichen Ansprechpartner in Stuttgart statt einer anonymen Hotline.</li>
          </ul>
        </div>
      )
    },
    {
      question: "Welche Rolle spielt KI in Ihrem Prozess?",
      answer: "Wir nutzen modernste KI-Technologie (wie Google AI Studio) als Effizienz-Turbo. Wo klassische Agenturen Tage für das Grundgerüst, die ersten Textentwürfe oder die Bildrecherche brauchen, erledigen wir das mit KI-Unterstützung in Stunden. Das spart Zeit und reduziert die Fehlerquote, wodurch wir Ihnen unsere günstigen Festpreise anbieten können."
    },
    {
      question: "Bedeutet der Einsatz von KI weniger Qualität?",
      answer: "Im Gegenteil. Die KI liefert uns eine technologisch perfekte Basis. Wir nutzen sie als hochpräzises Werkzeug, ähnlich wie ein moderner Schreiner eine computergesteuerte Fräse nutzt. Das Design, die finale Qualitätskontrolle und die individuelle Anpassung an Ihre Wünsche bleiben Handarbeit. Sie erhalten Agentur-Qualität, zahlen aber nur den Bruchteil des üblichen Preises, weil wir keine unnötigen Arbeitsstunden berechnen."
    }
  ];

  return (
    <main>
      {/* 1. HERO SECTION */}
      <section className="bg-navy-900 text-white py-20 md:py-32 px-6 md:px-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center"></div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center relative z-10"
        >
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            Webdesign aus Stuttgart für <br className="hidden md:block" />
            <span className="text-gold-500">Handwerk, Praxen & Gastro.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Wir entwickeln maßgeschneiderte, rechtssichere und SEO-optimierte Homepages für den lokalen Mittelstand. Gewinnen Sie regional mehr Kunden und Patienten.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#kontakt" className="bg-gold-500 hover:bg-gold-600 text-navy-900 font-bold py-4 px-8 rounded text-lg transition-all hover:-translate-y-1 shadow-lg flex items-center justify-center gap-2">
              Kostenlose Erstberatung vereinbaren <ChevronRight className="w-5 h-5" />
            </a>
          </div>
        </motion.div>
      </section>

      {/* 2. WERTVERSPRECHEN */}
      <section id="service" className="py-20 px-6 md:px-12 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">Warum wir der richtige Partner sind</h2>
            <div className="w-24 h-1 bg-gold-500 mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white p-8 rounded-xl shadow-sm border border-gray-100"
            >
              <div className="w-14 h-14 bg-navy-900/5 rounded-lg flex items-center justify-center mb-6 text-navy-900">
                <Settings className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-3">Branchenspezifisch</h3>
              <p className="text-gray-600 leading-relaxed">
                Keine 08/15 Baukästen. Wir entwickeln Konzepte, die exakt zu den Anforderungen und Zielgruppen Ihres Betriebs passen.
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white p-8 rounded-xl shadow-sm border border-gray-100"
            >
              <div className="w-14 h-14 bg-navy-900/5 rounded-lg flex items-center justify-center mb-6 text-navy-900">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-3">Full-Service</h3>
              <p className="text-gray-600 leading-relaxed">
                Wir kümmern uns um alles: Von der schlüsselfertigen Ersteinrichtung über professionelle Texte und Bilder bis hin zu sicherem Hosting und DSGVO-Konformität.
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-white p-8 rounded-xl shadow-sm border border-gray-100"
            >
              <div className="w-14 h-14 bg-navy-900/5 rounded-lg flex items-center justify-center mb-6 text-navy-900">
                <MapPin className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-3">Regional & Persönlich</h3>
              <p className="text-gray-600 leading-relaxed">
                Ihr fester Ansprechpartner vor Ort. Kein anonymes Callcenter, sondern direkte Kommunikation auf Augenhöhe.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. BRANCHEN-KONZEPTE */}
      <section id="konzepte" className="py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">Unsere Design-Konzepte</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">So könnte Ihre neue Website aussehen – optimiert für Ihre Branche.</p>
            <div className="w-24 h-1 bg-gold-500 mx-auto mt-6 mb-8"></div>
            <div className="bg-gray-50 border border-gray-200 text-gray-700 text-sm p-4 rounded-lg flex gap-3 items-start max-w-2xl mx-auto text-left">
              <span className="text-lg leading-none">💡</span>
              <p>Diese Design-Vorschläge sind ein Beispiel. Ihr finales Design wird individuell nach Ihren Farben und Wünschen gestaltet.</p>
            </div>
          </div>

          <div className="space-y-20">
            {/* Konzept Medizin */}
            <div className="flex flex-col md:flex-row gap-10 items-center">
              <div className="w-full md:w-1/2 order-2 md:order-1">
                <div className="flex items-center gap-3 mb-4 text-petrol-600 font-semibold">
                  <Stethoscope className="w-6 h-6" />
                  <span className="uppercase tracking-wider text-sm">Webdesign für Ärzte & Praxen</span>
                </div>
                <h3 className="text-3xl font-bold text-navy-900 mb-4">Vertrauen & Seriosität für Ihre Arztpraxis</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Eine Arztpraxis-Website braucht vor allem eines: Vertrauen. Wir gestalten einen professionellen Online-Auftritt mit echten Teamfotos, der Patienten beruhigt und gleichzeitig praktisch ist.
                </p>
                <ul className="space-y-3 mb-8">
                  {[
                    "Klares, medizinisch-seriöses Design in Grün & Weiß",
                    "Online-Terminbuchung direkt auf der Website",
                    "Teamvorstellung mit professionellen Fotos",
                    "Übersichtliche Leistungen & Fachgebiete",
                    "Praxiszeiten, Anfahrt & Kontakt auf einen Blick",
                    "Optimiert für Google-Suchen wie „Arzt in [Ihrer Stadt]\""
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-700">
                      <CheckCircle2 className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="w-full md:w-1/2 order-1 md:order-2">
                <div className="rounded-xl overflow-hidden shadow-2xl border border-gray-200 bg-white">
                  <div className="bg-gray-100 px-4 py-3 border-b border-gray-200 flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    <div className="ml-4 bg-white px-3 py-1 rounded text-xs text-gray-500 flex-grow text-center font-mono border border-gray-200">
                      www.praxis-beispiel.de
                    </div>
                  </div>
                  <div className="relative aspect-[16/10] bg-emerald-50 flex overflow-hidden">
                    <div className="w-1/2 p-6 sm:p-8 flex flex-col justify-center z-10">
                      <div className="text-emerald-700 font-bold text-xs sm:text-sm mb-4 flex items-center gap-2">
                        <Stethoscope className="w-4 h-4" /> PRAXISMED
                      </div>
                      <h4 className="text-xl sm:text-3xl font-bold text-gray-900 mb-3 leading-tight">Ihre Gesundheit<br/>im Fokus</h4>
                      <p className="text-[10px] sm:text-xs text-gray-600 mb-6 max-w-[200px]">Moderne Diagnostik und persönliche Betreuung für die ganze Familie.</p>
                      <a href="#kontakt" className="bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] sm:text-xs px-4 py-2 rounded self-start font-medium transition-colors cursor-pointer shadow-md inline-block">
                        Online Termin
                      </a>
                    </div>
                    <div className="w-1/2 relative">
                      <img src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80" alt="Webdesign für Ärzte und Arztpraxen aus Stuttgart" className="absolute inset-0 w-full h-full object-cover" referrerPolicy="no-referrer" />
                      <div className="absolute inset-0 bg-gradient-to-r from-emerald-50 to-transparent"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Konzept Handwerk */}
            <div className="flex flex-col md:flex-row gap-10 items-center">
              <div className="w-full md:w-1/2">
                <div className="rounded-xl overflow-hidden shadow-2xl border border-gray-200 bg-white">
                  <div className="bg-gray-100 px-4 py-3 border-b border-gray-200 flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    <div className="ml-4 bg-white px-3 py-1 rounded text-xs text-gray-500 flex-grow text-center font-mono border border-gray-200">
                      www.meisterbetrieb-beispiel.de
                    </div>
                  </div>
                  <div className="relative aspect-[16/10] bg-gray-900 overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=800&q=80" alt="Webdesign für Handwerker, Dachdecker und Sanitärbetriebe" className="absolute inset-0 w-full h-full object-cover opacity-40 grayscale hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
                    <div className="absolute top-0 left-0 w-full p-5 flex justify-between items-center border-b border-white/10">
                      <div className="font-black text-white tracking-tighter text-lg">HOLZ<span className="text-orange-500">WERK</span></div>
                      <div className="text-white text-[10px] uppercase tracking-widest font-bold flex gap-4">
                        <span className="hidden sm:inline">Projekte</span>
                        <span className="hidden sm:inline">Team</span>
                        <span>Menü</span>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 w-full p-6 sm:p-8 bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent">
                      <div className="border-l-4 border-orange-500 pl-4 sm:pl-6">
                        <h4 className="text-2xl sm:text-4xl font-black text-white uppercase leading-none mb-3">Qualität<br/>aus Meisterhand</h4>
                        <a href="#kontakt" className="bg-orange-500 hover:bg-orange-400 text-white text-[10px] sm:text-xs font-bold px-5 py-2.5 mt-2 uppercase tracking-wider inline-block transition-colors cursor-pointer">
                          Angebot anfordern
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-full md:w-1/2">
                <div className="flex items-center gap-3 mb-4 text-petrol-600 font-semibold">
                  <Wrench className="w-6 h-6" />
                  <span className="uppercase tracking-wider text-sm">Webdesign für Handwerker</span>
                </div>
                <h3 className="text-3xl font-bold text-navy-900 mb-4">Stark & kompetent – Die Homepage für Ihren Handwerksbetrieb</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Ein Handwerksbetrieb braucht eine Website, die Stärke und Verlässlichkeit ausstrahlt. Mit echter Referenzgalerie und direktem Kontaktformular kommen die Aufträge zu Ihnen.
                </p>
                <ul className="space-y-3 mb-8">
                  {[
                    "Kraftvolles Design in Dunkel & Orange",
                    "Leistungsübersicht mit echten Projektfotos",
                    "Referenzgalerie mit abgeschlossenen Bauprojekten",
                    "Direktes Anfrageformular für schnelle Kontaktaufnahme",
                    "Zertifikate & Qualifikationen hervorheben",
                    "Lokales SEO: „Maurer in [Ihrer Stadt]\" bei Google finden"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-700">
                      <CheckCircle2 className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Konzept Gastronomie */}
            <div className="flex flex-col md:flex-row gap-10 items-center">
              <div className="w-full md:w-1/2 order-2 md:order-1">
                <div className="flex items-center gap-3 mb-4 text-petrol-600 font-semibold">
                  <Utensils className="w-6 h-6" />
                  <span className="uppercase tracking-wider text-sm">Webdesign für Gastronomie</span>
                </div>
                <h3 className="text-3xl font-bold text-navy-900 mb-4">Appetit auf mehr – Ihr Restaurant online im Rampenlicht</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Das Auge isst mit – besonders online. Wir kreieren eine geschmackvolle Website, die das Ambiente Ihres Restaurants einfängt und aus Besuchern echte Gäste macht.
                </p>
                <ul className="space-y-3 mb-8">
                  {[
                    "Edles Design in Dunkelgrau & Gold",
                    "Digitale, leicht pflegbare Speise- & Getränkekarte",
                    "Nahtlose Integration Ihres Tischreservierungssystems",
                    "Großflächige Fotogalerie für Speisen & Interieur",
                    "Prominente Platzierung von Öffnungszeiten & Anfahrt",
                    "Lokales SEO: Gefunden werden, wenn der Hunger kommt"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-700">
                      <CheckCircle2 className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="w-full md:w-1/2 order-1 md:order-2">
                <div className="rounded-xl overflow-hidden shadow-2xl border border-gray-200 bg-white">
                  <div className="bg-gray-100 px-4 py-3 border-b border-gray-200 flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    <div className="ml-4 bg-white px-3 py-1 rounded text-xs text-gray-500 flex-grow text-center font-mono border border-gray-200">
                      www.restaurant-beispiel.de
                    </div>
                  </div>
                  <div className="relative aspect-[16/10] bg-[#1a1a1a] flex flex-col overflow-hidden">
                    <div className="p-4 sm:p-6 text-center z-20 absolute top-0 w-full">
                      <div className="font-serif italic text-gold-500 text-xl tracking-widest">Gusto</div>
                    </div>
                    <div className="flex-grow relative flex items-center justify-center mt-12">
                      <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80" alt="Webdesign für Restaurants, Cafés und Gastronomie in Stuttgart" className="absolute inset-0 w-full h-full object-cover opacity-40" referrerPolicy="no-referrer" />
                      <div className="relative z-10 border border-gold-500/30 p-6 sm:p-8 text-center bg-black/50 backdrop-blur-sm mx-4 max-w-sm">
                        <h4 className="text-xl sm:text-3xl font-serif text-white mb-3">Kulinarische Momente</h4>
                        <p className="text-[10px] sm:text-xs text-gray-300 mb-6 font-light tracking-wide">Erleben Sie authentische Küche in einer Atmosphäre zum Wohlfühlen.</p>
                        <a href="#kontakt" className="border border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-black text-[10px] sm:text-xs px-6 py-2.5 uppercase tracking-widest transition-colors cursor-pointer inline-block">
                          Tisch reservieren
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Konzept Beautysalon */}
            <div className="flex flex-col md:flex-row gap-10 items-center">
              <div className="w-full md:w-1/2">
                <div className="rounded-xl overflow-hidden shadow-2xl border border-gray-200 bg-white">
                  <div className="bg-gray-100 px-4 py-3 border-b border-gray-200 flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    <div className="ml-4 bg-white px-3 py-1 rounded text-xs text-gray-500 flex-grow text-center font-mono border border-gray-200">
                      www.beauty-beispiel.de
                    </div>
                  </div>
                  <div className="relative aspect-[16/10] bg-rose-50 flex overflow-hidden">
                    <div className="w-5/12 relative">
                      <img src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80" alt="Webdesign für Kosmetikstudios, Friseure und Beautysalons" className="absolute inset-0 w-full h-full object-cover rounded-r-full shadow-2xl transform -translate-x-4" referrerPolicy="no-referrer" />
                    </div>
                    <div className="w-7/12 p-4 sm:p-8 flex flex-col justify-center items-center text-center z-10">
                      <div className="font-serif text-rose-800 text-xs sm:text-sm mb-4 tracking-widest uppercase">Glow Studio</div>
                      <h4 className="text-xl sm:text-3xl font-serif text-gray-800 mb-3 leading-tight">Zeit für Ihre<br/>Schönheit</h4>
                      <p className="text-[10px] sm:text-xs text-gray-600 mb-6 max-w-[180px]">Entspannen Sie in unserer Wohlfühloase und lassen Sie sich verwöhnen.</p>
                      <a href="#kontakt" className="bg-rose-800 hover:bg-rose-700 text-white text-[10px] sm:text-xs px-6 py-2.5 rounded-full uppercase tracking-widest transition-colors cursor-pointer shadow-lg inline-block">
                        Jetzt buchen
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-full md:w-1/2">
                <div className="flex items-center gap-3 mb-4 text-petrol-600 font-semibold">
                  <Sparkles className="w-6 h-6" />
                  <span className="uppercase tracking-wider text-sm">Webdesign für Kosmetik & Wellness</span>
                </div>
                <h3 className="text-3xl font-bold text-navy-900 mb-4">Eleganz & Stil für Ihren Beautysalon</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Ein Beautysalon lebt von Ästhetik und Atmosphäre. Wir gestalten eine elegante Website mit hochwertigen Fotos, die Ihre Leistungen perfekt in Szene setzt und Buchungen antreibt.
                </p>
                <ul className="space-y-3 mb-8">
                  {[
                    "Elegantes Design in Rosa & Weiß mit weichen Formen",
                    "Hochwertige Fotogalerie Ihrer Arbeiten",
                    "Online-Terminbuchung rund um die Uhr",
                    "Behandlungen & Preisliste übersichtlich dargestellt",
                    "Instagram-Feed-Integration möglich",
                    "Gefunden werden bei „Beautysalon in [Ihrer Stadt]\""
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-700">
                      <CheckCircle2 className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. DER "SORGLOS-FAKTOR" */}
      <section className="py-20 px-6 md:px-12 bg-navy-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <ShieldCheck className="w-16 h-16 text-gold-500 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Konzentrieren Sie sich auf Ihr Geschäft – wir machen den Rest.</h2>
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
            Für einen kleinen monatlichen Betrag sind wir Ihr digitaler Hausmeister. Wir halten Ihre Seite technisch aktuell, schützen sie vor Angriffen und sorgen für dauerhafte Rechtssicherheit (DSGVO).
          </p>
        </div>
      </section>

      {/* 5. PREIS-TRANSPARENZ */}
      <section id="preise" className="py-20 px-6 md:px-12 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">Transparente Preise</h2>
            <p className="text-lg text-gray-600">Keine versteckten Kosten. Die komplette Ersteinrichtung ist in jedem Paket bereits inklusive.</p>
            <div className="w-24 h-1 bg-gold-500 mx-auto mt-6"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Starter */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 flex flex-col">
              <h3 className="text-xl font-bold text-navy-900 mb-2">Starter</h3>
              <p className="text-gray-500 text-sm mb-6">Kompakt-Konzept für Gründer</p>
              <div className="text-4xl font-bold text-navy-900 mb-6">690€ <span className="text-lg text-gray-500 font-normal">zzgl. MwSt.</span></div>
              <ul className="space-y-4 mb-8 flex-grow">
                {[
                  "Bis zu 3 Unterseiten (z.B. Home, Leistungen, Kontakt)",
                  "Responsive Design (Mobile-First)",
                  "Kontaktformular & Google Maps",
                  "Basis SEO-Optimierung"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-700 text-sm">
                    <CheckCircle2 className="w-5 h-5 text-petrol-600 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a href="#kontakt" className="w-full block text-center bg-gray-100 hover:bg-gray-200 text-navy-900 font-bold py-3 px-6 rounded-lg transition-colors mt-auto">
                Kostenlos anfragen
              </a>
            </div>

            {/* Business */}
            <div className="bg-navy-900 rounded-xl shadow-xl border border-navy-800 p-8 flex flex-col relative transform md:-translate-y-4">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gold-500 text-navy-900 text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full">
                Am beliebtesten
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Business</h3>
              <p className="text-gray-400 text-sm mb-6">Komplett-Lösung für Etablierte</p>
              <div className="text-4xl font-bold text-white mb-6">1.190€ <span className="text-lg text-gray-400 font-normal">zzgl. MwSt.</span></div>
              <ul className="space-y-4 mb-8 flex-grow">
                {[
                  "Bis zu 8 Unterseiten",
                  "Individuelles Branchen-Design",
                  "Texterstellung (SEO-optimiert)",
                  "Integration von Buchungssystemen",
                  "Erweiterte SEO-Optimierung"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-300 text-sm">
                    <CheckCircle2 className="w-5 h-5 text-gold-500 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a href="#kontakt" className="w-full block text-center bg-gold-500 hover:bg-gold-600 text-navy-900 font-bold py-3 px-6 rounded-lg transition-colors mt-auto shadow-md">
                Kostenlos anfragen
              </a>
            </div>

            {/* Premium */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 flex flex-col">
              <h3 className="text-xl font-bold text-navy-900 mb-2">Premium</h3>
              <p className="text-gray-500 text-sm mb-6">Wachstums-Paket</p>
              <div className="text-4xl font-bold text-navy-900 mb-6">1.990€ <span className="text-lg text-gray-500 font-normal">zzgl. MwSt.</span></div>
              <ul className="space-y-4 mb-8 flex-grow">
                {[
                  "Unbegrenzte Unterseiten",
                  "Premium Custom Design",
                  "Professionelles Fotoshooting (regional)",
                  "Blog / News-System",
                  "Performance & Security Setup"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-700 text-sm">
                    <CheckCircle2 className="w-5 h-5 text-petrol-600 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a href="#kontakt" className="w-full block text-center bg-gray-100 hover:bg-gray-200 text-navy-900 font-bold py-3 px-6 rounded-lg transition-colors mt-auto">
                Kostenlos anfragen
              </a>
            </div>
          </div>

          {/* Wartungspaket Banner */}
          <div className="bg-petrol-600 rounded-xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex-1">
              <h4 className="text-2xl font-bold mb-2">Monatliches Wartungspaket</h4>
              <p className="text-petrol-100">Hosting, Updates, Backups & DSGVO-Sicherheit inklusive.</p>
            </div>
            <div className="flex items-center gap-6 flex-col sm:flex-row">
              <div className="text-3xl font-bold whitespace-nowrap">
                39€ <span className="text-base font-normal text-petrol-200">/ Monat</span>
              </div>
              <a href="#kontakt" className="bg-white text-petrol-600 hover:bg-gray-100 font-bold py-3 px-6 rounded-lg transition-colors whitespace-nowrap">
                Dazu buchen
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQ BEREICH */}
      <section id="faq" className="py-20 px-6 md:px-12 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">Häufig gestellte Fragen</h2>
            <p className="text-lg text-gray-600">Alles, was Sie über unsere Kosten, Angebote und das Hosting wissen müssen.</p>
            <div className="w-24 h-1 bg-gold-500 mx-auto mt-6"></div>
          </div>
          
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-gray-200 rounded-xl bg-gray-50 overflow-hidden">
                <button 
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex cursor-pointer items-center justify-between gap-1.5 p-6 text-navy-900 font-semibold text-left"
                >
                  <h3 className="text-lg">{faq.question}</h3>
                  <span className="relative w-5 h-5 shrink-0">
                    {openFaq === i ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </span>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                    {typeof faq.answer === 'string' ? <p>{faq.answer}</p> : faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. KONTAKT-SEKTION */}
      <section id="kontakt" className="py-20 px-6 md:px-12 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden flex flex-col md:flex-row">
            <div className="bg-navy-900 text-white p-10 md:w-2/5 flex flex-col justify-center">
              <h2 className="text-3xl font-bold mb-6">Lassen Sie uns über Ihr Vorhaben sprechen.</h2>
              <p className="text-gray-300 mb-8">
                Kostenlos und unverbindlich. Wir beraten Sie gerne zu den Möglichkeiten für Ihr Unternehmen.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-gray-300">
                  <Phone className="w-5 h-5 text-gold-500" />
                  <a href="tel:01345554445" className="hover:text-gold-500 transition-colors">0134 5554445</a>
                </div>
                <div className="flex items-center gap-3 text-gray-300">
                  <Mail className="w-5 h-5 text-gold-500" />
                  <a href="mailto:hallo@regio-digital.de" className="hover:text-gold-500 transition-colors">hallo@regio-digital.de</a>
                </div>
              </div>
            </div>
            <div className="p-10 md:w-3/5">
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Name / Unternehmen</label>
                  <input 
                    type="text" 
                    id="name" 
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-navy-900 focus:border-navy-900 outline-none transition-colors"
                    placeholder="Max Mustermann GmbH"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="branche" className="block text-sm font-medium text-gray-700 mb-1">Branche</label>
                  <select 
                    id="branche" 
                    value={formState.branche}
                    onChange={(e) => setFormState({ ...formState, branche: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-navy-900 focus:border-navy-900 outline-none transition-colors bg-white"
                    required
                  >
                    <option value="">Bitte wählen...</option>
                    <option value="Handwerk">Handwerk</option>
                    <option value="Medizin & Gesundheit">Medizin & Gesundheit</option>
                    <option value="Gastronomie">Gastronomie</option>
                    <option value="Dienstleistung">Dienstleistung</option>
                    <option value="Andere">Andere</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="telefon" className="block text-sm font-medium text-gray-700 mb-1">Telefonnummer</label>
                  <input 
                    type="tel" 
                    id="telefon" 
                    value={formState.telefon}
                    onChange={(e) => setFormState({ ...formState, telefon: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-navy-900 focus:border-navy-900 outline-none transition-colors"
                    placeholder="Für einen Rückruf"
                    required
                  />
                </div>
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className={`w-full bg-navy-900 hover:bg-navy-800 text-white font-bold py-4 px-6 rounded-lg transition-all hover:-translate-y-0.5 shadow-md ${isSubmitting ? 'opacity-70 cursor-wait' : ''}`}
                >
                  {isSubmitting ? 'Wird gesendet...' : 'Beratung anfragen'}
                </button>
                {submitMessage && (
                  <p className={`text-sm text-center mt-4 ${submitMessage.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>
                    {submitMessage.text}
                  </p>
                )}
                <p className="text-xs text-gray-500 text-center mt-4">
                  Ihre Daten werden vertraulich behandelt und nicht an Dritte weitergegeben.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
