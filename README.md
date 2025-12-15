# 🌐 Language Translator

A stunning, interactive language translation web application featuring a mesmerizing 3D particle background and modern glassmorphism UI design.

![React](https://img.shields.io/badge/React-18.x-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TailwindCSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## ✨ Features

### 🎨 Modern UI/UX
- **3D Animated Background**: Dynamic particle system creating an immersive starfield effect
- **Glassmorphism Design**: Beautiful frosted-glass aesthetic with backdrop blur effects
- **Smooth Animations**: Micro-interactions and transitions throughout the interface
- **Responsive Layout**: Fully optimized for desktop, tablet, and mobile devices

  <img width="1916" height="975" alt="image" src="https://github.com/user-attachments/assets/5e99c4fc-e5e7-4220-9a7a-4636bd817b30" />


### 🔤 Translation Capabilities
- **12 Languages Supported**: English, Spanish, French, German, Italian, Portuguese, Russian, Japanese, Korean, Chinese, Arabic, and Hindi
- **Instant Translation**: Real-time text translation between any language pair
- **Language Swap**: Quick button to swap source and target languages
- **Character Counter**: Track text length as you type

### 📜 History Management
- **Translation History**: Automatically saves up to 20 recent translations
- **Timestamp Tracking**: Each translation is logged with date and time
- **Quick Reload**: Click any history item to reload it instantly
- **Clear History**: Remove all history with one click

### 🛠️ Additional Tools
- **Copy to Clipboard**: One-click copying of translated text
- **Text-to-Speech**: (UI ready) Listen to translations
- **Clean Interface**: Minimalist design focused on usability

## 🚀 Demo

![3D Translator Demo](demo-screenshot.png)

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Setup

1. Clone the repository:
```bash
git clone https://github.com/yourusername/3d-translator.git
cd 3d-translator
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Start the development server:
```bash
npm start
# or
yarn start
```

4. Open your browser and navigate to `http://localhost:3000`

## 🏗️ Built With

- **React** - Frontend framework
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library
- **HTML5 Canvas** - 3D particle animation

## 📁 Project Structure

```
3d-translator/
├── src/
│   ├── components/
│   │   └── TranslatorApp.jsx
│   ├── App.js
│   └── index.js
├── public/
├── package.json
└── README.md
```

## 🔌 API Integration

The application currently uses mock translations for demonstration purposes. To integrate with a real translation API:

### Google Cloud Translation API

1. Install the Google Cloud Translation library:
```bash
npm install @google-cloud/translate
```

2. Update the `handleTranslate` function:
```javascript
const handleTranslate = async () => {
  const response = await fetch('YOUR_API_ENDPOINT', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      text: sourceText,
      sourceLang,
      targetLang
    })
  });
  const data = await response.json();
  setTranslatedText(data.translatedText);
};
```

### Alternative APIs
- **DeepL API**: High-quality translations
- **Microsoft Translator**: Azure-based solution
- **LibreTranslate**: Open-source self-hosted option

## 🎯 Usage

1. **Select Languages**: Choose your source and target languages from the dropdown menus
2. **Enter Text**: Type or paste the text you want to translate
3. **Translate**: Click the "Translate" button to get your translation
4. **Swap Languages**: Use the swap button to quickly reverse translation direction
5. **View History**: Check the history panel to see past translations
6. **Copy Results**: Use the copy button to save translated text to clipboard

## 🎨 Customization

### Colors
Modify the color scheme in the Tailwind classes:
```jsx
// Change primary color from indigo to blue
className="bg-indigo-600" → className="bg-blue-600"
```

### Particle Count
Adjust the particle density in the canvas animation:
```javascript
const particleCount = 80; // Increase or decrease
```

### History Limit
Change the maximum number of saved translations:
```javascript
setHistory(prev => [newHistoryItem, ...prev].slice(0, 20)); // Change 20 to your preferred limit
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Icons by [Lucide](https://lucide.dev/)
- Inspired by modern web design trends
- Built with love for the open-source community


## 📞 Contact & Support
Om Gedam

GitHub: @itsomg134

Email: omgedam123098@gmail.com

Twitter (X): @omgedam

LinkedIn: Om Gedam

Portfolio: https://ogworks.lovable.app
