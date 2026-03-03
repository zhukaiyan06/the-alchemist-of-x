# The Alchemist of X 🔮

> A magical AI conversation experience where Dark Academia meets the digital soul of innovation.

![Next.js](https://img.shields.io/badge/Next.js-14.2.3-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4.5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.3-38B2AC)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Overview

The Alchemist of X is an immersive single-page web application that transforms AI conversations into a magical experience. Built with a **Dark Academia** aesthetic combined with **Harry Potter's magical essence**, it creates a unique interface where users can converse with an AI embodiment of Elon Musk.

## 🎨 Features

### Three-Column Layout

| Column | Name | Description |
|--------|------|-------------|
| Left | **The Scroll of Discourse** | Chat interface powered by GLM API with Elon Musk persona |
| Center | **The Living Portrait** | Dynamic portrait that changes based on emotional state |
| Right | **The Digital Codex** | X (Twitter) style interface that generates tweets based on emotions |

### Core Technologies

- **Sentiment Engine**: Real-time emotion classification (Sorrow, Calm, Fury, Euphoria)
- **Emotion-Driven UI**: Portrait transitions and tweet generation based on sentiment
- **Glassmorphism Design**: Modern glass-effect cards with golden accents
- **Framer Motion**: Smooth animations and transitions

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- GLM API Key from [Zhipu AI](https://open.bigmodel.cn/)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/zhukaiyan06/the-alchemist-of-x.git
   cd the-alchemist-of-x
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.local.example .env.local
   ```
   
   Edit `.env.local` and add your GLM API key:
   ```env
   GLM_API_KEY=your_zhipu_api_key_here
   GLM_API_URL=https://open.bigmodel.cn/api/paas/v4/chat/completions
   GLM_MODEL=glm-4-flash
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎭 Emotion System

The application features a sophisticated sentiment analysis system:

| Score | Emotion | Portrait | Tweet Generation |
|-------|---------|----------|------------------|
| 0 | Sorrow/Contemplation | Musk in deep thought | ✅ Triggers |
| 1 | Calm | Musk composed | ❌ Silent |
| 2 | Fury/Radical | Musk passionate | ❌ Silent |
| 3 | Euphoria | Musk excited | ✅ Triggers |

## 🏗️ Project Structure

```
the-alchemist-of-x/
├── app/
│   ├── api/chat/route.ts    # API Route for GLM integration
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Main page
│   └── globals.css          # Global styles
├── components/
│   ├── digital-codex/       # Right panel - X style interface
│   ├── living-portrait/     # Center panel - Dynamic portrait
│   ├── scroll-of-discourse/ # Left panel - Chat interface
│   └── ui/                  # Reusable UI components
├── hooks/
│   ├── useGLMChat.ts        # GLM API integration hook
│   ├── useSentiment.ts      # Sentiment analysis hook
│   └── useTweetComposer.ts  # Tweet generation hook
├── lib/
│   ├── constants.ts         # App configuration
│   ├── glm-client.ts        # GLM API client
│   └── sentiment-engine.ts  # Sentiment analysis engine
└── types/
    ├── chat.ts              # Chat types
    ├── sentiment.ts         # Emotion types
    └── tweet.ts             # Tweet types
```

## 🎨 Design System

### Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Abyss | `#050505` | Primary background |
| Sulfur | `#D4AF37` | Accent gold |
| Parchment | `#F4E4C1` | Text color |
| Emotion Sorrow | `#5C6BC0` | Sorrow indicator |
| Emotion Calm | `#78909C` | Calm indicator |
| Emotion Fury | `#D32F2F` | Fury indicator |
| Emotion Euphoria | `#FFB300` | Euphoria indicator |

### Typography

- **Display**: Cinzel (magical headers)
- **Serif**: Crimson Text (body text)
- **Sans**: Inter (UI elements)
- **Mono**: JetBrains Mono (code)

## 🔧 API Integration

### GLM API Configuration

The application uses Zhipu AI's GLM-4-Flash model:

```typescript
const response = await fetch('/api/chat', {
  method: 'POST',
  body: JSON.stringify({
    message: userMessage,
    history: conversationHistory,
  }),
});
```

### Elon Musk Persona

The AI is configured with a specific persona that:
- Is confident and visionary
- Uses technical humor
- References Mars, SpaceX, Tesla
- Includes emotion markers in responses

## 📱 Responsive Design

- **Desktop**: Full 3-column layout
- **Tablet**: Collapsible columns
- **Mobile**: Stacked layout

## 🛠️ Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **AI**: GLM-4-Flash (Zhipu AI)

## 📝 License

MIT License - feel free to use for your own magical projects!

## 🙏 Acknowledgments

- [Zhipu AI](https://open.bigmodel.cn/) for the GLM API
- [Unsplash](https://unsplash.com/) for placeholder images
- [Lucide](https://lucide.dev/) for beautiful icons

---

<div align="center">
  <p>Built with ✨ magic and 💻 code</p>
</div>