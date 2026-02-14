// celebration.js

// Confetti animation and heart particle effects

class Confetti {  
    constructor() {  
        this.confettiPieces = [];  
        this.createConfetti();  
    }  

    createConfetti() {  
        for (let i = 0; i < 100; i++) {  
            const confetti = document.createElement('div');  
            confetti.classList.add('confetti');  
            confetti.style.backgroundColor = this.getRandomColor();  
            confetti.style.left = Math.random() * 100 + 'vw';  
            confetti.style.animationDuration = Math.random() * 2 + 2 + 's';  
            document.body.appendChild(confetti);  
            this.confettiPieces.push(confetti);  
        }  
    }  

    getRandomColor() {  
        const colors = ['#FF5733', '#33FF57', '#3357FF', '#F3FF33', '#FF33A6'];  
        return colors[Math.floor(Math.random() * colors.length)];  
    }  
}

class HeartParticle {  
    constructor() {  
        this.particles = [];  
        this.createParticle();  
    }  

    createParticle() {  
        for (let i = 0; i < 50; i++) {  
            const heart = document.createElement('div');  
            heart.classList.add('heart');  
            heart.style.left = Math.random() * 100 + 'vw';  
            heart.style.animationDuration = Math.random() * 2 + 1 + 's';  
            document.body.appendChild(heart);  
            this.particles.push(heart);  
        }  
    }  
}

// Usage
const confetti = new Confetti();  
const hearts = new HeartParticle();  

/* Add this CSS to your stylesheet:  
.confetti { width: 10px; height: 10px; position: absolute; opacity: 1; animation: fall linear; }
@keyframes fall { to { transform: translateY(100vh); opacity: 0; } }
.heart { width: 20px; height: 20px; position: absolute; opacity: 1; animation: rise linear; }
@keyframes rise { to { transform: translateY(-100vh); opacity: 0.5; } } */