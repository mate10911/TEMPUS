const edad = Number(localStorage.getItem("edad")) || 18;
const horasPorDia = Number(localStorage.getItem("horas")) || 1;

const horizonteAnios = Math.max(5, 45 - Math.min(edad, 40));
const diasHorizonte = horizonteAnios * 365;

const horasBaseFamilia = edad < 18 ? 1.8 : 0.65;
const diasFamiliaSinPantalla = Math.max(
    1,
    Math.round((horasBaseFamilia * diasHorizonte) / 24)
);

const porcentajeDespierto = Math.min(85, Math.max(1, Math.round((horasPorDia / 16) * 100)));
const horasPantallaFuturas = Math.round(horasPorDia * diasHorizonte);
const diasPantallaFuturos = Math.round(horasPantallaFuturas / 24);

document.getElementById("num-pantalla").textContent =
    diasPantallaFuturos.toLocaleString();

if (horasPorDia <= 2) {
    const diasFamiliaRestantes = diasFamiliaSinPantalla;

    document.getElementById("num-familia").textContent =
        diasFamiliaRestantes.toLocaleString();

    document.getElementById("dato-impacto").textContent =
        `${diasFamiliaRestantes.toLocaleString()} días.`;

    document.getElementById("bajada-1").textContent =
        `Es el margen estimado con tu familia en los próximos ${horizonteAnios} años.`;

    document.getElementById("bajada-2").textContent =
        `Con ${horasPorDia} h al día (${porcentajeDespierto}% despierto), el tiempo pasa igual y ese margen no crece.`;

    document.getElementById("cierre-seco").textContent =
        `Lo que no se comparte hoy, mañana ya no entra en el calendario.`;
} else {
    const factorReduccion = Math.min(0.75, Math.max(0.1, (horasPorDia - 2) * 0.1));
    const diasFamiliaReales = Math.max(
        1,
        Math.round(diasFamiliaSinPantalla * (1 - factorReduccion))
    );
    const diasPerdidos = Math.max(1, diasFamiliaSinPantalla - diasFamiliaReales);

    document.getElementById("num-familia").textContent =
        diasFamiliaReales.toLocaleString();

    document.getElementById("dato-impacto").textContent =
        `${diasFamiliaReales.toLocaleString()} días.`;

    document.getElementById("bajada-1").textContent =
        `Te quedan en los próximos ${horizonteAnios} años con tu familia si mantenés ${horasPorDia} h diarias de pantalla.`;

    document.getElementById("bajada-2").textContent =
        `Ocupa el ${porcentajeDespierto}% de tus horas despierto y te resta ${diasPerdidos.toLocaleString()} días con ellos.`;

    document.getElementById("cierre-seco").textContent =
        `La pantalla espera; tu familia no.`;
}

document.getElementById("btn-reiniciar").addEventListener("click", function() {
    document.body.classList.add("salir");
    setTimeout(function() {
        window.location.href = "inicio.html";
    }, 800);
});