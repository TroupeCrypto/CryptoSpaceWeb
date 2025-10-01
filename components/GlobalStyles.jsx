export function GlobalStyles() {
  return (
    <style jsx global>{`
      @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap');
      
      .font-\\[Space_Grotesk\\] {
        font-family: 'Space Grotesk', sans-serif;
      }
      
      @keyframes twinkle {
        0%, 100% { opacity: 0.3; }
        50% { opacity: 1; }
      }
      
      .animate-twinkle {
        animation: twinkle 2s infinite;
      }
      
      .drip-text {
        filter: drop-shadow(0 0 20px currentColor);
        text-shadow: 0 0 30px currentColor, 0 0 60px currentColor;
      }
      
      .glow-box {
        box-shadow: 
          0 0 20px rgba(139, 92, 246, 0.3),
          inset 0 0 20px rgba(139, 92, 246, 0.1);
      }
      
      .glow-input:focus {
        box-shadow: 
          0 0 20px rgba(34, 197, 94, 0.5),
          inset 0 0 20px rgba(34, 197, 94, 0.1);
      }
      
      .glow-button {
        box-shadow: 
          0 0 30px rgba(59, 130, 246, 0.4),
          0 0 60px rgba(59, 130, 246, 0.2);
      }
      
      .glow-button:hover {
        box-shadow: 
          0 0 40px rgba(59, 130, 246, 0.6),
          0 0 80px rgba(59, 130, 246, 0.3);
      }
      
      body {
        overflow-x: hidden;
      }
      
      /* Scrollbar styling */
      ::-webkit-scrollbar {
        width: 8px;
      }
      
      ::-webkit-scrollbar-track {
        background: rgba(0, 0, 0, 0.3);
      }
      
      ::-webkit-scrollbar-thumb {
        background: linear-gradient(45deg, #8b5cf6, #3b82f6);
        border-radius: 4px;
      }
      
      ::-webkit-scrollbar-thumb:hover {
        background: linear-gradient(45deg, #a855f7, #60a5fa);
      }
    `}</style>
  );
}
