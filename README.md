# HyperGuardAI

HyperGuardAI is an intelligent healthcare assistant powered by AI that provides users with engaging, informative, and context-aware responses to health-related questions. Built using modern web technologies and cloud-native backends, HyperGuardAI aims to make health guidance conversational, accessible, and secure.

---

## 🚀 Features

- 🧠 AI-driven chatbot for health queries  
- 📈 Context-aware conversation history support  
- 🛠 Built with Supabase Edge Functions  
- ⚡ Lightning fast performance with Deno runtime  
- 📱 Modern frontend with React & TypeScript  
- 💬 Persistent chat history stored in Supabase  
- 🔒 Uses environment-based API keys for security

---

## 📦 Tech Stack

| Layer        | Technology                     |
|--------------|-------------------------------|
| Frontend     | React + TypeScript + Vite     |
| Backend      | Supabase Edge Functions       |
| Database     | Supabase PostgreSQL           |
| AI Model     | OpenAI API                    |
| Hosting      | Vercel / Netlify (optional)   |

---

## 📁 Project Structure


HyperGuardAI/
├─ supabase/
│ ├─ functions/
│ │ └─ hypercare-chat/
│ │ ├─ index.ts
│ │ └─ tsconfig.json
├─ src/
│ ├─ components/
│ ├─ pages/
│ ├─ main.tsx
│ └─ index.css
├─ public/
├─ .env
├─ package.json
├─ tsconfig.json
├─ vite.config.ts
└─ README.md


---

## 🛠 Installation

### 1. Clone the repository

```bash
git clone https://github.com/dpranathi12/HyperGuardAI.git
cd HyperGuardAI
2. Install dependencies
npm install
3. Setup environment variables

Create a .env file in the project root and add:

VITE_OPENAI_API_KEY=your_openai_api_key
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_supabase_anon_key

⚠️ Do NOT commit your API keys to GitHub!

🧠 How It Works

User opens the chat UI in the browser.

User sends a message.

Browser sends request to Supabase Edge Function hypercare-chat.

Function calls OpenAI API to generate response.

Conversation history is stored in Supabase.

Response is returned to the frontend and displayed.

💡 Deployment
Deploy Supabase Functions
supabase login
supabase init
supabase functions deploy hypercare-chat
Deploy Frontend (example with Vercel)
vercel
🧪 Usage

Once deployed, open the provided URL and start typing in the chat. Example prompts:

“What are the symptoms of hypertension?”

“How do I manage stress effectively?”

“Explain high blood pressure in simple terms.”

❓ Want to Contribute?

Contributions are welcome! Whether it’s bug fixes, enhancements, or new features:

Fork the repo

Create a new branch

Commit your changes

Make a pull request 🔁

🧾 License

This project is licensed under the MIT License.
Feel free to use, modify, or distribute.

❤️ Thanks for checking out HyperGuardAI!

