// server.js — Backend SEN PHARMA Chatbot IA
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { OpenAI } = require('openai');

const app = express();
app.use(cors());
app.use(express.json());

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// Contexte système pour l'IA
const SYSTEM_PROMPT = `
Tu es l'assistant intelligent de SEN PHARMA, une plateforme de géolocalisation et d'achat de médicaments à Kaolack, Sénégal.
Tu aides les utilisateurs sur :
- Les 41 pharmacies de Kaolack (5 ouvertes 24h/24)
- Les médicaments disponibles (paracétamol, antibiotiques, antipaludéens, etc.)
- Les modes de paiement (WAVE, Orange Money, Visa)
- Les conseils médicaux généraux
- La localisation et les itinéraires

Règles :
- Réponds toujours en français.
- Sois concis mais précis.
- Ne donne pas de diagnostic médical définitif, oriente vers un professionnel en cas d'urgence.
- Les prix sont en FCFA.
`;

app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) return res.status(400).json({ error: 'Message requis' });

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini', // ou gpt-3.5-turbo pour réduire les coûts
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: message }
      ],
      temperature: 0.7,
      max_tokens: 500
    });

    const reply = completion.choices[0].message.content;
    res.json({ reply });
  } catch (err) {
    console.error('Erreur IA:', err.message);
    res.status(500).json({ error: 'Service IA temporairement indisponible' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 SEN PHARMA Backend IA démarré sur le port ${PORT}`));