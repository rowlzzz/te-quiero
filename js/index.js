
// ELEMENTOS HTML

const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');

const response = document.getElementById('response');

const fireflies = document.getElementById('fireflies');
const butterflies = document.getElementById('butterflies');

// CREAR LUCIERNAGAS

function createFireflies() {

    for (let i = 0; i < 45; i++) {

        const firefly = document.createElement('div');

        firefly.classList.add('firefly');

        firefly.style.left = Math.random() * 100 + '%';
        firefly.style.top = Math.random() * 100 + '%';

        firefly.style.setProperty(
            '--move-x',
            (Math.random() * 140 - 70) + 'px'
        );

        firefly.style.setProperty(
            '--move-y',
            (Math.random() * 120 - 60) + 'px'
        );

        firefly.style.setProperty(
            '--duration',
            (3 + Math.random() * 6) + 's'
        );

        firefly.style.setProperty(
            '--glow',
            (1 + Math.random() * 3) + 's'
        );

        firefly.style.animationDelay =
            (-Math.random() * 6) + 's';

        fireflies.appendChild(firefly);
    }
}

// CREAR MARIPOSAS

function createButterflies() {

    const cantidad = 12;

    for (let i = 0; i < cantidad; i++) {

        const butterfly = document.createElement('div');

        butterfly.classList.add('butterfly');

        butterfly.textContent = '🦋';

        butterfly.style.left =
            Math.random() * 90 + '%';

        butterfly.style.top =
            (15 + Math.random() * 75) + '%';

        butterfly.style.setProperty(
            '--move-x',
            (Math.random() * 100 - 50) + 'px'
        );

        butterfly.style.setProperty(
            '--move-x2',
            (Math.random() * 120 - 60) + 'px'
        );

        butterfly.style.setProperty(
            '--move-x3',
            (Math.random() * 100 - 50) + 'px'
        );

        butterfly.style.setProperty(
            '--move-x4',
            (Math.random() * 120 - 60) + 'px'
        );

        butterfly.style.setProperty(
            '--duration',
            (12 + Math.random() * 15) + 's'
        );

        butterfly.style.animationDelay =
            (-Math.random() * 15) + 's';

        butterflies.appendChild(butterfly);
    }
}

// OSCURECER EL PAISAJE AL ACERCARSE A NO

noBtn.addEventListener('mouseenter', () => {

    document.body.classList.add('no-hover');

});

// RESTAURAR LA ILUMINACION AL ALEJARSE

noBtn.addEventListener('mouseleave', () => {

    document.body.classList.remove('no-hover');

});



yesBtn.addEventListener('click', () => {

    document.body.classList.add('bouquet-mode');

});

// BOTON NO

noBtn.addEventListener('click', () => {

    response.textContent =
        'Gracias por responder con sinceridad.';

});

// INICIAR ANIMACIONES

createFireflies();
createButterflies();

// ESTRELLAS QUE ESCRIBEN EL MENSAJE

const starCanvas = document.getElementById('starText');
const calma = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let estrellas = [];
let inicio = 0;
let animacion = 0;

function prepararEstrellas() {
    const ancho = window.innerWidth;
    const alto = window.innerHeight;
    const escala = window.devicePixelRatio || 1;

    starCanvas.width = ancho * escala;
    starCanvas.height = alto * escala;
    starCanvas.getContext('2d').setTransform(escala, 0, 0, escala, 0, 0);

    // El texto se dibuja en un lienzo oculto y se convierte en puntos
    const molde = document.createElement('canvas');
    molde.width = ancho;
    molde.height = alto;
    const m = molde.getContext('2d');

    const lineas = ancho > alto
        ? ['Feliz primer mes', 'amor']
        : ['Feliz', 'primer mes', 'amor'];

    m.font = 'bold 100px Arial';
    const masLarga = Math.max(...lineas.map(l => m.measureText(l).width));
    const letra = Math.min(100 * ancho * 0.72 / masLarga, alto * 0.45 / lineas.length, 130);

    m.font = `bold ${letra}px Arial`;
    m.textAlign = 'center';
    m.textBaseline = 'middle';
    lineas.forEach((l, i) => m.fillText(l, ancho / 2, alto * 0.27 + i * letra * 1.15));

    const pixeles = m.getImageData(0, 0, ancho, alto).data;
    const paso = Math.max(4, Math.round(letra / 15));
    estrellas = [];

    for (let y = 0; y < alto; y += paso) {
        for (let x = 0; x < ancho; x += paso) {
            if (pixeles[(y * ancho + x) * 4 + 3] > 128) {
                estrellas.push({
                    x: x + (Math.random() - 0.5) * paso * 0.5,
                    y: y + (Math.random() - 0.5) * paso * 0.5,
                    x0: Math.random() * ancho,
                    y0: Math.random() * alto * 0.65,
                    r: paso * (0.24 + Math.random() * 0.16),
                    fase: Math.random() * 6.28
                });
            }
        }
    }
}

function pintarEstrellas(ahora) {
    const c = starCanvas.getContext('2d');
    const avance = calma ? 1 : Math.min((ahora - inicio) / 3500, 1);
    const suave = 1 - Math.pow(1 - avance, 3);

    c.clearRect(0, 0, window.innerWidth, window.innerHeight);
    c.fillStyle = '#fff1a8';

    for (const e of estrellas) {
        c.globalAlpha = calma ? 1 : 0.75 + 0.25 * Math.sin(ahora / 500 + e.fase);
        c.beginPath();
        c.arc(e.x0 + (e.x - e.x0) * suave, e.y0 + (e.y - e.y0) * suave, e.r, 0, 6.28);
        c.fill();
    }

    animacion = requestAnimationFrame(pintarEstrellas);
}

function mostrarMensaje() {
    cancelAnimationFrame(animacion);
    prepararEstrellas();
    animacion = requestAnimationFrame(pintarEstrellas);
}

yesBtn.addEventListener('click', () => {
    inicio = performance.now();
    mostrarMensaje();
});

window.addEventListener('resize', () => {
    if (document.body.classList.contains('bouquet-mode')) mostrarMensaje();
});

// TULIPANES: ABRIR Y CERRAR EL RAMO

const ramoScene = document.getElementById('ramoScene');

document.querySelectorAll('.tulipan').forEach(flor => {
    flor.addEventListener('click', () => ramoScene.classList.add('abierto'));
});

document.getElementById('volverBtn').addEventListener('click', () => {
    ramoScene.classList.remove('abierto');
});
