const express = require('express');
const router = express.Router();
const homeRoutes = require('./homeRoutes');

// Page Routes
router.use('/', homeRoutes);

// Catch 404 and forward to error handler
router.use((req, res, next) => {
  res.status(404).render('pages/home', {
    title: '404 - Page Not Found | CodeCanvas',
    metaDescription: 'The page you are looking for does not exist on CodeCanvas.',
    activePage: '404',
    projects: [],
    // Custom error flag can be handled in home.ejs if needed, or simply render general template
    error: '404'
  });
});

module.exports = router;
