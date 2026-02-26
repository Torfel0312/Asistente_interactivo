import React from 'react';
import { Avatar } from './components/Avatar';
import { ChatPanel } from './components/ChatPanel';
import { MicButton } from './components/MicButton';
import { useAvatarStore } from './store/avatarStore';

function App() {
    const { isListening } = useAvatarStore();

    return (
        <div style={{
            minHeight: '100vh',
            backgroundColor: '#020617',
            color: 'white',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            position: 'relative',
            overflow: 'hidden',
            fontFamily: "'Inter', sans-serif",
        }}>
            {/* Dynamic Background Blobs */}
            <div style={{
                position: 'absolute', top: '-10%', left: '-10%',
                width: '50%', height: '50%',
                background: 'radial-gradient(circle, rgba(6, 182, 212, 0.15) 0%, transparent 70%)',
                borderRadius: '50%', filter: 'blur(80px)', zIndex: 0
            }} />
            <div style={{
                position: 'absolute', bottom: '-10%', right: '-10%',
                width: '50%', height: '50%',
                background: 'radial-gradient(circle, rgba(168, 85, 247, 0.1) 0%, transparent 70%)',
                borderRadius: '50%', filter: 'blur(80px)', zIndex: 0
            }} />

            {/* Header Container */}
            <header style={{ marginBottom: '50px', textAlign: 'center', zIndex: 10 }}>
                <h1 style={{
                    fontSize: '36px',
                    fontWeight: 800,
                    margin: '0',
                    background: 'linear-gradient(135deg, #22d3ee 0%, #a855f7 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    letterSpacing: '-1px'
                }}>
                    Urbani Assistant
                </h1>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    marginTop: '8px'
                }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#22c55e', boxShadow: '0 0 8px #22c55e' }} />
                    <p style={{ color: '#64748b', fontSize: '14px', fontWeight: 500 }}>Conectado a OpenClaw Gateway</p>
                </div>
            </header>

            <main style={{
                display: 'flex',
                flexDirection: 'row',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '60px',
                width: '100%',
                maxWidth: '1200px',
                zIndex: 10
            }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '40px' }}>
                    <Avatar />
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                        <MicButton />
                        <div style={{
                            backgroundColor: 'rgba(30, 41, 59, 0.8)',
                            padding: '8px 16px',
                            borderRadius: '20px',
                            border: '1px solid rgba(255,255,255,0.05)',
                            fontSize: '13px',
                            color: isListening ? '#22d3ee' : '#94a3b8',
                            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                            boxShadow: isListening ? '0 0 20px rgba(34, 211, 238, 0.2)' : 'none'
                        }}>
                            {isListening ? 'Sistema escuchando...' : 'Presiona micro para hablar'}
                        </div>
                    </div>
                </div>

                <ChatPanel />
            </main>

            <footer style={{
                position: 'absolute',
                bottom: '20px',
                fontSize: '11px',
                color: '#334155',
                textTransform: 'uppercase',
                letterSpacing: '4px',
                fontWeight: 600
            }}>
                Session ID: agent:main:main
            </footer>

            <style>{`
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); borderRadius: 10px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.2); }
      `}</style>
        </div>
    );
}

export default App;
