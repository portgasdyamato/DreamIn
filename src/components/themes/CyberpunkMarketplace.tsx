import { useState } from 'react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { ArrowLeft, Search, Zap, Shield, Cpu, Gamepad2, Star, Eye, Brain, Heart, Wifi } from 'lucide-react';

interface CyberpunkMarketplaceProps {
  onBack: () => void;
}

const animeProducts = [
  {
    name: "サイバーアイ MK-VII",
    subtitle: "Cyber Eye MK-VII",
    price: "¥2,450,000",
    category: "Neural Enhancement",
    rarity: "SSR",
    level: 85,
    stats: { attack: 97, defense: 45, speed: 92 },
    character: "Motoko Kusanagi",
    glitchEffect: true,
    holographic: true
  },
  {
    name: "量子脳チップ",
    subtitle: "Quantum Brain Chip",
    price: "¥1,850,000",
    category: "Cognitive Boost", 
    rarity: "SR",
    level: 72,
    stats: { attack: 88, defense: 67, speed: 78 },
    character: "Tetsuo Shima",
    glitchEffect: false,
    holographic: false
  },
  {
    name: "光学迷彩システム",
    subtitle: "Optical Camouflage",
    price: "¥3,200,000",
    category: "Stealth Tech",
    rarity: "SSR",
    level: 90,
    stats: { attack: 45, defense: 85, speed: 98 },
    character: "Batou",
    glitchEffect: true,
    holographic: true
  },
  {
    name: "バイオメット義体",
    subtitle: "Bio-Mech Prosthetic",
    price: "¥4,750,000",
    category: "Full Body",
    rarity: "UR",
    level: 95,
    stats: { attack: 99, defense: 95, speed: 87 },
    character: "Alita",
    glitchEffect: false,
    holographic: true
  },
  {
    name: "ニューロリンク端末",
    subtitle: "Neuro-Link Terminal",
    price: "¥890,000",
    category: "Interface",
    rarity: "R",
    level: 45,
    stats: { attack: 67, defense: 72, speed: 85 },
    character: "Akira",
    glitchEffect: true,
    holographic: false
  },
  {
    name: "プラズマライフル",
    subtitle: "Plasma Rifle Type-X",
    price: "¥6,800,000",
    category: "Heavy Weapon",
    rarity: "UR",
    level: 99,
    stats: { attack: 99, defense: 45, speed: 76 },
    character: "Major",
    glitchEffect: false,
    holographic: true
  }
];

export function CyberpunkMarketplace({ onBack }: CyberpunkMarketplaceProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at top center, rgba(255, 0, 150, 0.2) 0%, transparent 40%),
            radial-gradient(ellipse at bottom left, rgba(0, 255, 255, 0.15) 0%, transparent 50%),
            radial-gradient(ellipse at bottom right, rgba(138, 43, 226, 0.18) 0%, transparent 50%),
            linear-gradient(45deg, transparent 48%, rgba(0, 255, 255, 0.05) 49%, rgba(0, 255, 255, 0.05) 51%, transparent 52%),
            linear-gradient(-45deg, transparent 48%, rgba(255, 0, 150, 0.05) 49%, rgba(255, 0, 150, 0.05) 51%, transparent 52%),
            #0a0a0f
          `
        }}
      />
      
      {/* Grid Background */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,255,255,0.8) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,0,150,0.6) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}
      />

      {/* Floating Japanese Characters */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {['サ', 'イ', 'バ', 'ー', 'パ', 'ン', 'ク'].map((char, i) => (
          <div
            key={char}
            className="absolute text-6xl font-bold select-none opacity-10 animate-pulse"
            style={{
              left: `${10 + i * 12}%`,
              top: `${20 + (i % 2) * 40}%`,
              color: ['#00ffff', '#ff0096', '#8a2be2'][i % 3],
              transform: `rotate(${i * 15 - 45}deg)`,
              textShadow: `0 0 20px ${['#00ffff', '#ff0096', '#8a2be2'][i % 3]}80`,
              animation: `pulse ${3 + i * 0.5}s infinite`
            }}
          >
            {char}
          </div>
        ))}
      </div>

      <div className="relative z-10 min-h-screen">
        {/* Header */}
        <div className="border-b border-cyan-500/30 bg-gradient-to-r from-black/95 via-purple-900/20 to-black/95 backdrop-blur-md">
          <div className="max-w-6xl mx-auto px-6 py-6">
            <div className="flex items-center justify-between mb-6">
              <Button
                variant="ghost"
                size="sm"
                onClick={onBack}
                className="text-cyan-400 hover:bg-cyan-500/20 border border-cyan-500/40"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                <span className="font-bold">退出</span> | Exit Neural Net
              </Button>
              <Badge className="bg-gradient-to-r from-cyan-500 via-pink-500 to-purple-500 text-white font-bold px-4 py-2">
                🎌 Cyberpunk Anime Terminal
              </Badge>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div className="flex flex-col">
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 via-pink-400 to-purple-400 bg-clip-text text-transparent mb-1">
                    ネオマーケット
                  </h1>
                  <h2 className="text-2xl text-cyan-400 animate-pulse">NEURAL MARKETPLACE</h2>
                </div>
                <div className="hidden md:flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Wifi className="w-4 h-4 text-green-400 animate-pulse" />
                    <span className="text-gray-400">回線:</span> 
                    <span className="text-cyan-400">CONNECTED</span>
                  </div>
                  <div className="w-px h-6 bg-cyan-500/30" />
                  <div className="flex items-center gap-2">
                    <Brain className="w-4 h-4 text-purple-400 animate-pulse" />
                    <span className="text-gray-400">状態:</span>
                    <span className="text-pink-400">SYNCED</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <div className="text-xs text-gray-400">USER_ID:</div>
                  <div className="text-purple-400 text-sm font-mono">NEO_001</div>
                </div>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 via-pink-500 to-purple-600 flex items-center justify-center">
                  <Eye className="w-5 h-5 text-white animate-pulse" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Navigation */}
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="flex gap-4 mb-8">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-cyan-400 animate-pulse" />
              <Input
                placeholder="検索: サイバネティクス、武器、ソフトウェア..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-4 py-3 bg-black/70 border-2 border-cyan-500/50 text-cyan-100 placeholder:text-gray-400 text-lg backdrop-blur-sm"
                style={{
                  boxShadow: 'inset 0 0 20px rgba(0, 255, 255, 0.1), 0 0 20px rgba(255, 0, 150, 0.2)'
                }}
              />
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-xs text-pink-400">
                AI検索
              </div>
            </div>
            <Button className="bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 hover:from-pink-600 hover:via-purple-600 hover:to-cyan-600 text-white font-bold px-6 py-3">
              <Zap className="w-5 h-5 mr-2 animate-pulse" />
              <span>ハック実行</span>
            </Button>
          </div>

          {/* Categories */}
          <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
            {[
              { en: 'Neural Enhancement', jp: 'サイバネティクス' },
              { en: 'Cognitive Boost', jp: '知能強化' },
              { en: 'Stealth Tech', jp: 'ステルス技術' },
              { en: 'Heavy Weapon', jp: '重火器' },
              { en: 'Full Body', jp: '全身義体' },
              { en: 'Interface', jp: 'インターフェース' }
            ].map((category, i) => (
              <Button
                key={category.en}
                variant="outline"
                size="sm"
                className="whitespace-nowrap border-2 border-cyan-500/50 text-cyan-400 hover:bg-gradient-to-r hover:from-cyan-500/20 hover:to-pink-500/20 transition-all duration-300 backdrop-blur-sm font-bold min-w-[120px]"
              >
                <div className="flex flex-col items-center">
                  <span className="text-xs text-pink-400">{category.jp}</span>
                  <span className="text-xs">{category.en}</span>
                </div>
              </Button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {animeProducts.map((product, index) => (
              <Card
                key={index}
                className="bg-gradient-to-br from-black/90 via-purple-900/30 to-black/90 backdrop-blur-md border-2 border-cyan-500/30 hover:border-cyan-500/60 transition-all duration-500 hover:scale-105"
                style={{
                  minHeight: '420px',
                  boxShadow: product.holographic 
                    ? `0 0 30px rgba(0, 255, 255, 0.3), 0 0 60px rgba(255, 0, 150, 0.2)` 
                    : `0 0 20px rgba(138, 43, 226, 0.2)`
                }}
              >
                <div className="p-6 relative overflow-hidden">
                  {/* Character Avatar/Icon Section */}
                  <div className="relative mb-4">
                    <div className="aspect-square bg-gradient-to-br from-cyan-500/30 via-pink-500/20 to-purple-500/30 rounded-xl mb-3 flex items-center justify-center relative overflow-hidden">
                      {/* Holographic effect for special items */}
                      {product.holographic && (
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-pulse" />
                      )}
                      
                      {/* Icons based on category */}
                      {product.category.includes('Neural') && <Eye className="w-16 h-16 text-cyan-400 animate-pulse" />}
                      {product.category.includes('Cognitive') && <Brain className="w-16 h-16 text-purple-400 animate-pulse" />}
                      {product.category.includes('Stealth') && <Shield className="w-16 h-16 text-pink-400 animate-pulse" />}
                      {product.category.includes('Body') && <Cpu className="w-16 h-16 text-green-400 animate-pulse" />}
                      {product.category.includes('Interface') && <Wifi className="w-16 h-16 text-blue-400 animate-pulse" />}
                      {product.category.includes('Weapon') && <Zap className="w-16 h-16 text-red-400 animate-pulse" />}
                      
                      {/* Level indicator */}
                      <div className="absolute top-2 right-2 bg-black/70 rounded-full px-2 py-1 text-xs text-cyan-400 font-bold">
                        Lv.{product.level}
                      </div>
                    </div>
                    
                    {/* Character name */}
                    <div className="text-center text-xs text-purple-400 mb-2">
                      キャラクター: {product.character}
                    </div>
                  </div>
                  
                  {/* Product Info */}
                  <div className="space-y-3">
                    <div className="text-center">
                      <h3 className="bg-gradient-to-r from-cyan-400 via-pink-400 to-purple-400 bg-clip-text text-transparent text-lg font-bold mb-1">
                        {product.name}
                      </h3>
                      <p className="text-cyan-100 text-sm">{product.subtitle}</p>
                    </div>
                    
                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div className="text-center">
                        <div className="text-pink-400 font-bold">ATK</div>
                        <div className="bg-gray-700 h-2 rounded mt-1 overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-cyan-400 to-pink-400" 
                            style={{ width: `${product.stats.attack}%` }}
                          />
                        </div>
                        <div className="text-white mt-1">{product.stats.attack}</div>
                      </div>
                      <div className="text-center">
                        <div className="text-cyan-400 font-bold">DEF</div>
                        <div className="bg-gray-700 h-2 rounded mt-1 overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-cyan-400 to-blue-400" 
                            style={{ width: `${product.stats.defense}%` }}
                          />
                        </div>
                        <div className="text-white mt-1">{product.stats.defense}</div>
                      </div>
                      <div className="text-center">
                        <div className="text-purple-400 font-bold">SPD</div>
                        <div className="bg-gray-700 h-2 rounded mt-1 overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-purple-400 to-pink-400" 
                            style={{ width: `${product.stats.speed}%` }}
                          />
                        </div>
                        <div className="text-white mt-1">{product.stats.speed}</div>
                      </div>
                    </div>
                    
                    {/* Rarity and Category */}
                    <div className="flex items-center justify-between">
                      <Badge
                        variant="outline"
                        className={`text-xs border-0 font-bold ${
                          product.rarity === 'UR' ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white' :
                          product.rarity === 'SSR' ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white' :
                          product.rarity === 'SR' ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white' :
                          'bg-gradient-to-r from-gray-500 to-gray-600 text-white'
                        }`}
                      >
                        ★ {product.rarity}
                      </Badge>
                      <span className="text-xs text-cyan-400">{product.category}</span>
                    </div>
                    
                    {/* Price and Action */}
                    <div className="flex items-center justify-between pt-3 border-t border-cyan-500/20">
                      <div className="text-center">
                        <div className="text-xs text-gray-400">価格</div>
                        <span className="text-cyan-400 font-bold animate-pulse">{product.price}</span>
                      </div>
                      <Button 
                        size="sm"
                        className="bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 hover:from-pink-600 hover:via-purple-600 hover:to-cyan-600 text-white font-bold px-4 py-2 transition-all duration-300"
                      >
                        <Star className="w-4 h-4 mr-1" />
                        装備する
                      </Button>
                    </div>
                  </div>
                  
                  {/* Glitch overlay for special effects */}
                  {product.glitchEffect && (
                    <div className="absolute inset-0 pointer-events-none opacity-20">
                      <div className="absolute top-0 left-0 w-full h-px bg-cyan-400 animate-pulse" />
                      <div className="absolute bottom-0 right-0 w-full h-px bg-pink-400 animate-pulse" />
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>

          {/* Status Panel */}
          <div className="mt-16 flex justify-center">
            <div className="bg-gradient-to-r from-black/90 via-purple-900/30 to-black/90 backdrop-blur-md rounded-2xl px-8 py-6 border-2 border-cyan-500/30">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
                <div className="text-center">
                  <div className="text-xs text-cyan-400 mb-1">クレジット | CREDITS</div>
                  <div className="text-cyan-400 text-xl font-bold">¥15,750,000</div>
                  <div className="text-xs text-gray-500 mt-1">Neural Currency</div>
                </div>
                
                <div className="hidden md:block w-px h-12 bg-gradient-to-b from-transparent via-cyan-500/50 to-transparent mx-auto" />
                
                <div className="text-center">
                  <div className="text-xs text-pink-400 mb-1">評判 | REPUTATION</div>
                  <div className="text-pink-400 text-xl font-bold flex items-center justify-center gap-1">
                    <Star className="w-5 h-5" />
                    サイバー忍者
                  </div>
                  <div className="text-xs text-gray-500 mt-1">Cyber Ninja</div>
                </div>
                
                <div className="hidden md:block w-px h-12 bg-gradient-to-b from-transparent via-purple-500/50 to-transparent mx-auto" />
                
                <div className="text-center">
                  <div className="text-xs text-purple-400 mb-1">システム | STATUS</div>
                  <div className="text-purple-400 text-xl font-bold flex items-center justify-center gap-1">
                    <Heart className="w-5 h-5 animate-pulse text-red-400" />
                    接続中
                  </div>
                  <div className="text-xs text-gray-500 mt-1">Neural Link Active</div>
                </div>
              </div>
              
              {/* Additional info */}
              <div className="mt-4 pt-4 border-t border-cyan-500/20 text-center">
                <div className="text-xs bg-gradient-to-r from-cyan-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                  次世代サイバネティック技術 | Next-Gen Cybernetic Technology
                </div>
                <div className="flex justify-center items-center gap-2 mt-2">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-xs text-gray-400">Neural Network: Stable</span>
                  <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                  <span className="text-xs text-gray-400">Ghost Protocol: Active</span>
                  <div className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}