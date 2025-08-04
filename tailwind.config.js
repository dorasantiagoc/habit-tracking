/** @type {import('tailwindcss').Config} */
module.exports = {
	darkMode: ["class"],
	content: [
		'./pages/**/*.{ts,tsx}',
		'./components/**/*.{ts,tsx}',
		'./app/**/*.{ts,tsx}',
		'./src/**/*.{ts,tsx}',
	],
	prefix: "",
	theme: {
		extend: {
			colors: {
				background: 'oklch(var(--background))',
				foreground: 'oklch(var(--foreground))',
				card: 'oklch(var(--card))',
				'card-foreground': 'oklch(var(--card-foreground))',
				border: 'oklch(var(--border))',
				primary: 'oklch(var(--primary))',
				'primary-foreground': 'oklch(var(--primary-foreground))',
				secondary: 'oklch(var(--secondary))',
				'secondary-foreground': 'oklch(var(--secondary-foreground))',
				accent: 'oklch(var(--accent))',
				'accent-foreground': 'oklch(var(--accent-foreground))',
				muted: 'oklch(var(--muted))',
				'muted-foreground': 'oklch(var(--muted-foreground))',
				popover: 'oklch(var(--popover))',
				'popover-foreground': 'oklch(var(--popover-foreground))',
				cardBorder: 'oklch(var(--card-border))'
			},
			fontFamily: {
				sans: ['var(--font-sans)'],
				mono: ['var(--font-mono)']
			},
			fontSize: {
				'2xs': ['0.625rem', { lineHeight: '1rem' }],
				xs: ['0.75rem', { lineHeight: '1.25rem' }],
				sm: ['0.875rem', { lineHeight: '1.5rem' }],
				base: ['1rem', { lineHeight: '1.5rem' }],
				lg: ['1.125rem', { lineHeight: '1.75rem' }],
				xl: ['1.25rem', { lineHeight: '2rem' }],
				'2xl': ['1.5rem', { lineHeight: '2.25rem' }],
				'3xl': ['1.875rem', { lineHeight: '2.5rem' }],
				'4xl': ['2.25rem', { lineHeight: '2.75rem' }],
				'5xl': ['3rem', { lineHeight: '1' }],
				'6xl': ['3.75rem', { lineHeight: '1' }],
				'7xl': ['4.5rem', { lineHeight: '1' }],
				'8xl': ['6rem', { lineHeight: '1' }],
				'9xl': ['8rem', { lineHeight: '1' }]
			},
			lineHeight: {
				normal: 'normal',
				none: '1',
				tight: '1.25',
				snug: '1.375',
				relaxed: '1.625',
				loose: '2'
			},
			spacing: {
				0.5: '0.125rem',
				1.5: '0.375rem',
				2.5: '0.625rem',
				3.5: '0.875rem',
				15: '3.75rem',
				18: '4.5rem',
				22: '5.5rem',
				28: '7rem',
				36: '9rem',
				44: '11rem',
				52: '13rem',
				60: '15rem',
				72: '18rem',
				80: '20rem',
				96: '24rem'
			},
			borderWidth: {
				DEFAULT: '1px',
				0: '0px',
				2: '2px',
				4: '4px',
				8: '8px'
			},
			boxShadow: {
				sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
				md: '0 4px 6px -1px rgba(0, 0, 0,	0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
				lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
				xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
				'2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
				inset: 'inset 0 2px 4px rgba(0, 0, 0, 0.06)',
				outline: 'var(--shadow-outline)',
				inner: 'inset 0 2px 4px	rgba(0, 0, 0, 0.06)',
				none: 'none',
				card: '0 2px 10px rgba(0, 0, 0, 0.1)',
				'card-hover': '0 4px 20px rgba(0, 0, 0, 0.15)',
				'card-active': '0 6px 30px rgba(0, 0, 0, 0.2)'
			},
			zIndex: {
				auto: 'auto',
				0: '0',
				10: '10',
				20: '20',
				30: '30',
				40: '40',
				50: '50'
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: {
						height: '0'
					},
					to: {
						height: 'var(--radix-accordion-content-height)'
					}
				},
				'accordion-up': {
					from: {
						height: 'var(--radix-accordion-content-height)'
					},
					to: {
						height: '0'
					}
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out'
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
}