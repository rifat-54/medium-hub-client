# Medium Hub – Frontend

A modern, responsive blogging platform where readers can discover interesting stories, explore ideas, and connect with writers. Medium Hub provides a clean reading experience and an intuitive interface for creating, managing, and sharing blog posts.

## 🚀 Overview

Medium Hub is a full-stack blogging platform built to provide a seamless experience for both readers and content creators.

The frontend is developed with Next.js and TypeScript, focusing on performance, responsive design, reusable components, and a smooth user experience.

Users can explore published articles, search for content, browse categories, interact with blog posts, and manage their accounts through a personalized dashboard.

## ✨ Features

- **Authentication** – User registration, login, and session management.
- **Explore Blogs** – Discover published articles from the community.
- **Blog Search** – Search articles by keywords.
- **Category Browsing** – Explore blogs by specific categories.
- **Blog Details** – Read individual articles with a dedicated reading interface.
- **Reactions** – Like and dislike blog posts.
- **Bookmarks** – Save interesting articles for later.
- **User Dashboard** – Manage personal activities and blog content.
- **Responsive Design** – Optimized for desktop, tablet, and mobile devices.
- **Dark Mode** – Switch between light and dark themes.
- **Protected Routes** – Authentication-based access to restricted pages.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js (App Router) | React framework |
| React | UI development |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| shadcn/ui | UI components |
| TanStack Query | Server state management |
| Zustand | Client state management |
| React Hook Form | Form management |
| Zod | Form validation |
| Sonner | Toast notifications |
| Lucide React | Icons |

## 📁 Project Structure

```text
medium-hub/
├── public/
│
├── src/
│   ├── app/
│   │   ├── (public)/
│   │   │   ├── explore/
│   │   │   ├── categories/
│   │   │   ├── blog/
│   │   │   └── about/
│   │   │
│   │   ├── (auth)/
│   │   │   ├── login/
│   │   │   └── register/
│   │   │
│   │   ├── dashboard/
│   │   ├── layout.tsx
│   │   └── globals.css
│   │
│   ├── components/
│   │   ├── common/
│   │   ├── home/
│   │   ├── navbar/
│   │   └── ui/
│   │
│   ├── hooks/
│   ├── lib/
│   ├── providers/
│   ├── services/
│   ├── stores/
│   ├── types/
│   └── generated/
│
├── .env.example
├── .gitignore
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

## ⚙️ Getting Started

Follow these instructions to run the project locally.

### Prerequisites

Make sure you have installed:

- Node.js 20 or later
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/medium-hub-client.git
```

### 2. Navigate to the Project

```bash
cd medium-hub-client
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the root directory.

```env
BACKEND_URL=http://localhost:5000/api/v1
```

Update the backend URL according to your backend configuration.

### 5. Start Development Server

```bash
npm run dev
```

Open your browser and visit:

```text
http://localhost:3000
```

## 📦 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build production application |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## 🔗 Backend Repository

Medium Hub uses a separate backend API to handle authentication, blog management, categories, reactions, bookmarks, and other application operations.

**Backend Repository:** Add your backend GitHub repository URL here.

## 🌐 Live Demo

**Live Website:** Add your deployed frontend URL here.

## 🎯 Project Goals

Medium Hub aims to provide a platform where people can:

- Share knowledge and experiences.
- Discover valuable content.
- Connect with ideas and different perspectives.
- Build a community around writing and reading.

## 👨‍💻 Author

**MD. Mashur Rahman Rifat**

Full Stack Web Developer

- GitHub: https://github.com/rifat-54
- Portfolio: https://portfollio-rifat-54.web.app/
- LinkedIn: https://www.linkedin.com/in/md-mashur-rahaman-rifat-28a61640b/

## 📄 License

This project is developed for educational and portfolio purposes.