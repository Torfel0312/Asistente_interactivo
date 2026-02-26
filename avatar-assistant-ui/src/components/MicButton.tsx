import React from 'react';
import { Mic, MicOff } from 'lucide-react';
import { useAvatarStore } from '../store/avatarStore';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';
import { avatarApi } from '../services/api';

export const MicButton: React.FC = () => {
    const { isListening, addMessage, setMood } = useAvatarStore();
    const { isSupported, startListening } = useSpeechRecognition();

    const handleMicClick = () => {
        if (!isSupported) {
            alert('Tu navegador no soporta reconocimiento de voz.');
            return;
        }

        startListening(async (text) => {
            addMessage(text, 'user');
            setMood('thinking');
            try {
                const data = await avatarApi.sendMessage(text);
                addMessage(data.reply, 'bot');
                setMood(data.mood || 'happy');
                setTimeout(() => setMood('idle'), 3000);
            } catch (error) {
                addMessage('Error al procesar voz.', 'bot');
                setMood('idle');
            }
        });
    };

    return (
        <button
            onClick={handleMicClick}
            className={`p-4 rounded-full transition-all duration-300 shadow-xl ${isListening
                    ? 'bg-red-500 animate-pulse scale-110 shadow-red-900/40'
                    : 'bg-cyan-600 hover:bg-cyan-500 hover:scale-105 shadow-cyan-900/30'
                } text-white`}
        >
            {isListening ? <MicOff size={24} /> : <Mic size={24} />}
        </button>
    );
};
