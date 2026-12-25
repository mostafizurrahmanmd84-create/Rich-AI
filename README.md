# Nova AI Chatbot

A modern AI chat web application built with React, Vite, Tailwind CSS, and an Express backend using the Groq API.

## Features
- Premium ChatGPT-style UI
- Dark mode by default
- Sidebar with chat history and actions
- Markdown and code rendering
- Copy message/code actions
- Groq API integration with server-side API key storage
- Local storage persistence
- Responsive layout for desktop, tablet, and mobile

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy the environment file and add your Groq API key:
   ```bash
   cp .env.example .env
   ```
3. Start the backend:
   ```bash
   npm run server
   ```
4. Start the frontend:
   ```bash
   npm run dev
   ```

## Project Structure
- frontend/
- backend/
# AI-assistant

## Messenger Admin Panel

1. Set a private `ADMIN_PASSWORD` in the root `.env` and restart the backend.
2. Open `/admin` on the app and sign in.
3. Use **AI Assistant** to enable or pause Messenger replies. **Human Mode** pauses replies for everyone. Each recent sender also has an individual Human Mode switch.
4. Reply manually using Facebook Page Inbox while Human Mode is active. Turn it off to resume AI replies when the global AI switch is on.
5. Add business or chatbot details in **AI chatbot information** and save them. The assistant uses this information as reference for future website chat and Messenger replies.

Admin settings and chatbot information are saved in `backend/data/messenger-controls.json`. The web chat remains available independently. For the Vite development server, ensure its `/api` proxy target matches the backend port.

# Rich

# Rich-AI
