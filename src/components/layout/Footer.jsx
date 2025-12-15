import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram, Clock, Heart } from 'lucide-react';
import Logo from '../common/Logo';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const services = [
    { name: 'Curaciones Simples', href: '/#servicios' },
    { name: 'Curaciones Avanzadas', href: '/#servicios' },
    { name: 'Retiro de Suturas', href: '/#servicios' },
    { name: 'Administración de Tratamientos', href: '/#servicios' },
    { name: 'Procedimientos de Enfermería', href: '/#servicios' },
    { name: 'Traslado de Pacientes', href: '/#servicios' },
  ];

  const quickLinks = [
    { name: 'Inicio', href: '/' },
    { name: 'Servicios', href: '/#servicios' },
    { name: 'Nosotros', href: '/#nosotros' },
    { name: 'Testimonios', href: '/#testimonios' },
    { name: 'Contacto', href: '/#contacto' },
    { name: 'Agendar Hora', href: '/agendar' },
  ];

  return (
    <footer className="bg-primary-800 text-white">
      {/* Main Footer */}
      <div className="container-custom py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                <Heart className="w-6 h-6 text-accent-400" />
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <span className="font-display font-bold text-lg text-white leading-none">
                    centro
                  </span>
                  <span className="text-accent-400">♥</span>
                </div>
                <span className="font-display font-extrabold text-lg text-white leading-none tracking-wide">
                  BENAVENTE
                </span>
              </div>
            </div>
            <p className="text-primary-200 text-sm leading-relaxed mb-6">
              Brindamos atención de salud profesional con calidez humana. 
              Nuestro equipo está comprometido con tu bienestar.
            </p>
            
            {/* Social Media */}
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com/centrobenavente"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent-500 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="font-display font-bold text-lg mb-6">Servicios</h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.name}>
                  <a
                    href={service.href}
                    className="text-primary-200 hover:text-white text-sm transition-colors"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="font-display font-bold text-lg mb-6">Enlaces</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-primary-200 hover:text-white text-sm transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="font-display font-bold text-lg mb-6">Contacto</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+56910155119"
                  className="flex items-start gap-3 text-primary-200 hover:text-white transition-colors"
                >
                  <Phone className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-sm">+56 9 1015 5119</span>
                    <span className="text-xs text-primary-300">WhatsApp disponible</span>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href="mailto:saludbenavente@gmail.com"
                  className="flex items-center gap-3 text-primary-200 hover:text-white transition-colors text-sm"
                >
                  <Mail className="w-5 h-5 flex-shrink-0" />
                  saludbenavente@gmail.com
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-primary-200">
                  <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-sm">Benavente 85</span>
                    <span className="text-xs text-primary-300">Ovalle, Chile</span>
                  </div>
                </div>
              </li>
              <li>
                <div className="flex items-start gap-3 text-primary-200">
                  <Clock className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-sm">Lunes a Viernes: 8:00 - 18:00</span>
                    <span className="text-xs text-primary-300">Sábado: 9:00 - 14:00</span>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-700">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-primary-300">
            <p>
              © {currentYear} Procedimientos X-Press SPA. RUT: 78.022.568-8. Todos los derechos reservados.
            </p>
            <div className="flex items-center gap-6">
              <a href="/privacidad" className="hover:text-white transition-colors">
                Política de Privacidad
              </a>
              <a href="/terminos" className="hover:text-white transition-colors">
                Términos de Servicio
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
