// DOM Elements
const startScreen = document.getElementById('start-screen');
const loginScreen = document.getElementById('login-screen');
const questionScreen = document.getElementById('question-screen');
const birthdayScreen = document.getElementById('birthday-screen');
const startBtn = document.getElementById('start-btn');
const bgVideo = document.getElementById('bg-video');
const playBtn = document.getElementById('play-btn');
const muteBtn = document.getElementById('mute-btn');
const anniversaryInput = document.getElementById('anniversary-input');
const submitDateBtn = document.getElementById('submit-date');
const errorMessage = document.getElementById('error-message');
const errorText = document.getElementById('error-text');
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const messageBtnContainer = document.getElementById('message-btn-container');
const openCardBtn = document.getElementById('open-card-btn');
const birthdayCard = document.getElementById('birthday-card');
const personalMessage = document.getElementById('personal-message');
const birthdayAudio = document.getElementById('birthday-audio');
const videoStatusText = document.getElementById('video-status-text');

// Configuration
const CORRECT_DATE = "011224";
let wrongAttempts = 0;
let isVideoPlaying = false;
let isMuted = false;

// Error messages
const errorMessages = [
    "Really? You forgot our anniversary? 😠",
    "That's not right! Try harder! 😤",
    "Wrong date! I'm starting to get angry... 😒",
    "Seriously? After all we've been through? 😑",
    "One more wrong answer and I'm leaving this page! 😠",
    "Hmm... are you even trying? 🤨",
    "Nope! That's definitely not it. 😒",
    "I'm getting impatient here... 😤",
    "Wrong again! My disappointment is immeasurable. 😔",
    "Last chance! Get it right! 😠"
];

// Personal message
const messageForAli = `My dearest Ali,<br><br>

On this special day, I want you to know how incredibly grateful I am to have you in my life. Even though we're apart today, my heart is with you celebrating every moment.<br><br>

You bring so much joy, laughter, and love into my world. Your smile lights up my darkest days, and your love gives me strength. I'm so proud of the person you are and all that you've accomplished.<br><br>

Though I can't be there in person, I hope this website shows you just how much you mean to me. You deserve the world and more on your birthday.<br><br>

May this year bring you endless happiness, success in all your endeavors, and dreams that come true. I can't wait to celebrate with you in person soon!<br><br>

Happy Birthday, my love!`;

// Initialize
function init() {
    console.log("Initializing birthday website...");
    
    // Set personal message
    personalMessage.innerHTML = messageForAli;
    
    // Setup event listeners
    setupEventListeners();
    
    // Setup video
    setupVideo();
    
    // Preload audio
    birthdayAudio.load();
    
    console.log("Website initialized. Waiting for user interaction...");
}

function setupEventListeners() {
    // Start button
    startBtn.addEventListener('click', startExperience);
    
    // Video controls
    playBtn.addEventListener('click', toggleVideoPlay);
    muteBtn.addEventListener('click', toggleMute);
    
    // Login
    submitDateBtn.addEventListener('click', checkAnniversary);
    anniversaryInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') checkAnniversary();
    });
    
    // Question screen
    yesBtn.addEventListener('click', showBirthdayScreen);
    noBtn.addEventListener('click', handleNoButton);
    
    // Birthday screen
    openCardBtn.addEventListener('click', openCard);
    
    // Close card
    birthdayCard.addEventListener('click', (e) => {
        if (e.target === birthdayCard) {
            birthdayCard.classList.add('hidden');
        }
    });
    
    // Video events
    bgVideo.addEventListener('play', () => {
        isVideoPlaying = true;
        playBtn.innerHTML = '<i class="fas fa-pause"></i> Pause Video';
        videoStatusText.textContent = "Video playing";
    });
    
    bgVideo.addEventListener('pause', () => {
        isVideoPlaying = false;
        playBtn.innerHTML = '<i class="fas fa-play"></i> Play Video';
        videoStatusText.textContent = "Video paused";
    });
    
    bgVideo.addEventListener('ended', () => {
        bgVideo.currentTime = 0;
        bgVideo.play();
    });
    
    // Ensure audio plays when user interacts anywhere
    document.addEventListener('click', enableAudioGlobally);
    document.addEventListener('keydown', enableAudioGlobally);
}

function setupVideo() {
    // Set video properties
    bgVideo.loop = true;
    bgVideo.preload = "auto";
    bgVideo.muted = false; // Start unmuted
    bgVideo.volume = 1.0; // Full volume
    
    // Update status
    videoStatusText.textContent = "Video ready - click Play";
    
    console.log("Video setup complete");
}

function startExperience() {
    console.log("Starting experience...");
    
    // Switch to login screen
    switchScreen(loginScreen);
    
    // Try to autoplay video with sound
    setTimeout(() => {
        playVideoWithSound();
    }, 500);
}

function playVideoWithSound() {
    console.log("Attempting to play video with sound...");
    
    const playPromise = bgVideo.play();
    
    if (playPromise !== undefined) {
        playPromise.then(() => {
            console.log("Video playing successfully");
            videoStatusText.textContent = "Video playing";
            isVideoPlaying = true;
            playBtn.innerHTML = '<i class="fas fa-pause"></i> Pause Video';
        }).catch(error => {
            console.log("Autoplay failed:", error);
            videoStatusText.textContent = "Click Play to start video";
            playBtn.style.display = 'flex';
        });
    }
}

function toggleVideoPlay() {
    if (isVideoPlaying) {
        bgVideo.pause();
    } else {
        bgVideo.play().catch(error => {
            console.log("Play failed:", error);
            // If play fails, try with muted
            bgVideo.muted = true;
            bgVideo.play().then(() => {
                bgVideo.muted = false;
            });
        });
    }
}

function toggleMute() {
    isMuted = !isMuted;
    bgVideo.muted = isMuted;
    
    if (isMuted) {
        muteBtn.innerHTML = '<i class="fas fa-volume-mute"></i> Sound Off';
        muteBtn.classList.add('muted');
        videoStatusText.textContent = "Sound muted";
    } else {
        muteBtn.innerHTML = '<i class="fas fa-volume-up"></i> Sound On';
        muteBtn.classList.remove('muted');
        videoStatusText.textContent = "Sound on";
    }
}

function enableAudioGlobally() {
    // This helps with browser autoplay policies
    if (bgVideo.paused) {
        bgVideo.play().catch(e => console.log("Background play attempt failed:", e));
    }
    
    // Remove listeners after first interaction
    document.removeEventListener('click', enableAudioGlobally);
    document.removeEventListener('keydown', enableAudioGlobally);
}

function checkAnniversary() {
    const input = anniversaryInput.value.trim();
    
    if (input === CORRECT_DATE) {
        // Correct date
        errorMessage.classList.add('hidden');
        
        // Fade out video audio
        fadeAudio(bgVideo, 0, 1000, () => {
            bgVideo.pause();
            switchScreen(questionScreen);
        });
    } else {
        // Wrong date
        wrongAttempts++;
        const errorIndex = Math.min(wrongAttempts - 1, errorMessages.length - 1);
        errorText.textContent = errorMessages[errorIndex];
        errorMessage.classList.remove('hidden');
        
        // Shake animation
        errorMessage.style.animation = 'none';
        setTimeout(() => {
            errorMessage.style.animation = 'shake 0.5s ease';
        }, 10);
        
        // Clear input
        anniversaryInput.value = '';
        anniversaryInput.focus();
        
        // Make video pulse as warning
        bgVideo.style.transform = 'scale(1.03)';
        setTimeout(() => {
            bgVideo.style.transform = 'scale(1.01)';
        }, 300);
    }
}

function fadeAudio(element, targetVolume, duration, callback) {
    const startVolume = element.volume;
    const startTime = performance.now();
    
    function animate(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        element.volume = startVolume + (targetVolume - startVolume) * progress;
        
        if (progress < 1) {
            requestAnimationFrame(animate);
        } else if (callback) {
            callback();
        }
    }
    
    requestAnimationFrame(animate);
}

function switchScreen(newScreen) {
    // Fade out current screen
    document.querySelectorAll('.screen.active').forEach(screen => {
        screen.classList.remove('active');
        setTimeout(() => {
            screen.style.display = 'none';
        }, 800);
    });
    
    // Fade in new screen
    setTimeout(() => {
        newScreen.style.display = 'block';
        setTimeout(() => {
            newScreen.classList.add('active');
        }, 50);
    }, 800);
}

function handleNoButton() {
    const button = noBtn;
    const screen = questionScreen;
    const screenRect = screen.getBoundingClientRect();
    
    // Random position
    const randomX = Math.random() * (screenRect.width - button.offsetWidth);
    const randomY = Math.random() * (screenRect.height - button.offsetHeight);
    
    // Move button
    button.style.position = 'absolute';
    button.style.left = `${randomX}px`;
    button.style.top = `${randomY}px`;
    
    // Change text
    const noTexts = [
        "Are you sure?",
        "Really?",
        "Think again!",
        "You'll regret this!",
        "Last chance!",
        "Okay, I'm sad now",
        "You're breaking my heart",
        "Fine, be that way",
        "I'll ask again...",
        "Please choose YES!"
    ];
    
    const randomText = noTexts[Math.floor(Math.random() * noTexts.length)];
    button.innerHTML = `<i class="fas fa-times"></i> ${randomText}`;
    
    // Make smaller
    const currentSize = parseFloat(window.getComputedStyle(button).fontSize);
    button.style.fontSize = `${currentSize * 0.9}px`;
}

function showBirthdayScreen() {
    switchScreen(birthdayScreen);
    
    // Animate cake
    const cake = document.querySelector('.cake');
    cake.style.animation = 'cakeDrop 1.5s ease-out 0.2s both';
    
    // Play birthday music with fade in
    setTimeout(() => {
        birthdayAudio.currentTime = 0;
        birthdayAudio.volume = 0;
        
        birthdayAudio.play().then(() => {
            console.log("Birthday audio playing");
            
            // Fade in
            fadeAudio(birthdayAudio, 1, 2000, () => {
                console.log("Birthday audio faded in");
            });
            
            // Show message button when music ends
            birthdayAudio.addEventListener('ended', () => {
                messageBtnContainer.classList.remove('hidden');
                birthdayAudio.removeEventListener('ended', arguments.callee);
            }, { once: true });
            
        }).catch(error => {
            console.log("Birthday audio failed:", error);
            // Show button anyway after delay
            setTimeout(() => {
                messageBtnContainer.classList.remove('hidden');
            }, 5000);
        });
    }, 1500);
}

function openCard() {
    birthdayCard.classList.remove('hidden');
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Bypass login
    if (e.ctrlKey && e.key === 'b') {
        anniversaryInput.value = CORRECT_DATE;
        checkAnniversary();
    }
    
    // Space to play/pause video
    if (e.code === 'Space' && loginScreen.classList.contains('active')) {
        e.preventDefault();
        toggleVideoPlay();
    }
    
    // M to mute
    if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        toggleMute();
    }
});

// Handle page visibility
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Page is hidden
        if (isVideoPlaying) {
            bgVideo.pause();
        }
        birthdayAudio.pause();
    } else {
        // Page is visible again
        if (loginScreen.classList.contains('active') && !isVideoPlaying) {
            bgVideo.play().catch(e => console.log("Resume failed:", e));
        }
        if (birthdayScreen.classList.contains('active') && !birthdayAudio.ended) {
            birthdayAudio.play().catch(e => console.log("Audio resume failed:", e));
        }
    }
});

// Initialize when ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}