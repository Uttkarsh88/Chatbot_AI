# Chatbot_AI
 # 🤖 AI Chatbot

An AI-powered chatbot project developed collaboratively by two developers to explore chatbot development, frontend design, and backend integration.

## 📌 About the Project

We are building an AI-based chatbot designed to provide users with an interactive conversational experience. The project started with a simple rule-based chatbot and is being developed further by integrating a backend using Node.js and Express.

Our goal is to understand how modern chatbot applications work, improve our programming skills, and build something useful through hands-on collaboration.

## ✨ Features

- 💬 Interactive chat interface
- 🤖 Rule-based chatbot responses
- 🎨 Clean and user-friendly interface
- ⚡ Real-time interaction with the chatbot
- 🔧 Backend integration using Node.js and Express
- 🚀 Continuous development and improvements


## Prerequisites

Before running this project, make sure you have installed:

- [Node.js](https://nodejs.org/)
- [Ollama](https://ollama.com/)
- Git

## AI Model Setup

This project uses **Llama 3.2 (1B)** through Ollama to generate AI responses.

Ollama and the AI model are not included in this GitHub repository. Each developer must install them separately.

1. Download and install Ollama from https://ollama.com/
2. Open your terminal and download the required model:

   ```bash
   ollama pull llama3.2:1b
   ```

3. Make sure Ollama is running in the background.

## Run the Project

Install project dependencies:

```bash
npm install
```

Start the Express server:

```bash
node server.js
```

Open your browser and visit:

```text
http://localhost:3000
```

**Note:** Ollama must be running locally for the AI chatbot to generate responses.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML | Website structure |
| CSS | Styling and layout |
| JavaScript | Chatbot functionality |
| Node.js | Backend runtime |
| Express.js | Backend framework |
| Git & GitHub | Version control and collaboration |

## 📂 Project Structure

```text
AI-Chatbot/
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── server.js
├── package.json
├── package-lock.json
└── README.md
```

*Note: The project structure may change as development progresses.*

## ⚙️ Installation & Setup

Follow these steps to run the project locally.

**1. Clone the repository**

```bash
git clone https://github.com/Uttkarsh88/Chatbot_AI.git
```

**2. Navigate to the project directory**

```bash
cd Chatbot_AI
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the server**

```bash
node server.js
```

**5. Open in your browser**

```text
http://localhost:3000
```

## 👨‍💻 Contributors

This project is being developed collaboratively by:

- **Uttkarsh** – Developer
- **[Friend's Name]** – Developer

Both contributors are working together on development, debugging, learning, and improving the application.

## 🎯 Project Goals

- Understand chatbot development from scratch.
- Improve JavaScript and Node.js programming skills.
- Learn frontend and backend integration.
- Gain practical experience with Git and GitHub collaboration.
- Gradually develop the chatbot into a more capable AI-powered application.

## 🚧 Project Status

**Currently in Development**

New features, improvements, and integrations will be added as the project evolves.

## 📜 License

This project is currently developed for learning and educational purposes.
