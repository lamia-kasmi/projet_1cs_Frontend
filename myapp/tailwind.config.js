/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'regal-blue': '#243c5a',
        'purple-900':'#7D64FF',
        
        'purple-100':'#8AABFF',
        'blue-text':'#00007C',
        'blue-ciel':'#E7EEFF',

        'mygrey': '#858585',
        'mypurple': '#7D64FF',
        'mybabyblue':'#E7EEFF',
        'mybabygrey':'#E2E2E2',
        'mybabyblue2':'#ECF1F4',
      },
      width:{
        '1':'200px',
        '3':'600px',
        
      },
      height:{
        '2':'200',
        '4':'400',
      },
      
    },
  },
  plugins: [],
}

