// ORA - Lecteur Multimédia
// État global
const state = {
    music: {
        current: -1,
        playlist: [],
        isPlaying: false,
        shuffle: false,
        repeat: false
    },
    video: {
        current: -1,
        playlist: [],
        isPlaying: false,
        shuffle: false,
        repeat: false
    }
};

// ========== ÉLÉMENTS DOM ==========
// Onglets
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

// Musique
const audioPlayer = document.getElementById('audio-player');
const musicPlaylist = document.getElementById('music-playlist');
const musicInput = document.getElementById('music-input');
const addMusicBtn = document.getElementById('add-music-btn');
const clearMusicBtn = document.getElementById('clear-music-btn');
const musicPlayBtn = document.getElementById('music-play');
const musicPrevBtn = document.getElementById('music-prev');
const musicNextBtn = document.getElementById('music-next');
const musicProgress = document.getElementById('music-progress');
const musicVolume = document.getElementById('music-volume');
const songTitle = document.getElementById('song-title');
const songDuration = document.getElementById('song-duration');
const volumeDisplay = document.getElementById('volume-display');
const musicShuffleBtn = document.getElementById('music-shuffle');
const musicRepeatBtn = document.getElementById('music-repeat');

// Vidéo
const videoPlayer = document.getElementById('video-player');
const videoPlaylist = document.getElementById('video-playlist');
const videoInput = document.getElementById('video-input');
const addVideoBtn = document.getElementById('add-video-btn');
const clearVideoBtn = document.getElementById('clear-video-btn');
const videoPlayBtn = document.getElementById('video-play');
const videoPrevBtn = document.getElementById('video-prev');
const videoNextBtn = document.getElementById('video-next');
const videoFullscreenBtn = document.getElementById('video-fullscreen');
const videoProgress = document.getElementById('video-progress');
const videoVolume = document.getElementById('video-volume');
const videoTime = document.getElementById('video-time');
const videoVolumeDisplay = document.getElementById('video-volume-display');
const videoShuffleBtn = document.getElementById('video-shuffle');
const videoRepeatBtn = document.getElementById('video-repeat');

// ========== GESTION DES ONGLETS ==========
tabBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const tabName = e.target.dataset.tab;

        // Désactiver tous les onglets
        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));

        // Activer l'onglet cliqué
        e.target.classList.add('active');
        document.getElementById(tabName).classList.add('active');
    });
});

// ========== FUNCTIONS UTILITAIRES ==========
function formatTime(seconds) {
    if (isNaN(seconds)) return '00:00';
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function getFileName(file) {
    const name = file.name;
    // Retirer l'extension
    return name.substring(0, name.lastIndexOf('.')) || name;
}

function savePlaylistsToStorage() {
    localStorage.setItem('ora_music_playlist', JSON.stringify(state.music.playlist.map(f => f.name)));
    localStorage.setItem('ora_video_playlist', JSON.stringify(state.video.playlist.map(f => f.name)));
}

// ========== MUSIQUE - GESTION DES FICHIERS ==========
addMusicBtn.addEventListener('click', () => {
    musicInput.click();
});

musicInput.addEventListener('change', (e) => {
    Array.from(e.target.files).forEach(file => {
        if (file.type.startsWith('audio/')) {
            state.music.playlist.push(file);
            renderMusicPlaylist();
            savePlaylistsToStorage();
        }
    });
});

clearMusicBtn.addEventListener('click', () => {
    if (confirm('Effacer toute la playlist ?')) {
        state.music.playlist = [];
        state.music.current = -1;
        audioPlayer.src = '';
        musicPlaylist.innerHTML = '';
        songTitle.textContent = 'Aucune musique';
        songDuration.textContent = '00:00 / 00:00';
        savePlaylistsToStorage();
    }
});

// ========== MUSIQUE - LECTEUR ==========
function formatTitle(title, maxLength = 25) {
    if (!title) return "";
    return title.length > maxLength
        ? title.substring(0, maxLength) + "..."
        : title;
}

function renderMusicPlaylist() {
    musicPlaylist.innerHTML = '';
    state.music.playlist.forEach((file, index) => {
        const li = document.createElement('li');
        li.textContent = getFileName(file);
        li.dataset.index = index;

        if (index === state.music.current) {
            li.classList.add('active');
        }

        li.addEventListener('click', () => {
            state.music.current = index;
            playMusic(index);
            renderMusicPlaylist();
        });

        musicPlaylist.appendChild(li);
    });
}

function playMusic(index) {
    if (index < 0 || index >= state.music.playlist.length) return;

    state.music.current = index;
    const file = state.music.playlist[index];
    const url = URL.createObjectURL(file);

    audioPlayer.src = url;
    audioPlayer.play();
    state.music.isPlaying = true;
    musicPlayBtn.textContent = '⏸';
    const title = getFileName(file);

    const cover = 'logo.png'; // ou future pochette dynamique
    document.querySelector(".player-section").classList.add("playing");
    document.querySelector(".player-display").classList.add("playing");
    animatePlayerChange(title, cover);
    renderMusicPlaylist();
}
function pauseMusic() {
    audioPlayer.pause();
    state.music.isPlaying = false;
    musicPlayBtn.textContent = '▶';

    document.querySelector(".player-section").classList.remove("playing");
    document.querySelector(".player-display").classList.remove("playing");
}

function toggleMusicPlayPause() {
    if (state.music.playlist.length === 0) {
        alert('Ajoutez des musiques à la playlist');
        return;
    }

    if (state.music.current === -1) {
        playMusic(0);
    } else if (state.music.isPlaying) {
        audioPlayer.pause();
        state.music.isPlaying = false;
        musicPlayBtn.textContent = '▶';
    } else {
        audioPlayer.play();
        state.music.isPlaying = true;
        musicPlayBtn.textContent = '⏸';
    }
}
// Shuffle & Repeat
musicShuffleBtn.addEventListener('click', () => {
    state.music.shuffle = !state.music.shuffle;

    musicShuffleBtn.textContent = state.music.shuffle
        ? '🔀 ✓'
        : '🔀';

    musicShuffleBtn.classList.toggle('active', state.music.shuffle);
});
musicRepeatBtn.addEventListener('click', () => {
    state.music.repeat = !state.music.repeat;

    musicRepeatBtn.textContent = state.music.repeat
        ? '🔁 ✓'
        : '🔁';

    musicRepeatBtn.classList.toggle('active', state.music.repeat);
});

// ========== MUSIQUE - CONTRÔLES LECTEUR ==========
musicPlayBtn.addEventListener('click', toggleMusicPlayPause);

musicPrevBtn.addEventListener('click', () => {
    if (state.music.playlist.length === 0) return;
    let newIndex = state.music.current - 1;
    if (newIndex < 0) newIndex = state.music.playlist.length - 1;
    playMusic(newIndex);
});

musicNextBtn.addEventListener('click', () => {

    if (state.music.playlist.length === 0) return;

    let newIndex;

    if (state.music.shuffle) {

        if (state.music.playlist.length === 1) {
            newIndex = 0;
        } else {

            do {
                newIndex = Math.floor(
                    Math.random() * state.music.playlist.length
                );
            } while (newIndex === state.music.current);

        }

    } else {

        newIndex = state.music.current + 1;

        if (newIndex >= state.music.playlist.length) {
            newIndex = 0;
        }

    }

    playMusic(newIndex);

});

musicProgress.addEventListener('input', (e) => {
    const time = (e.target.value / 100) * audioPlayer.duration;
    audioPlayer.currentTime = time;
});

audioPlayer.addEventListener('timeupdate', () => {
    const percentage = (audioPlayer.currentTime / audioPlayer.duration) * 100;
    musicProgress.value = percentage;
    songDuration.textContent = `${formatTime(audioPlayer.currentTime)} / ${formatTime(audioPlayer.duration)}`;
});

audioPlayer.addEventListener('ended', () => {

    // Repeat activé
    if (state.music.repeat) {
        playMusic(state.music.current);
        return;
    }

    // Shuffle activé
    if (state.music.shuffle) {

        let randomIndex;

        if (state.music.playlist.length === 1) {
            randomIndex = 0;
        } else {

            do {
                randomIndex = Math.floor(
                    Math.random() * state.music.playlist.length
                );
            } while (randomIndex === state.music.current);

        }

        playMusic(randomIndex);
        return;
    }

    // Lecture normale
    let newIndex = state.music.current + 1;

    if (newIndex >= state.music.playlist.length) {
        newIndex = 0;
    }

    playMusic(newIndex);

});

musicVolume.addEventListener('input', (e) => {
    audioPlayer.volume = e.target.value / 100;
    volumeDisplay.textContent = e.target.value + '%';
});

// ========== VIDÉO - GESTION DES FICHIERS ==========
addVideoBtn.addEventListener('click', () => {
    videoInput.click();
});

videoInput.addEventListener('change', (e) => {
    Array.from(e.target.files).forEach(file => {
        if (file.type.startsWith('video/')) {
            state.video.playlist.push(file);
            renderVideoPlaylist();
            savePlaylistsToStorage();
        }
    });
});

clearVideoBtn.addEventListener('click', () => {
    if (confirm('Effacer toute la playlist vidéo ?')) {
        state.video.playlist = [];
        state.video.current = -1;
        videoPlayer.src = '';
        videoPlaylist.innerHTML = '';
        videoTime.textContent = '00:00 / 00:00';
        savePlaylistsToStorage();
    }
});

function renderVideoPlaylist() {
    videoPlaylist.innerHTML = '';
    state.video.playlist.forEach((file, index) => {
        const li = document.createElement('li');
        li.textContent = getFileName(file);
        li.dataset.index = index;

        if (index === state.video.current) {
            li.classList.add('active');
        }

        li.addEventListener('click', () => {
            state.video.current = index;
            playVideo(index);
            renderVideoPlaylist();
        });

        videoPlaylist.appendChild(li);
    });
}

function playVideo(index) {
    if (index < 0 || index >= state.video.playlist.length) return;

    state.video.current = index;
    const file = state.video.playlist[index];
    const url = URL.createObjectURL(file);

    videoPlayer.src = url;
    videoPlayer.play();
    state.video.isPlaying = true;
    videoPlayBtn.textContent = '⏸ Pause';
    renderVideoPlaylist();
}

function toggleVideoPlayPause() {
    if (state.video.playlist.length === 0) {
        alert('Ajoutez des vidéos à la playlist');
        return;
    }

    if (state.video.current === -1) {
        playVideo(0);
    } else if (state.video.isPlaying) {
        videoPlayer.pause();
        state.video.isPlaying = false;
        videoPlayBtn.textContent = '▶ Lire';
    } else {
        videoPlayer.play();
        state.video.isPlaying = true;
        videoPlayBtn.textContent = '⏸ Pause';
    }
}


// Shuffle & Repeat
videoShuffleBtn.addEventListener('click', () => {
    state.video.shuffle = !state.video.shuffle;

    videoShuffleBtn.textContent = state.video.shuffle
        ? '🔀 ✓'
        : '🔀';

    videoShuffleBtn.classList.toggle('active', state.video.shuffle);
});
videoRepeatBtn.addEventListener('click', () => {
    state.video.repeat = !state.video.repeat;

    videoRepeatBtn.textContent = state.video.repeat
        ? '🔁 ✓'
        : '🔁';

    videoRepeatBtn.classList.toggle('active', state.video.repeat);
});

// ========== VIDÉO - CONTRÔLES LECTEUR ==========
videoPlayBtn.addEventListener('click', toggleVideoPlayPause);

videoPrevBtn.addEventListener('click', () => {
    if (state.video.playlist.length === 0) return;
    let newIndex = state.video.current - 1;
    if (newIndex < 0) newIndex = state.video.playlist.length - 1;
    playVideo(newIndex);
});

videoNextBtn.addEventListener('click', () => {

    if (state.video.playlist.length === 0) return;

    let newIndex;

    if (state.video.shuffle) {

        if (state.video.playlist.length === 1) {
            newIndex = 0;
        } else {

            do {
                newIndex = Math.floor(
                    Math.random() * state.video.playlist.length
                );
            } while (newIndex === state.video.current);

        }

    } else {

        newIndex = state.video.current + 1;

        if (newIndex >= state.video.playlist.length) {
            newIndex = 0;
        }

    }

    playVideo(newIndex);

});

videoProgress.addEventListener('input', (e) => {
    const time = (e.target.value / 100) * videoPlayer.duration;
    videoPlayer.currentTime = time;
});
videoPlayer.addEventListener('ended', () => {

    // Repeat activé
    if (state.video.repeat) {
        playVideo(state.video.current);
        return;
    }

    // Shuffle activé
    if (state.video.shuffle) {

        let randomIndex;

        if (state.video.playlist.length === 1) {
            randomIndex = 0;
        } else {

            do {
                randomIndex = Math.floor(
                    Math.random() * state.video.playlist.length
                );
            } while (randomIndex === state.video.current);

        }

        playVideo(randomIndex);
        return;
    }

    // Lecture normale
    let newIndex = state.video.current + 1;

    if (newIndex >= state.video.playlist.length) {
        newIndex = 0;
    }

    playVideo(newIndex);

});

videoPlayer.addEventListener('timeupdate', () => {
    const percentage = (videoPlayer.currentTime / videoPlayer.duration) * 100;
    videoProgress.value = percentage;
    videoTime.textContent = `${formatTime(videoPlayer.currentTime)} / ${formatTime(videoPlayer.duration)}`;
});


videoVolume.addEventListener('input', (e) => {
    videoPlayer.volume = e.target.value / 100;
    videoVolumeDisplay.textContent = e.target.value + '%';
});

videoFullscreenBtn.addEventListener('click', () => {
    if (videoPlayer.requestFullscreen) {
        videoPlayer.requestFullscreen();
    } else if (videoPlayer.webkitRequestFullscreen) {
        videoPlayer.webkitRequestFullscreen();
    }
});

// ========== INITIALISATION ==========
document.addEventListener('DOMContentLoaded', () => {
    // Initialiser les volumes
    audioPlayer.volume = 1;
    videoPlayer.volume = 1;

    // Charger les playlists depuis le localStorage (optionnel pour v1)
    console.log('ORA Lecteur Multimédia chargé ✓');
});

// ========== MENU APPLICATION ==========
window.addEventListener('resize', updateCompactMode);
document.addEventListener('DOMContentLoaded', updateCompactMode);

// Menu Electron
function updateCompactMode() {

    const width = window.innerWidth;

    document.body.classList.remove(
        'compact',
        'ultra-compact'
    );

    if (width < 600) {
        document.body.classList.add('compact');
    }

    if (width < 450) {
        document.body.classList.add('ultra-compact');
    }
}
//....
function animateSongTitle(newTitle) {
    songTitle.classList.add('fade-out');

    setTimeout(() => {
        songTitle.textContent = formatTitle(newTitle, 25);
        songTitle.title = newTitle;

        songTitle.classList.remove('fade-out');
        songTitle.classList.add('fade-in');

        setTimeout(() => {
            songTitle.classList.remove('fade-in');
        }, 250);
    }, 250);
}

function animatePlayerChange(newTitle, newCover) {
    const titleEl = songTitle;
    const coverEl = document.getElementById('album-cover');

    // SORTIE
    titleEl.classList.add('fade-out');
    coverEl.classList.add('fade-out');

    setTimeout(() => {
        // changement contenu
        titleEl.textContent = formatTitle(newTitle, 25);
        titleEl.title = newTitle;

        coverEl.src = newCover;

        // ENTRÉE
        titleEl.classList.remove('fade-out');
        coverEl.classList.remove('fade-out');

        titleEl.classList.add('fade-in');
        coverEl.classList.add('fade-in');

        setTimeout(() => {
            titleEl.classList.remove('fade-in');
            coverEl.classList.remove('fade-in');
        }, 300);

    }, 300);
}

document.querySelector('.player-section').classList.remove('pulse');
void document.querySelector('.player-section').offsetWidth;
document.querySelector('.player-section').classList.add('pulse');

const dropZone = document.getElementById("drop-zone");

// Afficher zone quand on drag
window.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropZone.classList.add("active");
});

// Cacher si on sort
window.addEventListener("dragleave", () => {
    dropZone.classList.remove("active");
});

// Drop fichiers
window.addEventListener("drop", (e) => {
    e.preventDefault();
    dropZone.classList.remove("active");

    const files = Array.from(e.dataTransfer.files);

    handleDroppedFiles(files);
});


function handleDroppedFiles(files) {
    const audioTypes = ["audio", "video"];

    const validFiles = files.filter(file =>
        audioTypes.some(type => file.type.startsWith(type))
    );

    if (validFiles.length === 0) return;

    // Ajouter à ta playlist existante
    state.music.playlist.push(...validFiles);

    // Lecture automatique du premier nouveau fichier
    playMusic(state.music.playlist.length - validFiles.length);
}
