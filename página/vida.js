const edad = Number(localStorage.getItem("edad")) || 18;
const horasPorDia = Number(localStorage.getItem("horas")) || 1;

const aniosRestantes = Math.max(10, 80 - edad);
const horasPantalla = horasPorDia * (aniosRestantes * 365);
const aniosCompletosPantalla = (horasPantalla / (24 * 365)).toFixed(1);

const fasePrevia = document.getElementById("fase-previa");
const faseGolpe = document.getElementById("fase-golpe");
const btnVerGolpe = document.getElementById("btn-ver-golpe");

btnVerGolpe.addEventListener("click", function() {
    fasePrevia.classList.add("salida-previa");

    setTimeout(function() {
        fasePrevia.style.display = "none";

        document.getElementById("dato-vida-principal").textContent =
            `${aniosCompletosPantalla} años`;

        document.getElementById("dato-vida-bajada").textContent =
            `Ese es el tiempo total (de día y de noche, sin parar) que vas a pasar frente a una pantalla en lo que te queda hasta los 80.`;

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