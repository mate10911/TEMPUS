const nombre = localStorage.getItem("nombre") || "vos";
const edad = Number(localStorage.getItem("edad")) || 18;
const horasPorDia = Number(localStorage.getItem("horas")) || 1;

// Siempre empieza a contar desde los 10 años y acumula hasta la edad actual
const edadDesde = 10;
const aniosAcumulados = Math.max(0, edad - edadDesde);

const horasYaGastadas = horasPorDia * (aniosAcumulados * 365);
const diasYaGastados = Math.round(horasYaGastadas / 24);

const totalHoras = horasYaGastadas;
const totalDias = diasYaGastados;
const totalAnos = (totalDias / 365).toFixed(1);

document.getElementById("titulo-pregunta").textContent =
    `${nombre}, ¿te hacés una idea de cuánto tiempo llevás en total viendo una pantalla?`;

const op1Dias = Math.max(1, Math.round(totalDias * 0.15));
const op2Dias = Math.max(2, Math.round(totalDias * 0.35));
const op3Dias = Math.max(3, Math.round(totalDias * 0.60));

const botones = [
    document.getElementById("op-1"),
    document.getElementById("op-2"),
    document.getElementById("op-3")
];

botones[0].textContent = `${op1Dias.toLocaleString()} días`;
botones[1].textContent = `${op2Dias.toLocaleString()} días`;
botones[2].textContent = `${op3Dias.toLocaleString()} días`;

const bloquePregunta = document.getElementById("bloque-pregunta");
const bloquePrevio = document.getElementById("bloque-previo");
const bloqueReal = document.getElementById("bloque-real");
const btnProseguir = document.getElementById("btn-proseguir");
let yaRespondio = false;

botones.forEach(function(boton) {
    boton.addEventListener("click", function() {
        if (yaRespondio) return;
        yaRespondio = true;

        boton.classList.add("incorrecta");

        setTimeout(function() {
            bloquePregunta.classList.remove("entrada-suave");
            bloquePregunta.classList.add("desmoronar");
        }, 420);

        setTimeout(function() {
            bloquePregunta.style.display = "none";
            bloquePrevio.classList.remove("oculto");
            bloquePrevio.classList.add("revelar-previo");
        }, 1550);
    });
});

btnProseguir.addEventListener("click", function() {
    bloquePrevio.classList.remove("revelar-previo");
    bloquePrevio.classList.add("difuminar-salida");

    setTimeout(function() {
        bloquePrevio.style.display = "none";

        document.getElementById("dato-real-principal").textContent =
            `${totalHoras.toLocaleString()} horas`;
        document.getElementById("dato-real-detalle").textContent =
            `Eso equivale a ${totalDias.toLocaleString()} días completos (unos ${totalAnos} años de tu vida).`;

        bloqueReal.classList.remove("oculto");
        bloqueReal.classList.add("revelar-real-lento");
    }, 900);
});

document.getElementById("btn-continuar-familia").addEventListener("click", function() {
    document.body.classList.add("salir");
    setTimeout(function() {
        window.location.href = "vida.html";
    }, 800);
});