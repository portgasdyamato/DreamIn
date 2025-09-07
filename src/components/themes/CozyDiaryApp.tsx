import { useState } from 'react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog';
import { Textarea } from '../ui/textarea';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { ArrowLeft, Plus, Heart, Coffee, Sun, Moon, Star, Edit3, Trash2, Calendar, Save } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface CozyDiaryAppProps {
  onBack: () => void;
}

interface DiaryEntry {
  id: string;
  date: string;
  mood: string;
  icon: any;
  color: string;
  entry: string;
  timestamp: number;
}

const initialMoodEntries: DiaryEntry[] = [
  {
    id: "1",
    date: "Today",
    mood: "Grateful",
    icon: Heart,
    color: "#E8B4B8",
    entry: "Had the most wonderful morning coffee while watching the sunrise. The simple moments really do matter most.",
    timestamp: Date.now()
  },
  {
    id: "2", 
    date: "Yesterday", 
    mood: "Peaceful",
    icon: Heart,
    color: "#D4A5A5",
    entry: "Spent the evening reading by the window. There's something magical about golden hour light.",
    timestamp: Date.now() - 86400000
  },
  {
    id: "3",
    date: "2 days ago",
    mood: "Content",
    icon: Heart,
    color: "#E8B4B8",
    entry: "Cooked a new recipe today and it actually turned out well! Small victories deserve celebration.",
    timestamp: Date.now() - 172800000
  }
];

const moodOptions = [
  { mood: 'Happy', icon: Sun, color: '#FEF3C7', accent: '#F59E0B' },
  { mood: 'Peaceful', icon: Coffee, color: '#E0E7FF', accent: '#6366F1' },
  { mood: 'Grateful', icon: Heart, color: '#FCE7F3', accent: '#EC4899' },
  { mood: 'Dreamy', icon: Star, color: '#F3E8FF', accent: '#A855F7' }
];

export function CozyDiaryApp({ onBack }: CozyDiaryAppProps) {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [entries, setEntries] = useState<DiaryEntry[]>(initialMoodEntries);
  const [showNewEntryModal, setShowNewEntryModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [newEntryText, setNewEntryText] = useState('');
  const [editingEntry, setEditingEntry] = useState<DiaryEntry | null>(null);
  const [editEntryText, setEditEntryText] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [entryToDelete, setEntryToDelete] = useState<string | null>(null);

  const handleMoodSelect = (mood: string) => {
    setSelectedMood(mood);
    toast.success(`${mood} mood selected!`, {
      description: 'Your mood has been noted for your next entry.',
      duration: 2000,
    });
  };

  const handleNewEntry = () => {
    if (!selectedMood) {
      toast.error('Please select a mood first!', {
        description: 'Choose how you\'re feeling before writing your entry.',
        duration: 3000,
      });
      return;
    }
    setShowNewEntryModal(true);
  };

  const saveNewEntry = () => {
    if (!newEntryText.trim() || !selectedMood) return;

    const moodData = moodOptions.find(m => m.mood === selectedMood);
    if (!moodData) return;

    const newEntry: DiaryEntry = {
      id: Date.now().toString(),
      date: "Today",
      mood: selectedMood,
      icon: moodData.icon,
      color: moodData.accent,
      entry: newEntryText.trim(),
      timestamp: Date.now()
    };

    setEntries(prev => [newEntry, ...prev]);
    setNewEntryText('');
    setSelectedMood(null);
    setShowNewEntryModal(false);
    
    toast.success('Entry saved!', {
      description: 'Your diary entry has been added successfully.',
      duration: 3000,
    });
  };

  const handleEditEntry = (entry: DiaryEntry) => {
    setEditingEntry(entry);
    setEditEntryText(entry.entry);
    setShowEditModal(true);
  };

  const saveEditedEntry = () => {
    if (!editingEntry || !editEntryText.trim()) return;

    setEntries(prev => prev.map(entry => 
      entry.id === editingEntry.id 
        ? { ...entry, entry: editEntryText.trim() }
        : entry
    ));

    setEditingEntry(null);
    setEditEntryText('');
    setShowEditModal(false);
    
    toast.success('Entry updated!', {
      description: 'Your diary entry has been updated successfully.',
      duration: 2000,
    });
  };

  const handleDeleteEntry = (entryId: string) => {
    setEntryToDelete(entryId);
    setShowDeleteConfirm(true);
  };

  const confirmDeleteEntry = () => {
    if (!entryToDelete) return;

    setEntries(prev => prev.filter(entry => entry.id !== entryToDelete));
    setEntryToDelete(null);
    setShowDeleteConfirm(false);
    
    toast.success('Entry deleted', {
      description: 'Your diary entry has been removed.',
      duration: 2000,
    });
  };

  const formatRelativeDate = (timestamp: number) => {
    const now = Date.now();
    const diffInHours = (now - timestamp) / (1000 * 60 * 60);
    
    if (diffInHours < 24) return "Today";
    if (diffInHours < 48) return "Yesterday";
    if (diffInHours < 72) return "2 days ago";
    return `${Math.floor(diffInHours / 24)} days ago`;
  };

  return (
    <div 
      className="min-h-screen relative overflow-hidden"
      style={{
        background: `
          linear-gradient(135deg, 
            #FDF2F8 0%, 
            #FCE7F3 15%, 
            #FBCFE8 30%, 
            #F9A8D4 45%, 
            #F472B6 60%, 
            #EC4899 75%, 
            #DB2777 90%, 
            #BE185D 100%
          )
        `
      }}
    >
      {/* Soft floating elements */}
      <div className="absolute top-16 left-12 w-40 h-32 rounded-full bg-pink-200/30 blur-3xl animate-pulse" style={{ animationDuration: '4s' }} />
      <div className="absolute top-32 right-20 w-28 h-28 rounded-full bg-rose-200/25 blur-2xl animate-pulse" style={{ animationDuration: '3s' }} />
      <div className="absolute bottom-24 left-16 w-36 h-24 rounded-full bg-pink-300/20 blur-2xl animate-pulse" style={{ animationDuration: '5s' }} />
      <div className="absolute bottom-48 right-32 w-20 h-20 rounded-full bg-rose-300/30 blur-xl animate-pulse" style={{ animationDuration: '3.5s' }} />
      
      {/* Gentle paper texture overlay */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            radial-gradient(circle at 1px 1px, rgba(0,0,0,0.15) 1px, transparent 0)
          `,
          backgroundSize: '20px 20px'
        }}
      />
      
      <div className="relative z-10 max-w-md mx-auto min-h-screen bg-white/95 backdrop-blur-md shadow-2xl shadow-pink-200/50 border border-pink-100/50">
        {/* Header */}
        <div className="p-6 border-b border-pink-200/50 bg-gradient-to-r from-pink-50/80 to-rose-50/80">
          <div className="flex items-center justify-between mb-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="text-pink-600 hover:bg-pink-100/70 border border-pink-200/50"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <Badge className="bg-gradient-to-r from-pink-200 to-rose-200 text-pink-800 border-0 shadow-sm">
              Cozy Theme
            </Badge>
          </div>
          
          <h1 className="text-3xl bg-gradient-to-r from-pink-700 to-rose-600 bg-clip-text text-transparent mb-2">My Daily Journal</h1>
          <p className="text-pink-600/80">
            Capturing life's gentle moments ✨
          </p>
        </div>

        {/* Mood Tracker */}
        <div className="p-6 border-b border-pink-200/50 bg-gradient-to-b from-pink-25/50 to-white/30">
          <h2 className="text-xl text-pink-800 mb-4">How are you feeling?</h2>
          <div className="grid grid-cols-4 gap-3">
            {moodOptions.map(({ mood, icon: Icon, color, accent }) => (
              <button
                key={mood}
                onClick={() => handleMoodSelect(mood)}
                className={`p-4 rounded-3xl transition-all duration-500 border-2 shadow-lg transform ${
                  selectedMood === mood 
                    ? 'border-pink-300 shadow-pink-200/50 scale-110 shadow-xl animate-pulse' 
                    : 'border-pink-100/50 hover:border-pink-200 hover:scale-105 shadow-pink-100/30'
                }`}
                style={{ 
                  backgroundColor: color,
                  boxShadow: selectedMood === mood ? `0 8px 25px ${accent}30` : undefined
                }}
              >
                <Icon 
                  className={`w-7 h-7 mx-auto mb-2 drop-shadow-sm transition-all duration-300 ${
                    selectedMood === mood ? 'animate-bounce' : ''
                  }`} 
                  style={{ color: accent }}
                />
                <p className={`text-xs text-pink-700 font-medium ${
                  selectedMood === mood ? 'text-pink-800' : ''
                }`}>{mood}</p>
              </button>
            ))}
          </div>
          {selectedMood && (
            <div className="mt-4 p-3 bg-pink-100/60 rounded-2xl border border-pink-200/40 animate-fade-in">
              <p className="text-sm text-pink-700 text-center">
                ✨ You're feeling <span className="font-semibold">{selectedMood}</span> today! Ready to write about it?
              </p>
            </div>
          )}
        </div>

        {/* Recent Entries */}
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg text-rose-800">Recent Entries</h2>
            <Button
              size="sm"
              onClick={handleNewEntry}
              className={`transition-all duration-300 shadow-sm transform hover:scale-105 ${
                selectedMood
                  ? 'bg-rose-200 hover:bg-rose-300 text-rose-800 animate-pulse'
                  : 'bg-gray-200 hover:bg-gray-300 text-gray-600'
              }`}
            >
              <Plus className="w-4 h-4 mr-2" />
              New Entry
            </Button>
          </div>

          <div className="space-y-4">
            {entries.map((entry, index) => (
              <Card
                key={entry.id}
                className="p-4 border-rose-100 bg-white/70 hover:bg-white/90 transition-all duration-300 hover:shadow-md group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-pink-50/50 via-rose-50/30 to-pink-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative flex items-start gap-3">
                  <div 
                    className="w-10 h-10 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: `${entry.color}60` }}
                  >
                    <entry.icon 
                      className="w-5 h-5" 
                      style={{ color: entry.color }}
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm text-rose-600 flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {formatRelativeDate(entry.timestamp)}
                      </span>
                      <Badge 
                        variant="secondary" 
                        className="text-xs"
                        style={{ 
                          backgroundColor: `${entry.color}30`,
                          color: entry.color,
                          border: `1px solid ${entry.color}40`
                        }}
                      >
                        {entry.mood}
                      </Badge>
                    </div>
                    <p className="text-sm text-rose-700 leading-relaxed">
                      {entry.entry}
                    </p>
                  </div>
                  <div className="flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleEditEntry(entry)}
                      className="h-8 w-8 p-0 text-rose-600 hover:text-rose-800 hover:bg-rose-100/60"
                    >
                      <Edit3 className="w-3 h-3" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleDeleteEntry(entry.id)}
                      className="h-8 w-8 p-0 text-red-500 hover:text-red-700 hover:bg-red-100/60"
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Bottom decoration */}
        <div className="p-6 text-center">
          <p className="text-xs text-rose-500 italic">
            "Every sunset brings the promise of a new dawn" ✨
          </p>
          <div className="mt-2 text-xs text-rose-400">
            {entries.length} {entries.length === 1 ? 'entry' : 'entries'} • 
            {selectedMood && ` ${selectedMood} mood selected`}
          </div>
        </div>
      </div>

      {/* New Entry Modal */}
      <Dialog open={showNewEntryModal} onOpenChange={setShowNewEntryModal}>
        <DialogContent 
          className="max-w-md mx-auto border-rose-200/50"
          style={{
            background: `linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(252, 231, 243, 0.8))`,
            backdropFilter: 'blur(20px)',
            boxShadow: `0 20px 40px rgba(236, 72, 153, 0.2)`
          }}
        >
          <DialogHeader>
            <DialogTitle className="text-xl text-rose-800 flex items-center gap-2">
              <Heart className="w-5 h-5 text-rose-600" />
              New Diary Entry
            </DialogTitle>
            <DialogDescription className="text-rose-600">
              Share what's on your heart today. You're feeling {selectedMood?.toLowerCase()}.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Textarea
              value={newEntryText}
              onChange={(e) => setNewEntryText(e.target.value)}
              placeholder="What's happening in your world today? Let your thoughts flow..."
              className="min-h-32 border-rose-200/60 bg-white/60 text-rose-800 placeholder:text-rose-400 focus:border-rose-400 focus:ring-rose-300"
              style={{
                background: `linear-gradient(135deg, rgba(255, 255, 255, 0.8), rgba(252, 231, 243, 0.4))`
              }}
            />
            <div className="flex gap-3">
              <Button
                variant="ghost"
                onClick={() => {
                  setShowNewEntryModal(false);
                  setNewEntryText('');
                }}
                className="flex-1 text-rose-600 hover:bg-rose-100/60"
              >
                Cancel
              </Button>
              <Button
                onClick={saveNewEntry}
                disabled={!newEntryText.trim()}
                className="flex-1 bg-rose-200 hover:bg-rose-300 text-rose-800 disabled:opacity-50"
              >
                <Save className="w-4 h-4 mr-2" />
                Save Entry
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Entry Modal */}
      <Dialog open={showEditModal} onOpenChange={setShowEditModal}>
        <DialogContent 
          className="max-w-md mx-auto border-rose-200/50"
          style={{
            background: `linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(252, 231, 243, 0.8))`,
            backdropFilter: 'blur(20px)',
            boxShadow: `0 20px 40px rgba(236, 72, 153, 0.2)`
          }}
        >
          <DialogHeader>
            <DialogTitle className="text-xl text-rose-800 flex items-center gap-2">
              <Edit3 className="w-5 h-5 text-rose-600" />
              Edit Entry
            </DialogTitle>
            <DialogDescription className="text-rose-600">
              Update your thoughts and feelings.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Textarea
              value={editEntryText}
              onChange={(e) => setEditEntryText(e.target.value)}
              className="min-h-32 border-rose-200/60 bg-white/60 text-rose-800 focus:border-rose-400 focus:ring-rose-300"
              style={{
                background: `linear-gradient(135deg, rgba(255, 255, 255, 0.8), rgba(252, 231, 243, 0.4))`
              }}
            />
            <div className="flex gap-3">
              <Button
                variant="ghost"
                onClick={() => {
                  setShowEditModal(false);
                  setEditingEntry(null);
                  setEditEntryText('');
                }}
                className="flex-1 text-rose-600 hover:bg-rose-100/60"
              >
                Cancel
              </Button>
              <Button
                onClick={saveEditedEntry}
                disabled={!editEntryText.trim()}
                className="flex-1 bg-rose-200 hover:bg-rose-300 text-rose-800 disabled:opacity-50"
              >
                <Save className="w-4 h-4 mr-2" />
                Update Entry
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Modal */}
      <Dialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
        <DialogContent 
          className="max-w-sm mx-auto border-rose-200/50"
          style={{
            background: `linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(252, 231, 243, 0.8))`,
            backdropFilter: 'blur(20px)',
            boxShadow: `0 20px 40px rgba(236, 72, 153, 0.2)`
          }}
        >
          <DialogHeader>
            <DialogTitle className="text-xl text-rose-800 flex items-center gap-2">
              <Trash2 className="w-5 h-5 text-red-600" />
              Delete Entry
            </DialogTitle>
            <DialogDescription className="text-rose-600">
              Are you sure you want to delete this diary entry? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="flex gap-3">
            <Button
              variant="ghost"
              onClick={() => {
                setShowDeleteConfirm(false);
                setEntryToDelete(null);
              }}
              className="flex-1 text-rose-600 hover:bg-rose-100/60"
            >
              Cancel
            </Button>
            <Button
              onClick={confirmDeleteEntry}
              className="flex-1 bg-red-200 hover:bg-red-300 text-red-800"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}