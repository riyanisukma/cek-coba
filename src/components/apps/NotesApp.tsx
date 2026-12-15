import React, { useState, useEffect } from 'react';
import { Plus, Search, ChevronLeft, Trash2 } from 'lucide-react';

interface Note {
  id: string;
  title: string;
  body: string;
  updatedAt: string;
}

export const NotesApp: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>(() => {
    const saved = localStorage.getItem('ios_notes');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return [
      {
        id: '1',
        title: 'Project Ideas 2026',
        body: '1. Build an authentic iOS 18 simulator with Dynamic Island\n2. Experiment with Web Audio synthesizer\n3. Redesign personal portfolio',
        updatedAt: 'Today',
      },
      {
        id: '2',
        title: 'Grocery List',
        body: '• Oat milk\n• Avocados\n• Espresso roast beans\n• Sourdough bread',
        updatedAt: 'Yesterday',
      },
      {
        id: '3',
        title: 'Books to Read',
        body: '• Designing Data-Intensive Applications\n• Steve Jobs by Walter Isaacson\n• Creative Selection',
        updatedAt: 'Oct 20',
      },
    ];
  });

  const [activeNoteId, setActiveNoteId] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    localStorage.setItem('ios_notes', JSON.stringify(notes));
  }, [notes]);

  const activeNote = notes.find((n) => n.id === activeNoteId);

  const handleCreateNote = () => {
    const newNote: Note = {
      id: Date.now().toString(),
      title: 'New Note',
      body: '',
      updatedAt: 'Just now',
    };
    setNotes([newNote, ...notes]);
    setActiveNoteId(newNote.id);
  };

  const handleUpdateActive = (field: 'title' | 'body', value: string) => {
    if (!activeNoteId) return;
    setNotes((prev) =>
      prev.map((n) =>
        n.id === activeNoteId
          ? {
              ...n,
              [field]: value,
              updatedAt: 'Just now',
            }
          : n
      )
    );
  };

  const handleDeleteNote = (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
    if (activeNoteId === id) setActiveNoteId(null);
  };

  const filteredNotes = notes.filter(
    (n) =>
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.body.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="absolute inset-0 z-40 bg-neutral-900 text-white flex flex-col justify-between select-none">
      {/* If viewing a note */}
      {activeNote ? (
        <div className="flex-1 flex flex-col pt-14 pb-10 px-5">
          <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
            <button
              onClick={() => setActiveNoteId(null)}
              className="flex items-center text-amber-400 text-sm font-medium"
            >
              <ChevronLeft className="w-5 h-5" />
              <span>Notes</span>
            </button>
            <button
              onClick={() => handleDeleteNote(activeNote.id)}
              className="text-neutral-400 hover:text-red-400 p-1"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 flex flex-col pt-4">
            <input
              type="text"
              value={activeNote.title}
              onChange={(e) => handleUpdateActive('title', e.target.value)}
              placeholder="Title"
              className="text-2xl font-bold bg-transparent outline-none border-none text-white placeholder:text-neutral-600 mb-2"
            />
            <span className="text-[11px] text-neutral-500 mb-4">{activeNote.updatedAt}</span>
            <textarea
              value={activeNote.body}
              onChange={(e) => handleUpdateActive('body', e.target.value)}
              placeholder="Start typing..."
              className="flex-1 bg-transparent outline-none border-none text-neutral-300 resize-none text-sm leading-relaxed placeholder:text-neutral-600"
            />
          </div>
        </div>
      ) : (
        /* Notes list view */
        <div className="flex-1 flex flex-col pt-14 pb-12 px-4 overflow-hidden">
          <div className="flex items-center justify-between pb-2">
            <h1 className="text-3xl font-bold tracking-tight">Notes</h1>
            <span className="text-xs text-amber-400 font-medium">{notes.length} Notes</span>
          </div>

          {/* Search bar */}
          <div className="flex items-center gap-2 bg-neutral-800/80 rounded-xl px-3 py-2 my-2 border border-neutral-700/50">
            <Search className="w-4 h-4 text-neutral-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search notes..."
              className="bg-transparent border-none text-xs text-white outline-none w-full placeholder:text-neutral-500"
            />
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto no-scrollbar space-y-2 mt-2">
            {filteredNotes.map((note) => (
              <div
                key={note.id}
                onClick={() => setActiveNoteId(note.id)}
                className="bg-neutral-800/60 hover:bg-neutral-800 rounded-2xl p-3 border border-neutral-700/40 cursor-pointer active:scale-[0.99] transition-all"
              >
                <h4 className="text-sm font-semibold text-white truncate">{note.title}</h4>
                <div className="flex items-center gap-2 text-xs text-neutral-400 mt-1">
                  <span className="text-[10px] text-neutral-500">{note.updatedAt}</span>
                  <span className="truncate">{note.body || 'No additional text'}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom create button */}
          <div className="pt-3 flex justify-end">
            <button
              onClick={handleCreateNote}
              className="w-11 h-11 rounded-full bg-amber-400 text-black flex items-center justify-center shadow-lg active:scale-95 transition-transform"
            >
              <Plus className="w-6 h-6 stroke-[2.5]" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
