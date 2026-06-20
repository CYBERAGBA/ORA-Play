// =======================
// ORA RENDERER.JS
// =======================
// ajout de l'API exposée par le preload.js
const { api } = window;
// ÉLÉMENTS DOM
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

// MUSIQUE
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

// VIDÉO
const videoPlayer = document.getElementById('video-player');
const videoPlaylist = document.getElementById('video-playlist');
const videoInput = document.getElementById('video-input');
const addVideoBtn = document.getElementById('add-video-btn');
const clearVideoBtn = document.getElementById('clear-video-btn');

const videoPlayBtn = document.getElementById('video-play');
const videoPrevBtn = document.getElementById('video-prev');
const videoNextBtn = document.getElementById('video-next');

const videoProgress = document.getElementById('video-progress');
const videoVolume = document.getElementById('video-volume');

const videoTime = document.getElementById('video-time');
const videoVolumeDisplay = document.getElementById('video-volume-display');

const videoShuffleBtn = document.getElementById('video-shuffle');
const videoRepeatBtn = document.getElementById('video-repeat');

// =======================
// ÉTAT GLOBAL
// =======================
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

// =======================
// UTILS
// =======================
function formatTime(sec) {
    if (isNaN(sec)) return "00:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function getFileName(file) {
    return file.name.substring(0, file.name.lastIndexOf('.')) || file.name;
}

// =======================
// SWITCH TABS
// =======================
tabBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {

        const tab = e.target.dataset.tab;

        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));

        e.target.classList.add('active');
        document.getElementById(tab).classList.add('active');
    });
});

// =======================
// MUSIC
// =======================
function renderMusic() {
    musicPlaylist.innerHTML = "";

    state.music.playlist.forEach((file, i) => {
        const li = document.createElement('li');
        li.textContent = getFileName(file);

        if (i === state.music.current) li.classList.add('active');

        li.onclick = () => playMusic(i);

        musicPlaylist.appendChild(li);
    });
}

function playMusic(i) {
    if (!state.music.playlist[i]) return;

    state.music.current = i;

    const file = state.music.playlist[i];
    const url = file.path || URL.createObjectURL(file);
    audioPlayer.src = url;

    audioPlayer.play();
    state.music.isPlaying = true;

    songTitle.textContent = getFileName(state.music.playlist[i]);
    window.api.updateTitle(getFileName(file));

    renderMusic();
    // Mise à jour du titre dans le mini-player
    window.api.updateTitle(getFileName(state.music.playlist[i]));
}

function nextMusic() {
    if (state.music.playlist.length === 0) return;

    let i;

    if (state.music.shuffle) {
        i = Math.floor(Math.random() * state.music.playlist.length);
    } else {
        i = state.music.current + 1;
        if (i >= state.music.playlist.length) i = 0;
    }

    playMusic(i);
}

musicPlayBtn.onclick = () => {
    if (state.music.current === -1) playMusic(0);
    else audioPlayer.paused ? audioPlayer.play() : audioPlayer.pause();

    state.music.isPlaying = !audioPlayer.paused;
};

musicNextBtn.onclick = nextMusic;

musicPrevBtn.onclick = () => {
    let i = state.music.current - 1;
    if (i < 0) i = state.music.playlist.length - 1;
    playMusic(i);
};

musicShuffleBtn.onclick = () => {
    state.music.shuffle = !state.music.shuffle;
    musicShuffleBtn.classList.toggle("active", state.music.shuffle);
};

musicRepeatBtn.onclick = () => {
    state.music.repeat = !state.music.repeat;
    audioPlayer.loop = state.music.repeat;
    musicRepeatBtn.classList.toggle("active", state.music.repeat);
};

audioPlayer.onended = () => {
    if (!state.music.repeat) nextMusic();
};

// =======================
// VIDEO
// =======================
function renderVideo() {
    videoPlaylist.innerHTML = "";

    state.video.playlist.forEach((file, i) => {
        const li = document.createElement('li');
        li.textContent = getFileName(file);

        if (i === state.video.current) li.classList.add('active');

        li.onclick = () => playVideo(i);

        videoPlaylist.appendChild(li);
    });
}

function playVideo(i) {
    if (!state.video.playlist[i]) return;

    state.video.current = i;

    const file = state.video.playlist[i];
    const url = file.path || URL.createObjectURL(file);
    videoPlayer.src = url;

    videoPlayer.play();
    state.video.isPlaying = true;

    renderVideo();
}

function nextVideo() {
    if (state.video.playlist.length === 0) return;

    let i;

    if (state.video.shuffle) {
        i = Math.floor(Math.random() * state.video.playlist.length);
    } else {
        i = state.video.current + 1;
        if (i >= state.video.playlist.length) i = 0;
    }

    playVideo(i);
}

videoPlayBtn.onclick = () => {
    if (state.video.current === -1) playVideo(0);
    else videoPlayer.paused ? videoPlayer.play() : videoPlayer.pause();

    state.video.isPlaying = !videoPlayer.paused;
};

videoNextBtn.onclick = nextVideo;

videoPrevBtn.onclick = () => {
    let i = state.video.current - 1;
    if (i < 0) i = state.video.playlist.length - 1;
    playVideo(i);
};

videoShuffleBtn.onclick = () => {
    state.video.shuffle = !state.video.shuffle;
    videoShuffleBtn.classList.toggle("active", state.video.shuffle);
};

videoRepeatBtn.onclick = () => {
    state.video.repeat = !state.video.repeat;
    videoPlayer.loop = state.video.repeat;
    videoRepeatBtn.classList.toggle("active", state.video.repeat);
};

videoPlayer.onended = () => {
    if (!state.video.repeat) nextVideo();
};

// =======================
// CONTROLES CLAVIER
// =======================
document.addEventListener("keydown", (e) => {

    if (e.target.tagName === "INPUT") return;

    const musicTab = tabContents[0].classList.contains("active");

    switch (e.code) {

        case "Space":
            e.preventDefault();
            musicTab ? musicPlayBtn.click() : videoPlayBtn.click();
            break;

        case "ArrowRight":
            musicTab ? musicNextBtn.click() : videoNextBtn.click();
            break;

        case "ArrowLeft":
            musicTab ? musicPrevBtn.click() : videoPrevBtn.click();
            break;

        case "ArrowUp":
            e.preventDefault();
            if (musicTab) {
                audioPlayer.volume = Math.min(audioPlayer.volume + 0.05, 1);
                musicVolume.value = audioPlayer.volume * 100;
            } else {
                videoPlayer.volume = Math.min(videoPlayer.volume + 0.05, 1);
                videoVolume.value = videoPlayer.volume * 100;
            }
            break;

        case "ArrowDown":
            e.preventDefault();
            if (musicTab) {
                audioPlayer.volume = Math.max(audioPlayer.volume - 0.05, 0);
                musicVolume.value = audioPlayer.volume * 100;
            } else {
                videoPlayer.volume = Math.max(videoPlayer.volume - 0.05, 0);
                videoVolume.value = videoPlayer.volume * 100;
            }
            break;
    }
});


// =======================
// DRAG & DROP GLOBAL
// =======================

document.addEventListener('drop', (e) => {
    e.preventDefault();

    const files = Array.from(e.dataTransfer.files);

    files.forEach(file => {

        const fileData = {
            path: file.path,
            name: file.name,
            type: file.type
        };

        if (file.type.startsWith('audio/')) {
            state.music.playlist.push(fileData);
        }

        else if (file.type.startsWith('video/')) {
            state.video.playlist.push(fileData);
        }
    });

    renderMusic();
    renderVideo();

    savePlaylists();

    if (state.music.current === -1 && state.music.playlist.length > 0) {
        playMusic(0);
    }

    if (state.video.current === -1 && state.video.playlist.length > 0) {
        playVideo(0);
    }
});

// =======================
// SAUVEGARDE PLAYLISTS
// =======================
function savePlaylists() {

    localStorage.setItem(
        "ora_music",
        JSON.stringify(state.music.playlist)
    );

    localStorage.setItem(
        "ora_video",
        JSON.stringify(state.video.playlist)
    );
}

// =======================
// RESTAURATION AU LANCEMENT
// =======================
window.addEventListener('DOMContentLoaded', () => {

    const music = localStorage.getItem("ora_music");
    const video = localStorage.getItem("ora_video");

    if (music) {
        state.music.playlist = JSON.parse(music);
        renderMusic();
    }

    if (video) {
        state.video.playlist = JSON.parse(video);
        renderVideo();
    }
});

// Play/Pause depuis le mini-player
window.api.onMiniPlayPause(() => {
    toggleMusicPlayPause();
});
// Next depuis le mini-player
window.api.onMiniNext(() => {
    musicNextBtn.click();
});

// Prev depuis le mini-player
window.api.onMiniPrev(() => {
    musicPrevBtn.click();
});


// ........
document.getElementById('mini-btn').onclick = () => {
    window.api.toggleMini();
};