import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Note {
  id: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Content {
  id: string;
  type: 'draft' | 'summary';
  originalContent: string;
  generatedContent: string;
  createdAt: Date;
  status: 'pending' | 'completed' | 'error';
  price?: string;
  paid?: boolean;
}

export interface User {
  walletAddress?: string;
  farcasterId?: string;
}

interface AppState {
  user: User;
  notes: Note[];
  contents: Content[];
  currentNote: string;
  
  // Actions
  setUser: (user: Partial<User>) => void;
  addNote: (content: string) => void;
  updateNote: (id: string, content: string) => void;
  deleteNote: (id: string) => void;
  setCurrentNote: (content: string) => void;
  addContent: (content: Omit<Content, 'id' | 'createdAt'>) => void;
  updateContent: (id: string, updates: Partial<Content>) => void;
  deleteContent: (id: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      user: {},
      notes: [],
      contents: [],
      currentNote: '',

      setUser: (user) =>
        set((state) => ({
          user: { ...state.user, ...user }
        })),

      addNote: (content) =>
        set((state) => ({
          notes: [
            {
              id: crypto.randomUUID(),
              content,
              createdAt: new Date(),
              updatedAt: new Date(),
            },
            ...state.notes,
          ],
        })),

      updateNote: (id, content) =>
        set((state) => ({
          notes: state.notes.map((note) =>
            note.id === id
              ? { ...note, content, updatedAt: new Date() }
              : note
          ),
        })),

      deleteNote: (id) =>
        set((state) => ({
          notes: state.notes.filter((note) => note.id !== id),
        })),

      setCurrentNote: (content) =>
        set({ currentNote: content }),

      addContent: (content) =>
        set((state) => ({
          contents: [
            {
              ...content,
              id: crypto.randomUUID(),
              createdAt: new Date(),
            },
            ...state.contents,
          ],
        })),

      updateContent: (id, updates) =>
        set((state) => ({
          contents: state.contents.map((content) =>
            content.id === id ? { ...content, ...updates } : content
          ),
        })),

      deleteContent: (id) =>
        set((state) => ({
          contents: state.contents.filter((content) => content.id !== id),
        })),
    }),
    {
      name: 'agentflow-storage',
    }
  )
);