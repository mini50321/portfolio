# Professional Portfolio

A modern, responsive portfolio website built with React and Vite.

## Features

- Responsive design that works on all devices
- Smooth scrolling navigation
- Interactive sections: Hero, About, Skills, Projects, and Contact
- Modern UI with gradient effects and animations
- Contact form functionality

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Customization

### Add Your Photo

You can upload your profile photo directly from the Hero section:
1. Click the camera icon on your profile picture
2. Select an image from your computer
3. The image will be saved and displayed automatically

Alternatively, you can place an image file named `profile.jpg` or `profile.png` in the `public` folder (create it if it doesn't exist).

### Update Personal Information

1. **Hero Section** (`src/components/sections/Hero/Hero.jsx`):
   - Update social media links (GitHub, LinkedIn, Email)
   - Modify the introduction text

2. **About Section** (`src/components/sections/About/About.jsx`):
   - Update the description text
   - Modify the statistics (projects, experience, clients)

3. **Skills Section** (`src/components/sections/Skills/Skills.jsx`):
   - Add or remove skills
   - Adjust skill levels (percentage)

4. **Projects Section** (`src/components/sections/Projects/Projects.jsx`):
   - Replace placeholder projects with your actual projects
   - Update project images, descriptions, and links

5. **Contact Section** (`src/components/sections/Contact/Contact.jsx`):
   - Update email, phone, and location
   - Configure form submission (currently shows alert)

### Styling

All CSS files are organized by component. You can customize:
- Global styles and CSS variables in `src/styles/global.css`
- Component-specific styles in respective component folders

## Technologies Used

- React 18
- Vite
- React Icons
- CSS3 (with CSS Variables)

## License

MIT

