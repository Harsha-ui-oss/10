// Animation delays and timing - enhanced for mobile
const animationDelays = {
  verse1: 600,
  verse2: 1200,
  verse3: 1800,
  verse4: 2400,
  message: 3000,
  interactive: 3600,
};

// Enhanced open card function with mobile-optimized animations
function openCard() {
  const cover = document.getElementById("cover");
  const mainCard = document.getElementById("mainCard");

  // Add crazy exit animation to cover
  cover.style.animation = "tada 0.8s ease-in-out";

  setTimeout(() => {
    cover.style.transform = "scale(0.5) rotate(-180deg)";
    cover.style.opacity = "0";

    setTimeout(() => {
      cover.classList.add("hidden");
      mainCard.classList.remove("hidden");

      // Add bounce entrance for main card
      setTimeout(() => {
        mainCard.classList.add("show");
        startPoemAnimation();
      }, 200);
    }, 800);
  }, 400);
}

// Enhanced poem animation with modern effects
function startPoemAnimation() {
  const fadeElements = document.querySelectorAll(".fade-in");

  fadeElements.forEach((element, index) => {
    const delay = parseInt(element.dataset.delay) || 0;

    setTimeout(() => {
      element.classList.add("animate");

      // Add different animations for different elements
      if (element.classList.contains("poem-verse")) {
        element.style.animation = "bounceIn 0.8s ease-out";
      } else if (element.classList.contains("love-message")) {
        element.style.animation = "rubberBand 1s ease-out";
      } else if (element.classList.contains("interactive-elements")) {
        element.style.animation = "tada 1s ease-out";
      }
    }, delay);
  });
}

// Enhanced hearts animation with more variety and mobile optimization
function showHearts() {
  const heartsContainer = document.getElementById("floatingHearts");
  const heartCount = 80; // Increased for FULL SCREEN coverage
  const kissCount = 30; // Increased for FULL SCREEN coverage

  // Clear any existing hearts/kisses
  heartsContainer.innerHTML = "";

  // Create hearts with enhanced variety - FULL SCREEN!
  for (let i = 0; i < heartCount; i++) {
    setTimeout(() => {
      createFloatingHeart(heartsContainer);
    }, i * 60); // Faster stagger for more dramatic effect
  }

  // Create kisses with enhanced variety - FULL SCREEN!
  for (let i = 0; i < kissCount; i++) {
    setTimeout(() => {
      createFloatingKiss(heartsContainer);
    }, i * 80); // Stagger kisses
  }

  // Add screen shake effect for mobile
  document.body.style.animation = "shake 0.8s ease-in-out";

  // Add a more romantic message
  setTimeout(() => {
    showLoveMessage();
  }, 2000); // Slightly longer delay for more dramatic effect
}

// Enhanced heart creation with more variety
function createFloatingHeart(container) {
  const heart = document.createElement("div");
  heart.className = "floating-heart";

  // Enhanced heart types with more variety
  const heartTypes = [
    "💖",
    "💕",
    "💗",
    "💓",
    "💝",
    "❤️",
    "💜",
    "💙",
    "💚",
    "🧡",
    "💛",
    "🤍",
    "🤎",
  ];
  heart.innerHTML = heartTypes[Math.floor(Math.random() * heartTypes.length)];

  // Random positioning across ENTIRE screen
  const startX = Math.random() * 100; // 0-100% horizontal
  const startY = Math.random() * 100; // 0-100% vertical - FULL SCREEN!

  heart.style.left = startX + "%";
  heart.style.top = startY + "%"; // Changed from bottom to top for full screen coverage

  // Enhanced size variations for mobile
  const size = 1.2 + Math.random() * 1.5; // 1.2rem to 2.7rem
  heart.style.fontSize = size + "rem";

  // Random movement directions for full screen effect
  const directions = [
    "floatUp",
    "floatDown",
    "floatLeft",
    "floatRight",
    "floatDiagonal",
  ];
  const randomDirection =
    directions[Math.floor(Math.random() * directions.length)];

  // Enhanced animations with more variety
  const duration = 3 + Math.random() * 4 + "s"; // 3-7 seconds for more dynamic movement
  const delay = Math.random() * 0.5 + "s";

  heart.style.animation = `${randomDirection} ${duration} ease-out ${delay} forwards`;

  // Add glow effect
  heart.style.textShadow = "0 0 10px rgba(255, 107, 107, 0.5)";

  container.appendChild(heart);

  // Remove heart after animation
  setTimeout(() => {
    if (heart.parentNode) {
      heart.parentNode.removeChild(heart);
    }
  }, 9000); // Increased time for longer animations
}

// Enhanced kiss creation
function createFloatingKiss(container) {
  const kiss = document.createElement("div");
  kiss.className = "floating-kiss";

  // Enhanced kiss types
  const kissTypes = ["💋", "😘", "😗", "💏", "😙", "😚", "🥰"];
  kiss.innerHTML = kissTypes[Math.floor(Math.random() * kissTypes.length)];

  // Random positioning across ENTIRE screen
  const startX = Math.random() * 100; // 0-100% horizontal
  const startY = Math.random() * 100; // 0-100% vertical - FULL SCREEN!

  kiss.style.left = startX + "%";
  kiss.style.top = startY + "%"; // Changed from bottom to top for full screen coverage

  // Enhanced styling
  kiss.style.fontSize = 1.2 + Math.random() * 1 + "rem";
  const duration = 4 + Math.random() * 4 + "s"; // 4-8 seconds for more dynamic movement
  const delay = Math.random() * 0.8 + "s";

  // Random movement directions for full screen effect
  const directions = [
    "floatUpKiss",
    "floatDownKiss",
    "floatLeftKiss",
    "floatRightKiss",
    "floatDiagonalKiss",
  ];
  const randomDirection =
    directions[Math.floor(Math.random() * directions.length)];

  kiss.style.animation = `${randomDirection} ${duration} ease-out ${delay} forwards`;
  kiss.style.textShadow = "0 0 8px rgba(231, 76, 60, 0.5)";

  container.appendChild(kiss);

  setTimeout(() => {
    if (kiss.parentNode) {
      kiss.parentNode.removeChild(kiss);
    }
  }, 10000); // Increased time for longer animations
}

// Enhanced love message with mobile-optimized popup
function showLoveMessage() {
  // Remove any existing message
  const existingMessage = document.querySelector(".love-popup");
  if (existingMessage) {
    existingMessage.remove();
  }

  const messageOverlay = document.createElement("div");
  messageOverlay.className = "love-popup";
  messageOverlay.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) scale(0);
        background: linear-gradient(45deg, #ff6b6b, #ee5a24, #ff3838);
        color: white;
        padding: 20px 25px;
        border-radius: 20px;
        font-size: 1rem;
        font-weight: 700;
        z-index: 2000;
        box-shadow: 0 15px 40px rgba(255, 107, 107, 0.6);
        animation: popupScale 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards;
        text-align: center;
        max-width: 280px;
        backdrop-filter: blur(10px);
    `;
  messageOverlay.innerHTML = "💕 Filling the screen with love! 💋💖🥰";

  // Add sparkle effect
  messageOverlay.style.position = "relative";
  messageOverlay.style.overflow = "hidden";

  const sparkle = document.createElement("div");
  sparkle.style.cssText = `
    position: absolute;
    top: -10px;
    left: -10px;
    width: 20px;
    height: 20px;
    background: white;
    border-radius: 50%;
    animation: sparkleFloat 2s ease-in-out infinite;
  `;
  sparkle.innerHTML = "✨";

  messageOverlay.appendChild(sparkle);

  document.body.appendChild(messageOverlay);

  // Remove message after enhanced timing
  setTimeout(() => {
    messageOverlay.style.animation = "popupScale 0.4s ease-in-out reverse";
    setTimeout(() => {
      if (messageOverlay.parentNode) {
        messageOverlay.parentNode.removeChild(messageOverlay);
      }
    }, 400);
  }, 3500);
}

// Enhanced music functionality
function toggleMusic() {
  const music = document.getElementById("backgroundMusic");
  const musicBtn = document.querySelector(".music-btn");

  if (music.paused) {
    music.volume = 0.6; // Slightly lower for mobile

    music
      .play()
      .then(() => {
        musicBtn.innerHTML = "🔇 Pause Music";
        musicBtn.style.animation = "pulse 1s ease-in-out";
        showMusicMessage("🎵 Playing our special song...");
      })
      .catch((error) => {
        console.log("Audio error:", error);
        showMusicMessage("🎵 Tap to enable audio!");
        musicBtn.innerHTML = "🎵 Enable Music";
        music.load();
      });
  } else {
    music.pause();
    musicBtn.innerHTML = "🎵 Play Our Song";
    musicBtn.style.animation = "none";
    showMusicMessage("🔇 Music paused");
  }
}

// Enhanced music message for mobile
function showMusicMessage(message) {
  const existingMessage = document.querySelector(".music-popup");
  if (existingMessage) {
    existingMessage.remove();
  }

  const messageDiv = document.createElement("div");
  messageDiv.className = "music-popup";
  messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%) translateY(-100%);
        background: rgba(0, 0, 0, 0.8);
        color: white;
        padding: 10px 20px;
        border-radius: 25px;
        font-size: 0.85rem;
        z-index: 1500;
        animation: slideDown 0.5s ease-out forwards;
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.2);
    `;
  messageDiv.innerHTML = message;

  document.body.appendChild(messageDiv);

  setTimeout(() => {
    messageDiv.style.animation = "slideUp 0.3s ease-in forwards";
    setTimeout(() => {
      if (messageDiv.parentNode) {
        messageDiv.parentNode.removeChild(messageDiv);
      }
    }, 300);
  }, 3000);
}

// Enhanced sparkle effects
function addSparkleEffect(element) {
  element.addEventListener("touchstart", function (e) {
    e.preventDefault();
    this.style.transform = "scale(1.08) rotate(2deg)";
    this.style.boxShadow = "0 20px 40px rgba(0, 0, 0, 0.2)";

    // Add ripple effect for mobile
    const ripple = document.createElement("div");
    ripple.style.cssText = `
      position: absolute;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.6);
      transform: scale(0);
      animation: ripple 0.6s linear;
      left: ${e.touches[0].clientX - this.offsetLeft - 10}px;
      top: ${e.touches[0].clientY - this.offsetTop - 10}px;
      width: 20px;
      height: 20px;
    `;
    this.appendChild(ripple);

    setTimeout(() => {
      if (ripple.parentNode) {
        ripple.parentNode.removeChild(ripple);
      }
    }, 600);
  });

  element.addEventListener("touchend", function () {
    this.style.transform = "scale(1) rotate(0deg)";
    this.style.boxShadow = "0 5px 15px rgba(0, 0, 0, 0.1)";
  });

  // Keep hover effects for desktop
  element.addEventListener("mouseenter", function () {
    this.style.transform = "scale(1.05) rotate(1deg)";
    this.style.boxShadow = "0 15px 35px rgba(0, 0, 0, 0.2)";
  });

  element.addEventListener("mouseleave", function () {
    this.style.transform = "scale(1) rotate(0deg)";
    this.style.boxShadow = "0 5px 15px rgba(0, 0, 0, 0.1)";
  });
}

// Enhanced initialization with mobile optimizations
document.addEventListener("DOMContentLoaded", function () {
  // Add sparkle effects to interactive elements
  const poemVerses = document.querySelectorAll(".poem-verse");
  poemVerses.forEach(addSparkleEffect);

  const messageBox = document.querySelector(".message-box");
  if (messageBox) {
    addSparkleEffect(messageBox);
  }

  // Enhanced audio initialization
  const music = document.getElementById("backgroundMusic");
  if (music) {
    music.volume = 0.6;
    music.preload = "auto";

    music.addEventListener("canplay", function () {
      console.log("Audio ready for mobile!");
    });

    music.addEventListener("error", function (e) {
      console.log("Audio error:", e);
      showMusicMessage("🎵 Audio file not found - check Song folder");
    });
  }

  // Enhanced double-click for mobile (double-tap)
  let tapCount = 0;
  document.addEventListener("touchstart", function (e) {
    tapCount++;
    setTimeout(() => {
      tapCount = 0;
    }, 300);

    if (tapCount === 2) {
      createHeartAtPosition(e.touches[0].clientX, e.touches[0].clientY);
    }
  });

  // Add shake detection for mobile
  let shakeEvent = new CustomEvent("shake");
  let lastX, lastY, lastZ;
  let lastTime = 0;

  window.addEventListener("devicemotion", function (e) {
    if (!e.acceleration) return;

    const currentTime = Date.now();
    if (currentTime - lastTime < 100) return;

    const x = e.acceleration.x;
    const y = e.acceleration.y;
    const z = e.acceleration.z;

    if (lastX !== undefined) {
      const deltaX = Math.abs(x - lastX);
      const deltaY = Math.abs(y - lastY);
      const deltaZ = Math.abs(z - lastZ);

      if (deltaX + deltaY + deltaZ > 25) {
        window.dispatchEvent(shakeEvent);
      }
    }

    lastX = x;
    lastY = y;
    lastZ = z;
    lastTime = currentTime;
  });

  // Shake to create hearts
  window.addEventListener("shake", function () {
    showHearts();
    showMusicMessage("📱 Shake detected! Sending love! 💕");
  });
});

// Enhanced heart creation at position
function createHeartAtPosition(x, y) {
  const heart = document.createElement("div");
  heart.innerHTML = "💖";
  heart.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        font-size: 1.8rem;
        pointer-events: none;
        z-index: 1000;
        animation: heartPop 1.2s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards;
        text-shadow: 0 0 15px rgba(255, 107, 107, 0.8);
    `;

  document.body.appendChild(heart);

  setTimeout(() => {
    if (heart.parentNode) {
      heart.parentNode.removeChild(heart);
    }
  }, 1200);
}

// Add missing CSS animations
const style = document.createElement("style");
style.textContent = `
  @keyframes popupScale {
    0% { transform: translate(-50%, -50%) scale(0) rotate(-180deg); opacity: 0; }
    50% { transform: translate(-50%, -50%) scale(1.1) rotate(0deg); opacity: 0.8; }
    100% { transform: translate(-50%, -50%) scale(1) rotate(0deg); opacity: 1; }
  }

  @keyframes slideDown {
    0% { transform: translateX(-50%) translateY(-100%); opacity: 0; }
    100% { transform: translateX(-50%) translateY(0); opacity: 1; }
  }

  @keyframes slideUp {
    0% { transform: translateX(-50%) translateY(0); opacity: 1; }
    100% { transform: translateX(-50%) translateY(-100%); opacity: 0; }
  }

  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
    20%, 40%, 60%, 80% { transform: translateX(5px); }
  }

  @keyframes ripple {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }

  @keyframes sparkleFloat {
    0%, 100% { transform: translateY(0) rotate(0deg); opacity: 1; }
    25% { transform: translateY(-5px) rotate(90deg); opacity: 0.8; }
    50% { transform: translateY(-10px) rotate(180deg); opacity: 0.6; }
    75% { transform: translateY(-5px) rotate(270deg); opacity: 0.8; }
  }

  @keyframes heartPop {
    0% { transform: scale(0) rotate(0deg); opacity: 1; }
    50% { transform: scale(1.5) rotate(180deg); opacity: 1; }
    100% { transform: scale(0) rotate(360deg); opacity: 0; }
  }
`;
document.head.appendChild(style);
