import AIProvider from './AIProvider.js';

export default class GeminiAI extends AIProvider {
  async generateResponse(prompt) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${this.apiKey}`;
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: prompt }]
          }
        ]
      })
    });

    const data = await response.json();

    // DEBUG WAJIB (sementara)
    console.log('DEBUG RESPONSE:', JSON.stringify(data, null, 2));

    const text =
      data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!text) {
      return 'Maaf, jawaban tidak tersedia (response Gemini kosong atau diblokir).';
    }

    return text;
  }
}
