// Load HTML components
function loadComponents() {
  // Load header
  fetch('src/components/header.html')
    .then((response) => response.text())
    .then((data) => {
      document.getElementById('header-container').innerHTML = data;
    })
    .catch((error) => console.error('Error loading header:', error));

  // Load navigation
  fetch('src/components/nav.html')
    .then((response) => response.text())
    .then((data) => {
      document.getElementById('nav-container').innerHTML = data;
    })
    .catch((error) => console.error('Error loading navigation:', error));

  // Load video player
  fetch('src/components/video-player.html')
    .then((response) => response.text())
    .then((data) => {
      document.getElementById('video-player-container').innerHTML = data;
    })
    .catch((error) => console.error('Error loading video player:', error));

  // Load profile modal
  fetch('src/components/profile-modal.html')
    .then((response) => response.text())
    .then((data) => {
      document.getElementById('profile-modal-container').innerHTML = data;
    })
    .catch((error) => console.error('Error loading profile modal:', error));
}

// Display videos in the grid
function displayVideos(videos, category) {
  const videoGrid = document.getElementById('videoGrid');
  videoGrid.innerHTML = '';

  videos.forEach((video, index) => {
    const videoCard = document.createElement('div');
    videoCard.className = 'video-card';

    const thumbnailUrl = video.snippet.thumbnails.medium
      ? video.snippet.thumbnails.medium.url
      : video.snippet.thumbnails.default.url;
    const title = video.snippet.title;
    const channel = video.snippet.channelTitle;
    const publishedAt = new Date(video.snippet.publishedAt);
    const now = new Date();
    const diffTime = Math.abs(now - publishedAt);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    let timeAgo;
    if (diffDays === 1) {
      timeAgo = '1 hari lalu';
    } else if (diffDays < 7) {
      timeAgo = `${diffDays} hari lalu`;
    } else if (diffDays < 30) {
      timeAgo = `${Math.floor(diffDays / 7)} minggu lalu`;
    } else {
      timeAgo = `${Math.floor(diffDays / 30)} bulan lalu`;
    }

    videoCard.innerHTML = `
          <div class="thumbnail">
              <img src="${thumbnailUrl}" alt="${title}" loading="lazy">
              <div class="video-duration">--:--</div>
          </div>
          <div class="video-info">
              <div class="video-title">${title}</div>
              <div class="channel-name">${channel}</div>
              <div class="video-meta">
                  <span>${timeAgo}</span>
              </div>
          </div>
      `;

    videoCard.addEventListener('click', () => {
      playVideo(video.id.videoId, video, category, videos, index);
    });

    videoGrid.appendChild(videoCard);
  });
}

// Update profile modal with API key status
function updateProfileModal() {
  const apiStatus = document.getElementById('apiStatus');
  const currentApiKeyElement = document.getElementById('currentApiKey');
  const usageCountElement = document.getElementById('usageCount');
  const nextResetElement = document.getElementById('nextReset');

  // Update API key status
  apiStatus.innerHTML = '';
  API_KEYS.forEach((key, index) => {
    const usage = apiUsage[key] || 0;
    const isActive = index === currentApiKeyIndex;
    const statusClass = isActive ? 'active' : 'inactive';
    const statusText = isActive ? 'AKTIF' : 'TIDAK AKTIF';

    const keyItem = document.createElement('div');
    keyItem.className = 'api-key-item';
    keyItem.innerHTML = `
          <div>API Key ${index + 1}</div>
          <div class="api-key-status ${statusClass}">${statusText} (${usage} permintaan)</div>
      `;
    apiStatus.appendChild(keyItem);
  });

  // Update current API key and usage
  currentApiKeyElement.textContent = `API Key ${currentApiKeyIndex + 1}`;
  usageCountElement.textContent = apiUsage[getCurrentApiKey()] || 0;

  // Calculate next reset time
  const now = new Date();
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(0, 0, 0, 0);

  const timeUntilReset = tomorrow - now;
  const hours = Math.floor(timeUntilReset / (1000 * 60 * 60));
  const minutes = Math.floor((timeUntilReset % (1000 * 60 * 60)) / (1000 * 60));

  nextResetElement.textContent = `${hours.toString().padStart(2, '0')}:${minutes
    .toString()
    .padStart(2, '0')}`;
}
