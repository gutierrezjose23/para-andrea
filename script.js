let noButtonState = 0;

// BOTÓN SÍ
document.getElementById("siBtn").addEventListener("click", () => {
    document.querySelector(".container").style.display = "none";
    document.getElementById("secondPage").style.display = "flex";

    const music = document.getElementById("bgMusic");
    music.volume = 0.7;

    music.play().catch(error => {
        console.log("No se pudo reproducir la música automáticamente. El usuario debe interactuar.", error);
    });

    startUniverseWithGalacticText();
});

// BOTÓN NO
document.getElementById("noBtn").addEventListener("click", function() {
    switch (noButtonState) {
        case 0: this.innerHTML = "¿Segura?"; growYesButton(40); break;
        case 1: this.innerHTML = "¿Muy segura?"; growYesButton(60); break;
        case 2: this.innerHTML = "Piénsalo..."; growYesButton(90); break;
        case 3: this.innerHTML = "Por favor 😢"; growYesButton(140); break;
        case 4: this.innerHTML = "DI QUE SÍ ✨"; growYesButton(200); break;
        default:
            noButtonState = -1;
            this.innerHTML = "No";
            growYesButton(18);
            break;
    }
    noButtonState++;
});

function growYesButton(size) {
    const yesBtn = document.getElementById("siBtn");
    yesBtn.style.fontSize = size + "px";
    yesBtn.style.padding = `${size/2}px ${size}px`;
}

// UNIVERSO + TEXTO GALÁCTICO FLUIDO
function startUniverseWithGalacticText() {
    const canvas = document.getElementById("universe");
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const stars = [];
    for (let i = 0; i < 300; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 1.5,
            speed: Math.random() * 0.5
        });
    }

    const text = `Para:

Andrea Nicole Calatayud Valverde...

Entre millones de personas te conocí,
y nunca imaginé que alguien pudiera quedarse así en mi memoria.

Quiero agradecerte
por haber sido mi enamorada,
por cada momento que compartimos,
por las risas, los silencios y hasta las lecciones que me dejaste.

Hoy, en este dia del amor y la amistad,
quiero desearte lo mejor de todo corazón.

Esta es la primera vez que hago algo así,
y lo hago porque quería que supieras
que aunque ya no estemos juntos,
siempre recordaré lo especial que fuiste para mí.

Tal vez el universo sea grande,
pero entre todas las estrellas,
tú siempre vas a brillar más fuerte en mi corazón.

Este detalle lo hago para siempre,
porque aunque pase el tiempo,
quiero que quede registrado que tú fuiste y siempre serás especial para mí.

Te mereces esto y mucho más.✨❤️`;

    let displayedLines = [""];
    let charIndex = 0;
    const speed = 40; // ms por letra
    let lastTime = 0;

    function animate(timestamp) {
        if (!lastTime) lastTime = timestamp;
        const delta = timestamp - lastTime;

        // Solo avanzar texto si pasó suficiente tiempo
        if (delta > speed && charIndex < text.length) {
            const char = text[charIndex];
            if (char === "\n") displayedLines.push("");
            else {
                displayedLines[displayedLines.length - 1] += char;
            }
            charIndex++;
            lastTime = timestamp;
        }

        // Fondo
        ctx.fillStyle = "rgba(0, 0, 20, 0.8)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Estrellas
        stars.forEach(star => {
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
            ctx.fillStyle = "white";
            ctx.fill();

            star.y += star.speed;
            if (star.y > canvas.height) {
                star.y = 0;
                star.x = Math.random() * canvas.width;
            }
        });

        // Texto galáctico centrado
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        gradient.addColorStop(0, "#ff9a9e");
        gradient.addColorStop(0.25, "#fad0c4");
        gradient.addColorStop(0.5, "#fbc2eb");
        gradient.addColorStop(0.75, "#a18cd1");
        gradient.addColorStop(1, "#84fab0");

        ctx.font = "28px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = gradient;

        const totalHeight = displayedLines.length * 35;
        displayedLines.forEach((line, i) => {
            ctx.fillText(line, canvas.width/2, canvas.height/2 - totalHeight/2 + i*35);
        });

        requestAnimationFrame(animate);
    }

    animate();
}

// RESPONSIVE
window.addEventListener('resize', () => {
    const canvas = document.getElementById("universe");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});
