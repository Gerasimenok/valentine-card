const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const hint = document.getElementById('hint');
const imageSection = document.getElementById('imageSection');
const celebrationImage = document.getElementById('celebrationImage');
const imageCaption = document.getElementById('imageCaption');

const noButtonTexts = [
    "Точно?", "Подумай ещё!", "Ошибка!", "Может, Да?",
    "Не нажимай!", "Я упрямaя!", "Не вышло!", "Да лучше!",
    "Не-а!", "В другой раз", "Спроси позже", "100% нет?",
    "Пфф, нет", "Слабо поймать?", "Мало стараешься!", "Не выйдет!",
    "Ни за что!", "Обойдёшься!", "Ну уж нет!", "Ты шутишь?",
    "Мечтать не вредно", "Как бы не так!", "Ага, щас!", "Вот ещё!",
    "Нет-нет-нет", "Даже не думай", "Забудь", "Никогда",
    "Обойдусь", "Нет, спасибо", "Не сегодня", "Не в этот раз"
];

const localImages = [
    { filename: "img1.jpg" },
    { filename: "img2.jpg" },
    { filename: "img3.jpg" },
    { filename: "img4.jpg" },
    { filename: "img5.jpg" },
    { filename: "img6.jpg" },
    { filename: "img7.jpg" }
];

const memeReactions = [
    "Точно в цель! 🎯",
    "Да ты снайпер! 🔫",
    "В самое сердце! 💘",
    "Буллсай! 🎯",
    "Мастер клика! 🎮"
];

let escapeCount = 0;
let catchCount = 0;
let isMobile = window.innerWidth <= 768;

noBtn.style.width = '180px';
noBtn.style.height = '70px';
noBtn.style.display = 'flex';
noBtn.style.alignItems = 'center';
noBtn.style.justifyContent = 'center';
noBtn.style.position = 'fixed';
noBtn.style.zIndex = '1000';
noBtn.style.fontSize = '1.3rem';
noBtn.style.fontWeight = '600';

function moveNoButton() {
    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;

    const maxX = window.innerWidth - btnWidth - 20;
    const maxY = window.innerHeight - btnHeight - 20;

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';

    const colors = [
        'linear-gradient(to right, #36d1dc, #5b86e5)',
        'linear-gradient(to right, #ff6b8b, #ff8e53)',
        'linear-gradient(to right, #834d9b, #d04ed6)',
        'linear-gradient(to right, #11998e, #38ef7d)',
        'linear-gradient(to right, #ff416c, #ff4b2b)',
        'linear-gradient(to right, #8a2387, #f27121)'
    ];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    noBtn.style.background = randomColor;
}

function changeNoButtonText() {
    const randomIndex = Math.floor(Math.random() * noButtonTexts.length);
    noBtn.textContent = noButtonTexts[randomIndex];

    const textLength = noBtn.textContent.length;
    if (textLength > 20) {
        noBtn.style.fontSize = '1.1rem';
    } else if (textLength > 15) {
        noBtn.style.fontSize = '1.2rem';
    } else {
        noBtn.style.fontSize = '1.3rem';
    }
}

function showMemeReaction(x, y) {
    const memeIndex = Math.floor(Math.random() * memeReactions.length);
    const memeElement = document.createElement('div');
    memeElement.className = 'meme-message';
    memeElement.textContent = memeReactions[memeIndex];
    memeElement.style.left = x + 'px';
    memeElement.style.top = y + 'px';

    document.body.appendChild(memeElement);

    setTimeout(() => {
        memeElement.remove();
    }, 2000);
}

function showLocalImage() {
    const randomIndex = Math.floor(Math.random() * localImages.length);
    const imageData = localImages[randomIndex];

    imageSection.style.display = 'block';

    celebrationImage.src = `images/${imageData.filename}`;
    celebrationImage.alt = imageData.caption;
    imageCaption.textContent = imageData.caption;

    celebrationImage.onerror = function () {
        console.error(`Изображение не загружено: ${this.src}`);
        const canvas = document.createElement('canvas');
        canvas.width = 400;
        canvas.height = 300;
        const ctx = canvas.getContext('2d');

        const gradient = ctx.createLinearGradient(0, 0, 400, 300);
        gradient.addColorStop(0, '#ffafbd');
        gradient.addColorStop(1, '#ffc3a0');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 400, 300);

        ctx.fillStyle = '#ff6b8b';
        ctx.font = '40px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('💖', 100, 100);
        ctx.fillText('💕', 200, 150);
        ctx.fillText('💘', 300, 100);

        ctx.fillStyle = '#ff4081';
        ctx.font = 'bold 24px Arial';
        ctx.fillText('Было принято верное ', 200, 200);
        ctx.fillText('решение! 💖', 200, 230);

        this.src = canvas.toDataURL();
    };

    imageSection.style.opacity = '0';
    imageSection.style.transform = 'translateY(20px)';
    imageSection.style.transition = 'opacity 0.8s ease, transform 0.8s ease';

    setTimeout(() => {
        imageSection.style.opacity = '1';
        imageSection.style.transform = 'translateY(0)';
    }, 100);
}

noBtn.addEventListener('mouseover', function (e) {
    if (isMobile) return;

    escapeCount++;
    changeNoButtonText();
    moveNoButton();

    if (escapeCount % 3 === 0) {
        const currentSize = parseFloat(window.getComputedStyle(yesBtn).fontSize);
        yesBtn.style.fontSize = (currentSize * 1.1) + 'px';
        yesBtn.style.transform = 'scale(1.1)';

        setTimeout(() => {
            yesBtn.style.transform = 'scale(1)';
        }, 300);
    }

    if (escapeCount === 5) {
        hint.textContent = "Шустрая кнопка, да?";
        hint.style.color = '#ff8e53';
        setTimeout(() => {
            hint.textContent = "(Уверен в своём выборе?)";
            hint.style.color = '#777';
        }, 1500);
    }
});

noBtn.addEventListener('touchstart', function (e) {
    e.preventDefault();
    if (!isMobile) return;

    escapeCount++;
    changeNoButtonText();
    moveNoButton();

    if (navigator.vibrate) {
        navigator.vibrate(30);
    }

    if (escapeCount === 3) {
        hint.textContent = "Неуловимая кнопка!";
        hint.style.color = '#ff8e53';
        setTimeout(() => {
            hint.textContent = "(Уверен в своём выборе?)";
            hint.style.color = '#777';
        }, 1500);
    }
});

noBtn.addEventListener('click', function (e) {
    catchCount++;

    showMemeReaction(e.clientX, e.clientY);

    try {
        const clickSound = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-select-click-1109.mp3');
        clickSound.volume = 0.3;
        clickSound.play();
    } catch (err) { }

    if (catchCount === 1) {
        hint.textContent = "Поймал! Но кнопка всё ещё жива!";
        hint.style.color = "#36d1dc";
    } else if (catchCount === 2) {
        hint.textContent = "Снова поймал! Навыки!";
        hint.style.color = "#ff8e53";
    } else if (catchCount === 3) {
        hint.textContent = "Три раза! Ответ всё равно 'ДА'!";
        hint.style.color = "#ff0066";
        setTimeout(() => {
            yesBtn.click();
        }, 1500);
        return;
    } else {
        hint.textContent = "Просто нажми 'Да' уже!";
        hint.style.color = "#ff0066";
    }

    setTimeout(() => {
        hint.textContent = "(Уверен в своём выборе?)";
        hint.style.color = '#777';
    }, 1500);

    setTimeout(() => {
        changeNoButtonText();
        moveNoButton();
    }, 200);
});

yesBtn.addEventListener('click', function () {
    noBtn.style.display = 'none';

    hint.textContent = "🎉 Отличный выбор! С Днём Валентина! 🎉";
    hint.style.color = '#ff0066';
    hint.style.fontWeight = 'bold';
    hint.style.fontSize = '1.4rem';

    yesBtn.style.background = 'linear-gradient(to right, #ff0066, #ff00cc)';
    yesBtn.style.transform = 'scale(1.2)';
    yesBtn.style.fontSize = '2.2rem';
    yesBtn.innerHTML = 'УРА! <i class="fas fa-heart"></i> <i class="fas fa-heart"></i> <i class="fas fa-heart"></i>';

    showLocalImage();

    setTimeout(() => {
        const rect = yesBtn.getBoundingClientRect();
        showMemeReaction(rect.left + rect.width / 2, rect.top);
    }, 500);

    startConfetti();

    try {
        const audio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-winning-chimes-2015.mp3');
        audio.volume = 0.4;
        audio.play();
    } catch (e) { }
});

const canvas = document.getElementById('confettiCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let confettiParticles = [];
let confettiAnimationId = null;

function startConfetti() {
    if (confettiAnimationId) {
        cancelAnimationFrame(confettiAnimationId);
        confettiParticles = [];
    }

    for (let i = 0; i < 250; i++) {
        confettiParticles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            r: Math.random() * 10 + 5,
            d: Math.random() * 4 + 1,
            color: `hsl(${Math.random() * 360}, 100%, 60%)`,
            shape: Math.random() > 0.7 ? 'heart' : Math.random() > 0.5 ? 'circle' : 'rect',
            tilt: Math.random() * 10 - 5,
            tiltAngle: 0,
            tiltAngleIncrement: Math.random() * 0.05 + 0.02,
            rotation: 0,
            rotationSpeed: Math.random() * 0.03 + 0.01
        });
    }

    function drawConfetti() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        confettiParticles.forEach((p) => {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation);

            if (p.shape === 'heart') {
                ctx.fillStyle = p.color;
                ctx.font = `${p.r}px Arial`;
                ctx.fillText('❤', -p.r / 2, p.r / 3);
            } else if (p.shape === 'circle') {
                ctx.beginPath();
                ctx.arc(0, 0, p.r / 2, 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.fill();
            } else {
                ctx.fillStyle = p.color;
                ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2);
            }

            ctx.restore();

            p.tiltAngle += p.tiltAngleIncrement;
            p.y += p.d;
            p.x += Math.sin(p.tiltAngle) * 2;
            p.rotation += p.rotationSpeed;

            if (p.y > canvas.height) {
                p.y = -10;
                p.x = Math.random() * canvas.width;
            }
        });

        confettiAnimationId = requestAnimationFrame(drawConfetti);
    }

    drawConfetti();
}

window.addEventListener('resize', function () {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    isMobile = window.innerWidth <= 768;
});

window.addEventListener('load', function () {
    moveNoButton();

    setTimeout(() => {
        noBtn.style.transition = 'transform 0.3s';
        noBtn.style.transform = 'scale(1.1)';
        setTimeout(() => {
            noBtn.style.transform = 'scale(1)';
        }, 300);
    }, 1000);

    imageSection.style.display = 'none';
});