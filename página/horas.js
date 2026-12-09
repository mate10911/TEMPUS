const botonHoras = document.getElementById("btn-calcular-horas");

botonHoras.addEventListener("click", function() {
    const valorHoras = document.getElementById("horas").value;
    const horas = Number(valorHoras);
    if (valorHoras === "" || isNaN(horas) || horas <= 0 || horas > 24) {
        alert("Ingresá una cantidad de horas válida entre 1 y 24.");
        return;
    }
    localStorage.setItem("horas", horas);
    document.body.classList.add("salir");

    setTimeout(function() {
        window.location.href = "pregunta.html";
    }, 800);
});