let contadorNo = 0;

const btnSi = document.getElementById("si");
const btnNo = document.getElementById("no");
const pregunta = document.getElementById("pregunta");
const final = document.getElementById("final");
const contador = document.getElementById("contador");

// 💔 BOTÓN NO
btnNo.onclick = () => {
    contadorNo++;

    if (contadorNo < 4) {
        btnSi.style.position = "absolute";
        btnSi.style.left = Math.random() * (window.innerWidth - 120) + "px";
        btnSi.style.top = Math.random() * (window.innerHeight - 60) + "px";
    }

    if (contadorNo >= 4) {
        btnNo.innerText = "Sí 😅";
        btnSi.innerText = "Sí ❤️";
    }
};

// 💖 BOTÓN SÍ
btnSi.onclick = () => {
    pregunta.classList.add("hidden");
    final.classList.remove("hidden");
    iniciarContador();
    iniciarFotos();
    crearCorazones();
};

// ⏱️ CONTADOR DE AMOR (CAMBIA FECHA AQUÍ)
function iniciarContador() {
    const inicio = new Date("2023-10-22"); // 👈 cambia esta fecha

    setInterval(() => {
        const ahora = new Date();
        const diff = ahora - inicio;

        const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
        const horas = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutos = Math.floor((diff / (1000 * 60)) % 60);

        contador.innerText =
            `Llevamos juntos ${dias} días, ${horas} horas y ${minutos} minutos ❤️`;
    }, 1000);
}

// 📸 FOTOS + FRASES
const fotos = [
    "img/foto1.jpg",
    "img/foto2.jpg",
    "img/foto3.jpg",
    "img/foto4.jpg",
    "img/foto5.jpg",
    "img/foto6.jpg",
    "img/foto7.jpg",
    "img/foto8.jpg",
    "img/foto9.jpg",
    "img/foto10.jpg",
    "img/foto11.jpg",
    "img/foto12.jpg",
    "img/foto13.jpg"
];

const frases = [
    "Amándote cada día más ❤️",
    "Juntos por siempre 💕",
    "I & A 💕",
    "Gracias por hacer mi vida más bonita 💕",
    "Mi lugar favorito eres tú ❤️",
    "Mi mejor historia empieza contigo ❤️",
    "Eres mi persona favorita ❤️",
    "Contigo todo es más bonito ❤️",
    "Te elijo hoy y siempre ❤️",
    "Mi corazón es tuyo 💖",
    "Eres mi vida entera ❤️",
    "Eres el amor de mi vida ❤️",
    "Conocerte fue lo mejor que me pasó ❤️"
];

let i = 0;

function iniciarFotos() {
    const img = document.getElementById("foto");
    const frase = document.getElementById("fraseFoto");

    setInterval(() => {
        img.src = fotos[i];
        frase.innerText = frases[i];
        i = (i + 1) % fotos.length;
    }, 3000);
}

// ❤️ LLUVIA DE CORAZONES
function crearCorazones() {
    setInterval(() => {
        const h = document.createElement("div");
        h.className = "heart";
        h.innerText = "❤️";
        h.style.left = Math.random() * window.innerWidth + "px";
        h.style.fontSize = Math.random() * 30 + 10 + "px";
        document.body.appendChild(h);

        setTimeout(() => h.remove(), 5000);
    }, 200);
}
function irACarta(){
    window.location.href = "carta.html";
}