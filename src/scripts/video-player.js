// Video Player Management
let currentVideoId = null;
let currentCategory = null;
let currentVideoIndex = 0;
let player = null;
let autoplayEnabled = true;
let currentVideoList = [];

// Initialize YouTube IFrame API
function loadYouTubeAPI() {
  const tag = document.createElement('script');
  tag.src = 'https://www.youtube.com/iframe_api';
  const firstScriptTag = document.getElementsByTagName('script')[0];
  firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
}

// Called when YouTube API is ready
function onYouTubeIframeAPIReady() {
  // Player will be created when a video is played
}

// Create YouTube player
function createPlayer(videoId) {
  player = new YT.Player('videoPlayer', {
    height: '100%',
    width: '100%',
    videoId: videoId,
    playerVars: {
      autoplay: 1,
      controls: 1,
      rel: 0,
      modestbranding: 1,
    },
    events: {
      onReady: onPlayerReady,
      onStateChange: onPlayerStateChange,
      onError: onPlayerError,
    },
  });
}

// Called when player is ready
function onPlayerReady(event) {
  console.log('Player ready');
}

// Called when player state changes
function onPlayerStateChange(event) {
  // When video ends
  if (event.data === YT.PlayerState.ENDED) {
    if (autoplayEnabled) {
      playNextVideo();
    }
  }
}

// Called when player encounters an error
function onPlayerError(event) {
  console.error('Player error:', event.data);
}

// Play a video
function playVideo(videoId, videoData, category, videoList, index) {
  currentVideoId = videoId;
  currentCategory = category;
  currentVideoIndex = index;
  currentVideoList = videoList;

  // Show video player container
  document.getElementById('videoPlayerContainer').style.display = 'block';

  // Scroll to video player
  document
    .getElementById('videoPlayerContainer')
    .scrollIntoView({ behavior: 'smooth' });

  // Update video info
  updateVideoInfo(videoData);

  // Create or update player
  if (player) {
    player.loadVideoById(videoId);
  } else {
    createPlayer(videoId);
  }

  // Update up next list
  updateUpNextList();
}

// Update video information
function updateVideoInfo(videoData) {
  document.getElementById('videoPlayerTitle').textContent =
    videoData.snippet.title;
  document.getElementById('videoPlayerChannel').textContent =
    videoData.snippet.channelTitle;
  document.getElementById('videoPlayerDescription').textContent =
    videoData.snippet.description;
}

// Play next video in the list
function playNextVideo() {
  if (currentVideoList.length > 0) {
    currentVideoIndex = (currentVideoIndex + 1) % currentVideoList.length;
    const nextVideo = currentVideoList[currentVideoIndex];
    playVideo(
      nextVideo.id.videoId,
      nextVideo,
      currentCategory,
      currentVideoList,
      currentVideoIndex
    );
  }
}

// Update up next list
function updateUpNextList() {
  const upNextList = document.getElementById('upNextList');
  upNextList.innerHTML = '';

  // Show next 5 videos
  for (let i = 1; i <= 5 && i < currentVideoList.length; i++) {
    const nextIndex = (currentVideoIndex + i) % currentVideoList.length;
    const video = currentVideoList[nextIndex];

    const upNextItem = document.createElement('div');
    upNextItem.className = 'up-next-item';
    upNextItem.addEventListener('click', () => {
      playVideo(
        video.id.videoId,
        video,
        currentCategory,
        currentVideoList,
        nextIndex
      );
    });

    const thumbnailUrl = video.snippet.thumbnails.medium
      ? video.snippet.thumbnails.medium.url
      : video.snippet.thumbnails.default.url;

    upNextItem.innerHTML = `
            <div class="up-next-thumbnail">
                <img src="${thumbnailUrl}" alt="${video.snippet.title}">
            </div>
            <div class="up-next-info">
                <div class="up-next-video-title">${video.snippet.title}</div>
                <div class="up-next-channel">${video.snippet.channelTitle}</div>
            </div>
        `;

    upNextList.appendChild(upNextItem);
  }
}

// Close video player
function closeVideoPlayer() {
  if (player) {
    player.stopVideo();
  }
  document.getElementById('videoPlayerContainer').style.display = 'none';
}

// Initialize video player functionality
function initVideoPlayer() {
  // Load YouTube API
  loadYouTubeAPI();

  // Set up autoplay toggle
  const autoplayToggle = document.getElementById('autoplayToggle');
  if (autoplayToggle) {
    autoplayToggle.addEventListener('change', function () {
      autoplayEnabled = this.checked;
    });
  }

  // Set up action buttons
  const likeBtn = document.getElementById('likeBtn');
  const dislikeBtn = document.getElementById('dislikeBtn');
  const shareBtn = document.getElementById('shareBtn');
  const saveBtn = document.getElementById('saveBtn');

  if (likeBtn) {
    likeBtn.addEventListener('click', () => {
      alert('Video ditambahkan ke video yang disukai!');
    });
  }

  if (dislikeBtn) {
    dislikeBtn.addEventListener('click', () => {
      alert('Preferensi Anda telah dicatat.');
    });
  }

  if (shareBtn) {
    shareBtn.addEventListener('click', () => {
      if (currentVideoId) {
        const videoUrl = `https://www.youtube.com/watch?v=${currentVideoId}`;
        navigator.clipboard.writeText(videoUrl).then(() => {
          alert('Tautan video telah disalin ke clipboard!');
        });
      }
    });
  }

  if (saveBtn) {
    saveBtn.addEventListener('click', () => {
      alert('Video telah disimpan ke daftar putar!');
    });
  }
}
