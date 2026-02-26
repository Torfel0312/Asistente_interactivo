import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAvatarStore, Mood } from '../store/avatarStore';

export const Avatar: React.FC = () => {
    const { mood } = useAvatarStore();

    const getMoodColor = (m: Mood) => {
        switch (m) {
            case 'thinking': return '#a855f7'; // Purple
            case 'listening': return '#22c55e'; // Green
            case 'speaking': return '#06b6d4'; // Cyan
            case 'happy': return '#f59e0b'; // Yellow/Orange
            default: return '#3b82f6'; // Blue
        }
    };

    const color = getMoodColor(mood);

    return (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '350px',
            height: '350px',
            position: 'relative',
        }}>
            {/* Ambient Background Glow */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.1, 0.25, 0.1],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                style={{
                    position: 'absolute',
                    width: '100%',
                    height: '100%',
                    borderRadius: '50%',
                    backgroundColor: color,
                    filter: 'blur(60px)',
                    zIndex: 0,
                }}
            />

            {/* Robot Head / Screen */}
            <motion.div
                animate={{
                    y: [0, -10, 0],
                }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                style={{
                    width: '240px',
                    height: '280px',
                    backgroundColor: '#0f172a',
                    borderRadius: '90px 90px 70px 70px',
                    border: `3px solid ${color}44`,
                    boxShadow: `0 0 40px ${color}33, inset 0 0 20px #000`,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    zIndex: 1,
                    overflow: 'hidden',
                }}
            >
                {/* Scanline Effect Overlay */}
                <div style={{
                    position: 'absolute',
                    top: 0, left: 0, right: 0, bottom: 0,
                    background: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.1) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.03), rgba(0, 255, 0, 0.01), rgba(0, 0, 255, 0.03))',
                    backgroundSize: '100% 4px, 3px 100%',
                    pointerEvents: 'none',
                    zIndex: 10,
                }} />

                {/* Digital Eyes Container */}
                <div style={{ display: 'flex', gap: '50px', marginBottom: '40px' }}>
                    {[0, 1].map((i) => (
                        <div key={i} style={{ position: 'relative' }}>
                            <motion.div
                                animate={mood === 'thinking' ? {
                                    scale: [1, 1.3, 1],
                                    opacity: [0.7, 1, 0.7],
                                } : {
                                    scaleY: [1, 1, 1, 0.1, 1, 1], // Random blinks
                                }}
                                transition={{
                                    duration: mood === 'thinking' ? 1 : 0.2,
                                    repeat: Infinity,
                                    repeatDelay: mood === 'thinking' ? 0 : 4 + i
                                }}
                                style={{
                                    width: '35px',
                                    height: '35px',
                                    backgroundColor: '#22d3ee',
                                    borderRadius: '50%',
                                    boxShadow: '0 0 20px #22d3ee, 0 0 40px #22d3ee44',
                                }}
                            />
                            {/* Eye Pupil / Detail */}
                            <div style={{
                                position: 'absolute',
                                top: '50%', left: '50%',
                                transform: 'translate(-50%, -50%)',
                                width: '10px', height: '10px',
                                backgroundColor: '#fff',
                                borderRadius: '50%',
                                opacity: 0.8
                            }} />
                        </div>
                    ))}
                </div>

                {/* Dynamic Mouth / Voice Visualizer */}
                <div style={{ width: '120px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <AnimatePresence mode="wait">
                        {mood === 'speaking' ? (
                            <motion.div
                                key="speaking"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                style={{ display: 'flex', gap: '6px' }}
                            >
                                {[0, 1, 2, 3, 4].map(j => (
                                    <motion.div
                                        key={j}
                                        animate={{
                                            height: [8, 24, 12, 30, 8],
                                        }}
                                        transition={{
                                            duration: 0.4,
                                            repeat: Infinity,
                                            delay: j * 0.05,
                                            ease: "easeInOut"
                                        }}
                                        style={{
                                            width: '6px',
                                            backgroundColor: '#22d3ee',
                                            borderRadius: '3px',
                                            boxShadow: '0 0 10px #22d3ee',
                                        }}
                                    />
                                ))}
                            </motion.div>
                        ) : (
                            <motion.div
                                key="static"
                                animate={{
                                    width: mood === 'happy' ? 60 : 35,
                                    height: mood === 'happy' ? 12 : 3,
                                    borderRadius: mood === 'happy' ? '0 0 30px 30px' : '3px'
                                }}
                                style={{
                                    backgroundColor: '#22d3ee',
                                    boxShadow: '0 0 10px #22d3ee',
                                }}
                            />
                        )}
                    </AnimatePresence>
                </div>

                {/* System Status Display */}
                <div style={{
                    position: 'absolute',
                    bottom: '35px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '4px'
                }}>
                    <div style={{
                        fontSize: '9px',
                        color: `${color}88`,
                        textTransform: 'uppercase',
                        letterSpacing: '3px',
                        fontWeight: 'bold',
                        fontFamily: 'monospace'
                    }}>
                        {mood}...
                    </div>
                    <motion.div
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        style={{
                            width: '4px',
                            height: '4px',
                            borderRadius: '50%',
                            backgroundColor: color,
                            boxShadow: `0 0 8px ${color}`
                        }}
                    />
                </div>
            </motion.div>

            {/* Neck / Base Connection */}
            <div style={{
                position: 'absolute',
                bottom: '30px',
                width: '60px',
                height: '40px',
                backgroundColor: '#1e293b',
                borderRadius: '0 0 15px 15px',
                zIndex: 0,
                border: '2px solid #334155'
            }} />
        </div>
    );
};
