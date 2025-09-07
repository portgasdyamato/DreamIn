import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Badge } from "./ui/badge";
import { AspectRatio } from "./ui/aspect-ratio";
import { Sparkles, Palette, Zap } from "lucide-react";
const heroImage = "https://i.pinimg.com/originals/c2/58/82/c25882c15c5e1a39091f3d0bed50f3e9.gif";

interface HeroSectionProps {
  onGetStarted: () => void;
  onViewExamples: () => void;
}

export function HeroSection({
  onGetStarted,
  onViewExamples,
}: HeroSectionProps) {
  return (
    <div className="relative overflow-hidden">
      {/* Full-width container */}
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row justify-between items-center min-h-[75vh] sm:min-h-[80vh] lg:min-h-[85vh] py-8 sm:py-12 gap-8 lg:gap-12 max-w-7xl mx-auto">
          {/* Left Column - Content */}
          <div className="flex-1 max-w-2xl space-y-6 sm:space-y-8 z-20 relative text-center lg:text-left">
            <div className="space-y-4 sm:space-y-6">
              <Badge className="bg-white/10 text-white/90 border-white/20 backdrop-blur-sm mx-auto lg:mx-0 w-fit">
                <Sparkles className="w-3 h-3 mr-1" />
                AI-Powered Design Generation
              </Badge>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight font-display text-white/95">
                Turn{" "}
                <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent font-display">
                  Theme
                </span>{" "}
                into{" "}
                <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent font-display">
                  UI Magic
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-white/70 max-w-lg mx-auto lg:mx-0 font-light">
                DreamIn transforms your creative vision into
                responsive UI designs. Describe a mood,
                aesthetic, or feeling, and watch it come to
                life. A plaform for designers to get inspirations & ideas.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center lg:justify-start">
              <button
                onClick={onGetStarted}
                className="px-6 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl text-base sm:text-lg text-white font-light transition-all duration-500 relative overflow-hidden group flex items-center justify-center gap-2 sm:gap-3"
                style={{
                  background: `linear-gradient(135deg, 
                    rgba(59, 130, 246, 0.9), 
                    rgba(147, 51, 234, 0.9))`,
                  backdropFilter: "blur(20px)",
                  border: "1px solid rgba(255, 255, 255, 0.3)",
                  boxShadow: `
                    0 15px 35px rgba(59, 130, 246, 0.4),
                    inset 0 1px 0 rgba(255, 255, 255, 0.2),
                    inset 0 -1px 0 rgba(0, 0, 0, 0.1)
                  `,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform =
                    "translateY(-3px) scale(1.02)";
                  e.currentTarget.style.boxShadow = `
                    0 25px 50px rgba(59, 130, 246, 0.5),
                    inset 0 1px 0 rgba(255, 255, 255, 0.3),
                    inset 0 -1px 0 rgba(0, 0, 0, 0.1)
                  `;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform =
                    "translateY(0) scale(1)";
                  e.currentTarget.style.boxShadow = `
                    0 15px 35px rgba(59, 130, 246, 0.4),
                    inset 0 1px 0 rgba(255, 255, 255, 0.2),
                    inset 0 -1px 0 rgba(0, 0, 0, 0.1)
                  `;
                }}
              >
                <Palette className="w-5 h-5 sm:w-6 sm:h-6" />
                Start Creating
              </button>

              <button 
                onClick={onViewExamples}
                className="px-6 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl text-base sm:text-lg text-white/90 font-light transition-all duration-500 relative overflow-hidden group flex items-center justify-center gap-2 sm:gap-3"
                style={{
                  background: `linear-gradient(135deg, 
                    rgba(255, 255, 255, 0.1), 
                    rgba(255, 255, 255, 0.05))`,
                  backdropFilter: "blur(20px)",
                  border: "1px solid rgba(255, 255, 255, 0.3)",
                  boxShadow: `
                    0 15px 35px rgba(0, 0, 0, 0.2),
                    inset 0 1px 0 rgba(255, 255, 255, 0.1),
                    inset 0 -1px 0 rgba(255, 255, 255, 0.05)
                  `,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = `linear-gradient(135deg, 
                    rgba(255, 255, 255, 0.15), 
                    rgba(255, 255, 255, 0.08))`;
                  e.currentTarget.style.transform =
                    "translateY(-3px) scale(1.02)";
                  e.currentTarget.style.color =
                    "rgba(255, 255, 255, 0.95)";
                  e.currentTarget.style.boxShadow = `
                    0 25px 50px rgba(0, 0, 0, 0.3),
                    inset 0 1px 0 rgba(255, 255, 255, 0.15),
                    inset 0 -1px 0 rgba(255, 255, 255, 0.08)
                  `;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = `linear-gradient(135deg, 
                    rgba(255, 255, 255, 0.1), 
                    rgba(255, 255, 255, 0.05))`;
                  e.currentTarget.style.transform =
                    "translateY(0) scale(1)";
                  e.currentTarget.style.color =
                    "rgba(255, 255, 255, 0.9)";
                  e.currentTarget.style.boxShadow = `
                    0 15px 35px rgba(0, 0, 0, 0.2),
                    inset 0 1px 0 rgba(255, 255, 255, 0.1),
                    inset 0 -1px 0 rgba(255, 255, 255, 0.05)
                  `;
                }}
              >
                <Zap className="w-5 h-5 sm:w-6 sm:h-6" />
                View Examples
              </button>
            </div>

          </div>

          {/* Right Column - Visual */}
          <div className="flex-1 relative max-w-lg sm:max-w-2xl lg:max-w-4xl w-full">
            <div className="relative z-10">
              <ImageWithFallback
                src={heroImage}
                alt="Creative mood inspiration - artistic design elements representing the transformation of ideas into beautiful UI designs"
                className="w-full h-auto opacity-95 rounded-xl sm:rounded-2xl"
              />
            </div>

            {/* Enhanced floating elements */}
            <div
              className="absolute -bottom-6 -left-6 sm:-bottom-8 sm:-left-8 w-32 h-32 sm:w-40 sm:h-40 bg-purple-500/20 rounded-full blur-xl animate-pulse"
              style={{ animationDelay: "1s" }}
            />
            <div
              className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 w-20 h-20 sm:w-24 sm:h-24 bg-blue-500/15 rounded-full blur-lg animate-pulse"
              style={{ animationDelay: "2.5s" }}
            />

          </div>
        </div>
        
        {/* Centered Feature Circles - Below Both Columns */}
        <div className="flex justify-center mt-12 sm:mt-16 lg:mt-20">
          <div className="grid grid-cols-3 gap-8 sm:gap-12 lg:gap-16 max-w-sm sm:max-w-md lg:max-w-lg">
            <div className="text-center">
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center mx-auto mb-2">
                <Palette className="w-6 h-6 sm:w-8 sm:h-8 text-blue-400" />
              </div>
              <p className="text-xs sm:text-sm text-white/70">
                Mood-Based
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center mx-auto mb-2">
                <Sparkles className="w-6 h-6 sm:w-8 sm:h-8 text-purple-400" />
              </div>
              <p className="text-xs sm:text-sm text-white/70">
                AI-Generated
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center mx-auto mb-2">
                <Zap className="w-6 h-6 sm:w-8 sm:h-8 text-cyan-400" />
              </div>
              <p className="text-xs sm:text-sm text-white/70">
                Responsive
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}