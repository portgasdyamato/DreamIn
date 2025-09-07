import { useState } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { AspectRatio } from './ui/aspect-ratio';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Smartphone, Monitor, Palette, Code } from 'lucide-react';

interface ThemeCardProps {
  title: string;
  description: string;
  theme: string;
  imageUrl: string;
  colors: string[];
  features: string[];
  mockupType: 'mobile' | 'desktop';
  onViewTheme?: () => void;
}

export function ThemeCard({ 
  title, 
  description, 
  theme, 
  imageUrl, 
  colors, 
  features,
  mockupType,
  onViewTheme 
}: ThemeCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="group overflow-hidden transition-all duration-700 hover:-translate-y-3 hover:scale-105 rounded-3xl relative"
      style={{
        background: `linear-gradient(135deg, 
          rgba(255, 255, 255, 0.1), 
          rgba(255, 255, 255, 0.05), 
          rgba(255, 255, 255, 0.1))`,
        backdropFilter: 'blur(25px)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        boxShadow: `
          0 20px 40px rgba(0, 0, 0, 0.3),
          inset 0 1px 0 rgba(255, 255, 255, 0.1),
          inset 0 -1px 0 rgba(255, 255, 255, 0.05)
        `
      }}
      onMouseEnter={() => {
        setIsHovered(true);
      }}
      onMouseLeave={() => {
        setIsHovered(false);
      }}
    >
      <div className="relative">
        <AspectRatio ratio={16/11}>
          <ImageWithFallback
            src={imageUrl}
            alt={title}
            className="object-cover w-full h-full transition-transform duration-300 opacity-80"
            style={{
              transform: isHovered ? 'scale(1.05)' : 'scale(1)'
            }}
          />
        </AspectRatio>
        <div className="absolute top-3 left-3">
          <Badge className="bg-white/25 backdrop-blur-xl text-white/95 border-white/40 shadow-lg">
            {mockupType === 'mobile' ? (
              <Smartphone className="w-3 h-3 mr-1" />
            ) : (
              <Monitor className="w-3 h-3 mr-1" />
            )}
            {mockupType === 'mobile' ? 'Mobile' : 'Desktop'}
          </Badge>
        </div>
        <div className="absolute top-3 right-3">
          <Badge className="bg-gradient-to-r from-blue-500 to-purple-600 backdrop-blur-xl text-white border-0 shadow-lg">
            <Palette className="w-3 h-3 mr-1" />
            Generated
          </Badge>
        </div>
      </div>
      
      <div className="p-4 space-y-3">
        <div className="space-y-1">
          <h3 className="text-lg text-white/95 font-medium">{title}</h3>
          <p className="text-white/75 text-xs leading-relaxed">{description}</p>
        </div>

        <div className="space-y-2">
          <div>
            <p className="text-xs text-white/70 mb-1">Theme Input:</p>
            <Badge className="text-xs bg-white/15 text-white/90 border-white/30 backdrop-blur-sm">
              "{theme}"
            </Badge>
          </div>

          <div>
            <p className="text-xs text-white/70 mb-1">Color Palette:</p>
            <div className="flex gap-1.5">
              {colors.map((color, index) => (
                <div 
                  key={index}
                  className="w-5 h-5 rounded-full border-2 border-white/40 shadow-lg backdrop-blur-sm group-hover:scale-110 transition-transform duration-300"
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs text-white/70 mb-1">Key Features:</p>
            <div className="flex flex-wrap gap-1">
              {features.map((feature, index) => (
                <Badge key={index} className="text-xs bg-white/15 text-white/85 border-white/30 backdrop-blur-sm">
                  {feature}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-2">
          <button
            className="w-full py-2.5 px-3 rounded-xl text-white/90 font-light transition-all duration-500 flex items-center justify-center gap-2"
            style={{
              background: `linear-gradient(135deg, 
                rgba(255, 255, 255, 0.1), 
                rgba(255, 255, 255, 0.05))`,
              backdropFilter: 'blur(15px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              boxShadow: `
                0 8px 20px rgba(0, 0, 0, 0.1),
                inset 0 1px 0 rgba(255, 255, 255, 0.1)
              `
            }}
            onClick={onViewTheme}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = `linear-gradient(135deg, 
                rgba(255, 255, 255, 0.15), 
                rgba(255, 255, 255, 0.08))`;
              e.currentTarget.style.color = 'rgba(255, 255, 255, 0.95)';
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = `
                0 12px 30px rgba(0, 0, 0, 0.15),
                inset 0 1px 0 rgba(255, 255, 255, 0.15)
              `;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = `linear-gradient(135deg, 
                rgba(255, 255, 255, 0.1), 
                rgba(255, 255, 255, 0.05))`;
              e.currentTarget.style.color = 'rgba(255, 255, 255, 0.9)';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = `
                0 8px 20px rgba(0, 0, 0, 0.1),
                inset 0 1px 0 rgba(255, 255, 255, 0.1)
              `;
            }}
          >
            <Code className="w-3.5 h-3.5" />
            Experience Theme
          </button>
        </div>
      </div>
    </div>
  );
}