import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        zone: {
          sunlight: {
            bgNear:  '#6EC3E8',
            bgDeep:  '#2E7BA8',
            fg1:     '#F2EAD3',
            fg2:     '#DDE9F2',
            accent:  '#FFE9A8',
          },
          twilight: {
            bgNear:  '#1F5B82',
            bgDeep:  '#0F3354',
            fg1:     '#E4EEF7',
            fg2:     '#A9C0D6',
            accent:  '#6FE0D9',
          },
          midnight: {
            bgNear:  '#0A1F3D',
            bgDeep:  '#050E22',
            fg1:     '#D6E4F0',
            fg2:     '#7E94B0',
            accent:  '#5BC0FF',
          },
          abyss: {
            bgNear:  '#0A0418',
            bgDeep:  '#04020C',
            fg1:     '#C8C4E0',
            fg2:     '#6B6585',
            accent:  '#B27DFF',
          },
          trench: {
            bgNear:  '#020108',
            bgDeep:  '#000000',
            fg1:     '#E8E5F5',
            fg2:     '#4A4660',
            accent:  '#FF9F4D',
          },
        },
        biolum: {
          cyan:         '#5BC0FF',
          'cyan-glow':  'rgba(91,192,255,0.45)',
          'cyan-20':    'rgba(91,192,255,0.20)',
          'cyan-50':    'rgba(91,192,255,0.50)',
          jelly:        '#FF7BB6',
          'jelly-glow': 'rgba(255,123,182,0.45)',
          amber:        '#FF9F4D',
          'amber-glow': 'rgba(255,159,77,0.45)',
          violet:       '#B27DFF',
          'violet-glow':'rgba(178,125,255,0.45)',
          mint:         '#6FE0D9',
          'mint-glow':  'rgba(111,224,217,0.45)',
        },
        neutral: {
          cream: '#F2EAD3',
          ghost: '#D6E4F0',
          fog:   '#A9C0D6',
          haze:  '#7E94B0',
          deep:  '#4A5C75',
          ink:   '#0A1325',
        },
        glass: {
          bg:         'rgba(8,24,40,0.55)',
          'bg-strong':'rgba(8,24,40,0.75)',
          'bg-weak':  'rgba(8,24,40,0.30)',
          edge:       'rgba(120,220,255,0.18)',
          'edge-bright':'rgba(120,220,255,0.32)',
        },
        current: {
          accent:  'var(--current-accent)',
          bgNear:  'var(--current-bg-near)',
          bgDeep:  'var(--current-bg-deep)',
          fg1:     'var(--current-fg-1)',
          fg2:     'var(--current-fg-2)',
        },
      },

      fontFamily: {
        display: ["'Playwrite NZ'", 'Pretendard', '-apple-system', 'system-ui', 'sans-serif'],
        body:    ['Pretendard', '-apple-system', 'BlinkMacSystemFont', 'system-ui', 'sans-serif'],
        diary:   ["'Noto Serif KR'", 'Pretendard', 'Georgia', 'serif'],
        mono:    ['ui-monospace', "'SF Mono'", 'Menlo', 'monospace'],
        num:     ['Pretendard', 'system-ui', 'sans-serif'],
      },

      fontSize: {
        hero:    ['44px', { lineHeight: '1.15', letterSpacing: '-0.02em', fontWeight: '300' }],
        h1:      ['32px', { lineHeight: '1.2',  letterSpacing: '-0.015em', fontWeight: '400' }],
        h2:      ['24px', { lineHeight: '1.3',  letterSpacing: '-0.01em',  fontWeight: '400' }],
        h3:      ['18px', { lineHeight: '1.4',  letterSpacing: '-0.005em', fontWeight: '500' }],
        'body':  ['15px', { lineHeight: '1.6',  fontWeight: '400' }],
        diary:   ['17px', { lineHeight: '1.75', fontWeight: '400' }],
        caption: ['13px', { lineHeight: '1.45', fontWeight: '400' }],
        hud:     ['12px', { lineHeight: '1.2',  letterSpacing: '0.04em',  fontWeight: '500' }],
        num:     ['22px', { lineHeight: '1',    letterSpacing: '-0.01em', fontWeight: '500' }],
      },

      borderRadius: {
        'dsd-xs':   '4px',
        'dsd-sm':   '8px',
        'dsd-md':   '12px',
        'dsd-lg':   '16px',
        'dsd-xl':   '24px',
        'dsd-pill': '999px',
      },

      boxShadow: {
        'glow-sm':     '0 0 8px  rgba(91,192,255,0.20)',
        'glow-md':     '0 0 16px rgba(91,192,255,0.20)',
        'glow-lg':     '0 0 24px rgba(91,192,255,0.45)',
        'glow-xl':     '0 0 48px rgba(91,192,255,0.45)',
        'glow-jelly':  '0 0 24px rgba(255,123,182,0.45)',
        'glow-amber':  '0 0 24px rgba(255,159,77,0.45)',
        'glow-violet': '0 0 24px rgba(178,125,255,0.45)',
        'glow-mint':   '0 0 24px rgba(111,224,217,0.45)',
        'inner-edge':  'inset 0 1px 0 rgba(255,255,255,0.06), inset 0 -1px 0 rgba(0,0,0,0.25)',
      },

      transitionDuration: {
        'dsd-fast':  '200',
        'dsd-base':  '400',
        'dsd-slow':  '700',
        'dsd-epic':  '1400',
      },

      transitionTimingFunction: {
        drift: 'cubic-bezier(0.22, 0.61, 0.36, 1)',
        rise:  'cubic-bezier(0.16, 1, 0.3, 1)',
        sink:  'cubic-bezier(0.45, 0, 0.55, 1)',
      },

      zIndex: {
        world:    '1',
        particle: '5',
        creature: '10',
        hud:      '100',
        modal:    '1000',
        toast:    '1100',
      },

      keyframes: {
        drift: {
          from:             { transform: 'translateY(-30px)', opacity: '0' },
          '10%, 90%':       { opacity: '1' },
          to:               { transform: 'translateY(700px)', opacity: '0' },
        },
        bob: {
          '0%, 100%': { transform: 'translateY(-4px)' },
          '50%':      { transform: 'translateY(4px)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '0.6' },
          '50%':      { opacity: '1' },
        },
      },

      animation: {
        'drift-snow':    'drift var(--drift-dur, 16s) linear var(--drift-delay, 0s) infinite',
        'bob-creature':  'bob 5s ease-in-out infinite',
        'pulse-soft':    'pulse-soft 2.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

export default config
