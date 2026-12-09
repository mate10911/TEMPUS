const botonGuardar = document.getElementById("btn-guardar");

botonGuardar.addEventListener("click", function() {
    const valorEdad = document.getElementById("edad").value;
    const edad = Number(valorEdad);
    if (valorEdad === "" || isNaN(edad) || edad <= 0) {
        alert("Ingresá una edad válida mayor a 0.");
        return;
    }
    localStorage.setItem("edad", edad);
    document.body.classList.add("salir");
    setTimeout(function() {
        window.location.href = "horas.html";
    }, 800);
});
