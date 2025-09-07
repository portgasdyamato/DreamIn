import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Sparkles, Wand2, Palette, Zap, Mountain, Brain, Gamepad2, Leaf, Grid, Camera, Loader2 } from 'lucide-react';

const moodOptions = [
  {
    id: "cozy-diary",
    title: "Cozy Diary App",
    description: "Warm pastels with mood tracking",
    icon: Leaf,
    gradient: "from-orange-200 to-pink-200",
    prompt: "Cozy diary app with warm pastels + mood tracker"
  },
  {
    id: "cyberpunk-marketplace", 
    title: "Cyberpunk Marketplace",
    description: "Neon colors with glitch effects",
    icon: Zap,
    gradient: "from-purple-600 to-cyan-500",
    prompt: "Cyberpunk marketplace with neon + glitch effects"
  },
  {
    id: "zen-meditation",
    title: "Zen Meditation App", 
    description: "Soft gradients and peaceful vibes",
    icon: Mountain,
    gradient: "from-blue-200 to-teal-200",
    prompt: "Zen meditation app with soft gradients"
  },
  {
    id: "futuristic-dashboard",
    title: "AI Dashboard",
    description: "Glassmorphism with neural networks",
    icon: Brain,
    gradient: "from-indigo-400 to-purple-500",
    prompt: "Futuristic AI dashboard with glassmorphism"
  },
  {
    id: "retro-social",
    title: "Retro Social Feed",
    description: "1980s VHS aesthetic",
    icon: Camera,
    gradient: "from-pink-400 to-yellow-400",
    prompt: "Retro 1980s social feed with VHS textures"
  },
  {
    id: "minimal-productivity",
    title: "Minimal Productivity",
    description: "Clean lines and focus",
    icon: Grid,
    gradient: "from-gray-100 to-blue-100",
    prompt: "Minimalist productivity app with clean lines"
  },
  {
    id: "dark-gaming",
    title: "Gaming Interface",
    description: "Dark mode with RGB accents",
    icon: Gamepad2,
    gradient: "from-green-400 to-purple-600",
    prompt: "Dark mode gaming interface with RGB accents"
  },
  {
    id: "bohemian-gallery",
    title: "Art Gallery",
    description: "Bohemian style with earthy tones",
    icon: Palette,
    gradient: "from-amber-300 to-orange-400",
    prompt: "Bohemian art gallery with earthy tones"
  }
];

interface MoodInputProps {
  onGenerate: (mood: string) => void;
  isGenerating: boolean;
}

export function MoodInput({ onGenerate, isGenerating }: MoodInputProps) {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [hoverMood, setHoverMood] = useState<string | null>(null);

  const handleMoodSelect = (option: typeof moodOptions[0]) => {
    if (isGenerating) return;
    setSelectedMood(option.id);
    onGenerate(option.prompt);
  };

  // Reset selected mood when generation is complete
  useEffect(() => {
    if (!isGenerating) {
      const timer = setTimeout(() => {
        setSelectedMood(null);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isGenerating]);

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h2 className="text-3xl text-white/90 font-display">Choose Your Design Mood</h2>
        <p className="text-xl text-white/70">
          Select a mood aesthetic to generate and experience a complete UI theme
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {moodOptions.map((option) => (
          <div
            key={option.id}
            className={`group p-6 cursor-pointer transition-all duration-700 rounded-3xl relative overflow-hidden ${
              selectedMood === option.id ? 'scale-105' : hoverMood === option.id ? 'scale-102' : 'hover:scale-102'
            } ${isGenerating && selectedMood !== option.id ? 'opacity-60 cursor-not-allowed' : ''}`}
            style={{
              background: selectedMood === option.id
                ? `linear-gradient(135deg, 
                    rgba(255, 255, 255, 0.2), 
                    rgba(255, 255, 255, 0.1), 
                    rgba(255, 255, 255, 0.15))`
                : `linear-gradient(135deg, 
                    rgba(255, 255, 255, 0.1), 
                    rgba(255, 255, 255, 0.05), 
                    rgba(255, 255, 255, 0.1))`,
              backdropFilter: 'blur(25px)',
              border: selectedMood === option.id 
                ? '2px solid rgba(255, 255, 255, 0.4)'
                : '1px solid rgba(255, 255, 255, 0.2)',
              boxShadow: selectedMood === option.id
                ? `
                    0 25px 50px rgba(59, 130, 246, 0.3),
                    inset 0 1px 0 rgba(255, 255, 255, 0.2),
                    inset 0 -1px 0 rgba(255, 255, 255, 0.1)
                  `
                : `
                    0 15px 35px rgba(0, 0, 0, 0.2),
                    inset 0 1px 0 rgba(255, 255, 255, 0.1),
                    inset 0 -1px 0 rgba(255, 255, 255, 0.05)
                  `
            }}
            onClick={() => handleMoodSelect(option)}
            onMouseEnter={(e) => {
              if (!isGenerating || selectedMood === option.id) {
                setHoverMood(option.id);
                if (selectedMood !== option.id) {
                  e.currentTarget.style.background = `linear-gradient(135deg, 
                    rgba(255, 255, 255, 0.15), 
                    rgba(255, 255, 255, 0.08), 
                    rgba(255, 255, 255, 0.12))`;
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
                }
              }
            }}
            onMouseLeave={(e) => {
              setHoverMood(null);
              if (selectedMood !== option.id) {
                e.currentTarget.style.background = `linear-gradient(135deg, 
                  rgba(255, 255, 255, 0.1), 
                  rgba(255, 255, 255, 0.05), 
                  rgba(255, 255, 255, 0.1))`;
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
              }
            }}
          >
            <div className="space-y-6">
              <div 
                className={`w-18 h-18 rounded-2xl bg-gradient-to-br ${option.gradient} flex items-center justify-center mx-auto relative overflow-hidden`}
                style={{
                  backdropFilter: 'blur(15px)',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  boxShadow: `
                    0 15px 35px rgba(0, 0, 0, 0.2),
                    inset 0 1px 0 rgba(255, 255, 255, 0.2)
                  `
                }}
              >
                <option.icon className="w-8 h-8 text-white drop-shadow-2xl" />
              </div>
              
              <div className="text-center space-y-2">
                <h3 className="text-lg text-white/95 font-light">{option.title}</h3>
                <p className="text-sm text-white/80 leading-relaxed">{option.description}</p>
              </div>

              <button
                className={`w-full py-3 px-4 rounded-xl font-light transition-all duration-500 flex items-center justify-center gap-2 ${
                  selectedMood === option.id ? 'text-white' : 'text-white/90'
                }`}
                style={{
                  background: selectedMood === option.id
                    ? `linear-gradient(135deg, 
                        rgba(59, 130, 246, 0.8), 
                        rgba(147, 51, 234, 0.8))`
                    : `linear-gradient(135deg, 
                        rgba(255, 255, 255, 0.1), 
                        rgba(255, 255, 255, 0.05))`,
                  backdropFilter: 'blur(15px)',
                  border: selectedMood === option.id 
                    ? '1px solid rgba(255, 255, 255, 0.3)'
                    : '1px solid rgba(255, 255, 255, 0.2)',
                  boxShadow: selectedMood === option.id
                    ? `
                        0 10px 25px rgba(59, 130, 246, 0.3),
                        inset 0 1px 0 rgba(255, 255, 255, 0.2)
                      `
                    : `
                        0 8px 20px rgba(0, 0, 0, 0.1),
                        inset 0 1px 0 rgba(255, 255, 255, 0.1)
                      `
                }}
                disabled={isGenerating}
                onMouseEnter={(e) => {
                  if (selectedMood !== option.id) {
                    e.currentTarget.style.background = `linear-gradient(135deg, 
                      rgba(255, 255, 255, 0.15), 
                      rgba(255, 255, 255, 0.08))`;
                    e.currentTarget.style.color = 'rgba(255, 255, 255, 0.95)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (selectedMood !== option.id) {
                    e.currentTarget.style.background = `linear-gradient(135deg, 
                      rgba(255, 255, 255, 0.1), 
                      rgba(255, 255, 255, 0.05))`;
                    e.currentTarget.style.color = 'rgba(255, 255, 255, 0.9)';
                  }
                }}
              >
                {isGenerating && selectedMood === option.id ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span className="relative">
                      Creating Magic
                      <span className="animate-pulse">...</span>
                    </span>
                  </>
                ) : (
                  <>
                    <Wand2 className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
                    Generate Theme
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center">
        <p className="text-sm text-white/50">
          Each mood creates a unique, interactive UI experience you can explore
        </p>
      </div>
    </div>
  );
}