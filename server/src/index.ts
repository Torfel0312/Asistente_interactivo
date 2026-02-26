import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import axios from 'axios';

dotenv.config();

const app = express();
const port = process.env.PORT || 8787;

app.use(cors());
app.use(express.json());

const OPENCLAW_BASE_URL = process.env.OPENCLAW_REMOTE_BASE_URL; // https://desarrollo-urbani-gemibook-pro.tail6146f3.ts.net
const OPENCLAW_PASSWORD = process.env.OPENCLAW_GATEWAY_PASSWORD; // 123456
const SESSION_KEY = process.env.OPENCLAW_SESSION_KEY; // agent:main:main

async function sendToOpenClawSession(text: string) {
    console.log(`[OpenClaw] Sending message to session ${SESSION_KEY}: "${text}"`);

    // Basado en el descubrimiento del subagente:
    // El gateway tiene un endpoint compatible con OpenAI en /v1/chat/completions
    const url = `${OPENCLAW_BASE_URL}/v1/chat/completions`;

    try {
        console.log(`[OpenClaw] POST Request to ${url}`);

        // El model usualmente es el ID del agente
        const agentId = SESSION_KEY.split(':')[1] || 'main';

        const payload = {
            model: agentId,
            messages: [
                { role: 'user', content: text }
            ],
            user: SESSION_KEY // Pasamos la sesión completa como identificador de usuario
        };

        const response = await axios.post(url, payload, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${OPENCLAW_PASSWORD}`
            },
            timeout: 20000
        });

        console.log('[OpenClaw] Response received successfully');

        // Estructura de respuesta de OpenAI: choices[0].message.content
        if (response.data.choices && response.data.choices[0]) {
            return response.data.choices[0].message.content;
        }

        return response.data.reply || response.data.message || "No recibí una respuesta clara.";
    } catch (error: any) {
        console.error('[OpenClaw] Error communicating with Gateway:');
        if (error.response) {
            console.error(`Status: ${error.response.status}`);
            console.error('Data:', JSON.stringify(error.response.data));
            return `Error del Gateway (${error.response.status}): ${JSON.stringify(error.response.data)}`;
        }
        return `Error de conexión: ${error.message}`;
    }
}

app.post('/api/avatar/message', async (req, res) => {
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: 'Text is required' });

    console.log(`[Bridge] Prompt: ${text}`);
    const reply = await sendToOpenClawSession(text);

    // Calculamos un mood simple basado en la respuesta
    let mood = 'happy';
    if (reply.includes('?') || reply.length > 200) mood = 'thinking';
    if (reply.toLowerCase().includes('lo siento') || reply.toLowerCase().includes('error')) mood = 'idle';

    res.json({
        reply,
        mood,
        sessionKey: SESSION_KEY
    });
});

app.listen(port, () => {
    console.log(`[Server] Avatar bridge running at http://localhost:${port}`);
});
