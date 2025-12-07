/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    50: '#fffeb8',
                    100: '#fffb8f',
                    200: '#fff55c',
                    300: '#ffee2e',
                    400: '#ffe600', // Yellow
                    500: '#e6cc00',
                    600: '#b39900',
                    700: '#806600',
                    800: '#4d3d00',
                    900: '#1a1400',
                },
                secondary: {
                    50: '#edfbfe', // Blueish
                    100: '#dcf5fd',
                    200: '#bfeafb',
                    300: '#94dbf8',
                    400: '#5fc5f2',
                    500: '#38aae6',
                    600: '#2389c7',
                    700: '#1b6da0',
                    800: '#1a5b82',
                    900: '#194b6a',
                },
                accent: {
                    50: '#fdf2f8', // Pink
                    100: '#fce7f3',
                    200: '#fbcfe8',
                    300: '#f9a8d4',
                    400: '#f472b6',
                    500: '#ec4899',
                    600: '#db2777',
                    700: '#be185d',
                    800: '#9d174d',
                    900: '#831843',
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                display: ['Fredoka', 'cursive', 'sans-serif'], // Assuming we add Fredoka later or use system fonts for now
            },
            borderRadius: {
                '4xl': '2rem',
                '5xl': '3rem',
            }
        },
    },
    plugins: [],
}
