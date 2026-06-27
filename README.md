# CodeCanvas - Premium Digital Agency Website Foundation

CodeCanvas is a high-end digital agency website foundation engineered with Node.js, Express, EJS, and MongoDB. The application exhibits a state-of-the-art dark futuristic user interface using custom HSL styles, grid alignments, glassmorphic layout assets, glowing neon accents, and interactive counters/actions.

## 🚀 Features

- **MVC Architecture:** Professional directory separation between Models, Views, Controllers, and Configurations.
- **Glassmorphism Styling:** Premium theme using custom CSS variables (no bloated CSS frameworks).
- **Responsive Layout:** Adaptive desktop/mobile navbar overlays and section grids.
- **Micro-Animations:** Interactive counters, mouse-coordinate light effects on cards, and scroll reveal triggers.
- **Database Resilience:** MongoDB database connector using Mongoose with a graceful offline fallback system that serves mock projects if the database is unseeded or offline.
- **Optimized SEO:** Centralized metadata handling on all page renders.
- **Favicon Support:** Lightweight vector-based SVG logo favicon.
- **Security & Performance:** Secure HTTP headers with `helmet`, compressed structures, and request logging with `morgan`.

---

## 🛠 Tech Stack

- **Server Logic:** Node.js, Express.js
- **Database Engine:** MongoDB (Mongoose Object Modeling)
- **Templating:** EJS (Embedded JavaScript) with `express-ejs-layouts`
- **Security & Logging:** Helmet, Morgan
- **Design:** Modern HTML5, custom CSS3 HSL-tailored properties, ES6 Javascript

---

## 📁 Directory Structure

```text
codecanvas/
├── config/
│   └── db.js                 # MongoDB connection handler
├── controllers/
│   └── homeController.js     # Home page router logic and fallback mock data
├── models/
│   └── Project.js            # Mongoose Schema for agency projects
├── public/
│   ├── css/
│   │   └── style.css         # Dark futuristic layout styles and keyframe animations
│   ├── js/
│   │   └── main.js          # Navigation controllers, counters, and scroll-to-top logic
│   └── images/
│       └── favicon.svg       # Brand vector favicon
├── routes/
│   ├── index.js              # Routing entrypoint & 404 handler
│   └── homeRoutes.js         # Home path router
├── views/
│   ├── layouts/
│   │   └── main.ejs          # Base page container shell
│   ├── pages/
│   │   └── home.ejs          # Home sections (Hero, Stats, Services, Projects, Contact)
│   └── partials/
│       ├── footer.ejs        # Footer content structure & newsletter forms
│       ├── head.ejs          # Metadata, stylesheet references, and CDN hooks
│       ├── navbar.ejs        # Responsive menu headers
│       └── scripts.ejs       # Common javascript mappings
├── .env                      # App environment configs
├── .env.example              # Template config
├── package.json              # App details & scripts
├── README.md                 # Setup guidelines
└── server.js                 # Server entrypoint
```

---

## ⚙ Prerequisites

Before launching the project, verify that the following dependencies are installed on your machine:
- **Node.js** (v16.0.0 or higher recommended)
- **npm** (comes bundled with Node.js)
- **MongoDB Local Community Server** (Optional: the application will run in offline mode using mock data if MongoDB is not running)

---

## 📥 Installation & Setup

1. **Extract or Clone** this repository into your working directory.
2. Open your terminal and navigate to the project directory:
   ```bash
   cd "codecanvas"
   ```
3. Install the dependencies defined in `package.json`:
   ```bash
   npm install
   ```
4. Configure your environment variables:
   - Create a `.env` file in the root directory (a `.env` file with default values has already been created for you).
   - Verify variables:
     ```env
     PORT=3000
     MONGO_URI=mongodb://127.0.0.1:27017/codecanvas
     NODE_ENV=development
     ```

---

## 💻 Running the App

### Development Mode (Recommended)
This runs the application using `nodemon` which watches for file changes and restarts the server automatically:
```bash
npm run dev
```

### Production Mode
This runs the application in production:
```bash
npm start
```

Once started, navigate to your browser and access:
👉 **[http://localhost:3000](http://localhost:3000)**

---

## 💾 Database Seeding (Optional)

If you want to view custom database-driven projects instead of the default mock project fallback, connect to your local MongoDB server (or your remote cluster) and seed documents in the `projects` collection matching the Mongoose schema:

```json
{
  "title": "Cosmic Dashboard",
  "category": "Web Design",
  "description": "Custom real-time analytical application built with reactive elements.",
  "image": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
  "tags": ["React", "Three.js", "Mongoose"],
  "link": "#",
  "featured": true
}
```
If the database connection is interrupted or offline, the app handles this gracefully and operates smoothly.
