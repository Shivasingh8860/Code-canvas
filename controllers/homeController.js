const Project = require('../models/Project');

// Pre-configured mock projects to ensure the site displays high-fidelity content even without database seed
const MOCK_PROJECTS = [
  {
    title: 'NeoGlow Analytics',
    category: 'Web Design',
    description: 'A futuristic web platform featuring real-time data visualization, three.js canvas animations, and glassmorphic dashboards.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    tags: ['React', 'Three.js', 'GSAP', 'CSS Grid'],
    link: '#',
    featured: true
  },
  {
    title: 'OmniAgent Core',
    category: 'AI & Machine Learning',
    description: 'An autonomous multi-agent orchestration framework enabling enterprises to automate customer workflows using LLMs.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    tags: ['Next.js', 'Python', 'LangChain', 'Tailwind'],
    link: '#',
    featured: true
  },
  {
    title: 'Aether Decentralized',
    category: 'Blockchain',
    description: 'A ultra-secure multi-chain digital asset registry with real-time smart contract audits and gas-optimized transactions.',
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=800&q=80',
    tags: ['Solidity', 'Ethers.js', 'Web3', 'Node.js'],
    link: '#',
    featured: true
  }
];

exports.getHomePage = async (req, res) => {
  try {
    // Try to fetch projects from MongoDB
    let projects = [];
    
    // Check if mongoose is connected
    const mongoose = require('mongoose');
    if (mongoose.connection.readyState === 1) {
      projects = await Project.find({ featured: true }).limit(3).lean();
    }
    
    // If no projects in database, use the premium mock projects
    if (!projects || projects.length === 0) {
      projects = MOCK_PROJECTS;
    }

    // Render home page with metadata
    res.render('pages/home', {
      title: 'CodeCanvas | Premium Digital Agency',
      metaDescription: 'CodeCanvas is a premium digital agency crafting cutting-edge websites, interactive applications, and advanced AI integrations with futuristic dark design.',
      activePage: 'home',
      projects: projects
    });
  } catch (error) {
    console.error('Error in homeController.getHomePage:', error.message);
    // Render with mock projects as absolute fallback
    res.render('pages/home', {
      title: 'CodeCanvas | Premium Digital Agency',
      metaDescription: 'CodeCanvas is a premium digital agency crafting cutting-edge websites, interactive applications, and advanced AI integrations with futuristic dark design.',
      activePage: 'home',
      projects: MOCK_PROJECTS
    });
  }
};
