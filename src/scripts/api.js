// API Keys
const API_KEYS = [
  'AIzaSyB4JBpWkmPlb8Qx9ybl0YouQ8yv3m2fNsA',
  'AIzaSyBcegUsckRbTA3rFIdBOHqR3BaLLSVFRWk',
  'AIzaSyA6c8RdNn3eXYXn-r2v7Nh5KySe-VP46eA',
  'AIzaSyAbC_5rjWokQilu4rqEpmFqgUE25mTI9UE',
  'AIzaSyBjNDhh29GUAQKNZ2ZxrVoiCdHN9BTt1GQ',
];

// Category to query mapping
const categoryQueries = {
  beranda: 'trending indonesia',
  musik: 'music',
  karaoke: 'karaoke',
  berita: 'news',
  live: 'live',
  film: 'movie',
  kuliner: 'cooking',
  komedi: 'comedy',
  horror: 'horror',
  travelling: 'travel',
  hobby: 'hobby',
};

// API Management
let currentApiKeyIndex = 0;
let apiUsage = {};
let lastResetDate = new Date().toDateString();

// Initialize API usage tracking
function initializeApiUsage() {
  const today = new Date().toDateString();

  // Check if we need to reset (new day)
  if (today !== lastResetDate) {
    apiUsage = {};
    lastResetDate = today;
    saveApiUsage();
  }

  // Load saved usage from localStorage
  const savedUsage = localStorage.getItem('myvideotube_api_usage');
  if (savedUsage) {
    const parsedUsage = JSON.parse(savedUsage);
    const savedDate = parsedUsage.date;

    // Only use saved data if it's from today
    if (savedDate === today) {
      apiUsage = parsedUsage.usage || {};
    }
  }

  // Initialize usage for each API key if not exists
  API_KEYS.forEach((key) => {
    if (!apiUsage[key]) {
      apiUsage[key] = 0;
    }
  });
}

// Save API usage to localStorage
function saveApiUsage() {
  const data = {
    date: new Date().toDateString(),
    usage: apiUsage,
  };
  localStorage.setItem('myvideotube_api_usage', JSON.stringify(data));
}

// Get current API key
function getCurrentApiKey() {
  return API_KEYS[currentApiKeyIndex];
}

// Switch to next API key
function switchToNextApiKey() {
  currentApiKeyIndex = (currentApiKeyIndex + 1) % API_KEYS.length;
  console.log(`Switched to API Key ${currentApiKeyIndex + 1}`);
}

// Increment usage for current API key
function incrementApiUsage() {
  const currentKey = getCurrentApiKey();
  apiUsage[currentKey] = (apiUsage[currentKey] || 0) + 1;
  saveApiUsage();
}

// Check if current API key is likely exhausted
function isApiKeyExhausted() {
  const currentKey = getCurrentApiKey();
  return apiUsage[currentKey] > 90; // Assume exhaustion after 90 requests
}

// Search videos by category or search query
async function searchVideos(category, searchQuery = '') {
  const videoGrid = document.getElementById('videoGrid');
  videoGrid.innerHTML = '<div class="loading">Memuat video...</div>';

  let query = '';
  if (searchQuery) {
    // If there's a search query, use it directly
    query = searchQuery;
  } else {
    // Otherwise, use the category-specific query
    query = categoryQueries[category] || category;
  }

  const maxResults = 12;
  let attempts = 0;
  const maxAttempts = API_KEYS.length;

  while (attempts < maxAttempts) {
    try {
      const apiKey = getCurrentApiKey();
      const url = `https://www.googleapis.com/youtube/v3/search?key=${apiKey}&type=video&part=snippet&maxResults=${maxResults}&q=${encodeURIComponent(
        query
      )}`;

      const response = await fetch(url);

      if (response.status === 403) {
        // Quota exceeded, try next API key
        console.log(
          `API Key ${currentApiKeyIndex + 1} quota exceeded, switching...`
        );
        switchToNextApiKey();
        attempts++;
        continue;
      }

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      incrementApiUsage();

      if (data.items && data.items.length > 0) {
        displayVideos(data.items, category);
        return;
      } else {
        videoGrid.innerHTML =
          '<div class="error">Tidak ada video ditemukan untuk kategori ini.</div>';
        return;
      }
    } catch (error) {
      console.error('Error fetching videos:', error);
      attempts++;

      if (attempts < maxAttempts) {
        switchToNextApiKey();
      } else {
        videoGrid.innerHTML =
          '<div class="error">Gagal memuat video. Silakan coba lagi nanti.</div>';
      }
    }
  }
}

// Search videos with specific category filter
async function searchVideosInCategory(category, searchQuery = '') {
  const videoGrid = document.getElementById('videoGrid');
  videoGrid.innerHTML = '<div class="loading">Memuat video...</div>';

  let query = searchQuery;
  if (category !== 'beranda') {
    // For specific categories, combine search query with category
    const categoryQuery = categoryQueries[category] || category;
    query = `${categoryQuery} ${searchQuery}`;
  }

  const maxResults = 12;
  let attempts = 0;
  const maxAttempts = API_KEYS.length;

  while (attempts < maxAttempts) {
    try {
      const apiKey = getCurrentApiKey();
      const url = `https://www.googleapis.com/youtube/v3/search?key=${apiKey}&type=video&part=snippet&maxResults=${maxResults}&q=${encodeURIComponent(
        query
      )}`;

      const response = await fetch(url);

      if (response.status === 403) {
        // Quota exceeded, try next API key
        console.log(
          `API Key ${currentApiKeyIndex + 1} quota exceeded, switching...`
        );
        switchToNextApiKey();
        attempts++;
        continue;
      }

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      incrementApiUsage();

      if (data.items && data.items.length > 0) {
        displayVideos(data.items, category);
        return;
      } else {
        videoGrid.innerHTML =
          '<div class="error">Tidak ada video ditemukan.</div>';
        return;
      }
    } catch (error) {
      console.error('Error fetching videos:', error);
      attempts++;

      if (attempts < maxAttempts) {
        switchToNextApiKey();
      } else {
        videoGrid.innerHTML =
          '<div class="error">Gagal memuat video. Silakan coba lagi nanti.</div>';
      }
    }
  }
}
