let clickCount = 0;
const maxClicks = 5; // Toplam 5 kez basma

const forgiveBtn = document.getElementById('forgiveBtn');
const notForgiveBtn = document.getElementById('notForgiveBtn');
const gameScreen = document.getElementById('gameScreen');
const messageScreen = document.getElementById('messageScreen');
const displayMessage = document.getElementById('displayMessage');

// Mesajlar dizisi
const messages = [
    "Ama neden sevgilimm 😢",
    "Seni çok seviyorum ben ama 💔",
    "Nolur beni affet 🙏",
    "Affet özür dilerim sevgilim 😔",
    "Affetmiş olsun ❤️"
];

// Başlangıç boyutları
const initialWidth = 200;
const initialHeight = 80;
const initialFontSize = 1.5;

// Büyüme oranını hesapla (5 adımda ekranı kaplayacak şekilde)
// Ekran genişliğinin %90'ına ulaşacak şekilde
const targetWidth = window.innerWidth * 0.9;
const growthFactor = Math.pow(targetWidth / initialWidth, 1 / maxClicks);

let currentWidth = initialWidth;
let currentHeight = initialHeight;
let currentFontSize = initialFontSize;

// Affetmedim butonuna tıklandığında
notForgiveBtn.addEventListener('click', function() {
    if (clickCount >= maxClicks) {
        return; // 5 kez basıldıysa daha fazla işlem yapma
    }
    
    clickCount++;
    
    // Mesajı göster
    displayMessage.textContent = messages[clickCount - 1];
    
    // Affettim butonunu büyüt
    currentWidth *= growthFactor;
    currentHeight *= growthFactor;
    currentFontSize *= growthFactor;
    
    // Buton boyutlarını güncelle
    forgiveBtn.style.width = currentWidth + 'px';
    forgiveBtn.style.height = currentHeight + 'px';
    forgiveBtn.style.fontSize = currentFontSize + 'rem';
    forgiveBtn.style.minWidth = currentWidth + 'px';
    forgiveBtn.style.minHeight = currentHeight + 'px';
    
    // 5. basışta affetmedim butonunu gizle ve affettim butonunu ekranı kaplayacak şekilde ayarla
    if (clickCount >= maxClicks) {
        // Affetmedim butonunu gizle
        notForgiveBtn.style.display = 'none';
        
        // Affettim butonunu ekranı kaplayacak şekilde ayarla
        forgiveBtn.style.width = '100vw';
        forgiveBtn.style.height = '100vh';
        forgiveBtn.style.borderRadius = '0';
        forgiveBtn.style.position = 'fixed';
        forgiveBtn.style.top = '0';
        forgiveBtn.style.left = '0';
        forgiveBtn.style.fontSize = '3rem';
        forgiveBtn.style.zIndex = '50';
    }
    
    // Haptic feedback (eğer destekleniyorsa)
    if (navigator.vibrate) {
        navigator.vibrate(50);
    }
});

// Affettim butonuna tıklandığında
forgiveBtn.addEventListener('click', function() {
    // Oyun ekranını gizle
    gameScreen.style.opacity = '0';
    
    // Mesaj ekranını göster
    setTimeout(() => {
        gameScreen.style.display = 'none';
        messageScreen.classList.remove('hidden');
        
        // Konfeti efekti ekle (opsiyonel)
        createConfetti();
    }, 500);
});

// Konfeti efekti fonksiyonu
function createConfetti() {
    const colors = ['#ff6b6b', '#4ecdc4', '#ffe66d', '#ff6b9d', '#c44569', '#f8b500'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-10px';
            confetti.style.borderRadius = '50%';
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '1000';
            confetti.style.animation = `fall ${2 + Math.random() * 3}s linear forwards`;
            
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 5000);
        }, i * 50);
    }
}

// Konfeti animasyonu için CSS ekle
const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

