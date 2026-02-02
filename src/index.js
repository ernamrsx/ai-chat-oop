import 'dotenv/config';
import OpenAIProvider from './providers/OpenAIProvider.js';
import ChatService from './services/ChatService.js';
import User from './models/User.js';
import readline from 'readline';


const ai = new OpenAIProvider(process.env.OPENAI_API_KEY);
const chatService = new ChatService(ai);
const user = new User('Erna Mariska');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Ketik pertanyaan kamu: ', async (question) => {
  const response = await chatService.sendMessage(question);
  user.addHistory(question, response);

  console.log('\nJawaban dari AI:\n' + response);
  rl.close();
});
