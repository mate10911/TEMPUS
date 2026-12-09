const botonContinuar = document.getElementById("btn-calcular"); 
botonContinuar.addEventListener("click", function() {
    const nombre = document.getElementById("nombre").value.trim();
    if (nombre === "") {
        alert("Por favor, ingresá tu nombre para continuar.");
        return;
    }
    localStorage.setItem("nombre", nombre);
    document.body.classList.add("salir");
    setTimeout(function() {
        window.location.href = "edad.html";
    }, 800);
});
