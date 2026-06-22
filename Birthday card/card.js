// --- PAGE 1 TO PAGE 2 TRANSITION ---
function nextPage() {
    createConfetti(); 
    document.getElementById("page1").classList.add("hidden");
    document.getElementById("page2").classList.remove("hidden");
}

// --- CONFETTI GENERATOR ---
function createConfetti() {
    for (let i = 0; i < 80; i++) {
        let piece = document.createElement("div");
        piece.className = "confetti";
        piece.style.left = Math.random() * 100 + "vw";
        piece.style.backgroundColor = "hsl(" + Math.random() * 360 + ",100%,60%)";
        piece.style.animationDuration = (Math.random() * 2 + 2) + "s";
        
        document.body.appendChild(piece);
        
        setTimeout(() => {
            piece.remove();
        }, 3000);
    }
}

// --- PAGE 2: ENVELOPE BUTTON FUNCTIONS ---
function openEnvelope() {
    // Instantly hide the envelope question screen and show the sweet message
    document.getElementById("envelopeSection").classList.add("hidden");
    document.getElementById("letter").classList.remove("hidden");
}

function noThanks() {
    document.getElementById("envelopeSection").classList.add("hidden");
    document.getElementById("crying").classList.remove("hidden");
}

function tryAgain() {
    document.getElementById("crying").classList.add("hidden");
    let wrapper = document.querySelector(".envelope-wrapper");
    if (wrapper) wrapper.classList.remove("open");
    document.getElementById("envelopeSection").classList.remove("hidden");
}

// --- PAGE 3: CAKE ROOM ENGINE ---
function goToCake() {
    document.getElementById("page2").classList.add("hidden");
    document.getElementById("page3").classList.remove("hidden");
    
    // Play background audio tracking loop
    const music = document.getElementById("bgMusic");
    if (music) {
        music.play().catch(err => console.log("Audio waiting on user interaction context confirmation."));
    }
    
    // Initialize mic check
    initMicrophone();
}

function blowCandleManual() {
    extinguishCandle();
}

function extinguishCandle() {
    const flame = document.getElementById("flame");
    
    if (flame && !flame.classList.contains("hidden")) {
        flame.classList.add("hidden");
        createConfetti(); 
        
        // Hide the blow button and show the Finish button
        document.getElementById("blowBtn").classList.add("hidden");
        document.getElementById("nextToGiftsBtn").classList.remove("hidden");
    }
}

// --- MICROPHONE DETECTOR ---
function initMicrophone() {
    navigator.mediaDevices.getUserMedia({ audio: true })
        .then(stream => {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const analyser = audioContext.createAnalyser();
            const microphone = audioContext.createMediaStreamSource(stream);
            
            analyser.fftSize = 256;
            const bufferLength = analyser.frequencyBinCount;
            const dataArray = new Uint8Array(bufferLength);
            
            microphone.connect(analyser);
            
            function checkBlow() {
                analyser.getByteFrequencyData(dataArray);
                let sum = 0;
                for (let i = 0; i < bufferLength; i++) {
                    sum += dataArray[i];
                }
                let average = sum / bufferLength;
                
                // If microphone picks up a loud blow threshold
                if (average > 40) { 
                    extinguishCandle();
                    stream.getTracks().forEach(track => track.stop()); // Shuts off mic safely
                    return;
                }
                
                // Keep checking if the flame is still visible
                const flame = document.getElementById("flame");
                if (flame && !flame.classList.contains("hidden")) {
                    requestAnimationFrame(checkBlow);
                }
            }
            requestAnimationFrame(checkBlow);
        })
        .catch(err => {
            console.log("Microphone access blocked or unlinked. Manual bypass button active.", err);
        });
}

// --- FINAL PAGE: FLOATING HEART FOUNTAIN ---
function startHeartEnding() {
    // Fade out the card box slightly so the hearts pop out beautifully
    const cardEl = document.querySelector('#page3 .card');
    if (cardEl) {
        cardEl.style.opacity = '0.3';
        cardEl.style.transition = 'opacity 1s ease';
    }

    // Run a continuous loop that spawns a new heart onto the screen every 100 milliseconds
    setInterval(() => {
        const heartTypes = ['❤️', '💖', '💗', '💕', '✨'];
        const heart = document.createElement('div');
        
        heart.className = 'floating-heart';
        // Select a random heart symbol
        heart.innerText = heartTypes[Math.floor(Math.random() * heartTypes.length)];
        
        // Randomize the horizontal position across the whole width of the screen
        heart.style.left = Math.random() * 100 + 'vw';
        
        // Randomize the speeds slightly so they float up naturally
        heart.style.animationDuration = (Math.random() * 2 + 3) + 's';
        
        document.body.appendChild(heart);
        
        // Safely remove them from the page after they finish floating off-screen
        setTimeout(() => {
            heart.remove();
        }, 4000);
    }, 100);
}