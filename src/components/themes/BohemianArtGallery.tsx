import { useState } from 'react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { ArrowLeft, Search, Heart, Share, Eye, Filter, Grid, List } from 'lucide-react';

interface BohemianArtGalleryProps {
  onBack: () => void;
}

const artworks = [
  {
    id: 1,
    title: "Desert Dreams",
    artist: "Luna Martinez",
    medium: "Oil on Canvas",
    price: "$2,400",
    likes: 127,
    views: 892,
    category: "Abstract",
    colors: ["#D2691E", "#CD853F", "#F4A460", "#DEB887"]
  },
  {
    id: 2,
    title: "Mystic Forest",
    artist: "River Stone",
    medium: "Mixed Media",
    price: "$1,800",
    likes: 234,
    views: 1456,
    category: "Nature",
    colors: ["#228B22", "#6B8E23", "#8FBC8F", "#98FB98"]
  },
  {
    id: 3,
    title: "Urban Sunrise",
    artist: "Marco Chen",
    medium: "Digital Art",
    price: "$950",
    likes: 89,
    views: 567,
    category: "Contemporary",
    colors: ["#FF6347", "#FFA500", "#FFD700", "#FFFFE0"]
  },
  {
    id: 4,
    title: "Ocean Whispers",
    artist: "Sage Williams",
    medium: "Watercolor",
    price: "$1,200",
    likes: 156,
    views: 743,
    category: "Seascape",
    colors: ["#4682B4", "#5F9EA0", "#87CEEB", "#E0F6FF"]
  }
];

const categories = ["All", "Abstract", "Nature", "Contemporary", "Seascape", "Portrait"];

export function BohemianArtGallery({ onBack }: BohemianArtGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredArtworks = artworks.filter(artwork => {
    const matchesCategory = selectedCategory === "All" || artwork.category === selectedCategory;
    const matchesSearch = artwork.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         artwork.artist.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div 
      className="min-h-screen relative"
      style={{
        background: `
          linear-gradient(135deg, 
            #F5E6D3 0%, 
            #E8D5B7 20%, 
            #D4C4A0 40%, 
            #C8B99C 60%, 
            #B8A082 80%, 
            #A0926D 100%
          )
        `
      }}
    >
      {/* Organic Shapes */}
      <div 
        className="absolute top-20 left-10 w-64 h-48 rounded-full opacity-20"
        style={{
          background: 'radial-gradient(ellipse, #D2691E, #CD853F)',
          transform: 'rotate(-15deg)'
        }}
      />
      <div 
        className="absolute bottom-32 right-16 w-48 h-64 rounded-full opacity-15"
        style={{
          background: 'radial-gradient(ellipse, #8FBC8F, #6B8E23)',
          transform: 'rotate(25deg)'
        }}
      />
      
      <div className="relative z-10 min-h-screen">
        {/* Header */}
        <div className="border-b border-amber-700/20 bg-white/90 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between mb-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={onBack}
                className="text-amber-800 hover:bg-amber-100/50"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Exit Gallery
              </Button>
              <Badge className="bg-gradient-to-r from-amber-600 to-orange-600 text-white">
                Bohemian Gallery
              </Badge>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl text-amber-900 mb-1">Terra Gallery</h1>
                <p className="text-amber-700">Curated collection of earth-inspired artworks</p>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="bg-amber-700 hover:bg-amber-800 text-white"
                >
                  <Grid className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className="border-amber-300 text-amber-700"
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto p-6">
          {/* Search and Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-8 p-6 bg-white/80 rounded-2xl backdrop-blur-sm border border-amber-200/50">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-amber-600" />
              <Input
                placeholder="Search artworks or artists..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 border-amber-300 focus:border-amber-500 bg-white/90"
              />
            </div>
            
            <div className="flex gap-2 overflow-x-auto">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className={`whitespace-nowrap ${
                    selectedCategory === category 
                      ? 'bg-amber-700 hover:bg-amber-800 text-white' 
                      : 'border-amber-300 text-amber-700 hover:bg-amber-50'
                  }`}
                >
                  {category}
                </Button>
              ))}
            </div>
            
            <Button variant="outline" className="border-amber-300 text-amber-700">
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </Button>
          </div>

          {/* Artworks Grid/List */}
          <div className={`${
            viewMode === 'grid' 
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8' 
              : 'space-y-6'
          }`}>
            {filteredArtworks.map((artwork) => (
              <Card
                key={artwork.id}
                className={`overflow-hidden bg-white/90 border-amber-200/50 hover:shadow-xl transition-all duration-300 hover:scale-105 ${
                  viewMode === 'list' ? 'flex' : ''
                }`}
              >
                <div className={`${viewMode === 'list' ? 'w-64 flex-shrink-0' : 'aspect-square'} relative overflow-hidden bg-gradient-to-br from-amber-100 to-orange-100`}>
                  {/* Art placeholder with artist's color palette */}
                  <div className="absolute inset-0 p-8">
                    <div className="w-full h-full relative">
                      {/* Abstract art representation */}
                      <div 
                        className="absolute top-0 left-0 w-3/4 h-2/3 rounded-lg opacity-80"
                        style={{ backgroundColor: artwork.colors[0] }}
                      />
                      <div 
                        className="absolute top-1/4 right-0 w-2/3 h-1/2 rounded-lg opacity-70"
                        style={{ backgroundColor: artwork.colors[1] }}
                      />
                      <div 
                        className="absolute bottom-0 left-1/4 w-1/2 h-1/3 rounded-lg opacity-85"
                        style={{ backgroundColor: artwork.colors[2] }}
                      />
                      <div 
                        className="absolute bottom-1/4 right-1/4 w-1/3 h-1/4 rounded-lg opacity-60"
                        style={{ backgroundColor: artwork.colors[3] }}
                      />
                    </div>
                  </div>
                </div>

                <div className={`p-6 ${viewMode === 'list' ? 'flex-1' : ''}`}>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Badge 
                        variant="outline" 
                        className="border-amber-300 text-amber-700 bg-amber-50"
                      >
                        {artwork.category}
                      </Badge>
                      <div className="flex gap-1">
                        {artwork.colors.slice(0, 3).map((color, index) => (
                          <div
                            key={index}
                            className="w-3 h-3 rounded-full border border-white shadow-sm"
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-xl text-amber-900">{artwork.title}</h3>
                      <p className="text-amber-700 text-sm">by {artwork.artist}</p>
                      <p className="text-amber-600 text-xs">{artwork.medium}</p>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-lg text-amber-900">{artwork.price}</span>
                      <div className="flex items-center gap-4 text-sm text-amber-600">
                        <div className="flex items-center gap-1">
                          <Heart className="w-4 h-4" />
                          <span>{artwork.likes}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Eye className="w-4 h-4" />
                          <span>{artwork.views}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2 pt-2">
                      <Button 
                        size="sm" 
                        className="flex-1 bg-amber-700 hover:bg-amber-800 text-white"
                      >
                        View Details
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="border-amber-300 text-amber-700"
                      >
                        <Heart className="w-4 h-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="border-amber-300 text-amber-700"
                      >
                        <Share className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Featured Artist Section */}
          <div className="mt-12 p-8 bg-white/80 rounded-2xl backdrop-blur-sm border border-amber-200/50">
            <h2 className="text-2xl text-amber-900 mb-6">Featured Artist</h2>
            <div className="flex flex-col md:flex-row gap-6">
              <div className="w-32 h-32 bg-gradient-to-br from-amber-300 to-orange-400 rounded-full flex items-center justify-center">
                <span className="text-3xl text-white">L</span>
              </div>
              <div className="flex-1 space-y-4">
                <div>
                  <h3 className="text-xl text-amber-900">Luna Martinez</h3>
                  <p className="text-amber-700">Contemporary Abstract Artist</p>
                </div>
                <p className="text-amber-800 leading-relaxed">
                  Luna draws inspiration from desert landscapes and ancient earth pigments. 
                  Her work explores the connection between human emotion and natural elements, 
                  creating pieces that resonate with both primitive instincts and modern sensibilities.
                </p>
                <div className="flex gap-4">
                  <Button className="bg-amber-700 hover:bg-amber-800 text-white">
                    View Portfolio
                  </Button>
                  <Button variant="outline" className="border-amber-300 text-amber-700">
                    Follow Artist
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}