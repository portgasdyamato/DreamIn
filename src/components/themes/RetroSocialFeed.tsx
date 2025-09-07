import { useState } from 'react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { ArrowLeft, Heart, MessageCircle, Share, Camera, Play, Pause } from 'lucide-react';

interface RetroSocialFeedProps {
  onBack: () => void;
}

const posts = [
  {
    user: "VintageCollector",
    avatar: "V",
    time: "2h ago",
    content: "Found this beautiful antique camera at an estate sale today. The craftsmanship from yesteryear is simply incomparable ✨",
    likes: 127,
    comments: 18,
    type: "text"
  },
  {
    user: "OldSoulWanderer",
    avatar: "O", 
    time: "4h ago",
    content: "Sunday afternoon spent reading letters from my grandmother's attic. There's magic in handwritten words 💛",
    likes: 89,
    comments: 32,
    type: "video"
  },
  {
    user: "MemoryKeeper",
    avatar: "M",
    time: "6h ago", 
    content: "Restored my father's old pocket watch today. Time may pass, but some treasures remain eternal ⏰",
    likes: 156,
    comments: 24,
    type: "text"
  }
];

export function RetroSocialFeed({ onBack }: RetroSocialFeedProps) {
  const [newPost, setNewPost] = useState('');

  return (
    <div 
      className="min-h-screen relative overflow-hidden"
      style={{
        background: `
          linear-gradient(180deg, 
            #3c2415 0%, 
            #4a3728 25%, 
            #5d4037 50%, 
            #8d6e63 75%,
            #a1887f 100%
          ),
          radial-gradient(ellipse at center, rgba(139, 69, 19, 0.3) 0%, transparent 70%),
          repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(101, 67, 33, 0.1) 2px,
            rgba(101, 67, 33, 0.1) 4px
          )
        `
      }}
    >
      {/* Vintage paper texture */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `
            repeating-linear-gradient(
              0deg,
              transparent,
              transparent 1px,
              rgba(139, 69, 19, 0.03) 1px,
              rgba(139, 69, 19, 0.03) 3px
            ),
            repeating-linear-gradient(
              90deg,
              transparent,
              transparent 1px,
              rgba(160, 82, 45, 0.02) 1px,
              rgba(160, 82, 45, 0.02) 3px
            )
          `,
          animation: 'vintage-flicker 0.2s infinite linear'
        }}
      />
      
      {/* Sepia aging effects */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-15"
        style={{
          background: `
            radial-gradient(ellipse at center, transparent 50%, rgba(139, 69, 19, 0.08) 100%),
            radial-gradient(ellipse at 20% 20%, rgba(210, 180, 140, 0.04) 0%, transparent 60%),
            radial-gradient(ellipse at 80% 80%, rgba(160, 82, 45, 0.06) 0%, transparent 60%),
            linear-gradient(45deg, rgba(222, 184, 135, 0.02) 0%, transparent 25%, rgba(188, 143, 143, 0.02) 50%, transparent 75%, rgba(139, 69, 19, 0.02) 100%)
          `
        }}
      />
      
      <style>
        {`
          @keyframes vintage-flicker {
            0% { transform: translateX(0) scaleX(1); opacity: 1; }
            2% { transform: translateX(1px) scaleX(1.001); opacity: 0.95; }
            4% { transform: translateX(0) scaleX(1); opacity: 1; }
            100% { transform: translateX(0) scaleX(1); opacity: 1; }
          }
          
          @keyframes sepia-glow {
            0%, 100% {
              text-shadow: 
                2px 2px 4px rgba(101, 67, 33, 0.8),
                0 0 8px rgba(160, 82, 45, 0.6),
                0 0 12px rgba(210, 180, 140, 0.4);
            }
            50% {
              text-shadow: 
                2px 2px 6px rgba(101, 67, 33, 1),
                0 0 10px rgba(160, 82, 45, 0.8),
                0 0 16px rgba(210, 180, 140, 0.6);
            }
          }
          
          @keyframes vintage-scan {
            0% { top: -100%; opacity: 0; }
            50% { opacity: 0.3; }
            100% { top: 100%; opacity: 0; }
          }
          
          @keyframes paper-aging {
            0%, 100% { filter: sepia(0.3) contrast(1.1); }
            50% { filter: sepia(0.4) contrast(1.2); }
          }
          
          .vintage-title {
            color: #d4af37;
            font-family: 'Georgia', serif;
            text-shadow: 
              2px 2px 0px #8b4513,
              4px 4px 8px rgba(139, 69, 19, 0.6);
            animation: sepia-glow 3s ease-in-out infinite;
            letter-spacing: 2px;
          }
          
          .vintage-card {
            background: linear-gradient(145deg, 
              rgba(222, 184, 135, 0.95), 
              rgba(210, 180, 140, 0.9),
              rgba(188, 143, 143, 0.85)
            );
            backdrop-filter: blur(8px);
            border: 2px solid rgba(160, 82, 45, 0.4);
            position: relative;
            overflow: hidden;
            animation: paper-aging 8s ease-in-out infinite;
          }
          
          .vintage-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 1px;
            background: linear-gradient(90deg, transparent, rgba(139, 69, 19, 0.6), transparent);
            animation: vintage-scan 4s linear infinite;
          }
          
          .vintage-card::after {
            content: '';
            position: absolute;
            inset: 0;
            background: 
              repeating-linear-gradient(
                0deg,
                transparent 0px,
                transparent 3px,
                rgba(139, 69, 19, 0.02) 3px,
                rgba(139, 69, 19, 0.02) 6px
              ),
              radial-gradient(ellipse at 20% 30%, rgba(160, 82, 45, 0.05) 0%, transparent 70%),
              radial-gradient(ellipse at 80% 70%, rgba(101, 67, 33, 0.05) 0%, transparent 70%);
            pointer-events: none;
            animation: vintage-flicker 0.2s infinite linear;
          }
          
          .vintage-button {
            background: linear-gradient(145deg, #cd853f, #a0522d);
            border: 2px solid #d4af37;
            color: #fff8dc;
            text-shadow: 1px 1px 3px rgba(101, 67, 33, 0.8);
            transition: all 0.3s ease;
            font-family: 'Georgia', serif;
            letter-spacing: 0.5px;
          }
          
          .vintage-button:hover {
            background: linear-gradient(145deg, #daa520, #cd853f);
            transform: translateY(-1px);
          }
          
          .vintage-input {
            background: rgba(245, 245, 220, 0.9);
            border: 2px solid rgba(160, 82, 45, 0.6);
            color: #654321;
            backdrop-filter: blur(4px);
            font-family: 'Georgia', serif;
          }
          
          .vintage-input::placeholder {
            color: rgba(160, 82, 45, 0.7);
            font-style: italic;
          }
          
          .vintage-input:focus {
            border-color: #d4af37;
          }
          
          .vintage-avatar {
            background: linear-gradient(45deg, #d4af37, #cd853f, #a0522d);
            border: 3px solid #8b4513;
            color: #fff8dc;
            text-shadow: 1px 1px 2px rgba(101, 67, 33, 0.8);
          }
          
          .vintage-text {
            color: #654321;
            font-family: 'Georgia', serif;
          }
          
          .vintage-text-light {
            color: #8b4513;
          }
          
          .vintage-text-accent {
            color: #cd853f;
          }
          
          .vintage-menu-bar {
            background: linear-gradient(145deg, 
              rgba(139, 69, 19, 0.95), 
              rgba(101, 67, 33, 0.9),
              rgba(160, 82, 45, 0.85)
            );
            backdrop-filter: blur(8px);
            border: 2px solid rgba(212, 175, 55, 0.6);
            border-top: 3px solid #d4af37;
            position: relative;
            overflow: hidden;
            box-shadow: 
              0 -4px 16px rgba(139, 69, 19, 0.3),
              inset 0 1px 0 rgba(255, 248, 220, 0.2);
          }
          
          .vintage-menu-bar::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 2px;
            background: linear-gradient(90deg, 
              transparent 0%, 
              #d4af37 20%, 
              #cd853f 50%, 
              #d4af37 80%, 
              transparent 100%
            );
            animation: vintage-glow 2s ease-in-out infinite alternate;
          }
          
          @keyframes vintage-glow {
            0% { opacity: 0.6; }
            100% { opacity: 1; }
          }
          
          .vintage-menu-button {
            color: #fff8dc;
            background: rgba(160, 82, 45, 0.3);
            border: 1px solid rgba(212, 175, 55, 0.4);
            text-shadow: 1px 1px 2px rgba(101, 67, 33, 0.8);
            transition: all 0.3s ease;
            letter-spacing: 0.5px;
            font-weight: 500;
          }
          
          .vintage-menu-button:hover {
            color: #f5f5dc;
            background: rgba(212, 175, 55, 0.4);
            border-color: #d4af37;
            transform: translateY(-1px);
            text-shadow: 
              1px 1px 3px rgba(101, 67, 33, 1),
              0 0 8px rgba(212, 175, 55, 0.5);
          }
        `}
      </style>

      <div className="relative z-10 max-w-md mx-auto min-h-screen">
        {/* Header */}
        <div className="p-4 vintage-card border-b-0 rounded-b-none">
          <div className="flex items-center justify-between mb-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="vintage-button text-white hover:bg-opacity-90 border-0"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Exit Feed
            </Button>
            <Badge className="bg-gradient-to-r from-amber-700 to-amber-900 text-amber-100 border border-amber-600 shadow-lg shadow-amber-800/30">
              Vintage Social
            </Badge>
          </div>
          
          <h1 className="text-3xl vintage-title mb-2">MEMORIES</h1>
          <p className="vintage-text-accent text-sm font-serif">
            ♦ A place where nostalgia lives ♦
          </p>
        </div>

        {/* New Post */}
        <div className="p-4 vintage-card border-t-0 border-b-0 rounded-none">
          <div className="flex gap-3">
            <div className="w-10 h-10 vintage-avatar rounded-full flex items-center justify-center">
              <span>Y</span>
            </div>
            <div className="flex-1 space-y-3">
              <Input
                placeholder="Share a cherished memory..."
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                className="vintage-input"
              />
              <div className="flex justify-between items-center">
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="border-amber-600 text-amber-700 hover:bg-amber-100/50 font-serif">
                    <Camera className="w-4 h-4 mr-2" />
                    Photo
                  </Button>
                </div>
                <Button 
                  size="sm" 
                  className="vintage-button"
                >
                  SHARE
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Feed */}
        <div className="space-y-0">
          {posts.map((post, index) => (
            <Card
              key={index}
              className="vintage-card border-t-0 border-b-0 rounded-none"
            >
              <div className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div 
                    className="w-10 h-10 vintage-avatar rounded-full flex items-center justify-center"
                  >
                    <span>{post.avatar}</span>
                  </div>
                  <div className="flex-1">
                    <p className="vintage-text font-serif">{post.user}</p>
                    <p className="text-xs vintage-text-light font-serif">{post.time}</p>
                  </div>
                </div>

                <p className="vintage-text mb-4 leading-relaxed font-serif">
                  {post.content}
                </p>

                {post.type === 'video' && (
                  <div className="mb-4 aspect-video bg-gradient-to-br from-amber-100 to-amber-200 rounded-lg flex items-center justify-center border-2 border-amber-600/60 shadow-inner">
                    <div className="relative">
                      <Play className="w-12 h-12 text-amber-800" />
                      <div className="absolute inset-0 bg-amber-700/20 rounded-full animate-pulse" />
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between pt-3 border-t border-amber-600/40">
                  <div className="flex gap-6">
                    <button className="flex items-center gap-2 vintage-text-accent hover:text-amber-600 transition-all duration-300 hover:scale-105">
                      <Heart className="w-4 h-4" />
                      <span className="text-sm font-serif">{post.likes}</span>
                    </button>
                    <button className="flex items-center gap-2 vintage-text-accent hover:text-amber-600 transition-all duration-300 hover:scale-105">
                      <MessageCircle className="w-4 h-4" />
                      <span className="text-sm font-serif">{post.comments}</span>
                    </button>
                  </div>
                  <button className="vintage-text-accent hover:text-amber-600 transition-all duration-300 hover:scale-105">
                    <Share className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Bottom Navigation */}
        <div className="p-4 vintage-menu-bar border-t-2 border-amber-700/50 rounded-t-none">
          <div className="flex justify-around">
            {['HOME', 'DISCOVER', 'CREATE', 'PROFILE'].map((item, index) => (
              <Button
                key={item}
                variant="ghost"
                size="sm"
                className="vintage-menu-button font-serif px-3 py-2"
              >
                {item}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}