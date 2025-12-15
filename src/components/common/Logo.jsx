import { Link } from 'react-router-dom';

const Logo = ({ className = '', showText = true, size = 'default' }) => {
  const sizes = {
    small: { icon: 'w-8 h-8', text: 'text-lg' },
    default: { icon: 'w-10 h-10', text: 'text-xl' },
    large: { icon: 'w-14 h-14', text: 'text-2xl' },
  };

  const { icon, text } = sizes[size] || sizes.default;

  return (
    <Link to="/" className={`flex items-center gap-3 group ${className}`}>
      {/* Logo Icon - Cactus con corazón/pulso estilizado */}
      <div className={`${icon} relative flex-shrink-0`}>
        <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          {/* Cactus principal */}
          <path
            d="M24 8C24 8 24 4 20 4C16 4 16 8 16 8V20H12C12 20 8 20 8 16C8 12 12 12 12 12"
            stroke="#1E3A5F"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="group-hover:stroke-primary-600 transition-colors"
          />
          <path
            d="M24 8V36"
            stroke="#1E3A5F"
            strokeWidth="2.5"
            strokeLinecap="round"
            className="group-hover:stroke-primary-600 transition-colors"
          />
          <path
            d="M24 14C24 14 24 10 28 10C32 10 32 14 32 14V24H36C36 24 40 24 40 20C40 16 36 16 36 16"
            stroke="#1E3A5F"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="group-hover:stroke-primary-600 transition-colors"
          />
          {/* Base */}
          <path
            d="M16 36H32"
            stroke="#1E3A5F"
            strokeWidth="2.5"
            strokeLinecap="round"
            className="group-hover:stroke-primary-600 transition-colors"
          />
          {/* Línea de pulso */}
          <path
            d="M4 28H12L15 24L18 32L21 26L24 30L27 22L30 28H36"
            stroke="#4A90A4"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="group-hover:stroke-primary-500 transition-colors"
          />
          {/* Corazón pequeño */}
          <path
            d="M42 12C42 10 40 8 38 8C36 8 35 9 35 9C35 9 34 8 32 8C30 8 28 10 28 12C28 16 35 20 35 20C35 20 42 16 42 12Z"
            fill="#E74C3C"
            className="group-hover:animate-heartbeat"
          />
        </svg>
      </div>

      {/* Texto del logo */}
      {showText && (
        <div className="flex flex-col">
          <div className="flex items-center gap-1">
            <span className={`font-display font-bold ${text} text-primary-800 leading-none`}>
              centro
            </span>
            <span className="text-accent-500 text-lg">♥</span>
          </div>
          <span className={`font-display font-extrabold ${text} text-primary-800 leading-none tracking-wide`}>
            BENAVENTE
          </span>
          <span className="text-[10px] text-slate-500 tracking-wider uppercase mt-0.5">
            Procedimientos y atenciones de salud
          </span>
        </div>
      )}
    </Link>
  );
};

export default Logo;
