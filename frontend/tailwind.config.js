/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        verde: {
          primario: '#2f7a52',
          claro: '#58a871',
          escuro: '#1f5a3b'
        },
        vermelho: '#c33a3a',
        amarelo: '#e0b437',
        cinza: {
          claro: '#f2f5f1',
          padrao: '#9aa39b'
        },
        preto: '#1a1d19'
      },
      boxShadow: {
        cartao: '0 18px 40px rgba(0, 0, 0, 0.08)',
        botao: '0 10px 20px rgba(47, 122, 82, 0.2)',
        botaoVermelho: '0 10px 20px rgba(195, 58, 58, 0.2)'
      },
      fontFamily: {
        principal: ['Manrope', 'sans-serif'],
        titulo: ['Playfair Display', 'serif']
      },
      keyframes: {
        toastBar: {
          from: { transform: 'scaleX(1)' },
          to: { transform: 'scaleX(0)' }
        },
        toastSlideIn: {
          from: { opacity: 0, transform: 'translateX(24px)' },
          to: { opacity: 1, transform: 'translateX(0)' }
        }
      },
      animation: {
        toastBar: 'toastBar linear forwards',
        toastSlideIn: 'toastSlideIn 0.25s ease-out'
      }
    }
  },
  plugins: []
};
