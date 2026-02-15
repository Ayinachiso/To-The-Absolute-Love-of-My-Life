document.addEventListener('DOMContentLoaded', () => {
    // 0. Preloader Removal
    window.addEventListener('load', () => {
        const preloader = document.getElementById('loading-screen');
        const app = document.getElementById('app');
        setTimeout(() => {
            preloader.style.opacity = '0';
            app.classList.remove('hidden-init');
            setTimeout(() => preloader.remove(), 1000);
        }, 500);
    });

    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');
    const heroSection = document.getElementById('hero');
    const mainContent = document.getElementById('main-content');
    const typedTextElement = document.getElementById('typed-text');
    const balloonContainer = document.getElementById('balloon-container');
    const polaroidPile = document.getElementById('polaroid-pile');

    const message = [
    "To the woman who made me,\nHappy Valentine’s Day mummy 💖",

    "Most times, I really wonder what I ever did right to deserve you, and I have come to the conclusion that there isn’t anything worthy enough to have the privilege of being called your baby.\nYou have loved me so so much and sacrificed even more for me.\nDay in and day out, you always want me to be happy… and I love you.",

    "When I say I have the best mum ever, it sounds generic… but I truly believe I have the best mum in the entire universe, because it simply cannot get better than this.\nWhen I say this to my friends, nobody understands.\nThey can never understand how my mum can be my best friend, my gist partner, my confidante… because it isn’t exactly normal 😂😂",

    "I know we butt heads every now and then, because I am stubborn just like you.\nSo I don’t think I say this enough… but I really love you, and I appreciate you.\nI am so proud of you, and I look up to you so much.",

    "To the woman who made me — both in her belly and into the woman I am becoming…\nThank you.",

    "Thank you for loving me so fiercely and so recklessly.\nThank you for showing me what I can do and believing in me when I do not even believe in myself.\nThank you for being patient with me and nurturing me.\nThank you for always making me so so happy.\nThank you for everything… for the life I have lived and the years to come.",

    "And I love you, my mummy.\nI love you to the moon and back.\nI love you more than my words might ever be able to tell you.\nI love you not only for what you do for me… but for being my mummy — mine ❤️",

    "Finally… to the one who makes me complete.\nI will always love you.\nI promise to always be your baby.",

    "We are going to travel the world together.\nFace the world together.\nAnd make bastard money while at it so I can finally spoil you silly 😌",

    "Whether or not there is a man in the future picture… you will always be my one and only, and he will have one hell of a standard to meet 😂",

    "The world is a scary place… but with you, I am never scared.\nI know you’ve got me.\nYou have never let me down.",

    "Happy Valentine’s Day to my own…\nThe Absolute Love of My Life 🔒💖"
];
    // Generic Shuffle Function
    const shuffle = (array) => {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    };

    // 1. Sleek No Button Logic
    const moveNoButton = () => {
        const padding = 20;
        const x = Math.random() * (window.innerWidth - noBtn.offsetWidth - (padding * 2)) + padding;
        const y = Math.random() * (window.innerHeight - noBtn.offsetHeight - (padding * 2)) + padding;

        noBtn.style.position = 'fixed';
        noBtn.style.left = `${x}px`;
        noBtn.style.top = `${y}px`;
        noBtn.style.zIndex = '50';
    };

    noBtn.addEventListener('mouseenter', moveNoButton);
    noBtn.addEventListener('touchstart', (e) => {
        e.preventDefault();
        moveNoButton();
    });

    // 2. Smooth Transition & Autoplay Logic
    yesBtn.addEventListener('click', () => {
        heroSection.classList.add('hidden');

        setTimeout(() => {
            mainContent.classList.remove('hidden');
            document.body.style.overflow = 'auto';

            // Create the grid - IntersectionObserver inside will handle the playing
            createVideoGrid();

            startTyping();
            createPolaroids();
            createCelebration();
            initHollywood();
            
            // Update song display first, THEN autoplay music
            updateSongDisplay();
            
            // Autoplay music with new player (after a brief delay)
            setTimeout(() => {
                playSong();
            }, 500);
        }, 800);
    });

    // 3. Precise Typing Effect
    function startTyping() {
        const fullMessage = message.join('\n\n');
        let i = 0;
        typedTextElement.innerHTML = '';
        function type() {
            if (i < fullMessage.length) {
                typedTextElement.innerHTML += fullMessage.charAt(i) === '\n' ? '<br>' : fullMessage.charAt(i);
                i++;
                setTimeout(type, 30);
            }
        }
        type();
    }

    // 4. Video Grid Generator
    // 4. Video Grid Generator (Static Looping - Fixed)
    function createVideoGrid() {
        const grid = document.getElementById('video-grid');
        const baseVideos = [
            'videos/video1.MP4', 'videos/video2.MP4', 'videos/video3.MP4',
            'videos/video4.MP4', 'videos/video5.MP4', 'videos/video11.jpg',
            'videos/video10.jpg', 'videos/video8.MP4', 'videos/video12.jpg',
            'videos/video6.jpg', 'videos/video9.MP4', 'videos/video13.jpg',
            'videos/video7.jpg', 'videos/video14.jpg', 'videos/video15.MP4',
            'videos/video16.MP4', 'videos/video17.jpg', 'videos/video18.MP4',
            'videos/video19.MP4', 'videos/video20.MP4'
        ];

        // Ensure we have exactly 20 shuffled videos
        let videoFiles = [];
        const shuffledPool = shuffle([...baseVideos]);
        // Fill 20 slots from the pool
        for (let i = 0; i < 20; i++) {
            videoFiles.push(shuffledPool[i % shuffledPool.length]);
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const video = entry.target.querySelector('video');
                if (entry.isIntersecting) {
                    video.play().catch(e => console.log("Play interrupted", e));
                } else {
                    video.pause();
                }
            });
        }, { threshold: 0.1 });

        grid.innerHTML = ''; // Clear just in case

        videoFiles.forEach((videoUrl, idx) => {
            const cell = document.createElement('div');
            cell.className = 'video-cell';

            if (videoUrl.endsWith('.MP4') || videoUrl.endsWith('.mp4')) {
                // It's a video - create video element
                const video = document.createElement('video');
                video.src = videoUrl;
                video.muted = true;
                video.loop = true;
                video.playsInline = true;
                video.preload = "auto";

                video.onerror = () => console.log(`Error loading video: ${videoUrl}`);

                cell.appendChild(video);
                observer.observe(cell);
            } else {
                // It's an image - create img element
                const img = document.createElement('img');
                img.src = videoUrl;
                img.alt = "Memory";
                img.style.width = '100%';
                img.style.height = '100%';
                img.style.objectFit = 'cover';

                img.onerror = () => console.log(`Error loading image: ${videoUrl}`);

                cell.appendChild(img);
            }

            grid.appendChild(cell);
        });
    }

    // 4. Polaroid Pile System
    function createPolaroids() {
        const pileContainer = document.getElementById('polaroid-pile');
        pileContainer.innerHTML = ''; // Clear existing

        // Add Hint
        const hint = document.createElement('div');
        hint.className = 'pile-hint';
        hint.innerText = 'Tap a photo to flip it... 📸';
        pileContainer.before(hint);

const captions = [
    "You are the best mummy ever!", "I love you so so much ❤️", "The absolute love of my life",
    "My favorite person in the world", "You always make me so happy✨", "I don't know what I'd do without you",
    "The best thing in my life is you",
    "My gossip partner forever",
    "I am so so proud of you", "I'd choose you again and again", "You make everything feel so much better✨",
    "My mother and my best friend", "The queen of my heart", "Love you for infinity", "My number 1 cheerleader",
    "My safe place always 🤍", "You are my biggest blessing", "Forever grateful to be your baby",
    "Home is wherever you are", "Thank you for loving me the way you do"
];
        const samples = [
            'images/polaroid1.jpg',
            'images/polaroid2.jpg',
            'images/polaroid5.jpg',
            'images/polaroid3.jpg',
            'images/polaroid4.jpg',
            'images/polaroid2.jpg',
            'images/polaroid5.jpg',
            'images/polaroid6.jpg',
            'images/polaroid7.jpg', // Moved up
            'images/polaroid8.jpg',
            'images/polaroid7.jpg',
            'images/polaroid9.jpg',
            'images/polaroid10.jpg',
            'images/polaroid11.jpg',
            'images/polaroid5.jpg',
            'images/polaroid12.jpg',
            'images/polaroid13.jpg',
            'images/polaroid14.jpg',
            'images/polaroid15.jpg',
            'images/polaroid5.jpg',
        ];

        // Tracking for variety
        let recentIndices = [];
        // 4. Polaroid Pile System

        shuffle(captions);

        for (let i = 0; i < 20; i++) {
            const pol = document.createElement('div');
            pol.className = 'polaroid';

            // Random messy scatter
            const rot = (Math.random() * 60) - 30;
            const x = (Math.random() * 240) - 120;
            const y = (Math.random() * 400) - 200;

            pol.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) rotate(${rot}deg)`;
            pol.style.zIndex = i + 10;

            pol.innerHTML = `
                <div class="polaroid-front">
                    <!-- Blank Back Side -->
                </div>
                <div class="polaroid-back">
                    <div class="polaroid-image-container">
                        <img src="" alt="Memory">
                    </div>
                    <div class="polaroid-caption"></div>
                </div>
            `;

            pol.onclick = (e) => {
                e.stopPropagation();
                if (pol.classList.contains('flipped')) {
                    // Close it
                    pol.classList.remove('flipped');
                    pol.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) rotate(${rot}deg)`;
                } else {
                    // Unflip everyone first
                    document.querySelectorAll('.polaroid.flipped').forEach(p => {
                        p.classList.remove('flipped');
                        const px = p.getAttribute('data-x');
                        const py = p.getAttribute('data-y');
                        const pr = p.getAttribute('data-r');
                        p.style.transform = `translate(calc(-50% + ${px}px), calc(-50% + ${py}px)) rotate(${pr}deg)`;
                    });

                    // Pick a NEW image index that wasn't in the last 3
                    let nextIdx;
                    do {
                        nextIdx = Math.floor(Math.random() * samples.length);
                    } while (recentIndices.includes(nextIdx) && samples.length > 3);

                    // Update tracker
                    recentIndices.push(nextIdx);
                    if (recentIndices.length > 3) recentIndices.shift();

                    // Set the content dynamically before flipping
                    const imgElement = pol.querySelector('img');
                    const capElement = pol.querySelector('.polaroid-caption');

                    imgElement.src = samples[nextIdx];
                    capElement.innerText = captions[Math.floor(Math.random() * captions.length)];

                    // Flip this one
                    pol.classList.add('flipped');
                    pol.style.transform = `translate(-50%, -50%) rotateY(180deg) scale(1.5)`;
                }
            };

            pol.setAttribute('data-x', x);
            pol.setAttribute('data-y', y);
            pol.setAttribute('data-r', rot);

            polaroidPile.appendChild(pol);
        }
    }

    // 5. Celebration Effect
    // 5. High-Quality Canvas Confetti Engine
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    let confettiPieces = [];

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Confetti {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height - canvas.height;
            this.size = Math.random() * 8 + 4;
            this.color = [`#ff4d6d`, `#ffb7c5`, `#d4af37`, `#ffffff`, `#ff85a1`][Math.floor(Math.random() * 5)];
            this.speed = Math.random() * 3 + 2;
            this.angle = Math.random() * Math.PI * 2;
            this.rotationSpeed = Math.random() * 0.2 - 0.1;
        }
        update() {
            this.y += this.speed;
            this.x += Math.sin(this.angle) * 2;
            this.angle += this.rotationSpeed;
            if (this.y > canvas.height) {
                this.y = -20;
                this.x = Math.random() * canvas.width;
            }
        }
        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.angle);
            ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size / 2);
            ctx.restore();
        }
    }

    let animationId;
    function animateConfetti() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        confettiPieces.forEach(p => {
            p.update();
            p.draw();
        });
        animationId = requestAnimationFrame(animateConfetti);
    }

    function createCelebration() {
        document.getElementById('celebration').classList.remove('hidden');
        if (confettiPieces.length === 0) {
            for (let i = 0; i < 500; i++) { // Massive density boost
                confettiPieces.push(new Confetti());
            }
            animateConfetti();
        }

        // Stop after 5 seconds as requested
        setTimeout(() => {
            cancelAnimationFrame(animationId);
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            confettiPieces = [];
            document.getElementById('celebration').classList.add('hidden');
        }, 5000);
    }

    // 7. Audio Player Logic with Playlist
    const playlist = [
        { name: 'Celine Dion' },
        { name: 'Malo' },
        { name: 'Who Is Your Guy' }
    ];

    let currentSongIndex = 0;
    let isPlaying = false;

    const playPauseBtn = document.getElementById('playPauseBtn');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const audio = document.getElementById('bgMusic');
    const currentSongDisplay = document.getElementById('currentSongDisplay');
    const nextSongDisplay = document.getElementById('nextSongDisplay');
    const playIcon = document.getElementById('playIcon');

    function updateSongDisplay() {
        const current = playlist[currentSongIndex];
        const next = playlist[(currentSongIndex + 1) % playlist.length];
        const songUrls = [
            'songs/celion_dion.mp3',
            'songs/malo.mp3',
            'songs/who_is_your_guy.mp3'
        ];
        
        currentSongDisplay.textContent = current.name;
        nextSongDisplay.textContent = next.name;
        audio.src = songUrls[currentSongIndex];
    }

    function playSong() {
        audio.play().then(() => {
            isPlaying = true;
            playIcon.textContent = 'PAUSE';
        }).catch(e => console.log("Autoplay blocked", e));
    }

    function pauseSong() {
        audio.pause();
        isPlaying = false;
        playIcon.textContent = 'PLAY';
    }

    function nextSong() {
        currentSongIndex = (currentSongIndex + 1) % playlist.length;
        updateSongDisplay();
        if (isPlaying) {
            playSong();
        }
    }

    function prevSong() {
        currentSongIndex = (currentSongIndex - 1 + playlist.length) % playlist.length;
        updateSongDisplay();
        if (isPlaying) {
            playSong();
        }
    }

    // Button event listeners
    playPauseBtn.addEventListener('click', () => {
        if (isPlaying) {
            pauseSong();
        } else {
            playSong();
        }
    });

    nextBtn.addEventListener('click', nextSong);
    prevBtn.addEventListener('click', prevSong);

    // When song ends, play next
    audio.addEventListener('ended', () => {
        nextSong();
    });

    // Initialize display
    updateSongDisplay();

    // Reset flipped polaroids when clicking elsewhere
    document.addEventListener('click', () => {
        document.querySelectorAll('.polaroid.flipped').forEach(p => {
            p.classList.remove('flipped');
            const px = p.getAttribute('data-x');
            const py = p.getAttribute('data-y');
            const pr = p.getAttribute('data-r');
            p.style.transform = `translate(calc(-50% + ${px}px), calc(-50% + ${py}px)) rotate(${pr}deg)`;
        });
    });

    // 6. Scroll Effects: Falling Videos & Confetti Finale
    const videoGrid = document.getElementById('video-grid');
    const hollywoodSection = document.getElementById('hollywood-container');

    window.addEventListener('scroll', () => {
        // Confetti Finale at bottom
        if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 20) {
            triggerFinalConfetti();
        }
    });

    let confettiTriggered = false;
    function triggerFinalConfetti() {
        if (confettiTriggered) return;
        confettiTriggered = true;

        createCelebration(); // Initial burst
        const interval = setInterval(createCelebration, 500);

        setTimeout(() => {
            clearInterval(interval);
            confettiTriggered = false; // Allow re-trigger if they scroll up and back
        }, 5000);
    }

    // 7. Hollywood Mosaic / Nebula Generator
    function initHollywood() {
        const letters = document.querySelectorAll('.letter');
        const images = shuffle([
            'images/polaroid1.jpg',
            'images/polaroid2.jpg',
            'images/polaroid5.jpg',
            'images/polaroid3.jpg',
            'images/polaroid4.jpg',
            'images/polaroid2.jpg',
            'images/polaroid5.jpg',
            'images/polaroid6.jpg',
            'images/polaroid7.jpg', // Moved up
            'images/polaroid8.jpg',
            'images/polaroid7.jpg',
            'images/polaroid9.jpg',
            'images/polaroid10.jpg',
            'images/polaroid11.jpg',
            'images/polaroid5.jpg',
            'images/polaroid12.jpg',
            'images/polaroid13.jpg',
            'images/polaroid14.jpg',
            'images/polaroid15.jpg',
            'images/polaroid5.jpg',
        ]);


        letters.forEach((letter, idx) => {
            letter.style.backgroundImage = `url(${images[idx % images.length]})`;
            letter.style.opacity = '0';
            letter.style.transform = `translateY(40px) scale(0.8)`;

            // Grand Staggered Entrance
            setTimeout(() => {
                letter.style.transition = 'all 1s cubic-bezier(0.34, 1.56, 0.64, 1)';
                letter.style.opacity = '1';
                letter.style.transform = `translateY(0) scale(1)`;
            }, idx * 120);
        });

        const sig = document.querySelector('.final-signature');
        if (sig) {
            sig.style.opacity = '0';
            sig.style.transition = 'opacity 2s ease';
            setTimeout(() => sig.style.opacity = '1', 2500);
        }
    }

});
