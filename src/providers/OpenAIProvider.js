import AIProvider from './AIProvider.js';

export default class OpenAIProvider extends AIProvider {
  async generateResponse(prompt) {
    const response = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        input: prompt
      })
    });

    const data = await response.json();

    console.log('DEBUG RESPONSE:', JSON.stringify(data, null, 2));

    if (!data.output || !data.output[0]?.content?.[0]?.text) {
      return 'Maaf, AI tidak dapat memberikan jawaban.';
    }

    return data.output[0].content[0].text;
  }
}
