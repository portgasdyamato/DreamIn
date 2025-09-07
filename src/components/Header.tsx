import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Palette, Github, Twitter, Menu } from 'lucide-react';
import dreamInLogo from 'figma:asset/8d141e4d3dd8d38234957a247c1bb4e97302ea4a.png';

interface HeaderProps {
  onGetStarted: () => void;
  onNavigation?: (section: string) => void;
}
export function Header({
  onGetStarted,
  onNavigation,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-50">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 max-w-7xl mx-auto">
          {/* Logo */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            <div 
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl flex items-center justify-center relative overflow-hidden transition-all duration-300 hover:scale-105 p-1"
              style={{
                background: `linear-gradient(135deg, rgba(255, 255, 255, 0.15), rgba(255, 255, 255, 0.1))`,
                backdropFilter: 'blur(15px)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                boxShadow: `
                  0 10px 25px rgba(0, 0, 0, 0.2),
                  inset 0 1px 0 rgba(255, 255, 255, 0.2)
                `
              }}
            >
              <img 
                src={dreamInLogo} 
                alt="DreamIn Logo" 
                className="w-full h-full object-contain drop-shadow-lg pixelated"
                style={{
                  imageRendering: 'pixelated',
                  imageRendering: 'crisp-edges'
                }}
              />
            </div>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <span className="text-xl sm:text-2xl text-white/95 font-brand">DreamIn</span>
              <Badge className="text-xs bg-white/10 text-white/80 border-white/20 hover:bg-white/20 transition-all duration-300">
                Beta
              </Badge>
            </div>
          </div>

          {/* Navigation - Hidden on mobile */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            <button 
              onClick={() => onNavigation?.('gallery')}
              className="text-base xl:text-lg text-white/80 hover:text-white/95 transition-all duration-300 hover:scale-105 relative group py-2"
            >
              Gallery
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 group-hover:w-full transition-all duration-300"></div>
            </button>
            <button 
              onClick={() => onNavigation?.('how-it-works')}
              className="text-base xl:text-lg text-white/80 hover:text-white/95 transition-all duration-300 hover:scale-105 relative group py-2"
            >
              How it Works
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 group-hover:w-full transition-all duration-300"></div>
            </button>
            <button 
              onClick={() => onNavigation?.('pricing')}
              className="text-base xl:text-lg text-white/80 hover:text-white/95 transition-all duration-300 hover:scale-105 relative group py-2"
            >
              Pricing
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 group-hover:w-full transition-all duration-300"></div>
            </button>
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            {/* Social Links - Hidden on small screens */}
            <div className="hidden sm:flex items-center space-x-2 sm:space-x-3">
              <a 
                href="https://github.com/portgasdyamato" 
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl flex items-center justify-center text-white/80 hover:text-white transition-all duration-300 hover:scale-110"
                style={{
                  background: `rgba(255, 255, 255, 0.1)`,
                  backdropFilter: 'blur(15px)',
                  border: '1px solid rgba(255, 255, 255, 0.25)'
                }}
              >
                <Github className="w-5 h-5 sm:w-6 sm:h-6" />
              </a>
        
              <a 
                href="https://www.linkedin.com/in/ethsakshi/" 
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl flex items-center justify-center text-white/80 hover:text-white transition-all duration-300 hover:scale-110"
                style={{
                  background: `rgba(255, 255, 255, 0.1)`,
                  backdropFilter: 'blur(15px)',
                  border: '1px solid rgba(255, 255, 255, 0.25)'
                }}
              >
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
        
            <button onClick={onGetStarted}
              className="px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl text-base sm:text-lg text-white font-medium transition-all duration-300 relative overflow-hidden group"
              style={{
                background: `linear-gradient(135deg, 
                  rgba(59, 130, 246, 0.9), 
                  rgba(147, 51, 234, 0.9))`,
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                boxShadow: `
                  0 12px 30px rgba(59, 130, 246, 0.4),
                  inset 0 1px 0 rgba(255, 255, 255, 0.2)
                `
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = `linear-gradient(135deg, 
                  rgba(59, 130, 246, 1), 
                  rgba(147, 51, 234, 1))`;
                e.currentTarget.style.transform = 'translateY(-2px) scale(1.02)';
                e.currentTarget.style.boxShadow = `
                  0 20px 40px rgba(59, 130, 246, 0.5),
                  inset 0 1px 0 rgba(255, 255, 255, 0.3)
                `;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = `linear-gradient(135deg, 
                  rgba(59, 130, 246, 0.9), 
                  rgba(147, 51, 234, 0.9))`;
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = `
                  0 12px 30px rgba(59, 130, 246, 0.4),
                  inset 0 1px 0 rgba(255, 255, 255, 0.2)
                `;
              }}
            >
              <span className="hidden sm:inline">Try Now</span>
              <span className="sm:hidden">Start</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}