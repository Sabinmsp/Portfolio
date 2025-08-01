# Sabin's Portfolio - Passionate Tech Explorer

A modern, responsive portfolio website for Sabin Man Singh Pradhan, an IT student in Australia building AI-powered web applications. Built with Next.js, Tailwind CSS, and integrated with Google's Gemini AI for an interactive chatbot experience.

## Features

- 🎨 Modern, responsive design with Tailwind CSS
- ⚡ Built with Next.js for optimal performance
- 🤖 AI-powered chatbot using Google's Gemini API
- 📱 Fully responsive design
- 🎯 Smooth scrolling and animations
- 📧 Contact form integration ready
- 🚀 Optimized for Vercel deployment

## Tech Stack

- **Framework:** Next.js 14
- **Styling:** Tailwind CSS
- **AI Integration:** Google Gemini API
- **Deployment:** Vercel
- **Icons:** Heroicons, Devicons

## Getting Started

### Prerequisites

- Node.js 18+ installed on your machine
- A Google Gemini API key (get one from [Google AI Studio](https://makersuite.google.com/app/apikey))

### Installation

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   - Create a `.env.local` file in the root directory
   - Add your Gemini API key:
     ```
     NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here
     ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Deployment on Vercel

### Method 1: Vercel CLI

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Login to Vercel:
   ```bash
   vercel login
   ```

3. Deploy:
   ```bash
   vercel
   ```

4. Add environment variables in Vercel dashboard:
   - Go to your project on [vercel.com](https://vercel.com)
   - Navigate to Settings > Environment Variables
   - Add `NEXT_PUBLIC_GEMINI_API_KEY` with your API key

### Method 2: GitHub Integration

1. Push your code to GitHub
2. Connect your GitHub repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy automatically on every push

## Customization

### Personal Information

Update the following files with your information:

- `components/Hero.js` - Name, title, description, social links
- `components/Skills.js` - Your skills and technologies
- `components/Projects.js` - Your projects with descriptions and links
- `components/Contact.js` - Contact information and form handling

### Styling

- Modify `styles/globals.css` for global styles
- Update `tailwind.config.js` for custom themes
- Customize animations and transitions in component files

### Chatbot Responses

Customize the chatbot responses in `components/Chatbot.js` by modifying the `systemPrompt` variable.

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_GEMINI_API_KEY` | Google Gemini API key for chatbot | Yes |

## Project Structure

```
portfolio/
├── components/          # React components
│   ├── Header.js       # Navigation header
│   ├── Hero.js         # Hero section
│   ├── Stats.js        # Statistics section
│   ├── Skills.js       # Skills showcase
│   ├── Projects.js     # Featured projects
│   ├── Contact.js      # Contact form
│   ├── Footer.js       # Footer
│   └── Chatbot.js      # AI chatbot
├── hooks/              # Custom React hooks
│   └── useScrollAnimation.js
├── pages/              # Next.js pages
│   ├── _app.js         # App wrapper
│   └── index.js        # Homepage
├── styles/             # Global styles
│   └── globals.css
└── public/             # Static assets
```

## Contributing

Feel free to fork this project and customize it for your own portfolio. If you find any bugs or have suggestions for improvements, please open an issue or submit a pull request.

## License

This project is open source and available under the [MIT License](LICENSE).

## Contact

- **Portfolio:** [Deploy to see live version]
- **Email:** sabinmsp.dev@gmail.com
- **LinkedIn:** [https://www.linkedin.com/in/sabin-man-singh-pradhan-a26028307/](https://www.linkedin.com/in/sabin-man-singh-pradhan-a26028307/)
- **GitHub:** [https://github.com/Sabinmsp/sabinmsp](https://github.com/Sabinmsp/sabinmsp)

---

Built with ❤️ by Sabin