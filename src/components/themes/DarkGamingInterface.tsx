import { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { ArrowLeft, Play, Users, Trophy, Zap, Target, Headphones, Settings, Crown, Sword, Shield, Volume2, Gamepad2, Star, ChevronRight, Clock, User, Activity, TrendingUp, Award, Calendar } from 'lucide-react';

interface DarkGamingInterfaceProps {
  onBack: () => void;
}

const games = [
  {
    id: 'valorant',
    name: 'VALORANT',
    genre: 'FPS',
    difficulty: 'Competitive',
    players: 'Online',
    rank: 'Diamond II',
    lastPlayed: '2 hours ago',
    status: 'Online',
    playTime: '247h',
    winRate: 67,
    kda: '1.34',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=225&fit=crop'
  },
  {
    id: 'apex',
    name: 'APEX LEGENDS',
    genre: 'Battle Royale',
    difficulty: 'Ranked',
    players: 'Squad',
    rank: 'Platinum I',
    lastPlayed: '1 day ago',
    status: 'Online',
    playTime: '189h',
    winRate: 43,
    kda: '1.87',
    image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=400&h=225&fit=crop'
  },
  {
    id: 'rocket-league',
    name: 'ROCKET LEAGUE',
    genre: 'Sports',
    difficulty: 'Ranked',
    players: '3v3',
    rank: 'Champion I',
    lastPlayed: '3 hours ago',
    status: 'Online',
    playTime: '156h',
    winRate: 58,
    kda: 'N/A',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=225&fit=crop'
  },
  {
    id: 'overwatch',
    name: 'OVERWATCH 2',
    genre: 'FPS',
    difficulty: 'Competitive',
    players: '6v6',
    rank: 'Master',
    lastPlayed: '5 days ago',
    status: 'Online',
    playTime: '298h',
    winRate: 72,
    kda: '2.14',
    image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=225&fit=crop'
  },
  {
    id: 'fortnite',
    name: 'FORTNITE',
    genre: 'Battle Royale',
    difficulty: 'Solo',
    players: '100 Players',
    rank: 'Unranked',
    lastPlayed: '1 week ago',
    status: 'Online',
    playTime: '87h',
    winRate: 12,
    kda: '1.45',
    image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=225&fit=crop'
  },
  {
    id: 'csgo',
    name: 'CS2',
    genre: 'FPS',
    difficulty: 'Competitive',
    players: '5v5',
    rank: 'Supreme',
    lastPlayed: '2 weeks ago',
    status: 'Online',
    playTime: '445h',
    winRate: 64,
    kda: '1.28',
    image: 'https://images.unsplash.com/photo-1589241062272-c0a000072dfa?w=400&h=225&fit=crop'
  }
];

const leaderboard = [
  { rank: 1, player: 'ShadowStrike_TTV', score: 2847, game: 'VALORANT', change: '+127' },
  { rank: 2, player: 'NightHawk_Pro', score: 2691, game: 'APEX LEGENDS', change: '+89' },
  { rank: 3, player: 'CyberWolf_YT', score: 2534, game: 'OVERWATCH 2', change: '+156' },
  { rank: 4, player: 'ThunderBolt_', score: 2387, game: 'ROCKET LEAGUE', change: '+45' },
  { rank: 5, player: 'VoidKeeper99', score: 2201, game: 'CS2', change: '+78' }
];

const playerStats = {
  username: 'ProGamer_Elite',
  level: 84,
  totalScore: 15247,
  gamesPlayed: 1456,
  totalPlayTime: '1,247h',
  rank: 'Diamond',
  achievements: 127,
  winRate: 68
};

const recentMatches = [
  { game: 'VALORANT', map: 'Ascent', result: 'Victory', score: '13-8', kda: '18/12/7', xpGained: '+42 RR' },
  { game: 'APEX LEGENDS', mode: 'Ranked', result: 'Victory', score: '2nd Place', kda: '8 Kills', xpGained: '+156 RP' },
  { game: 'ROCKET LEAGUE', mode: '3v3 Ranked', result: 'Victory', score: '4-2', kda: '2 Goals', xpGained: '+18 MMR' },
  { game: 'OVERWATCH 2', map: 'King\'s Row', result: 'Defeat', score: '1-3', kda: '15/8/12', xpGained: '-23 SR' }
];

export function DarkGamingInterface({ onBack }: DarkGamingInterfaceProps) {
  const [selectedGame, setSelectedGame] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour12: false,
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case 'competitive': return 'bg-red-600/80 text-red-100';
      case 'ranked': return 'bg-orange-600/80 text-orange-100';
      case 'solo': return 'bg-blue-600/80 text-blue-100';
      default: return 'bg-gray-600/80 text-gray-100';
    }
  };

  const getRankColor = (rank: string) => {
    if (rank.includes('Master') || rank.includes('Supreme')) return 'text-purple-400';
    if (rank.includes('Diamond') || rank.includes('Champion')) return 'text-cyan-400';
    if (rank.includes('Platinum')) return 'text-green-400';
    return 'text-gray-400';
  };

  const getResultColor = (result: string) => {
    if (result.includes('Victory')) return 'bg-green-600/20 text-green-400 border-green-600/50';
    if (result.includes('Defeat')) return 'bg-red-600/20 text-red-400 border-red-600/50';
    return 'bg-gray-600/20 text-gray-400 border-gray-600/50';
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Header */}
      <div className="bg-slate-800 border-b border-slate-700 sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={onBack}
                className="text-red-400 hover:text-red-300 hover:bg-red-500/10 border border-red-500/50 hover:border-red-400 transition-all duration-300"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Exit Gaming Hub
              </Button>
              <div className="h-6 w-px bg-slate-600" />
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <Gamepad2 className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-xl font-bold text-white">Gaming Dashboard</h1>
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              <div className="text-right">
                <div className="text-sm text-slate-400">Local Time</div>
                <div className="text-lg font-mono text-blue-400">{formatTime(currentTime)}</div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">P</span>
                </div>
                <div className="text-right">
                  <div className="font-medium text-white">{playerStats.username}</div>
                  <div className="text-sm text-slate-400">Level {playerStats.level}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content - Game Library */}
          <div className="lg:col-span-2 space-y-6">
            {/* Player Stats Overview */}
            <Card className="bg-slate-800 border-slate-700 shadow-xl">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold flex items-center gap-2 text-white">
                    <Crown className="w-5 h-5 text-yellow-500" />
                    Player Performance
                  </h2>
                  <Badge className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-3 py-1">
                    {playerStats.rank} Tier
                  </Badge>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
                  <div className="text-center p-4 bg-slate-700/50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-400">{playerStats.level}</div>
                    <div className="text-sm text-slate-400">Player Level</div>
                  </div>
                  <div className="text-center p-4 bg-slate-700/50 rounded-lg">
                    <div className="text-2xl font-bold text-green-400">{playerStats.totalScore.toLocaleString()}</div>
                    <div className="text-sm text-slate-400">Total Score</div>
                  </div>
                  <div className="text-center p-4 bg-slate-700/50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-400">{playerStats.gamesPlayed}</div>
                    <div className="text-sm text-slate-400">Games Played</div>
                  </div>
                  <div className="text-center p-4 bg-slate-700/50 rounded-lg">
                    <div className="text-2xl font-bold text-orange-400">{playerStats.totalPlayTime}</div>
                    <div className="text-sm text-slate-400">Play Time</div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-slate-400">Overall Win Rate</span>
                    <span className="text-sm text-green-400">{playerStats.winRate}%</span>
                  </div>
                  <Progress value={playerStats.winRate} className="bg-slate-700" />
                </div>
              </div>
            </Card>

            {/* Game Library */}
            <Card className="bg-slate-800 border-slate-700 shadow-xl">
              <div className="p-6">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-white">
                  <Activity className="w-5 h-5 text-blue-400" />
                  Game Library
                </h2>
                
                <div className="grid md:grid-cols-2 gap-4">
                  {games.map((game) => (
                    <div
                      key={game.id}
                      className={`relative p-4 rounded-lg border-2 transition-all duration-300 cursor-pointer overflow-hidden ${
                        selectedGame === game.id 
                          ? 'border-blue-500 bg-blue-500/10 shadow-lg shadow-blue-500/20' 
                          : 'border-slate-600 bg-slate-700/30 hover:border-slate-500 hover:bg-slate-700/50'
                      }`}
                      onClick={() => setSelectedGame(game.id)}
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="font-bold text-white mb-1">{game.name}</h3>
                          <div className="flex items-center gap-2 text-sm text-slate-300">
                            <Badge variant="outline" className="border-slate-500 text-slate-300 text-xs">
                              {game.genre}
                            </Badge>
                            <span className={getRankColor(game.rank)}>{game.rank}</span>
                          </div>
                        </div>
                        <Badge className={getDifficultyColor(game.difficulty)}>
                          {game.difficulty}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-3 text-sm mb-3">
                        <div className="text-center p-2 bg-slate-800/50 rounded">
                          <div className="text-slate-400">Play Time</div>
                          <div className="text-blue-400 font-mono">{game.playTime}</div>
                        </div>
                        <div className="text-center p-2 bg-slate-800/50 rounded">
                          <div className="text-slate-400">Win Rate</div>
                          <div className="text-green-400 font-mono">{game.winRate}%</div>
                        </div>
                        <div className="text-center p-2 bg-slate-800/50 rounded">
                          <div className="text-slate-400">K/D</div>
                          <div className="text-yellow-400 font-mono">{game.kda}</div>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center text-xs">
                        <div className="flex items-center gap-1 text-slate-500">
                          <Clock className="w-3 h-3" />
                          {game.lastPlayed}
                        </div>
                        <div className="flex items-center gap-1 text-green-400">
                          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                          {game.status}
                        </div>
                      </div>
                      
                      {selectedGame === game.id && (
                        <div className="mt-4 space-y-2">
                          <Button 
                            size="sm" 
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                          >
                            <Play className="w-4 h-4 mr-2" />
                            Launch Game
                          </Button>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline" className="flex-1 border-purple-500/50 text-purple-400 hover:bg-purple-500/10 hover:border-purple-400 hover:text-purple-300">
                              <Target className="w-4 h-4 mr-1" />
                              Stats
                            </Button>
                            <Button size="sm" variant="outline" className="flex-1 border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-400 hover:text-cyan-300">
                              <Settings className="w-4 h-4 mr-1" />
                              Settings
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            {/* Recent Matches */}
            <Card className="bg-slate-800 border-slate-700 shadow-xl">
              <div className="p-6">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-white">
                  <TrendingUp className="w-5 h-5 text-yellow-500" />
                  Recent Matches
                </h2>
                
                <div className="space-y-3">
                  {recentMatches.map((match, index) => (
                    <div key={index} className="p-4 bg-slate-700/50 rounded-lg border border-slate-600">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-4">
                          <div>
                            <div className="font-medium text-white">{match.game}</div>
                            <div className="text-sm text-slate-400">{match.map || match.mode}</div>
                          </div>
                          <Badge className={getResultColor(match.result)}>
                            {match.result}
                          </Badge>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-4 text-sm">
                            <div>
                              <div className="text-slate-400">Score</div>
                              <div className="text-white font-mono">{match.score}</div>
                            </div>
                            <div>
                              <div className="text-slate-400">K/D/A</div>
                              <div className="text-yellow-400 font-mono">{match.kda}</div>
                            </div>
                            <div>
                              <div className="text-slate-400">Rating</div>
                              <div className={`font-mono ${match.xpGained.includes('+') ? 'text-green-400' : 'text-red-400'}`}>
                                {match.xpGained}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Leaderboard */}
            <Card className="bg-slate-800 border-slate-700 shadow-xl">
              <div className="p-6">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-white">
                  <Trophy className="w-5 h-5 text-yellow-500" />
                  Global Leaderboard
                </h2>
                
                <div className="space-y-3">
                  {leaderboard.map((entry) => (
                    <div
                      key={entry.rank}
                      className={`p-3 rounded-lg border ${
                        entry.rank === 1 
                          ? 'border-yellow-500/50 bg-yellow-500/10' 
                          : entry.rank <= 3
                          ? 'border-orange-500/50 bg-orange-500/10'
                          : 'border-slate-600 bg-slate-700/30'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                            entry.rank === 1 ? 'bg-yellow-500 text-black' :
                            entry.rank === 2 ? 'bg-gray-400 text-black' :
                            entry.rank === 3 ? 'bg-orange-500 text-black' :
                            'bg-slate-600 text-white'
                          }`}>
                            {entry.rank}
                          </div>
                          <div>
                            <div className="font-medium text-white text-sm">{entry.player}</div>
                            <div className="text-xs text-slate-400">{entry.game}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-mono text-green-400 text-sm">{entry.score}</div>
                          <div className="text-xs text-green-400">{entry.change}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <Button 
                  variant="outline" 
                  className="w-full mt-4 border-blue-500/50 text-blue-400 hover:bg-blue-500/10 hover:border-blue-400 hover:text-blue-300 transition-all duration-300"
                >
                  View Full Rankings
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </Card>

            {/* Friends Online */}
            <Card className="bg-slate-800 border-slate-700 shadow-xl">
              <div className="p-6">
                <h2 className="text-lg font-bold mb-4 text-white">Friends Online (7)</h2>
                
                <div className="space-y-3">
                  {[
                    { name: 'CyberNinja_TTV', status: 'Playing VALORANT', game: 'Competitive Match' },
                    { name: 'ThunderStorm99', status: 'Playing APEX', game: 'Ranked Arenas' },
                    { name: 'ShadowHunter_', status: 'In Menu', game: 'OVERWATCH 2' },
                    { name: 'NightWolf_Pro', status: 'Away', game: 'Last seen 15m ago' }
                  ].map((friend, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-slate-700/30 rounded-lg hover:bg-slate-700/50 transition-colors">
                      <div className="relative">
                        <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                          <span className="text-xs text-white font-bold">{friend.name[0]}</span>
                        </div>
                        <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-slate-800 ${
                          friend.status.includes('Playing') ? 'bg-green-400' :
                          friend.status.includes('Menu') ? 'bg-blue-400' : 
                          'bg-gray-400'
                        }`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-sm font-medium truncate">{friend.name}</p>
                        <p className="text-xs text-slate-400 truncate">{friend.game}</p>
                      </div>
                    </div>
                  ))}
                </div>
                
                <Button 
                  variant="outline" 
                  className="w-full mt-4 border-green-500/50 text-green-400 hover:bg-green-500/10 hover:border-green-400 hover:text-green-300 transition-all duration-300"
                >
                  <Users className="w-4 h-4 mr-2" />
                  View All Friends
                </Button>
              </div>
            </Card>

            {/* Quick Actions */}
            <Card className="bg-slate-800 border-slate-700 shadow-xl">
              <div className="p-6">
                <h2 className="text-lg font-bold mb-4 text-white">Quick Actions</h2>
                
                <div className="space-y-3">
                  <Button 
                    variant="outline" 
                    className="w-full justify-start border-yellow-500/50 text-yellow-400 hover:bg-yellow-500/10 hover:border-yellow-400 hover:text-yellow-300 transition-all duration-300"
                  >
                    <Trophy className="w-4 h-4 mr-3" />
                    Achievements
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full justify-start border-purple-500/50 text-purple-400 hover:bg-purple-500/10 hover:border-purple-400 hover:text-purple-300 transition-all duration-300"
                  >
                    <Calendar className="w-4 h-4 mr-3" />
                    Tournament Schedule
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full justify-start border-green-500/50 text-green-400 hover:bg-green-500/10 hover:border-green-400 hover:text-green-300 transition-all duration-300"
                  >
                    <Volume2 className="w-4 h-4 mr-3" />
                    Voice Chat
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full justify-start border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-400 hover:text-cyan-300 transition-all duration-300"
                  >
                    <Settings className="w-4 h-4 mr-3" />
                    Game Settings
                  </Button>
                </div>
              </div>
            </Card>

            {/* System Status */}
            <Card className="bg-slate-800 border-slate-700 shadow-xl">
              <div className="p-6">
                <h2 className="text-lg font-bold mb-4 text-white">System Status</h2>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-300">Connection</span>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                      <span className="text-green-400 text-sm font-medium">Excellent</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-300">Ping</span>
                    <span className="text-blue-400 text-sm font-mono">24ms</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-300">FPS</span>
                    <span className="text-green-400 text-sm font-mono">144 FPS</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-300">Players Online</span>
                    <span className="text-purple-400 text-sm font-medium">1,247,892</span>
                  </div>
                  <div className="pt-2 border-t border-slate-700">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-300">Game Mode</span>
                      <Badge className="bg-blue-600/20 text-blue-400 border-blue-600/50">
                        Performance
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}