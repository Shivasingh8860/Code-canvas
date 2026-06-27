const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Project title is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Project description is required']
  },
  category: {
    type: String,
    required: [true, 'Project category is required'],
    enum: ['Web Design', 'Mobile Apps', 'AI & Machine Learning', 'Branding & Identity', 'Blockchain']
  },
  image: {
    type: String,
    default: '/images/project-placeholder.jpg'
  },
  tags: [{
    type: String
  }],
  link: {
    type: String,
    default: '#'
  },
  featured: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Project', projectSchema);
