// JavaScript for Duwy Landing Page

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons if loaded
  if (window.lucide) {
    lucide.createIcons();
  }

  // --- Sticky Header Scroll Effect ---
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar.classList.add('shadow-sm', 'border-b', 'border-neutral-200/80');
    } else {
      navbar.classList.remove('shadow-sm', 'border-b', 'border-neutral-200/80');
    }
  });

  // --- Mobile Menu Toggle ---
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const closeMobileMenuBtn = document.getElementById('close-mobile-menu');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileMenuBtn && mobileMenu && closeMobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.remove('translate-x-full');
      document.body.classList.add('overflow-hidden');
    });

    closeMobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.add('translate-x-full');
      document.body.classList.remove('overflow-hidden');
    });

    // Close menu when clicking backdrop links
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('translate-x-full');
        document.body.classList.remove('overflow-hidden');
      });
    });
  }

  // --- Sign In Modal ---
  const signInBtn = document.getElementById('sign-in-btn');
  const mobileSignInBtn = document.getElementById('mobile-sign-in-btn');
  const signInModal = document.getElementById('sign-in-modal');
  const closeSignInModal = document.getElementById('close-sign-in-modal');
  const signInForm = document.getElementById('sign-in-form');

  function openSignInModal() {
    signInModal.classList.remove('hidden');
    signInModal.classList.add('flex');
    document.body.classList.add('overflow-hidden');
  }

  function closeSignInModalFunc() {
    signInModal.classList.add('hidden');
    signInModal.classList.remove('flex');
    document.body.classList.remove('overflow-hidden');
  }

  if (signInBtn) signInBtn.addEventListener('click', openSignInModal);
  if (mobileSignInBtn) mobileSignInBtn.addEventListener('click', openSignInModal);
  if (closeSignInModal) closeSignInModal.addEventListener('click', closeSignInModalFunc);

  if (signInModal) {
    signInModal.addEventListener('click', (e) => {
      if (e.target === signInModal) closeSignInModalFunc();
    });
  }

  if (signInForm) {
    signInForm.addEventListener('submit', (e) => {
      e.preventDefault();
      closeSignInModalFunc();
      showToast('Berhasil masuk! Selamat datang kembali, Duwy.');
    });
  }

  // --- Video Showcase Modal ---
  const playVideoBtn = document.getElementById('play-video-btn');
  const videoModal = document.getElementById('video-modal');
  const closeVideoModal = document.getElementById('close-video-modal');
  const videoPlayer = document.getElementById('video-player');

  function openVideoModal() {
    if (videoModal) {
      videoModal.classList.remove('hidden');
      videoModal.classList.add('flex');
      document.body.classList.add('overflow-hidden');
      // Set sample video source or play action
      if (videoPlayer) {
        videoPlayer.src = "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1";
      }
    }
  }

  function closeVideoModalFunc() {
    if (videoModal) {
      videoModal.classList.add('hidden');
      videoModal.classList.remove('flex');
      document.body.classList.remove('overflow-hidden');
      if (videoPlayer) {
        videoPlayer.src = "";
      }
    }
  }

  if (playVideoBtn) playVideoBtn.addEventListener('click', openVideoModal);
  if (closeVideoModal) closeVideoModal.addEventListener('click', closeVideoModalFunc);
  if (videoModal) {
    videoModal.addEventListener('click', (e) => {
      if (e.target === videoModal) closeVideoModalFunc();
    });
  }

  // --- Portfolio Filter ---
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all
      filterBtns.forEach(b => {
        b.classList.remove('bg-neutral-900', 'text-white');
        b.classList.add('bg-white', 'text-neutral-700', 'hover:bg-neutral-100');
      });
      // Add active to clicked
      btn.classList.add('bg-neutral-900', 'text-white');
      btn.classList.remove('bg-white', 'text-neutral-700', 'hover:bg-neutral-100');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.classList.remove('hidden');
          card.classList.add('block');
        } else {
          card.classList.add('hidden');
          card.classList.remove('block');
        }
      });
    });
  });

  // --- Contact Form Handling ---
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      contactForm.reset();
      showToast('Pesan Anda berhasil dikirim! Kami akan segera menghubungi Anda.');
    });
  }

  // --- Toast Notification Helper ---
  function showToast(message) {
    let toast = document.getElementById('toast-notification');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast-notification';
      toast.className = 'fixed bottom-6 right-6 bg-neutral-900 text-white px-6 py-3.5 rounded-2xl shadow-2xl z-50 flex items-center gap-3 text-sm font-medium transition-all duration-300 transform translate-y-10 opacity-0 pointer-events-none';
      document.body.appendChild(toast);
    }

    toast.innerHTML = `<span class="w-2 h-2 rounded-full bg-emerald-400"></span>${message}`;
    
    // Animate In
    setTimeout(() => {
      toast.classList.remove('translate-y-10', 'opacity-0', 'pointer-events-none');
    }, 50);

    // Animate Out
    setTimeout(() => {
      toast.classList.add('translate-y-10', 'opacity-0', 'pointer-events-none');
    }, 4000);
  }
});
