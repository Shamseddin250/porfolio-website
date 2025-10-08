// Navigation scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Mobile menu toggle
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');
const navLinks = document.querySelectorAll('.nav-links li');

burger.addEventListener('click', () => {
    // Toggle navigation
    nav.classList.toggle('nav-active');
    
    // Animate links
    navLinks.forEach((link, index) => {
        if (link.style.animation) {
            link.style.animation = '';
        } else {
            link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
        }
    });
    
    // Burger animation
    burger.classList.toggle('toggle');
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Scroll animation for sections
const observerOptions = {
    threshold: 0.25
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Add animation class to sections
document.querySelectorAll('section').forEach(section => {
    section.classList.add('animate-on-scroll');
    observer.observe(section);
});

// Skill items hover effect
document.querySelectorAll('.skill-items span').forEach(skill => {
    skill.addEventListener('mouseover', () => {
        skill.style.transform = 'scale(1.1)';
    });
    
    skill.addEventListener('mouseout', () => {
        skill.style.transform = 'scale(1)';
    });
});

// Add typing animation to hero text
const heroText = document.querySelector('.hero h1');
const text = heroText.textContent;
heroText.textContent = '';

let i = 0;
const typeWriter = () => {
    if (i < text.length) {
        heroText.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
    }
};

// Start typing animation when page loads
window.addEventListener('load', () => {
    setTimeout(typeWriter, 500);
});

// Add CSS for mobile menu animation
const style = document.createElement('style');
style.textContent = `
    @keyframes navLinkFade {
        from {
            opacity: 0;
            transform: translateX(50px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @media screen and (max-width: 768px) {
        .nav-links {
            position: absolute;
            right: 0;
            height: 92vh;
            top: 8vh;
            background-color: white;
            display: flex;
            flex-direction: column;
            align-items: center;
            width: 50%;
            transform: translateX(100%);
            transition: transform 0.5s ease-in;
            padding-top: 2rem;
        }

        .nav-active {
            transform: translateX(0%);
        }

        .toggle .line1 {
            transform: rotate(-45deg) translate(-5px, 6px);
        }

        .toggle .line2 {
            opacity: 0;
        }

        .toggle .line3 {
            transform: rotate(45deg) translate(-5px, -6px);
        }
    }
`;

document.head.appendChild(style);

// Memory Game Logic
class MemoryGame {
    constructor() {
        this.cards = [];
        this.flippedCards = [];
        this.matchedPairs = 0;
        this.moves = 0;
        this.score = 0;
        this.gameStarted = false;
        this.timer = null;
        this.startTime = null;
        
        // DOM Elements
        this.gameGrid = document.querySelector('.game-grid');
        this.startButton = document.getElementById('start-game');
        this.movesDisplay = document.getElementById('moves');
        this.timeDisplay = document.getElementById('time');
        this.scoreDisplay = document.getElementById('score');
        
        // Programming-themed emojis for cards
        this.cardSymbols = ['💻', '🔧', '⚡', '🔍', '🎮', '📱', '🔐', '🌐'];
        
        // Event Listeners
        this.startButton.addEventListener('click', () => this.startGame());
    }
    
    startGame() {
        this.resetGame();
        this.createCards();
        this.shuffleCards();
        this.renderCards();
        this.startTimer();
        this.gameStarted = true;
    }
    
    resetGame() {
        this.cards = [];
        this.flippedCards = [];
        this.matchedPairs = 0;
        this.moves = 0;
        this.score = 0;
        this.gameGrid.innerHTML = '';
        this.updateStats();
        if (this.timer) clearInterval(this.timer);
    }
    
    createCards() {
        // Create pairs of cards
        this.cardSymbols.forEach(symbol => {
            for (let i = 0; i < 2; i++) {
                this.cards.push({
                    symbol: symbol,
                    isFlipped: false,
                    isMatched: false
                });
            }
        });
    }
    
    shuffleCards() {
        for (let i = this.cards.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.cards[i], this.cards[j]] = [this.cards[j], this.cards[i]];
        }
    }
    
    renderCards() {
        this.cards.forEach((card, index) => {
            const cardElement = document.createElement('div');
            cardElement.className = 'card';
            cardElement.innerHTML = `
                <div class="card-front">?</div>
                <div class="card-back">${card.symbol}</div>
            `;
            cardElement.addEventListener('click', () => this.flipCard(index));
            this.gameGrid.appendChild(cardElement);
        });
    }
    
    flipCard(index) {
        if (!this.gameStarted) return;
        
        const card = this.cards[index];
        const cardElement = this.gameGrid.children[index];
        
        if (card.isFlipped || card.isMatched || this.flippedCards.length >= 2) return;
        
        // Flip the card
        card.isFlipped = true;
        cardElement.classList.add('flipped');
        this.flippedCards.push({ index, element: cardElement });
        
        if (this.flippedCards.length === 2) {
            this.moves++;
            this.updateStats();
            this.checkMatch();
        }
    }
    
    checkMatch() {
        const [card1, card2] = this.flippedCards;
        const symbol1 = this.cards[card1.index].symbol;
        const symbol2 = this.cards[card2.index].symbol;
        
        if (symbol1 === symbol2) {
            // Match found
            this.cards[card1.index].isMatched = true;
            this.cards[card2.index].isMatched = true;
            card1.element.classList.add('matched');
            card2.element.classList.add('matched');
            this.matchedPairs++;
            this.score += 100;
            this.updateStats();
            
            if (this.matchedPairs === this.cardSymbols.length) {
                this.endGame();
            }
        } else {
            // No match
            setTimeout(() => {
                card1.element.classList.remove('flipped');
                card2.element.classList.remove('flipped');
                this.cards[card1.index].isFlipped = false;
                this.cards[card2.index].isFlipped = false;
            }, 1000);
            this.score = Math.max(0, this.score - 10);
            this.updateStats();
        }
        
        this.flippedCards = [];
    }
    
    startTimer() {
        this.startTime = Date.now();
        this.timer = setInterval(() => {
            const elapsed = Math.floor((Date.now() - this.startTime) / 1000);
            const minutes = Math.floor(elapsed / 60);
            const seconds = elapsed % 60;
            this.timeDisplay.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
        }, 1000);
    }
    
    endGame() {
        clearInterval(this.timer);
        this.gameStarted = false;
        const finalTime = this.timeDisplay.textContent;
        const timeBonus = Math.max(0, 1000 - Math.floor((Date.now() - this.startTime) / 1000) * 10);
        this.score += timeBonus;
        this.updateStats();
        
        setTimeout(() => {
            alert(`Congratulations! 🎉\nYou completed the game in ${finalTime} with ${this.moves} moves.\nFinal Score: ${this.score}`);
        }, 500);
    }
    
    updateStats() {
        this.movesDisplay.textContent = this.moves;
        this.scoreDisplay.textContent = this.score;
    }
}

// Initialize the game when the page loads
window.addEventListener('load', () => {
    const game = new MemoryGame();
}); 