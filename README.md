# Unboundia UI Coding Task

A modern, responsive web application built with Next.js, TypeScript, Tailwind CSS, and SCSS. This project demonstrates best practices in React.js development with a clean, scalable folder structure.

## 🚀 Features

- **Next.js 16** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for utility-first styling
- **SCSS** for advanced styling capabilities
- **Responsive Design** - Mobile-first approach
- **Component-Based Architecture** - Reusable React components
- **File-based Routing** - Next.js App Router
- **Modern UI Components** - Button, Card, Header, Footer
- **Dark Mode Support** - Automatic theme detection

## 📁 Project Structure

```
unboundia-ui-coding-task/
├── app/                    # Next.js App Router pages
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   ├── services/          # Services page
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global CSS (Tailwind imports)
├── components/            # React components
│   ├── layout/           # Layout components
│   │   ├── Header.tsx
│   │   ├── Header.module.scss
│   │   ├── Footer.tsx
│   │   └── Footer.module.scss
│   └── ui/               # UI components
│       ├── Button.tsx
│       ├── Button.module.scss
│       ├── Card.tsx
│       └── Card.module.scss
├── styles/               # Global styles
│   ├── globals.scss      # Global SCSS styles
│   └── variables.scss    # SCSS variables
├── types/                # TypeScript type definitions
│   └── index.ts
├── utils/                # Utility functions and constants
│   └── constants.ts
└── public/               # Static assets
```

## 🛠️ Technologies Used

- **Next.js 16.0.10** - React framework
- **React 19.2.1** - UI library
- **TypeScript 5** - Type safety
- **Tailwind CSS 4** - Utility-first CSS framework
- **Sass 1.96.0** - CSS preprocessor
- **ESLint** - Code linting

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd unboundia-ui-coding-task
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎨 Styling Approach

This project uses a combination of:
- **Tailwind CSS** for utility classes and responsive design
- **SCSS Modules** for component-specific styles
- **SCSS Variables** for consistent theming
- **CSS Custom Properties** for dynamic theming

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- **Mobile**: < 640px
- **Tablet**: 641px - 1024px
- **Desktop**: > 1024px

## 🧩 Components

### Layout Components
- **Header**: Responsive navigation with mobile menu
- **Footer**: Site footer with links and information

### UI Components
- **Button**: Reusable button with multiple variants (primary, secondary, outline, ghost)
- **Card**: Container component for content sections

## 🗺️ Routing

Next.js App Router provides file-based routing:
- `/` - Home page
- `/about` - About page
- `/services` - Services page
- `/contact` - Contact page

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎯 Key Features Implemented

✅ Next.js with TypeScript
✅ Tailwind CSS integration
✅ SCSS support with modules
✅ Responsive design
✅ Component-based architecture
✅ File-based routing
✅ Type-safe development
✅ Modern folder structure
✅ Reusable UI components
✅ Dark mode support (automatic)

## 📄 License

This project is created for the Unboundia UI Coding Task.

## 👨‍💻 Development Notes

- All components are written in TypeScript
- SCSS modules are used for component styling
- Tailwind CSS is used for utility classes
- The project follows React best practices
- Components are modular and reusable
- Responsive design is implemented throughout

## 🔄 Next Steps

To customize this project based on your Figma design:
1. Update the color scheme in `styles/variables.scss`
2. Modify component styles in respective `.module.scss` files
3. Update content in `utils/constants.ts`
4. Add new components as needed
5. Customize pages in the `app/` directory

---

Built with ❤️ using Next.js and TypeScript
