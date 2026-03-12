
lucide.createIcons();


const btn = document.getElementById('mobile-menu-btn');
const menu = document.getElementById('mobile-menu');
btn.addEventListener('click', () => menu.classList.toggle('hidden'));


const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    
    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    
    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
});


document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursorOutline.style.transform = 'translate(-50%, -50%) scale(1.5)';
        cursorOutline.style.backgroundColor = 'rgba(6, 182, 212, 0.1)';
    });
    el.addEventListener('mouseleave', () => {
        cursorOutline.style.transform = 'translate(-50%, -50%) scale(1)';
        cursorOutline.style.backgroundColor = 'transparent';
    });
});


const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));



const game = {
    active: true,
    level: 1,
    rotation: 0,
    speed: 2,
    targetAngle: 0,
    elements: {
        cursor: document.getElementById('lock-cursor'),
        target: document.getElementById('lock-target'),
        btn: document.getElementById('hack-btn'),
        status: document.getElementById('game-status'),
        sub: document.getElementById('game-sub'),
        secret: document.getElementById('secret-container'),
        nodes: [
            document.getElementById('node-1'),
            document.getElementById('node-2'),
            document.getElementById('node-3')
        ]
    }
};

function resetLevel() {
    
    game.targetAngle = Math.floor(Math.random() * 320) + 20; 
    game.elements.target.style.transform = `rotate(${game.targetAngle}deg)`;
    
    
    game.speed = 1 + (game.level * 0.8);
    game.elements.sub.innerText = `LEVEL ${game.level} // SPEED: ${game.speed.toFixed(1)}x`;
}

function gameLoop() {
    if(!game.active) return;
    
    game.rotation = (game.rotation + game.speed) % 360;
    game.elements.cursor.style.transform = `rotate(${game.rotation}deg)`;
    
    requestAnimationFrame(gameLoop);
}

function handleHack() {
    if (!game.active || game.level > 3) return;

    
    let diff = Math.abs(game.rotation - game.targetAngle);
    if (diff > 180) diff = 360 - diff;

    
    if (diff < 25) {
        
        game.elements.nodes[game.level - 1].classList.add('unlocked-node');
        
        game.level++;
        
        if(game.level > 3) {
           
            game.active = false;
            game.elements.status.innerText = "UNLOCKED";
            game.elements.status.classList.add('text-green-400');
            game.elements.sub.innerText = "SYSTEM BYPASSED";
            game.elements.btn.innerText = "ACCESS GRANTED";
            game.elements.btn.classList.replace('bg-red-500', 'bg-green-500');
            game.elements.btn.classList.replace('border-red-400', 'border-green-400');
            
            
            game.elements.secret.classList.remove('hidden');
        } else {
            
            resetLevel();
        }
    } else {
        
        game.elements.status.innerText = "FAILED";
        game.elements.status.classList.add('text-red-500');
        setTimeout(() => {
            game.elements.status.innerText = "LOCKED";
            game.elements.status.classList.remove('text-red-500');
        }, 500);
    }
}


resetLevel();
gameLoop();


game.elements.btn.addEventListener('click', handleHack);

document.getElementById('lock-container').addEventListener('click', handleHack);