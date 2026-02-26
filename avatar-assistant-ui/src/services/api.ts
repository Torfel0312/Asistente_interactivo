import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8787';

export const avatarApi = {
    async sendMessage(text: string) {
        try {
            const response = await axios.post(`${API_BASE_URL}/api/avatar/message`, { text });
            return response.data;
        } catch (error) {
            console.error('Error sending message:', error);
            throw error;
        }
    }
};
