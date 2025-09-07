import { ThemeCard } from './ThemeCard';

const exampleDesigns = [
  {
    id: 'cozy-diary',
    title: "Cozy Journal App",
    description: "A warm, inviting diary app with gentle animations and comfort-focused UX",
    theme: "Cozy diary app with warm pastels + theme tracker",
    imageUrl: "https://i.pinimg.com/474x/8c/af/49/8caf49887cce0d783204bb6b83c36dc6.jpg",
    colors: ["#F7E7CE", "#E8B4B8", "#D4A5A5", "#9B7E7E"],
    features: ["Theme Tracking", "Daily Prompts", "Soft Animations", "Warm Typography"],
    mockupType: "mobile" as const
  },
  {
    id: 'cyberpunk-marketplace',
    title: "Neon Marketplace",
    description: "Cyberpunk-inspired e-commerce with glitch effects and bold neon accents",
    theme: "Cyberpunk marketplace with neon + glitch effects",
    imageUrl: "https://i.pinimg.com/736x/25/8f/46/258f464f0d2eda625985578dcc029aae.jpg",
    colors: ["#00FFFF", "#FF0080", "#8000FF", "#000000"],
    features: ["Glitch Effects", "Neon Buttons", "Dark Theme", "Futuristic UI"],
    mockupType: "desktop" as const
  },
  {
    id: 'zen-meditation',
    title: "Zen Meditation",
    description: "Peaceful mindfulness app with flowing gradients and calming interactions",
    theme: "Zen meditation app with soft gradients",
    imageUrl: "https://images.stockcake.com/public/1/d/5/1d52ffd0-08bf-4797-86e6-b03dad962379_large/serene-nature-meditation-stockcake.jpg",
    colors: ["#E8F4F8", "#B8E6D3", "#A8D8EA", "#7FB3D3"],
    features: ["Breathing Guide", "Timer Widget", "Soft Gradients", "Minimal Design"],
    mockupType: "mobile" as const
  },
  {
    id: 'futuristic-dashboard',
    title: "Glass Dashboard",
    description: "Futuristic AI interface featuring glassmorphism and neural network visualizations",
    theme: "Futuristic AI dashboard with glassmorphism",
    imageUrl: "https://i.pinimg.com/736x/ba/73/49/ba7349c99fef48b44645d4d56dd99c47.jpg",
    colors: ["#FFFFFF", "#F0F0F0", "#6366F1", "#8B5CF6"],
    features: ["Glass Effects", "Blur Backgrounds", "Neural Networks", "Real-time Data"],
    mockupType: "desktop" as const
  }
];

interface ThemeGalleryProps {
  generatedTheme?: string;
  onViewTheme: (themeId: string) => void;
}

export function ThemeGallery({ generatedTheme, onViewTheme }: ThemeGalleryProps) {
  return (
    <div className="space-y-8">
      <div className="text-center space-y-2 pb-4">
        <h2 className="text-3xl text-white/90 font-display">Theme Gallery</h2>
        <p className="text-white/70 max-w-2xl mx-auto">
          Explore how different themes transform into unique UI designs. Each design captures 
          the essence of its inspiration through colors, typography, and interactions.
        </p>
      </div>

      {generatedTheme && (
        <div className="backdrop-blur-2xl bg-white/15 border border-white/30 rounded-2xl p-6 text-center shadow-2xl shadow-blue-500/10">
          <p className="text-sm text-white/70 mb-2">Your Generated Theme:</p>
          <p className="text-lg text-white/95 font-medium">"{generatedTheme}"</p>
          <p className="text-sm text-white/70 mt-2">
            ✨ Your UI design is being crafted based on this theme
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {exampleDesigns.map((design, index) => (
          <ThemeCard 
            key={index} 
            {...design} 
            onViewTheme={() => onViewTheme(design.id)}
          />
        ))}
      </div>
    </div>
  );
}