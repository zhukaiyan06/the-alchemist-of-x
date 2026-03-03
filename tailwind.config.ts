import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // ═══════════════════════════════════════════════════════════
      // 🌑 色彩体系 - Dark Academia x Harry Potter
      // ═══════════════════════════════════════════════════════════
      colors: {
        // 核心背景色 - 极致深黑
        abyss: {
          DEFAULT: '#050505',
          50: '#0a0a0a',
          100: '#0f0f0f',
          200: '#141414',
          300: '#1a1a1a',
        },
        
        // 金色系 - 硫磺/暗金
        sulfur: {
          DEFAULT: '#D4AF37',
          50: '#F5E6B8',
          100: '#E8D194',
          200: '#D4AF37',
          300: '#B8962E',
          400: '#9A7D26',
          glow: '#FFD700',
        },
        
        // 羊皮纸色
        parchment: {
          DEFAULT: '#F4E4C1',
          dark: '#D4C4A1',
          aged: '#C4B491',
        },
        
        // 墨水色
        ink: {
          DEFAULT: '#1A1A2E',
          light: '#2D2D44',
          muted: '#4A4A5E',
        },
        
        // 情绪指示色
        emotion: {
          sorrow: '#5C6BC0',
          calm: '#78909C',
          fury: '#D32F2F',
          euphoria: '#FFB300',
        },
      },

      // ═══════════════════════════════════════════════════════════
      // 📐 间距 - 黄金比例 (φ = 1.618)
      // ═══════════════════════════════════════════════════════════
      spacing: {
        'phi': '1.618rem',
        'phi-2': '3.236rem',
        'phi-3': '5.236rem',
        'phi-4': '8.472rem',
        'golden-xs': '0.618rem',
        'golden-sm': '1rem',
        'golden-md': '1.618rem',
        'golden-lg': '2.618rem',
        'golden-xl': '4.236rem',
      },

      // ═══════════════════════════════════════════════════════════
      // 🔤 字体
      // ═══════════════════════════════════════════════════════════
      fontFamily: {
        serif: ['Crimson Text', 'Georgia', 'serif'],
        display: ['Cinzel', 'Times New Roman', 'serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },

      // ═══════════════════════════════════════════════════════════
      // ✨ 动画 - 魔法效果
      // ═══════════════════════════════════════════════════════════
      animation: {
        'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'quill-write': 'quill-write 0.8s ease-out forwards',
        'fade-through': 'fade-through 1.2s ease-in-out',
        'tweet-slide': 'tweet-slide 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        'glow-pulse': {
          '0%, 100%': { 
            boxShadow: '0 0 20px rgba(212, 175, 55, 0.3), 0 0 40px rgba(212, 175, 55, 0.1)' 
          },
          '50%': { 
            boxShadow: '0 0 30px rgba(212, 175, 55, 0.5), 0 0 60px rgba(212, 175, 55, 0.2)' 
          },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'quill-write': {
          '0%': { width: '0%', opacity: '0' },
          '100%': { width: '100%', opacity: '1' },
        },
        'fade-through': {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '50%': { opacity: '1', transform: 'scale(1)' },
          '100%': { opacity: '0', transform: 'scale(1.05)' },
        },
        'tweet-slide': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },

      // ═══════════════════════════════════════════════════════════
      // 🖼️ 边框圆角
      // ═══════════════════════════════════════════════════════════
      borderRadius: {
        'ornate': '16px',
        'scroll': '4px',
        'frame': '8px',
      },

      // ═══════════════════════════════════════════════════════════
      // 🎭 背景与效果
      // ═══════════════════════════════════════════════════════════
      backgroundImage: {
        'magical-gradient': 'linear-gradient(135deg, #050505 0%, #1A1A2E 50%, #050505 100%)',
        'golden-shimmer': 'linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.1), transparent)',
      },
      boxShadow: {
        'golden-glow': '0 0 30px rgba(212, 175, 55, 0.3)',
        'inner-glow': 'inset 0 0 20px rgba(212, 175, 55, 0.1)',
        'deep-shadow': '0 20px 60px rgba(0, 0, 0, 0.8)',
        'frame-shadow': '0 0 20px rgba(212, 175, 55, 0.2), inset 0 0 30px rgba(0, 0, 0, 0.5)',
      },

      // ═══════════════════════════════════════════════════════════
      // 📱 响应式断点
      // ═══════════════════════════════════════════════════════════
      screens: {
        'mobile': '320px',
        'tablet': '768px',
        'desktop': '1024px',
        'wide': '1440px',
      },
    },
  },
  plugins: [],
};

export default config;