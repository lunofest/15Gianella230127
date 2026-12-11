let musica = null;
let reproduciendo = false;

function ingresar() {
    document.getElementById("intro").classList.add("intro--oculto");

    if (!musica) {
        musica = new Audio("assets/musica.mp3");
        musica.loop = true;
    }

    musica.play().then(() => {
        reproduciendo = true;
        document.getElementById("floatingBtn").style.display = "flex";
    }).catch(() => {
        document.getElementById("floatingBtn").style.display = "flex";
    });
}

function toggleMusica() {
    if (!musica) return;

    if (reproduciendo) {
        musica.pause();
        reproduciendo = false;
        document.getElementById("floatingBtn").innerHTML = `<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>`;
    } else {
        musica.play();
        reproduciendo = true;
        document.getElementById("floatingBtn").innerHTML = `<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>`;
    }
}

function toggleCuenta() {
    const cuenta = document.getElementById("cuenta");
    cuenta.classList.toggle("regalos__cuenta--abierto");
}

function copiarAlias(btn) {
    const alias = "Gianecjs";
    navigator.clipboard.writeText(alias).then(() => {
        btn.textContent = "¡COPIADO!";
        setTimeout(() => {
            btn.textContent = "Copiar";
        }, 1500);
    });
}

function enviarWhatsApp(e) {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const asistencia = document.querySelector('input[name="asistencia"]:checked');
    const alimentacion = document.querySelector('input[name="alimentacion"]:checked');
    const mensaje = document.getElementById("mensaje").value.trim();

    if (!nombre || !asistencia) return;

    let texto = `Hola mi nombre es ${nombre},\nquiero confirmar que ${asistencia.value}`;

    texto += `\nRestricción alimenticia: ${alimentacion ? alimentacion.value : "No especificada"}`;

    if (mensaje) {
        texto += `\nMensaje: ${mensaje}`;
    }

    const url = `https://wa.me/542477607031?text=${encodeURIComponent(texto)}`;
    window.open(url, "_blank");

    document.getElementById("formConfirmacion").reset();

    document.getElementById("formConfirmacion").scrollIntoView({ behavior: "smooth" });
}

function enviarCancion(e) {
    e.preventDefault();

    const cancion = document.getElementById("cancion").value.trim();

    if (!cancion) return;

    const texto = `Hola, quiero pedir esta canción para la playlist: ${cancion}`;
    const url = `https://wa.me/542477638168?text=${encodeURIComponent(texto)}`;
    window.open(url, "_blank");

    document.getElementById("formPlaylist").reset();
}

const targetDate = new Date("January 23, 2027 21:00:00").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const diff = targetDate - now;

    if (diff <= 0) {
        document.getElementById("dias").textContent = "00";
        document.getElementById("horas").textContent = "00";
        document.getElementById("minutos").textContent = "00";
        document.getElementById("segundos").textContent = "00";
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById("dias").textContent = String(days).padStart(2, "0");
    document.getElementById("horas").textContent = String(hours).padStart(2, "0");
    document.getElementById("minutos").textContent = String(minutes).padStart(2, "0");
    document.getElementById("segundos").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);


// Fade up al hacer scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("fade-up--visible");
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll("main section").forEach(s => {
    s.classList.add("fade-up");
    observer.observe(s);
});


// Galería de fotos
if (typeof Swiper !== "undefined") {
    new Swiper(".mySwiper", {
        effect: "cards",
        grabCursor: true,
    });
}

if (typeof $ !== "undefined" && $.fancybox) {
    $(".fancybox").fancybox({
        buttons: [
            "zoom",
            "slideShow",
            "fullScreen",
            "thumbs",
            "close"
        ],
        loop: true,
        infobar: true,
        arrows: true,
        protect: true,
        animationEffect: "fade",
        transitionEffect: "slide",
        transitionDuration: 500,
        touch: {
            vertical: false
        },
        autoFocus: false
    });
}
