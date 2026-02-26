import React, { useState, useRef, useEffect } from 'react';
import { Send, Loader2 } from 'lucide-react';
import { useAvatarStore } from '../store/avatarStore';
import { avatarApi } from '../services/api';

export const ChatPanel: React.FC = () => {
    const [input, setInput] = useState('');
    const { messages, addMessage, setMood, mood } = useAvatarStore();
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTo({
                top: scrollRef.current.scrollHeight,
                behavior: 'smooth'
            });
        }
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim() || mood === 'thinking') return;

        const userText = input;
        setInput('');
        addMessage(userText, 'user');
        setMood('thinking');

        try {
            const data = await avatarApi.sendMessage(userText);
            addMessage(data.reply, 'bot');

            // Iniciar animación de habla
            setMood('speaking');

            // Duración proporcional al texto (aprox 50ms por caracter)
            const duration = Math.min(Math.max(data.reply.length * 60, 2000), 10000);

            setTimeout(() => {
                setMood(data.mood || 'happy');
                setTimeout(() => setMood('idle'), 3000);
            }, duration);

        } catch (error) {
            addMessage('Error de conexión con el asistente.', 'bot');
            setMood('idle');
        }
    };

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            height: '450px',
            width: '100%',
            maxWidth: '450px',
            backgroundColor: 'rgba(15, 23, 42, 0.6)',
            backdropFilter: 'blur(12px)',
            borderRadius: '24px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            overflow: 'hidden',
            boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
        }}>
            {/* Messages Area */}
            <div
                ref={scrollRef}
                style={{
                    flex: 1,
                    overflowY: 'auto',
                    padding: '24px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '16px',
                }}
            >
                {messages.length === 0 && (
                    <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b', fontSize: '14px', fontStyle: 'italic' }}>
                        Inicia una conversación...
                    </div>
                )}
                {messages.map((m) => (
                    <div key={m.id} style={{
                        alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start',
                        maxWidth: '85%',
                    }}>
                        <div style={{
                            padding: '12px 18px',
                            borderRadius: m.sender === 'user' ? '18px 18px 0 18px' : '18px 18px 18px 0',
                            backgroundColor: m.sender === 'user' ? '#0891b2' : '#1e293b',
                            color: m.sender === 'user' ? 'white' : '#e2e8f0',
                            fontSize: '14px',
                            lineHeight: '1.5',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                            border: m.sender === 'bot' ? '1px solid rgba(255,255,255,0.05)' : 'none'
                        }}>
                            {m.text}
                        </div>
                    </div>
                ))}
            </div>

            {/* Input Area */}
            <div style={{
                padding: '20px',
                backgroundColor: 'rgba(30, 41, 59, 0.5)',
                display: 'flex',
                gap: '12px'
            }}>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Escribe algo..."
                    disabled={mood === 'thinking'}
                    style={{
                        flex: 1,
                        backgroundColor: '#0f172a',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '12px',
                        padding: '12px 16px',
                        color: 'white',
                        outline: 'none',
                        fontSize: '14px',
                        transition: 'border-color 0.2s',
                    }}
                />
                <button
                    onClick={handleSend}
                    disabled={mood === 'thinking'}
                    style={{
                        backgroundColor: mood === 'thinking' ? '#334155' : '#0891b2',
                        color: 'white',
                        width: '45px',
                        height: '45px',
                        borderRadius: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: mood === 'thinking' ? 'not-allowed' : 'pointer',
                        transition: 'all 0.2s',
                        border: 'none'
                    }}
                >
                    {mood === 'thinking' ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
                </button>
            </div>
        </div>
    );
};
