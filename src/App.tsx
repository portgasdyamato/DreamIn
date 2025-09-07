import { useState, useRef, useEffect } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ThemeInput } from './components/ThemeInput';
import { ThemeGallery } from './components/ThemeGallery';
import dreamInLogo from 'figma:asset/8d141e4d3dd8d38234957a247c1bb4e97302ea4a.png';
import { CozyDiaryApp } from './components/themes/CozyDiaryApp';
import { CyberpunkMarketplace } from './components/themes/CyberpunkMarketplace';
import { ZenMeditationApp } from './components/themes/ZenMeditationApp';
import { FuturisticDashboard } from './components/themes/FuturisticDashboard';
import { RetroSocialFeed } from './components/themes/RetroSocialFeed';
import { MinimalProductivity } from './components/themes/MinimalProductivity';
import { DarkGamingInterface } from './components/themes/DarkGamingInterface';
import { BohemianArtGallery } from './components/themes/BohemianArtGallery';
import { Github, ChevronUp, Sparkles, Zap, Users } from 'lucide-react';
import { Alert, AlertDescription } from './components/ui/alert';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './components/ui/dialog';
import { Button } from './components/ui/button';
import { toast, Toaster } from 'sonner@2.0.3';

export default function App() {
  const [generatedTheme, setGeneratedTheme] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentView, setCurrentView] = useState<'main' | 'cozy-diary' | 'cyberpunk-marketplace' | 'zen-meditation' | 'futuristic-dashboard' | 'retro-social' | 'minimal-productivity' | 'dark-gaming' | 'bohemian-gallery'>('main');
  const [email, setEmail] = useState<string>('');
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [subscriptionMessage, setSubscriptionMessage] = useState<string>('');
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string>('');
  const [showPricingModal, setShowPricingModal] = useState(false);
  const themeInputRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const pricingRef = useRef<HTMLDivElement>(null);
  const howItWorksRef = useRef<HTMLDivElement>(null);

  // Back to top functionality
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGetStarted = () => {
    themeInputRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleViewExamples = () => {
    galleryRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleGenerate = async (theme: string) => {
    setIsGenerating(true);
    setGeneratedTheme(theme);
    
    // Map theme to UI and redirect directly
    const themeToUI: Record<string, string> = {
      "Cozy diary app with warm pastels + theme tracker": "cozy-diary",
      "Cyberpunk marketplace with neon + glitch effects": "cyberpunk-marketplace", 
      "Zen meditation app with soft gradients": "zen-meditation",
      "Futuristic AI dashboard with glassmorphism": "futuristic-dashboard",
      "Retro 1980s social feed with VHS textures": "retro-social",
      "Minimalist productivity app with clean lines": "minimal-productivity",
      "Dark theme gaming interface with RGB accents": "dark-gaming",
      "Bohemian art gallery with earthy tones": "bohemian-gallery"
    };
    
    // Simulate generation time
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsGenerating(false);
    
    // Redirect to the specific theme
    const uiId = themeToUI[theme];
    if (uiId) {
      setCurrentView(uiId as any);
    }
  };

  const handleViewTheme = (themeId: string) => {
    setCurrentView(themeId as any);
  };

  const handleBackToMain = () => {
    setCurrentView('main');
  };

  const handleEmailSubscription = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    
    setIsSubscribing(true);
    setSubscriptionMessage('');
    
    try {
      // Simulate subscription process with toast feedback
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Clear the email input
      setEmail('');
      setIsSubscribing(false);
      
      // Show success toast
      toast.success('🎉 Successfully subscribed!', {
        description: 'Welcome to the Dreamscapes community. Check your email for confirmation.',
        duration: 4000,
      });
      
      setSubscriptionMessage('🎉 Successfully subscribed! Welcome to the Dreamscapes community.');
      
      // Clear success message after 4 seconds
      setTimeout(() => {
        setSubscriptionMessage('');
      }, 4000);
    } catch (error) {
      setIsSubscribing(false);
      toast.error('Subscription failed', {
        description: 'Please try again later.',
      });
    }
  };

  const handlePlanSelection = (plan: string) => {
    setSelectedPlan(plan);
    
    if (plan === 'starter') {
      toast.success('Welcome to Dreamscapes!', {
        description: 'You can start creating theme-based designs right away.',
        action: {
          label: 'Get Started',
          onClick: handleGetStarted
        }
      });
    } else if (plan === 'professional') {
      setShowPricingModal(true);
    } else if (plan === 'enterprise') {
      toast.info('Contact our sales team', {
        description: 'We\'ll reach out to discuss your enterprise needs.',
        action: {
          label: 'Schedule Call',
          onClick: () => window.open('mailto:sales@dreamscapes.ai?subject=Enterprise%20Plan%20Inquiry', '_blank')
        }
      });
    }
  };

  const handleNavigation = (section: string) => {
    const refs = {
      'how-it-works': howItWorksRef,
      'gallery': galleryRef,
      'pricing': pricingRef
    };
    
    const targetRef = refs[section as keyof typeof refs];
    if (targetRef?.current) {
      targetRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Render themed views
  if (currentView === 'cozy-diary') {
    return <CozyDiaryApp onBack={handleBackToMain} />;
  }
  
  if (currentView === 'cyberpunk-marketplace') {
    return <CyberpunkMarketplace onBack={handleBackToMain} />;
  }
  
  if (currentView === 'zen-meditation') {
    return <ZenMeditationApp onBack={handleBackToMain} />;
  }
  
  if (currentView === 'futuristic-dashboard') {
    return <FuturisticDashboard onBack={handleBackToMain} />;
  }
  
  if (currentView === 'retro-social') {
    return <RetroSocialFeed onBack={handleBackToMain} />;
  }
  
  if (currentView === 'minimal-productivity') {
    return <MinimalProductivity onBack={handleBackToMain} />;
  }
  
  if (currentView === 'dark-gaming') {
    return <DarkGamingInterface onBack={handleBackToMain} />;
  }
  
  if (currentView === 'bohemian-gallery') {
    return <BohemianArtGallery onBack={handleBackToMain} />;
  }

  return (
    <div className="min-h-screen relative overflow-hidden dark">
      {/* Premium Dark Luxury Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        {/* Ultra-deep base with subtle gradient */}
        <div 
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 200% 150% at 50% 50%, rgba(5,2,12,1) 0%, rgba(2,1,8,1) 30%, rgba(0,0,0,1) 70%),
              linear-gradient(135deg, rgba(8,4,15,0.8) 0%, rgba(3,1,10,0.9) 50%, rgba(0,0,0,1) 100%)
            `
          }}
        ></div>
        
        {/* Premium Dark Flowing Gradient Layers */}
        <div 
          className="absolute inset-0 opacity-45"
          style={{
            background: `
              linear-gradient(125deg, transparent 10%, rgba(8,5,15,0.98) 25%, rgba(15,8,25,0.95) 45%, rgba(25,12,35,0.92) 65%, rgba(12,6,20,0.96) 85%, transparent 95%),
              linear-gradient(85deg, transparent 15%, rgba(10,8,22,0.9) 35%, rgba(20,15,35,0.85) 55%, rgba(30,20,45,0.8) 75%, transparent 90%),
              linear-gradient(45deg, rgba(5,2,12,0.85) 0%, rgba(12,8,20,0.7) 20%, transparent 40%, rgba(18,10,28,0.6) 70%, transparent 95%)
            `,
            backgroundSize: '520% 380%, 450% 460%, 380% 320%',
            animation: 'flowingGradient1 28s cubic-bezier(0.25, 0.46, 0.45, 0.94) infinite',
            filter: 'blur(0.5px)'
          }}
        ></div>
        
        <div 
          className="absolute inset-0 opacity-35"
          style={{
            background: `
              linear-gradient(175deg, transparent 12%, rgba(20,12,35,0.85) 28%, rgba(35,20,55,0.75) 48%, rgba(45,25,65,0.8) 68%, rgba(25,15,40,0.85) 88%, transparent 98%),
              linear-gradient(35deg, transparent 18%, rgba(15,10,28,0.9) 38%, rgba(28,18,45,0.85) 58%, rgba(40,25,60,0.8) 78%, transparent 95%),
              radial-gradient(ellipse 250% 180% at 20% 60%, rgba(18,12,32,0.7) 0%, rgba(25,15,40,0.5) 30%, transparent 55%),
              radial-gradient(ellipse 200% 140% at 80% 40%, rgba(32,20,50,0.6) 0%, rgba(40,25,60,0.4) 35%, transparent 65%)
            `,
            backgroundSize: '420% 480%, 380% 420%, 320% 360%, 360% 320%',
            animation: 'flowingGradient2 36s cubic-bezier(0.23, 1, 0.320, 1) infinite reverse',
            filter: 'blur(1px)'
          }}
        ></div>
        
        <div 
          className="absolute inset-0 opacity-25"
          style={{
            background: `
              radial-gradient(ellipse 220% 150% at 10% 30%, rgba(35,22,58,0.6) 0%, rgba(25,15,42,0.4) 25%, rgba(18,10,32,0.3) 50%, transparent 75%),
              radial-gradient(ellipse 190% 120% at 90% 70%, rgba(42,25,68,0.55) 0%, rgba(30,18,48,0.35) 30%, rgba(20,12,35,0.25) 55%, transparent 80%),
              radial-gradient(ellipse 280% 180% at 45% 90%, rgba(28,18,48,0.7) 0%, rgba(35,22,55,0.45) 25%, rgba(22,14,38,0.3) 50%, transparent 85%),
              linear-gradient(155deg, transparent 20%, rgba(25,15,42,0.4) 45%, rgba(38,24,62,0.35) 70%, rgba(30,18,50,0.3) 85%, transparent 98%)
            `,
            backgroundSize: '320% 380%, 380% 320%, 440% 480%, 280% 400%',
            animation: 'flowingGradient3 45s cubic-bezier(0.165, 0.84, 0.44, 1) infinite',
            filter: 'blur(1.5px)'
          }}
        ></div>
        
        {/* Luxury Turbulence & Noise Layer */}
        <div 
          className="absolute inset-0 opacity-18"
          style={{
            background: `
              conic-gradient(from 0deg at 20% 40%, transparent 0deg, rgba(22,14,38,0.5) 45deg, rgba(35,22,58,0.4) 90deg, rgba(45,28,75,0.35) 135deg, transparent 180deg, rgba(28,18,48,0.45) 225deg, rgba(38,24,62,0.35) 270deg, rgba(32,20,52,0.3) 315deg, transparent 360deg),
              conic-gradient(from 120deg at 80% 60%, transparent 0deg, rgba(40,25,65,0.4) 60deg, rgba(25,15,42,0.5) 120deg, rgba(35,22,58,0.4) 180deg, transparent 240deg, rgba(30,18,50,0.35) 300deg, transparent 360deg),
              linear-gradient(225deg, rgba(15,8,28,0.3) 0%, rgba(25,15,42,0.25) 25%, transparent 50%, rgba(32,20,52,0.2) 75%, transparent 100%)
            `,
            backgroundSize: '240% 240%, 180% 180%, 320% 320%',
            animation: 'flowingGradient1 42s cubic-bezier(0.4, 0.0, 0.2, 1) infinite reverse',
            filter: 'blur(2px)'
          }}
        ></div>

        {/* Premium Accent Highlights */}
        <div 
          className="absolute inset-0 opacity-12"
          style={{
            background: `
              radial-gradient(ellipse 400% 200% at 25% 20%, rgba(147, 51, 234, 0.18) 0%, rgba(167, 87, 255, 0.1) 20%, transparent 45%),
              radial-gradient(ellipse 350% 180% at 75% 80%, rgba(236, 72, 153, 0.15) 0%, rgba(251, 113, 133, 0.08) 25%, transparent 50%),
              radial-gradient(ellipse 300% 150% at 90% 10%, rgba(249, 115, 22, 0.12) 0%, rgba(251, 146, 60, 0.06) 30%, transparent 60%),
              linear-gradient(315deg, transparent 0%, rgba(168, 85, 247, 0.08) 40%, transparent 80%)
            `,
            backgroundSize: '600% 400%, 550% 350%, 500% 300%, 400% 400%',
            animation: 'flowingGradient2 50s cubic-bezier(0.25, 0.46, 0.45, 0.94) infinite',
            mixBlendMode: 'screen'
          }}
        ></div>

        {/* Flowing Ray of Light */}
        <div 
          className="absolute inset-0 opacity-12"
          style={{
            background: `
              linear-gradient(45deg, transparent 0%, transparent 35%, rgba(255,255,255,0.08) 48%, rgba(255,255,255,0.15) 50%, rgba(255,255,255,0.08) 52%, transparent 65%, transparent 100%),
              linear-gradient(135deg, transparent 0%, transparent 30%, rgba(147,51,234,0.06) 45%, rgba(59,130,246,0.12) 50%, rgba(147,51,234,0.06) 55%, transparent 70%, transparent 100%),
              linear-gradient(225deg, transparent 0%, transparent 40%, rgba(255,255,255,0.04) 47%, rgba(255,255,255,0.1) 50%, rgba(255,255,255,0.04) 53%, transparent 60%, transparent 100%)
            `,
            backgroundSize: '400% 400%, 350% 350%, 300% 300%',
            animation: 'lightRayFlow 20s ease-in-out infinite',
            filter: 'blur(1px)',
            mixBlendMode: 'screen'
          }}
        ></div>

        {/* Secondary Light Ray */}
        <div 
          className="absolute inset-0 opacity-8"
          style={{
            background: `
              linear-gradient(75deg, transparent 0%, transparent 42%, rgba(255,255,255,0.06) 49%, rgba(255,255,255,0.12) 50%, rgba(255,255,255,0.06) 51%, transparent 58%, transparent 100%),
              linear-gradient(165deg, transparent 0%, transparent 38%, rgba(236,72,153,0.05) 47%, rgba(59,130,246,0.08) 50%, rgba(236,72,153,0.05) 53%, transparent 62%, transparent 100%)
            `,
            backgroundSize: '450% 450%, 380% 380%',
            animation: 'lightRayFlow2 25s ease-in-out infinite reverse',
            filter: 'blur(0.5px)',
            mixBlendMode: 'overlay'
          }}
        ></div>

        {/* Subtle Noise Texture */}
        <div 
          className="absolute inset-0 opacity-8"
          style={{
            background: `
              repeating-conic-gradient(from 0deg at 50% 50%, transparent 0deg, rgba(255,255,255,0.02) 0.5deg, transparent 1deg),
              repeating-linear-gradient(0deg, transparent 0px, rgba(255,255,255,0.015) 1px, transparent 2px),
              repeating-linear-gradient(90deg, transparent 0px, rgba(255,255,255,0.015) 1px, transparent 2px)
            `,
            backgroundSize: '8px 8px, 1px 1px, 1px 1px',
            animation: 'flowingGradient3 60s linear infinite'
          }}
        ></div>
        

        
        {/* Premium Glass & Reflection Layers */}
        <div 
          className="absolute inset-0"
          style={{
            background: `
              linear-gradient(135deg, rgba(255,255,255,0.025) 0%, transparent 35%, rgba(255,255,255,0.015) 70%, transparent 100%),
              linear-gradient(225deg, transparent 0%, rgba(255,255,255,0.02) 30%, transparent 65%, rgba(255,255,255,0.03) 100%),
              linear-gradient(45deg, rgba(255,255,255,0.01) 0%, transparent 50%, rgba(255,255,255,0.025) 100%)
            `,
            filter: 'blur(0.5px)'
          }}
        ></div>
        
        <div 
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 150% 100% at 20% 0%, rgba(255,255,255,0.04) 0%, transparent 50%),
              radial-gradient(ellipse 120% 80% at 80% 100%, rgba(255,255,255,0.035) 0%, transparent 60%),
              linear-gradient(180deg, rgba(255,255,255,0.015) 0%, transparent 20%, transparent 80%, rgba(255,255,255,0.02) 100%)
            `,
            filter: 'blur(1px)',
            mixBlendMode: 'overlay'
          }}
        ></div>

      </div>
      
      {/* Glassmorphism Header - Full Width */}
      <div className="relative z-50 w-full">
        <div 
          className="w-full backdrop-blur-3xl border-b border-white/20 shadow-2xl"
          style={{
            background: `linear-gradient(135deg, 
              rgba(255, 255, 255, 0.12), 
              rgba(255, 255, 255, 0.06), 
              rgba(255, 255, 255, 0.12))`,
            boxShadow: `
              0 4px 30px rgba(0, 0, 0, 0.3),
              inset 0 1px 0 rgba(255, 255, 255, 0.15),
              inset 0 -1px 0 rgba(255, 255, 255, 0.05)
            `
          }}
        >
          <Header onGetStarted={handleGetStarted} onNavigation={handleNavigation} />
        </div>
      </div>
      
      <main className="relative z-10">
        {/* Hero Section */}
        <HeroSection onGetStarted={handleGetStarted} onViewExamples={handleViewExamples} />
        
        {/* Theme Input Section */}
        <section ref={themeInputRef} className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <ThemeInput onGenerate={handleGenerate} isGenerating={isGenerating} />
          </div>
        </section>
        
        {/* Gallery Section */}
        <section ref={galleryRef} id="gallery" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <ThemeGallery generatedTheme={generatedTheme} onViewTheme={handleViewTheme} />
          </div>
        </section>

        {/* How It Works Section */}
        <section ref={howItWorksRef} id="how-it-works" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto text-center space-y-8 sm:space-y-10">
            <div className="space-y-3">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl text-white/90 font-display">How It Works</h2>
              <p className="text-lg sm:text-xl text-white/70 max-w-3xl mx-auto">
                Transform your creative vision into tangible UI designs in three simple steps
              </p>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              <div 
                className="group relative overflow-hidden rounded-2xl sm:rounded-3xl p-6 sm:p-8 transition-all duration-700 hover:scale-105"
                style={{
                  background: `linear-gradient(135deg, 
                    rgba(255, 255, 255, 0.15), 
                    rgba(255, 255, 255, 0.05), 
                    rgba(255, 255, 255, 0.1))`,
                  backdropFilter: 'blur(25px)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  boxShadow: `
                    0 25px 50px -12px rgba(0, 0, 0, 0.5),
                    inset 0 1px 0 rgba(255, 255, 255, 0.1),
                    inset 0 -1px 0 rgba(255, 255, 255, 0.05)
                  `
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-purple-500/10 opacity-60"></div>
                <div className="relative space-y-4 sm:space-y-6">
                  <div 
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto relative overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, rgba(59, 130, 246, 0.3), rgba(147, 51, 234, 0.3))`,
                      backdropFilter: 'blur(15px)',
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                      boxShadow: `
                        0 15px 35px rgba(59, 130, 246, 0.2),
                        inset 0 1px 0 rgba(255, 255, 255, 0.2)
                      `
                    }}
                  >
                    <span className="text-3xl sm:text-4xl text-white font-light drop-shadow-2xl">1</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl text-white/95 font-display text-center">Describe Your Theme</h3>
                  <p className="text-base sm:text-lg text-white/80 text-center leading-relaxed">
                    Tell us about the aesthetic, feeling, or vibe you want to capture. 
                    Be as creative and specific as you like.
                  </p>
                </div>
              </div>
              
              <div 
                className="group relative overflow-hidden rounded-2xl sm:rounded-3xl p-6 sm:p-8 transition-all duration-700 hover:scale-105"
                style={{
                  background: `linear-gradient(135deg, 
                    rgba(255, 255, 255, 0.15), 
                    rgba(255, 255, 255, 0.05), 
                    rgba(255, 255, 255, 0.1))`,
                  backdropFilter: 'blur(25px)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  boxShadow: `
                    0 25px 50px -12px rgba(0, 0, 0, 0.5),
                    inset 0 1px 0 rgba(255, 255, 255, 0.1),
                    inset 0 -1px 0 rgba(255, 255, 255, 0.05)
                  `
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 via-transparent to-teal-500/10 opacity-60"></div>
                <div className="relative space-y-4 sm:space-y-6">
                  <div 
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto relative overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, rgba(34, 197, 94, 0.3), rgba(20, 184, 166, 0.3))`,
                      backdropFilter: 'blur(15px)',
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                      boxShadow: `
                        0 15px 35px rgba(34, 197, 94, 0.2),
                        inset 0 1px 0 rgba(255, 255, 255, 0.2)
                      `
                    }}
                  >
                    <span className="text-3xl sm:text-4xl text-white font-light drop-shadow-2xl">2</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl text-white/95 font-display text-center">AI Generation</h3>
                  <p className="text-base sm:text-lg text-white/80 text-center leading-relaxed">
                    Our AI analyzes your theme and generates responsive UI concepts 
                    with matching colors, typography, and interactions.
                  </p>
                </div>
              </div>
              
              <div 
                className="group relative overflow-hidden rounded-2xl sm:rounded-3xl p-6 sm:p-8 transition-all duration-700 hover:scale-105"
                style={{
                  background: `linear-gradient(135deg, 
                    rgba(255, 255, 255, 0.15), 
                    rgba(255, 255, 255, 0.05), 
                    rgba(255, 255, 255, 0.1))`,
                  backdropFilter: 'blur(25px)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  boxShadow: `
                    0 25px 50px -12px rgba(0, 0, 0, 0.5),
                    inset 0 1px 0 rgba(255, 255, 255, 0.1),
                    inset 0 -1px 0 rgba(255, 255, 255, 0.05)
                  `
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-transparent to-red-500/10 opacity-60"></div>
                <div className="relative space-y-4 sm:space-y-6">
                  <div 
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto relative overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, rgba(249, 115, 22, 0.3), rgba(239, 68, 68, 0.3))`,
                      backdropFilter: 'blur(15px)',
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                      boxShadow: `
                        0 15px 35px rgba(249, 115, 22, 0.2),
                        inset 0 1px 0 rgba(255, 255, 255, 0.2)
                      `
                    }}
                  >
                    <span className="text-3xl sm:text-4xl text-white font-light drop-shadow-2xl">3</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl text-white/95 font-display text-center">Get Your Design</h3>
                  <p className="text-base sm:text-lg text-white/80 text-center leading-relaxed">
                    Receive production-ready code and assets that perfectly 
                    capture your original vision and mood.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section ref={pricingRef} id="pricing" className="pt-16 sm:pt-20 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 overflow-visible">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-3 sm:space-y-4 mb-12 sm:mb-16">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl text-white/90 font-display">Choose Your Creative Journey</h2>
              <p className="text-lg sm:text-xl lg:text-2xl text-white/70 max-w-3xl mx-auto">
                Select the plan that matches your design ambitions
              </p>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {/* Starter Plan */}
              <div 
                className="group relative overflow-hidden rounded-2xl sm:rounded-3xl p-6 sm:p-8 transition-all duration-700 hover:scale-105"
                style={{
                  background: `linear-gradient(135deg, 
                    rgba(255, 255, 255, 0.12), 
                    rgba(255, 255, 255, 0.05), 
                    rgba(255, 255, 255, 0.08))`,
                  backdropFilter: 'blur(25px)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  boxShadow: `
                    0 25px 50px -12px rgba(0, 0, 0, 0.4),
                    inset 0 1px 0 rgba(255, 255, 255, 0.1)
                  `
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/8 via-transparent to-cyan-500/8 opacity-60"></div>
                <div className="relative space-y-6 sm:space-y-8">
                  <div className="space-y-3 sm:space-y-4">
                    <h3 className="text-xl sm:text-2xl text-white/95 font-display">Starter</h3>
                    <div className="flex items-baseline space-x-2">
                      <span className="text-4xl sm:text-5xl text-white font-display">$0</span>
                      <span className="text-lg sm:text-xl text-white/70">/month</span>
                    </div>
                    <p className="text-base sm:text-lg text-white/80">Perfect for exploring theme-driven design</p>
                  </div>
                  
                  <ul className="space-y-3 sm:space-y-4">
                    <li className="flex items-start space-x-3">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-blue-500/30 flex items-center justify-center mt-0.5">
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-base sm:text-lg text-white/80">3 theme generations per month</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-blue-500/30 flex items-center justify-center mt-0.5">
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-base sm:text-lg text-white/80">Access to 8 pre-built themes</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-blue-500/30 flex items-center justify-center mt-0.5">
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-base sm:text-lg text-white/80">Basic responsive layouts</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-blue-500/30 flex items-center justify-center mt-0.5">
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-base sm:text-lg text-white/80">Community support</span>
                    </li>
                  </ul>
                  
                  <button
                    onClick={() => handlePlanSelection('starter')}
                    className="w-full px-6 py-4 rounded-2xl text-lg text-white font-medium transition-all duration-300 hover:scale-105 group relative overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, rgba(59, 130, 246, 0.3), rgba(147, 51, 234, 0.3))`,
                      backdropFilter: 'blur(15px)',
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                      boxShadow: `
                        0 10px 25px rgba(59, 130, 246, 0.2),
                        inset 0 1px 0 rgba(255, 255, 255, 0.2)
                      `
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <span className="relative flex items-center justify-center gap-2">
                      <Sparkles className="w-5 h-5" />
                      Get Started Free
                    </span>
                  </button>
                </div>
              </div>

              {/* Professional Plan */}
              <div 
                className="group relative overflow-hidden rounded-3xl p-8 transition-all duration-700 hover:scale-105"
                style={{
                  background: `linear-gradient(135deg, 
                    rgba(255, 255, 255, 0.18), 
                    rgba(255, 255, 255, 0.08), 
                    rgba(255, 255, 255, 0.15))`,
                  backdropFilter: 'blur(25px)',
                  border: '2px solid rgba(147, 51, 234, 0.4)',
                  boxShadow: `
                    0 30px 60px -12px rgba(147, 51, 234, 0.3),
                    inset 0 1px 0 rgba(255, 255, 255, 0.2)
                  `
                }}
              >
                {/* Popular Badge - Overlaid at Top Right of Card */}
                <div 
                  className="absolute top-4 right-4 px-6 py-2 rounded-full text-sm font-medium text-white z-10"
                  style={{
                    background: `linear-gradient(135deg, rgba(147, 51, 234, 0.9), rgba(59, 130, 246, 0.9))`,
                    backdropFilter: 'blur(15px)',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    boxShadow: `
                      0 10px 25px rgba(147, 51, 234, 0.3),
                      inset 0 1px 0 rgba(255, 255, 255, 0.2)
                    `
                  }}
                >
                  Most Popular
                </div>
                
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/15 via-transparent to-blue-500/15 opacity-60"></div>
                <div className="relative space-y-8">
                  <div className="space-y-4">
                    <h3 className="text-2xl text-white/95 font-display">Professional</h3>
                    <div className="flex items-baseline space-x-2">
                      <span className="text-5xl text-white font-display">$29</span>
                      <span className="text-xl text-white/70">/month</span>
                    </div>
                    <p className="text-lg text-white/80">For designers creating theme-driven experiences</p>
                  </div>
                  
                  <ul className="space-y-4">
                    <li className="flex items-start space-x-3">
                      <div className="w-6 h-6 rounded-full bg-purple-500/40 flex items-center justify-center mt-0.5">
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-lg text-white/80">50 theme generations per month</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-6 h-6 rounded-full bg-purple-500/40 flex items-center justify-center mt-0.5">
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-lg text-white/80">Custom theme prompts + AI generation</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-6 h-6 rounded-full bg-purple-500/40 flex items-center justify-center mt-0.5">
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-lg text-white/80">Export production-ready code</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-6 h-6 rounded-full bg-purple-500/40 flex items-center justify-center mt-0.5">
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-lg text-white/80">Advanced customization options</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-6 h-6 rounded-full bg-purple-500/40 flex items-center justify-center mt-0.5">
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-lg text-white/80">Priority support</span>
                    </li>
                  </ul>
                  
                  <button
                    onClick={() => handlePlanSelection('professional')}
                    className="w-full px-6 py-4 rounded-2xl text-lg text-white font-medium transition-all duration-300 hover:scale-105 group relative overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, rgba(147, 51, 234, 0.8), rgba(59, 130, 246, 0.8))`,
                      backdropFilter: 'blur(15px)',
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                      boxShadow: `
                        0 15px 35px rgba(147, 51, 234, 0.4),
                        inset 0 1px 0 rgba(255, 255, 255, 0.2)
                      `
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <span className="relative flex items-center justify-center gap-2">
                      <Zap className="w-5 h-5" />
                      Start Professional
                    </span>
                  </button>
                </div>
              </div>

              {/* Enterprise Plan */}
              <div 
                className="group relative overflow-hidden rounded-3xl p-8 transition-all duration-700 hover:scale-105"
                style={{
                  background: `linear-gradient(135deg, 
                    rgba(255, 255, 255, 0.12), 
                    rgba(255, 255, 255, 0.05), 
                    rgba(255, 255, 255, 0.08))`,
                  backdropFilter: 'blur(25px)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  boxShadow: `
                    0 25px 50px -12px rgba(0, 0, 0, 0.4),
                    inset 0 1px 0 rgba(255, 255, 255, 0.1)
                  `
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/8 via-transparent to-teal-500/8 opacity-60"></div>
                <div className="relative space-y-8">
                  <div className="space-y-4">
                    <h3 className="text-2xl text-white/95 font-display">Enterprise</h3>
                    <div className="flex items-baseline space-x-2">
                      <span className="text-5xl text-white font-display">$99</span>
                      <span className="text-xl text-white/70">/month</span>
                    </div>
                    <p className="text-lg text-white/80">For teams building at scale</p>
                  </div>
                  
                  <ul className="space-y-4">
                    <li className="flex items-start space-x-3">
                      <div className="w-6 h-6 rounded-full bg-emerald-500/40 flex items-center justify-center mt-0.5">
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-lg text-white/80">Unlimited theme generations</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-6 h-6 rounded-full bg-emerald-500/40 flex items-center justify-center mt-0.5">
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-lg text-white/80">Team collaboration features</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-6 h-6 rounded-full bg-emerald-500/40 flex items-center justify-center mt-0.5">
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-lg text-white/80">Custom design system integration</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-6 h-6 rounded-full bg-emerald-500/40 flex items-center justify-center mt-0.5">
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-lg text-white/80">API access for developers</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-6 h-6 rounded-full bg-emerald-500/40 flex items-center justify-center mt-0.5">
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-lg text-white/80">24/7 dedicated support</span>
                    </li>
                  </ul>
                  
                  <button
                    onClick={() => handlePlanSelection('enterprise')}
                    className="w-full px-6 py-4 rounded-2xl text-lg text-white font-medium transition-all duration-300 hover:scale-105 group relative overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, rgba(34, 197, 94, 0.4), rgba(20, 184, 166, 0.4))`,
                      backdropFilter: 'blur(15px)',
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                      boxShadow: `
                        0 10px 25px rgba(34, 197, 94, 0.2),
                        inset 0 1px 0 rgba(255, 255, 255, 0.2)
                      `
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/20 to-teal-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <span className="relative flex items-center justify-center gap-2">
                      <Users className="w-5 h-5" />
                      Contact Sales
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Additional Info */}
            <div className="text-center mt-12 sm:mt-16 space-y-4">
              <p className="text-base sm:text-lg text-white/70 max-w-2xl mx-auto">
                All plans include access to our theme gallery and basic export features
              </p>
              <div className="flex flex-col sm:flex-row justify-center items-center gap-6 sm:gap-8 text-white/60">
                <span className="flex items-center space-x-2">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm sm:text-base">30-day free trial</span>
                </span>
                <span className="flex items-center space-x-2">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm sm:text-base">No setup fees</span>
                </span>
                <span className="flex items-center space-x-2">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm sm:text-base">Cancel anytime</span>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Enhanced Footer */}
        <footer 
          className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 mt-16 sm:mt-20 relative"
          style={{
            background: `linear-gradient(135deg, 
              rgba(255, 255, 255, 0.1), 
              rgba(255, 255, 255, 0.05), 
              rgba(255, 255, 255, 0.1))`,
            backdropFilter: 'blur(25px)',
            borderTop: '1px solid rgba(255, 255, 255, 0.2)',
            boxShadow: `
              0 -10px 30px rgba(0, 0, 0, 0.3),
              inset 0 1px 0 rgba(255, 255, 255, 0.1)
            `
          }}
        >
          <div className="max-w-6xl mx-auto">
            {/* Footer Content Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-12 mb-8 sm:mb-10">
              {/* Brand Section */}
              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-center space-x-3">
                  <img 
                    src={dreamInLogo} 
                    alt="DreamIn Logo" 
                    className="w-12 h-12 sm:w-14 sm:h-14 object-contain drop-shadow-lg pixelated"
                    style={{
                      imageRendering: 'pixelated',
                      imageRendering: 'crisp-edges'
                    }}
                  />
                  <span className="text-2xl sm:text-3xl text-white/95 font-brand">DreamIn</span>
                </div>
                <p className="text-base sm:text-lg text-white/80 leading-relaxed">
                  Transform your creative vibes into stunning UI designs. 
                  Experience the magic of theme-driven design generation.
                </p>
                <div className="flex space-x-4">
                  <a 
                    href="https://github.com/portgasdyamato" 
                    className="w-10 h-10 rounded-lg flex items-center justify-center text-white/70 hover:text-white transition-all duration-300 hover:scale-110"
                    style={{
                      background: `rgba(255, 255, 255, 0.1)`,
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255, 255, 255, 0.2)'
                    }}
                  >
                  <Github className="w-6 h-8" />
                  </a>

                  <a 
                    href="https://www.linkedin.com/in/ethsakshi/" 
                    className="w-10 h-10 rounded-lg flex items-center justify-center text-white/70 hover:text-white transition-all duration-300 hover:scale-110"
                    style={{
                      background: `rgba(255, 255, 255, 0.1)`,
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255, 255, 255, 0.2)'
                    }}
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </a>
                </div>
              </div>

              {/* Quick Links */}
              <div className="space-y-3 sm:space-y-4">
                <h3 className="text-xl sm:text-2xl text-white/95 font-display">Quick Links</h3>
                <div className="space-y-2 sm:space-y-3">
                  <a href="#how-it-works" className="block text-base sm:text-lg text-white/80 hover:text-white transition-colors duration-300">How It Works</a>
                  <a href="#gallery" className="block text-base sm:text-lg text-white/80 hover:text-white transition-colors duration-300">Theme Gallery</a>
                  <a href="#" className="block text-base sm:text-lg text-white/80 hover:text-white transition-colors duration-300">About</a>
                  <a href="#pricing" className="block text-base sm:text-lg text-white/80 hover:text-white transition-colors duration-300">Pricing</a>
                  <a href="#" className="block text-base sm:text-lg text-white/80 hover:text-white transition-colors duration-300">Support</a>
                  <a href="#" className="block text-base sm:text-lg text-white/80 hover:text-white transition-colors duration-300">Privacy Policy</a>
                </div>
              </div>

              {/* Email Newsletter */}
              <div className="space-y-3 sm:space-y-4">
                <h3 className="text-xl sm:text-2xl text-white/95 font-display">Stay Inspired</h3>
                <p className="text-base sm:text-lg text-white/80 leading-relaxed">
                  Get the latest design trends, theme inspirations, and UI magic delivered to your inbox.
                </p>
                <form onSubmit={handleEmailSubscription} className="space-y-2 sm:space-y-3">
                  <div className="relative">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      disabled={isSubscribing}
                      className="w-full px-4 sm:px-6 py-3 sm:py-4 rounded-xl sm:rounded-2xl text-base sm:text-lg text-white placeholder-white/60 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-400/50 disabled:opacity-60"
                      style={{
                        background: `linear-gradient(135deg, rgba(255, 255, 255, 0.15), rgba(255, 255, 255, 0.05))`,
                        backdropFilter: 'blur(15px)',
                        border: '1px solid rgba(255, 255, 255, 0.2)'
                      }}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSubscribing || !email.trim()}
                    className="w-full px-4 sm:px-6 py-3 sm:py-4 rounded-xl sm:rounded-2xl text-base sm:text-lg text-white font-medium transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-400/50 disabled:opacity-60 disabled:hover:scale-100 disabled:cursor-not-allowed"
                    style={{
                      background: `linear-gradient(135deg, rgba(59, 130, 246, 0.8), rgba(147, 51, 234, 0.8))`,
                      backdropFilter: 'blur(15px)',
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                      boxShadow: `
                        0 10px 25px rgba(59, 130, 246, 0.3),
                        inset 0 1px 0 rgba(255, 255, 255, 0.2)
                      `
                    }}
                  >
                    {isSubscribing ? 'Subscribing...' : 'Subscribe to Newsletter'}
                  </button>
                </form>
                
                {/* Subscription Message */}
                {subscriptionMessage && (
                  <div 
                    className="p-3 sm:p-4 rounded-xl sm:rounded-2xl text-base sm:text-lg text-white/90 animate-fade-in"
                    style={{
                      background: `linear-gradient(135deg, rgba(34, 197, 94, 0.2), rgba(20, 184, 166, 0.2))`,
                      backdropFilter: 'blur(15px)',
                      border: '1px solid rgba(34, 197, 94, 0.3)',
                      boxShadow: `
                        0 10px 25px rgba(34, 197, 94, 0.2),
                        inset 0 1px 0 rgba(255, 255, 255, 0.2)
                      `
                    }}
                  >
                    {subscriptionMessage}
                  </div>
                )}
                <p className="text-sm text-white/60">
                  Join 2,500+ designers already subscribed. No spam, unsubscribe anytime.
                </p>
              </div>
            </div>

            {/* Bottom Section */}
            <div 
              className="pt-4 sm:pt-6 border-t border-white/20 flex flex-col sm:flex-row justify-between items-center space-y-2 sm:space-y-0"
            >
              <p className="text-base sm:text-lg text-white/80 text-center sm:text-left">
                Powered by Sakshi (Pippo) • Turn themes into UI magic
              </p>
              <p className="text-sm sm:text-base text-white/70 text-center sm:text-right">
                © 2025 DreamIn. Made with ✨ and a lot of creative energy.
              </p>
            </div>
          </div>
        </footer>
      </main>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 w-12 h-12 sm:w-14 sm:h-14 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 z-50 group"
          style={{
            background: `linear-gradient(135deg, rgba(59, 130, 246, 0.9), rgba(147, 51, 234, 0.9))`,
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            boxShadow: `
              0 15px 35px rgba(59, 130, 246, 0.4),
              inset 0 1px 0 rgba(255, 255, 255, 0.2)
            `
          }}
        >
          <ChevronUp className="w-5 h-5 sm:w-6 sm:h-6 text-white mx-auto group-hover:transform group-hover:-translate-y-1 transition-transform duration-300" />
        </button>
      )}

      {/* Pricing Modal */}
      <Dialog open={showPricingModal} onOpenChange={setShowPricingModal}>
        <DialogContent className="max-w-md mx-auto" style={{
          background: `linear-gradient(135deg, rgba(255, 255, 255, 0.15), rgba(255, 255, 255, 0.05))`,
          backdropFilter: 'blur(25px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          boxShadow: `0 25px 50px -12px rgba(0, 0, 0, 0.5)`
        }}>
          <DialogHeader>
            <DialogTitle className="text-2xl text-white/95 font-display flex items-center gap-2">
              <Zap className="w-6 h-6 text-purple-400" />
              Professional Plan
            </DialogTitle>
            <DialogDescription className="text-lg text-white/80">
              Unlock the full power of theme-driven design creation.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6 py-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-lg text-white/90">Monthly Plan</span>
                <span className="text-2xl text-white font-display">$29</span>
              </div>
              <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-white/80">
                  <div className="w-5 h-5 rounded-full bg-purple-500/30 flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  50 theme generations
                </li>
                <li className="flex items-center gap-3 text-white/80">
                  <div className="w-5 h-5 rounded-full bg-purple-500/30 flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  Custom AI prompts
                </li>
                <li className="flex items-center gap-3 text-white/80">
                  <div className="w-5 h-5 rounded-full bg-purple-500/30 flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  Code export
                </li>
                <li className="flex items-center gap-3 text-white/80">
                  <div className="w-5 h-5 rounded-full bg-purple-500/30 flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  Priority support
                </li>
              </ul>
            </div>
            <div className="flex gap-3">
              <Button
                onClick={() => setShowPricingModal(false)}
                variant="outline"
                className="flex-1 bg-white/10 border-white/20 text-white/90 hover:bg-white/20"
              >
                Maybe Later
              </Button>
              <Button
                onClick={() => {
                  setShowPricingModal(false);
                  toast.success('Redirecting to payment...', {
                    description: 'You\'ll be redirected to our secure checkout.',
                  });
                }}
                className="flex-1"
                style={{
                  background: `linear-gradient(135deg, rgba(147, 51, 234, 0.8), rgba(59, 130, 246, 0.8))`,
                }}
              >
                <Zap className="w-4 h-4 mr-2" />
                Upgrade Now
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Toast Provider */}
      <Toaster 
        theme="dark" 
        position="bottom-right"
        toastOptions={{
          style: {
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05))',
            backdropFilter: 'blur(25px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            color: 'rgba(255, 255, 255, 0.9)',
          },
        }}
      />
    </div>
  );
}