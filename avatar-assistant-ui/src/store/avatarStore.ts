import { create } from 'zustand';

export type Mood = 'idle' | 'listening' | 'speaking' | 'thinking' | 'happy';

interface Message {
    id: string;
    text: string;
    sender: 'user' | 'bot';
    timestamp: number;
}

interface AvatarState {
    mood: Mood;
    messages: Message[];
    isAudioPlaying: boolean;
    isListening: boolean;
    addMessage: (text: string, sender: 'user' | 'bot') => void;
    setMood: (mood: Mood) => void;
    setAudioPlaying: (playing: boolean) => void;
    setListening: (listening: boolean) => void;
}

export const useAvatarStore = create<AvatarState>((set) => ({
    mood: 'idle',
    messages: [],
    isAudioPlaying: false,
    isListening: false,
    addMessage: (text, sender) => set((state) => ({
        messages: [...state.messages, {
            id: Math.random().toString(36).substring(7),
            text,
            sender,
            timestamp: Date.now()
        }]
    })),
    setMood: (mood) => set({ mood }),
    setAudioPlaying: (playing) => set({ isAudioPlaying: playing }),
    setListening: (listening) => set({ isListening: listening }),
}));
