const edad = Number(localStorage.getItem("edad")) || 18;
const horasPorDia = Number(localStorage.getItem("horas")) || 1;

const superaOchenta = edad >= 80;
const aniosProyectados = superaOchenta ? 10 : Math.max(1, 80 - edad);

const horasPantalla = horasPorDia * (aniosProyectados * 365);
const aniosCompletosPantalla = (horasPantalla / (24 * 365)).toFixed(1);

const fasePrevia = document.getElementById("fase-previa");
const faseGolpe = document.getElementById("fase-golpe");
const btnVerGolpe = document.getElementById("btn-ver-golpe");

btnVerGolpe.addEventListener("click", function() {
    fasePrevia.classList.add("salida-previa");

    setTimeout(function() {
        fasePrevia.style.display = "none";

        const etiquetaProyeccion = document.getElementById("etiqueta-proyeccion");
        const datoBajada = document.getElementById("dato-vida-bajada");

        document.getElementById("dato-vida-principal").textContent =
            `${aniosCompletosPantalla} años`;

        if (superaOchenta) {
            etiquetaProyeccion.textContent = `Si seguís así en los próximos ${aniosProyectados} años:`;
            datoBajada.textContent = `Ese es el tiempo total (de día y de noche, sin parar) que vas a pasar frente a una pantalla en los próximos ${aniosProyectados} años.`;
        } else {
            etiquetaProyeccion.textContent = "Si seguís así hasta los 80 años:";
            datoBajada.textContent = "Ese es el tiempo total (de día y de noche, sin parar) que vas a pasar frente a una pantalla en lo que te queda hasta los 80.";
        }

        faseGolpe.classList.remove("oculto");
        faseGolpe.classList.add("entrada-golpe");
    }, 950);
});

document.getElementById("btn-seguir-reflexion").addEventListener("click", function() {
    document.body.classList.add("salir");
    setTimeout(function() {
        window.location.href = "reflexion.html";
    }, 800);
});