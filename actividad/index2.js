function mostrarNombre() {
    document.addEventListener("DOMContentLoaded", function () {
        let nombre = localStorage.getItem("usuarioNombre");
        let saludo = document.getElementById("saludo");

        if (saludo) {
            if (nombre) {
                saludo.textContent = `Hola ${nombre}!!!`;
            } else {
                saludo.textContent = "Hola!!!";
            }
        }
    });
}
