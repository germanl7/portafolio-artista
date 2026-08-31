/* =========================
CONFIGURACIÓN
========================= */

const numeroWhatsApp = "573000000000";

/* =========================
MENÚ MÓVIL
========================= */

const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {


nav.classList.toggle("active");

menuBtn.textContent =
    nav.classList.contains("active")
        ? "✕"
        : "☰";


});

document.querySelectorAll(".nav a").forEach(link => {


link.addEventListener("click", () => {

    nav.classList.remove("active");

    menuBtn.textContent = "☰";

});


});

/* =========================
REPRODUCTOR VISUAL
========================= */

const playButtons =
document.querySelectorAll(".play-btn");

let currentSong = null;
let timer = null;

playButtons.forEach(button => {

 
button.addEventListener("click", () => {

    const song =
        button.closest(".song");

    const progress =
        song.querySelector(".song-progress");

    const allButtons =
        document.querySelectorAll(".play-btn");

    const allProgress =
        document.querySelectorAll(".song-progress");


    /* Detener canción anterior */

    if (currentSong && currentSong !== song) {

        clearInterval(timer);

    }


    /* Reiniciar todos */

    allButtons.forEach(btn => {

        btn.textContent = "▶";
        btn.classList.remove("playing");

    });

    allProgress.forEach(bar => {

        bar.style.width = "0%";

    });


    /* Pausar */

    if (currentSong === song) {

        currentSong = null;

        button.textContent = "▶";
        button.classList.remove("playing");

        clearInterval(timer);

        return;

    }


    /* Reproducir */

    currentSong = song;

    button.textContent = "Ⅱ";
    button.classList.add("playing");


    let progressValue = 0;


    timer = setInterval(() => {

        progressValue += 0.7;

        progress.style.width =
            `${progressValue}%`;


        if (progressValue >= 100) {

            clearInterval(timer);

            button.textContent = "▶";

            button.classList.remove("playing");

            progress.style.width = "0%";

            currentSong = null;

        }

    }, 100);

});


});

/* =========================
FORMULARIO DE CONTRATACIÓN
========================= */

const bookingForm =
document.getElementById("bookingForm");

bookingForm.addEventListener("submit", event => {


event.preventDefault();


const name =
    document.getElementById("name")
    .value
    .trim();


const phone =
    document.getElementById("phone")
    .value
    .trim();


const eventType =
    document.getElementById("eventType")
    .value;


const eventDate =
    document.getElementById("eventDate")
    .value;


const details =
    document.getElementById("details")
    .value
    .trim();


if (!name || !phone || !eventType) {

    alert(
        "Completa los campos obligatorios."
    );

    return;

}


const mensaje = `


🎵 SOLICITUD DE CONTRATACIÓN - SONORA

👤 Nombre:
${name}

📱 WhatsApp:
${phone}

🎉 Tipo de evento:
${eventType}

📅 Fecha:
${eventDate || "Por confirmar"}

📝 Detalles:
${details || "No especificados"}

Hola SONORA, quiero solicitar una cotización para mi evento.
`;


const url =
    `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;


window.open(url, "_blank");


});

/* =========================
BOTÓN VOLVER ARRIBA
========================= */

const topBtn =
document.getElementById("topBtn");

window.addEventListener("scroll", () => {


if (window.scrollY > 500) {

    topBtn.classList.add("show");

} else {

    topBtn.classList.remove("show");

}


});

topBtn.addEventListener("click", () => {


window.scrollTo({
    top: 0,
    behavior: "smooth"
});


});

/* =========================
ANIMACIONES
========================= */

const animatedElements =
document.querySelectorAll(
".artist-content, .artist-image, .song, .event, .gallery-item, .video-card, .booking-form, .booking-content"
);

const observer =
new IntersectionObserver(
entries => {


        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

            }

        });

    },
    {
        threshold: 0.12
    }
);


animatedElements.forEach(element => {


element.classList.add("animate");

observer.observe(element);


});

/* =========================
ESTILOS DE ANIMACIÓN
========================= */

const animationStyle =
document.createElement("style");

animationStyle.textContent = `

.animate {
opacity: 0;
transform: translateY(25px);
transition:
opacity 0.7s ease,
transform 0.7s ease;
}

.animate.visible {
opacity: 1;
transform: translateY(0);
}

`;

document.head.appendChild(animationStyle);

/* =========================
HEADER AL HACER SCROLL
========================= */

const header =
document.getElementById("header");

window.addEventListener("scroll", () => {


if (window.scrollY > 40) {

    header.style.background =
        "rgba(5,5,5,0.97)";

} else {

    header.style.background =
        "rgba(9,9,9,0.88)";

}


});
