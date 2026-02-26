import { useState, useCallback, useEffect } from 'react';
import { useAvatarStore } from '../store/avatarStore';

export const useSpeechRecognition = () => {
    const [isSupported, setIsSupported] = useState(false);
    const { setListening, setMood } = useAvatarStore();

    useEffect(() => {
        if (typeof window !== 'undefined' && ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)) {
            setIsSupported(true);
        }
    }, []);

    const startListening = useCallback((onResult: (text: string) => void) => {
        const Recognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        const recognition = new Recognition();

        recognition.lang = 'es-ES';
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        recognition.onstart = () => {
            setListening(true);
            setMood('listening');
        };

        recognition.onresult = (event: any) => {
            const text = event.results[0][0].transcript;
            onResult(text);
        };

        recognition.onerror = (event: any) => {
            console.error('Speech recognition error:', event.error);
            setListening(false);
            setMood('idle');
        };

        recognition.onend = () => {
            setListening(false);
            // Solo volvemos a idle si no estaba ya en modo thinking/speaking
            // Esto es manejado por el flujo de ChatPanel
        };

        recognition.start();
    }, [setListening, setMood]);

    return { isSupported, startListening };
};
