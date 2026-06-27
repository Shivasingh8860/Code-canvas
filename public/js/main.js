/* ==========================================================================
   CODECANVAS - CORE CLIENT JAVASCRIPT
   Canvas Neural Net, GSAP animations, AOS init, Sliders, Accordions & Filters
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* --------------------------------------------------------------------------
     01. INTERACTIVE BACKGROUND PARTICLE CANVAS (NEURAL NET)
     -------------------------------------------------------------------------- */
  const canvas = document.getElementById('bg-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particlesArray = [];
    const maxParticles = 65; // Balanced performance
    let mouse = { x: null, y: null, radius: 130 };

    // Set canvas dimensions
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      // Re-init particles on resize to fit bounds
      initParticles();
    };

    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });
    window.addEventListener('mouseleave', () => {
      mouse.x = null;
      mouse.y = null;
    });

    // Particle class definition
    class Particle {
      constructor(x, y, vx, vy, radius) {
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;
        this.radius = radius;
        this.opacity = Math.random() * 0.5 + 0.2;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
        // Purple/cyan hue based on index
        ctx.fillStyle = `rgba(6, 182, 212, ${this.opacity})`;
        ctx.fill();
      }

      update() {
        // Wall collisions
        if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
        if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;

        this.x += this.vx;
        this.y += this.vy;

        // Interactive mouse hover magnetism
        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouse.radius) {
            // Pull gently toward mouse
            const force = (mouse.radius - dist) / mouse.radius;
            this.x -= dx * force * 0.03;
            this.y -= dy * force * 0.03;
          }
        }
        this.draw();
      }
    }

    // Initialize particles
    const initParticles = () => {
      particlesArray = [];
      for (let i = 0; i < maxParticles; i++) {
        const radius = Math.random() * 1.5 + 1; // 1px to 2.5px
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        const vx = (Math.random() - 0.5) * 0.4;
        const vy = (Math.random() - 0.5) * 0.4;
        particlesArray.push(new Particle(x, y, vx, vy, radius));
      }
    };

    // Draw connecting lines between close nodes
    const connectNodes = () => {
      const lineDist = 110;
      for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a + 1; b < particlesArray.length; b++) {
          const dx = particlesArray[a].x - particlesArray[b].x;
          const dy = particlesArray[a].y - particlesArray[b].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < lineDist) {
            const alpha = (lineDist - dist) / lineDist * 0.15; // Opacity proportional to distance
            ctx.beginPath();
            ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
            ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
            // Draw gradient-like connections
            ctx.strokeStyle = `rgba(139, 92, 246, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
    };

    // Main animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
      }
      connectNodes();
      requestAnimationFrame(animate);
    };

    // Start canvas execution
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
    animate();
  }

  /* --------------------------------------------------------------------------
     02. GSAP HERO & SCROLLTRIGGER ANIMATIONS
     -------------------------------------------------------------------------- */
  if (typeof gsap !== 'undefined') {
    // Register scrolltrigger plugin
    gsap.registerPlugin(ScrollTrigger);

    // Hero Section Sequence
    const heroTl = gsap.timeline();

    heroTl.to('.hero-badge', {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out'
    });

    heroTl.to('.hero-title', {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power4.out'
    }, '-=0.5');

    heroTl.to('.hero-subtitle', {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out'
    }, '-=0.6');

    heroTl.to('.hero-cta-group', {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out'
    }, '-=0.6');

    // Float floating cards up
    heroTl.to('.floating-card', {
      opacity: 1,
      y: 0,
      duration: 1.2,
      stagger: 0.15,
      ease: 'back.out(1.4)'
    }, '-=0.5');

    // Infinitely float card containers using sine loops
    gsap.to('#tech-card-1', {
      y: -15,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay: 0.5
    });

    gsap.to('#tech-card-2', {
      y: 15,
      duration: 3.5,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay: 0.8
    });

    gsap.to('#tech-card-3', {
      y: -12,
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay: 1.1
    });
  }

  /* --------------------------------------------------------------------------
     03. AOS (ANIMATE ON SCROLL) INITIALIZER
     -------------------------------------------------------------------------- */
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      once: true,
      easing: 'ease-out-quad',
      offset: 120
    });
  }

  /* --------------------------------------------------------------------------
     04. MOBILE NAVIGATION TOGGLE
     -------------------------------------------------------------------------- */
  const mobileToggle = document.getElementById('mobile-nav-toggle');
  const mobileOverlay = document.getElementById('mobile-nav-overlay');
  
  if (mobileToggle && mobileOverlay) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileToggle.classList.contains('open');
      
      if (isOpen) {
        mobileToggle.classList.remove('open');
        mobileOverlay.classList.remove('open');
        document.body.style.overflow = '';
        mobileToggle.setAttribute('aria-expanded', 'false');
      } else {
        mobileToggle.classList.add('open');
        mobileOverlay.classList.add('open');
        document.body.style.overflow = 'hidden';
        mobileToggle.setAttribute('aria-expanded', 'true');
      }
    });

    const mobileLinks = mobileOverlay.querySelectorAll('.mobile-nav-link');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileToggle.classList.remove('open');
        mobileOverlay.classList.remove('open');
        document.body.style.overflow = '';
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* --------------------------------------------------------------------------
     05. STICKY NAVBAR & PORTFOLIO FILTER TABS
     -------------------------------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  const handleScroll = () => {
    if (navbar) {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
  };

  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Initial check

  // Portfolio categories dynamic filter tab triggers
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle button active highlights
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.classList.remove('hide');
        } else {
          card.classList.add('hide');
        }
      });

      // Recalculate Animate On Scroll (AOS) positions for newly visible items
      if (typeof AOS !== 'undefined') {
        AOS.refresh();
      }
    });
  });

  /* --------------------------------------------------------------------------
     06. PROCESS ROADMAP TIMELINE PROGRESS SCROLL
     -------------------------------------------------------------------------- */
  const timelineProgressScroll = () => {
    const timelineSection = document.getElementById('process');
    const progressBar = document.getElementById('timeline-progress-bar');
    if (timelineSection && progressBar) {
      const rect = timelineSection.getBoundingClientRect();
      const sectionHeight = timelineSection.offsetHeight;
      const windowHeight = window.innerHeight;

      // Fill timeline as it crosses middle of user screen
      const startPoint = windowHeight / 1.7;
      
      if (rect.top < startPoint && rect.bottom > startPoint) {
        const progress = ((startPoint - rect.top) / (sectionHeight - 150)) * 100;
        progressBar.style.height = `${Math.min(100, Math.max(0, progress))}%`;
      } else if (rect.top >= startPoint) {
        progressBar.style.height = '0%';
      } else if (rect.bottom <= startPoint) {
        progressBar.style.height = '100%';
      }
    }
  };

  window.addEventListener('scroll', timelineProgressScroll);
  timelineProgressScroll(); // Initial check

  /* --------------------------------------------------------------------------
     07. TESTIMONIALS SLIDER
     -------------------------------------------------------------------------- */
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.slider-dots .dot');
  const prevBtn = document.getElementById('slider-prev');
  const nextBtn = document.getElementById('slider-next');
  let currentSlide = 0;
  let testimonialInterval = null;

  const showSlide = (index) => {
    if (slides.length === 0) return;

    // Wrap-around bounds
    if (index >= slides.length) currentSlide = 0;
    else if (index < 0) currentSlide = slides.length - 1;
    else currentSlide = index;

    // Toggle active slide styles
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    slides[currentSlide].classList.add('active');
    if (dots[currentSlide]) dots[currentSlide].classList.add('active');
  };

  const nextSlide = () => showSlide(currentSlide + 1);
  const prevSlide = () => showSlide(currentSlide - 1);

  // Set up event listeners
  if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetSliderTimer(); });
  if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetSliderTimer(); });
  
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const idx = parseInt(dot.getAttribute('data-index'));
      showSlide(idx);
      resetSliderTimer();
    });
  });

  const startSliderTimer = () => {
    testimonialInterval = setInterval(nextSlide, 7000); // 7s auto switch
  };

  const resetSliderTimer = () => {
    clearInterval(testimonialInterval);
    startSliderTimer();
  };

  startSliderTimer(); // Trigger autoplay

  /* --------------------------------------------------------------------------
     08. FAQ ACCORDION PANEL TOGGLE
     -------------------------------------------------------------------------- */
  const faqTriggers = document.querySelectorAll('.faq-trigger');
  
  faqTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const faqItem = trigger.parentElement;
      const faqPanel = trigger.nextElementSibling;
      const isOpen = faqItem.classList.contains('active');

      // Close all other open accordion panels (optional for clean UX)
      document.querySelectorAll('.faq-item').forEach(item => {
        if (item !== faqItem) {
          item.classList.remove('active');
          item.querySelector('.faq-panel').style.maxHeight = null;
          item.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
        }
      });

      // Toggle state of current accordion panel
      if (isOpen) {
        faqItem.classList.remove('active');
        faqPanel.style.maxHeight = null;
        trigger.setAttribute('aria-expanded', 'false');
      } else {
        faqItem.classList.add('active');
        // Set dynamic max height using panel scrollHeight
        faqPanel.style.maxHeight = faqPanel.scrollHeight + 'px';
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* --------------------------------------------------------------------------
     09. SCROLL-TO-TOP BUTTON VISIBILITY
     -------------------------------------------------------------------------- */
  const scrollTopBtn = document.getElementById('scroll-to-top');
  const handleScrollTopBtn = () => {
    if (scrollTopBtn) {
      if (window.scrollY > 400) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    }
  };

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  window.addEventListener('scroll', handleScrollTopBtn);
  handleScrollTopBtn(); // Initial check

  /* --------------------------------------------------------------------------
     10. ACTIVE LINK NAV SCROLL & CARD MOUSE EFFECT
     -------------------------------------------------------------------------- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  
  const highlightNavigation = () => {
    const scrollPosition = window.scrollY + 120; // offset
    
    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop;
      const sectionId = section.getAttribute('id');
      
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}` || (sectionId === 'hero' && link.getAttribute('href') === '/')) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', highlightNavigation);

  // Mouse tilt / coords glow helper
  const cards = document.querySelectorAll('.service-card, .stat-card, .project-card, .why-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
});
