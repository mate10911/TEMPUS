const paso1 = document.getElementById("paso-1");
const paso2 = document.getElementById("paso-2");
const paso3 = document.getElementById("paso-3");
const textoRespuesta = document.getElementById("texto-respuesta");

function cambiarPaso(actual, siguiente) {
    actual.classList.remove("entrada-lenta");
    actual.classList.add("salida-lenta");

    setTimeout(function() {
        actual.style.display = "none";
        siguiente.classList.remove("oculto");
        siguiente.classList.add("entrada-lenta");
    }, 800);
}

document.getElementById("btn-paso-1").addEventListener("click", function() {
    cambiarPaso(paso1, paso2);
});

document.getElementById("btn-no").addEventListener("click", function() {
    textoRespuesta.textContent = "Entonces dejame ayudarte a dimensionarlo.";
    cambiarPaso(paso2, paso3);
});

document.getElementById("btn-si").addEventListener("click", function() {
    textoRespuesta.textContent = "Creo que todavía no dimensionás lo que representa en verdad. Dejame mostrarte.";
    cambiarPaso(paso2, paso3);
});

document.getElementById("btn-hacia-familia").addEventListener("click", function() {
    document.body.classList.add("salir");
    setTimeout(function() {
        window.location.href = "familia.html";
    }, 800);
});