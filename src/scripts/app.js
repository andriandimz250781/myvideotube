// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
  // Load components first
  loadComponents();

  // Wait a bit for components to load, then initialize the rest
  setTimeout(() => {
    // Initialize API usage tracking
    initializeApiUsage();

    // Initialize video player
    initVideoPlayer();

    // Load initial videos
    searchVideos('beranda');

    // Set up category navigation
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();

        // Remove active class from all links
        navLinks.forEach((l) => l.classList.remove('active'));

        // Add active class to clicked link
        link.classList.add('active');

        // Get category from data attribute
        const category = link.getAttribute('data-category');
        const categoryTitle = document.getElementById('categoryTitle');

        // Update category title
        categoryTitle.textContent = `Video ${
          category.charAt(0).toUpperCase() + category.slice(1)
        }`;

        // Clear search input
        document.getElementById('searchInput').value = '';

        // Search for videos in this category
        searchVideos(category);
      });
    });

    // Set up search functionality
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');

    searchBtn.addEventListener('click', () => {
      const query = searchInput.value.trim();
      if (query) {
        const categoryTitle = document.getElementById('categoryTitle');
        const activeCategory = document
          .querySelector('nav a.active')
          .getAttribute('data-category');

        if (activeCategory === 'beranda') {
          // Search across all categories from home
          categoryTitle.textContent = `Hasil Pencarian: ${query}`;
          searchVideos('beranda', query);
        } else {
          // Search within the active category
          categoryTitle.textContent = `Hasil Pencarian ${activeCategory}: ${query}`;
          searchVideosInCategory(activeCategory, query);
        }
      }
    });

    searchInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        searchBtn.click();
      }
    });

    // Set up profile modal
    const profileBtn = document.getElementById('profileBtn');
    const profileModal = document.getElementById('profileModal');
    const closeBtn = document.querySelector('.close');

    profileBtn.addEventListener('click', () => {
      updateProfileModal();
      profileModal.style.display = 'block';
    });

    closeBtn.addEventListener('click', () => {
      profileModal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
      if (e.target === profileModal) {
        profileModal.style.display = 'none';
      }
    });

    // Set up daily reset check
    setInterval(() => {
      const today = new Date().toDateString();
      if (today !== lastResetDate) {
        initializeApiUsage();
        console.log('API usage reset for new day');
      }
    }, 60000); // Check every minute
  }, 100);
});
