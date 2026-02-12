/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
        "./*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                ammar: {
                    olive: "#3B4033",
                    sage: "#868962",
                    cream: "#FFFFD6",
                    gold: "#A9AF7E",
                }
            },
            fontFamily: {
                serif: ['Cormorant Garamond', 'serif'],
                sans: ['DM Sans', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
