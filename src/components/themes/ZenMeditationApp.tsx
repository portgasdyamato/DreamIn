import { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { ArrowLeft, Play, Pause, RotateCcw, Waves, Flower2, Mountain } from 'lucide-react';

interface ZenMeditationAppProps {
  onBack: () => void;
}

const sessions = [
  {
    name: "Morning Calm",
    duration: "10 min",
    type: "Breathing",
    icon: Waves,
    color: "from-blue-200 to-cyan-200"
  },
  {
    name: "Mindful Walk",
    duration: "15 min",
    type: "Movement",
    icon: Mountain,
    color: "from-green-200 to-teal-200"
  },
  {
    name: "Evening Peace",
    duration: "20 min", 
    type: "Relaxation",
    icon: Flower2,
    color: "from-purple-200 to-pink-200"
  }
];

export function ZenMeditationApp({ onBack }: ZenMeditationAppProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [sessionLength] = useState(600); // 10 minutes in seconds
  const [breathingPhase, setBreathingPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= sessionLength) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 1000);

      // Breathing animation cycle
      const breathingInterval = setInterval(() => {
        setBreathingPhase(prev => {
          if (prev === 'inhale') return 'hold';
          if (prev === 'hold') return 'exhale';
          return 'inhale';
        });
      }, 4000); // 4 second cycles

      return () => {
        clearInterval(interval);
        clearInterval(breathingInterval);
      };
    }
    
    return () => clearInterval(interval);
  }, [isPlaying, sessionLength]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = (currentTime / sessionLength) * 100;

  return (
    <div 
      className="min-h-screen relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #E8F4F8 0%, #B8E6D3 30%, #A8D8EA 70%, #7FB3D3 100%)'
      }}
    >
      {/* Floating elements */}
      <div className="absolute top-20 left-16 w-40 h-40 rounded-full bg-white/30 blur-3xl animate-pulse" style={{ animationDuration: '6s' }} />
      <div className="absolute bottom-32 right-20 w-32 h-32 rounded-full bg-blue-200/40 blur-2xl animate-pulse" style={{ animationDuration: '8s' }} />
      <div className="absolute top-1/2 right-16 w-24 h-24 rounded-full bg-teal-200/30 blur-xl animate-pulse" style={{ animationDuration: '4s' }} />
      
      <div className="relative z-10 max-w-md mx-auto min-h-screen bg-white/80 backdrop-blur-sm shadow-2xl">
        {/* Header */}
        <div className="p-6 border-b border-blue-100/50">
          <div className="flex items-center justify-between mb-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="text-blue-600 hover:bg-blue-50"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <Badge className="bg-blue-100 text-blue-700 border-blue-200">
              Zen Theme
            </Badge>
          </div>
          
          <h1 className="text-2xl text-blue-800 mb-2">Mindful Moments</h1>
          <p className="text-blue-600 text-sm">
            Find your center, breathe with intention
          </p>
        </div>

        {/* Breathing Circle */}
        <div className="p-8 text-center">
          <div className="relative mx-auto mb-8" style={{ width: '200px', height: '200px' }}>
            <div 
              className={`absolute inset-0 rounded-full transition-all duration-4000 ease-in-out ${
                breathingPhase === 'inhale' ? 'scale-110' : 
                breathingPhase === 'hold' ? 'scale-110' : 
                'scale-90'
              }`}
              style={{
                background: 'linear-gradient(135deg, #A8D8EA, #7FB3D3)',
                boxShadow: '0 0 40px rgba(168, 216, 234, 0.6)'
              }}
            />
            <div className="absolute inset-4 rounded-full bg-white/70 backdrop-blur-sm flex items-center justify-center">
              <div className="text-center">
                <p className="text-2xl text-blue-800 mb-1 capitalize">{breathingPhase}</p>
                <p className="text-sm text-blue-600">
                  {breathingPhase === 'inhale' ? 'Breathe in slowly' :
                   breathingPhase === 'hold' ? 'Hold gently' :
                   'Release softly'}
                </p>
              </div>
            </div>
          </div>

          {/* Timer and Controls */}
          <div className="space-y-4">
            <div className="text-3xl text-blue-800">
              {formatTime(sessionLength - currentTime)}
            </div>
            
            <Progress 
              value={progress} 
              className="w-full bg-blue-100"
              style={{ 
                background: 'linear-gradient(90deg, #A8D8EA, #7FB3D3)'
              }}
            />

            <div className="flex justify-center gap-3">
              <Button
                onClick={() => setIsPlaying(!isPlaying)}
                className="bg-gradient-to-r from-blue-400 to-teal-400 hover:from-blue-500 hover:to-teal-500 text-white shadow-lg"
                size="lg"
              >
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              </Button>
              
              <Button
                onClick={() => {
                  setCurrentTime(0);
                  setIsPlaying(false);
                }}
                variant="outline"
                size="lg"
                className="border-blue-300 text-blue-600 hover:bg-blue-50"
              >
                <RotateCcw className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Session Options */}
        <div className="px-6 pb-6">
          <h2 className="text-lg text-blue-800 mb-4">Guided Sessions</h2>
          <div className="space-y-3">
            {sessions.map((session, index) => (
              <Card
                key={index}
                className="p-4 border-blue-100 bg-white/60 hover:bg-white/80 transition-all duration-300 hover:shadow-md cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div 
                    className={`w-12 h-12 rounded-full bg-gradient-to-r ${session.color} flex items-center justify-center`}
                  >
                    <session.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-blue-800 mb-1">{session.name}</h3>
                    <div className="flex items-center gap-2">
                      <Badge 
                        variant="secondary" 
                        className="text-xs bg-blue-100 text-blue-700"
                      >
                        {session.type}
                      </Badge>
                      <span className="text-xs text-blue-600">{session.duration}</span>
                    </div>
                  </div>
                  <Play className="w-5 h-5 text-blue-600" />
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="px-6 pb-8">
          <div className="bg-gradient-to-r from-blue-50 to-teal-50 rounded-lg p-4">
            <h3 className="text-sm text-blue-600 mb-3">Today's Practice</h3>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-xl text-blue-800">12</p>
                <p className="text-xs text-blue-600">Minutes</p>
              </div>
              <div>
                <p className="text-xl text-blue-800">3</p>
                <p className="text-xs text-blue-600">Sessions</p>
              </div>
              <div>
                <p className="text-xl text-blue-800">7</p>
                <p className="text-xs text-blue-600">Day Streak</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}