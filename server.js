// Load Environment Variables
require('dotenv').config();

const express = require('express');
const path = require('path');
const helmet = require('helmet');
const morgan = require('morgan');
const expressLayouts = require('express-ejs-layouts');
const connectDB = require('./config/db');

// Initialize Express App
const app = express();
const PORT = process.env.PORT || 3000;

// Connect Database
connectDB();

// 1. Security Headers Middleware (Helmet)
// Note: We adjust Content Security Policy to allow CDNs for styles/icons (FontAwesome, Google Fonts, Unsplash Images)
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "'unsafe-inline'", "https://cdnjs.cloudflare.com"],
        styleSrc: [
          "'self'",
          "'unsafe-inline'",
          "https://fonts.googleapis.com",
          "https://cdnjs.cloudflare.com"
        ],
        fontSrc: ["'self'", "https://fonts.gstatic.com", "https://cdnjs.cloudflare.com"],
        imgSrc: ["'self'", "data:", "https://images.unsplash.com", "https://images.pexels.com"],
        connectSrc: ["'self'"],
        upgradeInsecureRequests: []
      }
    }
  })
);

// 2. HTTP Request Logger (Morgan)
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// 3. Body Parsing Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 4. Static Assets Configuration
app.use(express.static(path.join(__dirname, 'public')));

// 5. EJS Views Engine Setup
app.use(expressLayouts);
app.set('layout', 'layouts/main'); // Sets ejs layouts path default: layout.ejs -> layouts/main.ejs
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// 6. Router Mapping
const routes = require('./routes');
app.use('/', routes);

// 7. Error Handling Middleware (Centralized)
app.use((err, req, res, next) => {
  console.error('\x1b[31m%s\x1b[0m', `[Server Error] ${err.stack}`);
  
  const statusCode = err.status || 500;
  res.status(statusCode).render('pages/home', {
    title: `Error ${statusCode} | CodeCanvas`,
    metaDescription: 'An internal server error occurred.',
    activePage: 'error',
    projects: [],
    error: err.message || 'Internal Server Error'
  });
});

// Start Server
const server = app.listen(PORT, () => {
  console.log(`\x1b[35m%s\x1b[0m`, `★ CodeCanvas Digital Agency running in [${process.env.NODE_ENV || 'production'}] mode`);
  console.log(`\x1b[36m%s\x1b[0m`, `★ Preview URL: http://localhost:${PORT}`);
});

// Handle Unhandled Promise Rejections & Server Shutdown
process.on('unhandledRejection', (err, promise) => {
  console.error('\x1b[31m%s\x1b[0m', `✖ Unhandled Rejection: ${err.message}`);
  // Close server & exit process
  server.close(() => process.exit(1));
});

module.exports = app;
