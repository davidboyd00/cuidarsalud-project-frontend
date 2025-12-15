import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Heart,
  Stethoscope,
  Syringe,
  Scissors,
  Car,
  Activity,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Check,
  Star,
  ArrowRight,
  Clock,
  Shield,
  Users,
  ChevronRight,
} from 'lucide-react';
import { Button, Loading } from '../../components/common';
import { servicesAPI, reviewsAPI, contentAPI, contactAPI } from '../../services/api';
import toast from 'react-hot-toast';

const iconMap = {
  heart: Heart,
  stethoscope: Stethoscope,
  syringe: Syringe,
  scissors: Scissors,
  car: Car,
  activity: Activity,
};

const HomePage = () => {
  const [services, setServices] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [sendingMessage, setSendingMessage] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [servicesRes, reviewsRes] = await Promise.all([
          servicesAPI.getAll(),
          reviewsAPI.getAll({ featured: true }),
        ]);
        setServices(servicesRes.data.data || []);
        setReviews(reviewsRes.data.data || []);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setSendingMessage(true);
    try {
      await contactAPI.send(contactForm);
      toast.success('¡Mensaje enviado! Te contactaremos pronto.');
      setContactForm({ name: '', email: '', phone: '', message: '' });
    } catch (error) {
      toast.error('Error al enviar el mensaje. Intenta nuevamente.');
    } finally {
      setSendingMessage(false);
    }
  };

  if (loading) {
    return <Loading fullScreen />;
  }

  return (
    <div className="overflow-hidden">
      {/* ==================== HERO SECTION ==================== */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-slate-50 via-primary-50/30 to-slate-50 pt-20">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-10 w-72 h-72 bg-primary-200/30 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent-200/20 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-100/40 rounded-full blur-3xl" />
        </div>

        <div className="container-custom relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-center lg:text-left">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-soft mb-8 animate-fade-in">
                <span className="w-2 h-2 bg-accent-500 rounded-full animate-pulse" />
                <span className="text-sm font-medium text-slate-600">
                  Atención profesional en Ovalle
                </span>
              </div>

              {/* Title */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-800 mb-6 animate-slide-up">
                Procedimientos y atenciones de{' '}
                <span className="relative">
                  <span className="text-accent-500">salud</span>
                  <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none">
                    <path d="M2 8C50 2 150 2 198 8" stroke="#4A90A4" strokeWidth="3" strokeLinecap="round"/>
                  </svg>
                </span>
                {' '}a domicilio
              </h1>

              {/* Description */}
              <p className="text-lg text-slate-600 mb-8 max-w-xl mx-auto lg:mx-0 animate-slide-up animate-delay-100">
                Equipo de profesionales de enfermería certificados. Curaciones, 
                administración de tratamientos, retiro de suturas y más servicios 
                con la calidez que te mereces.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-slide-up animate-delay-200">
                <Link to="/agendar">
                  <Button variant="primary" size="lg" className="w-full sm:w-auto">
                    <Calendar className="w-5 h-5" />
                    Agendar Hora
                  </Button>
                </Link>
                <a href="https://wa.me/56910155119" target="_blank" rel="noopener noreferrer">
                  <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                    <Phone className="w-5 h-5" />
                    WhatsApp
                  </Button>
                </a>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mt-12 animate-slide-up animate-delay-300">
                {[
                  { number: '500+', label: 'Pacientes' },
                  { number: '10+', label: 'Profesionales' },
                  { number: '98%', label: 'Satisfacción' },
                ].map((stat, index) => (
                  <div key={index} className="text-center lg:text-left">
                    <div className="text-2xl md:text-3xl font-display font-bold text-primary-700">
                      {stat.number}
                    </div>
                    <div className="text-sm text-slate-500">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Content - Hero Image/Illustration */}
            <div className="relative hidden lg:block animate-fade-in">
              <div className="relative">
                {/* Main circle background */}
                <div className="w-[500px] h-[500px] bg-gradient-to-br from-primary-100 to-primary-200/50 rounded-full mx-auto flex items-center justify-center">
                  {/* Inner decorative elements */}
                  <div className="w-[400px] h-[400px] bg-white/60 rounded-full flex items-center justify-center shadow-soft">
                    <div className="text-center">
                      {/* Stylized cactus with heart icon */}
                      <div className="w-32 h-32 mx-auto mb-4">
                        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                          {/* Simplified cactus */}
                          <path
                            d="M50 20V80M50 20C50 15 45 10 40 10C35 10 30 15 30 20V45M50 35C50 30 55 25 60 25C65 25 70 30 70 35V55"
                            stroke="#1E3A5F"
                            strokeWidth="6"
                            strokeLinecap="round"
                          />
                          {/* Pulse line */}
                          <path
                            d="M10 60H25L32 50L40 70L48 55L55 65L62 45L70 60H90"
                            stroke="#4A90A4"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          {/* Heart */}
                          <path
                            d="M80 25C80 20 75 15 70 15C65 15 62 18 62 18C62 18 59 15 54 15C49 15 44 20 44 25C44 35 62 45 62 45C62 45 80 35 80 25Z"
                            fill="#E74C3C"
                          />
                        </svg>
                      </div>
                      <p className="font-display font-bold text-xl text-primary-800">Centro Benavente</p>
                      <p className="text-sm text-slate-500">Cuidamos de ti</p>
                    </div>
                  </div>
                </div>

                {/* Floating cards */}
                <div className="absolute top-10 -left-10 bg-white rounded-2xl shadow-card p-4 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-accent-100 rounded-full flex items-center justify-center">
                      <Heart className="w-5 h-5 text-accent-500" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-800">Atención 24/7</div>
                      <div className="text-xs text-slate-500">Emergencias</div>
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-20 -right-10 bg-white rounded-2xl shadow-card p-4 animate-float animate-delay-200">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                      <Shield className="w-5 h-5 text-primary-600" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-800">Profesionales</div>
                      <div className="text-xs text-slate-500">Certificados</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary-300 rounded-full flex items-start justify-center p-1">
            <div className="w-1.5 h-3 bg-primary-400 rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* ==================== SERVICES SECTION ==================== */}
      <section id="servicios" className="section bg-white">
        <div className="container-custom">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="section-subtitle">Nuestros Servicios</span>
            <h2 className="section-title">
              Atención integral para tu{' '}
              <span className="text-accent-500">bienestar</span>
            </h2>
            <p className="section-description mx-auto mt-4">
              Ofrecemos una amplia gama de servicios de enfermería profesional 
              adaptados a tus necesidades, siempre con la mejor calidad.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const IconComponent = iconMap[service.icon] || Heart;
              return (
                <div
                  key={service.id}
                  className="card-hover group"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Icon */}
                  <div className="w-14 h-14 bg-gradient-to-br from-primary-100 to-primary-50 rounded-2xl flex items-center justify-center mb-6 group-hover:from-primary-500 group-hover:to-primary-400 transition-all duration-300">
                    <IconComponent className="w-7 h-7 text-primary-600 group-hover:text-white transition-colors" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-display font-bold text-primary-800 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                    {service.shortDescription || service.description}
                  </p>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <div>
                      <span className="text-2xl font-display font-bold text-primary-700">
                        ${Number(service.price).toLocaleString('es-CL')}
                      </span>
                      {service.priceType === 'HOURLY' && (
                        <span className="text-sm text-slate-500">/hora</span>
                      )}
                    </div>
                    <Link to={`/agendar?servicio=${service.id}`}>
                      <Button variant="primary" size="sm">
                        Agendar
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== WHY US SECTION ==================== */}
      <section className="section bg-gradient-to-br from-primary-800 to-primary-900 text-white relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary-700/50 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent-500/20 rounded-full blur-3xl" />
        </div>

        <div className="container-custom relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div>
              <span className="text-primary-300 font-semibold uppercase tracking-wider text-sm mb-3 block">
                ¿Por qué elegirnos?
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
                Cuidamos de ti como si fueras de{' '}
                <span className="text-accent-400">nuestra familia</span>
              </h2>
              <p className="text-primary-200 text-lg mb-8">
                En Centro Benavente nos comprometemos a brindarte la mejor 
                atención de salud, con profesionalismo y calidez humana.
              </p>

              {/* Features List */}
              <div className="space-y-4">
                {[
                  { icon: Shield, text: 'Personal certificado y con experiencia comprobable' },
                  { icon: Clock, text: 'Puntualidad y compromiso en cada atención' },
                  { icon: Heart, text: 'Trato humano y personalizado' },
                  { icon: Users, text: 'Equipo multidisciplinario a tu disposición' },
                ].map((feature, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <feature.icon className="w-5 h-5 text-accent-400" />
                    </div>
                    <span className="text-primary-100">{feature.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Content - Stats Cards */}
            <div className="grid grid-cols-2 gap-6">
              {[
                { number: '5+', label: 'Años de experiencia', icon: Calendar },
                { number: '500+', label: 'Pacientes atendidos', icon: Users },
                { number: '98%', label: 'Satisfacción', icon: Star },
                { number: '24/7', label: 'Disponibilidad', icon: Clock },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center hover:bg-white/15 transition-colors"
                >
                  <stat.icon className="w-8 h-8 text-accent-400 mx-auto mb-3" />
                  <div className="text-3xl font-display font-bold text-white mb-1">
                    {stat.number}
                  </div>
                  <div className="text-sm text-primary-300">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== TESTIMONIALS SECTION ==================== */}
      <section id="testimonios" className="section bg-slate-50">
        <div className="container-custom">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="section-subtitle">Testimonios</span>
            <h2 className="section-title">
              Lo que dicen nuestros{' '}
              <span className="text-accent-500">pacientes</span>
            </h2>
          </div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <div key={review.id} className="card-hover">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < review.rating
                          ? 'text-yellow-400 fill-yellow-400'
                          : 'text-slate-200'
                      }`}
                    />
                  ))}
                </div>

                {/* Content */}
                <p className="text-slate-600 mb-6 italic">"{review.content}"</p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 font-bold">
                    {review.name[0]}
                  </div>
                  <div>
                    <div className="font-semibold text-slate-800">{review.name}</div>
                    <div className="text-sm text-slate-500">{review.role || 'Paciente'}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CONTACT SECTION ==================== */}
      <section id="contacto" className="section bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Left - Contact Info */}
            <div>
              <span className="section-subtitle">Contacto</span>
              <h2 className="section-title mb-6">
                Estamos aquí para{' '}
                <span className="text-accent-500">ayudarte</span>
              </h2>
              <p className="text-slate-600 mb-8">
                ¿Tienes dudas sobre nuestros servicios? Contáctanos y te 
                responderemos a la brevedad.
              </p>

              {/* Contact Cards */}
              <div className="space-y-4">
                <a
                  href="tel:+56910155119"
                  className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl hover:bg-primary-50 transition-colors group"
                >
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center group-hover:bg-primary-500 transition-colors">
                    <Phone className="w-6 h-6 text-primary-600 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-500">Teléfono / WhatsApp</div>
                    <div className="font-semibold text-slate-800">+56 9 1015 5119</div>
                  </div>
                </a>

                <a
                  href="mailto:saludbenavente@gmail.com"
                  className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl hover:bg-primary-50 transition-colors group"
                >
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center group-hover:bg-primary-500 transition-colors">
                    <Mail className="w-6 h-6 text-primary-600 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-500">Correo electrónico</div>
                    <div className="font-semibold text-slate-800">saludbenavente@gmail.com</div>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-500">Dirección</div>
                    <div className="font-semibold text-slate-800">Benavente 85, Ovalle</div>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                    <Clock className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-500">Horario</div>
                    <div className="font-semibold text-slate-800">Lun-Vie: 8:00-18:00 | Sáb: 9:00-14:00</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Contact Form */}
            <div className="card">
              <h3 className="text-xl font-display font-bold text-primary-800 mb-6">
                Envíanos un mensaje
              </h3>
              <form onSubmit={handleContactSubmit} className="space-y-5">
                <div>
                  <label className="label">Nombre completo</label>
                  <input
                    type="text"
                    className="input"
                    placeholder="Tu nombre"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="label">Correo electrónico</label>
                  <input
                    type="email"
                    className="input"
                    placeholder="tu@email.com"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="label">Teléfono (opcional)</label>
                  <input
                    type="tel"
                    className="input"
                    placeholder="+56 9 XXXX XXXX"
                    value={contactForm.phone}
                    onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                  />
                </div>
                <div>
                  <label className="label">Mensaje</label>
                  <textarea
                    className="input min-h-[120px] resize-none"
                    placeholder="¿En qué podemos ayudarte?"
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    required
                  />
                </div>
                <Button
                  type="submit"
                  variant="primary"
                  className="w-full"
                  disabled={sendingMessage}
                >
                  {sendingMessage ? 'Enviando...' : 'Enviar Mensaje'}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== CTA SECTION ==================== */}
      <section className="py-16 bg-gradient-to-r from-primary-600 to-primary-500">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
              <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-2">
                ¿Necesitas atención de salud?
              </h2>
              <p className="text-primary-100">
                Agenda tu hora ahora y recibe atención profesional
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/agendar">
                <Button variant="white" size="lg">
                  <Calendar className="w-5 h-5" />
                  Agendar Hora
                </Button>
              </Link>
              <a href="https://wa.me/56910155119" target="_blank" rel="noopener noreferrer">
                <Button variant="secondary" size="lg" className="border-white text-white hover:bg-white/10">
                  <Phone className="w-5 h-5" />
                  WhatsApp
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
