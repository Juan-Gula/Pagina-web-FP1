const videoPrincipal = document.getElementById("videoPrincipal");
const miniaturas = document.querySelectorAll(".thumb");

miniaturas.forEach(t => {
    t.onclick = () => {
        let archivo = t.getAttribute("data-video");
        videoPrincipal.src = "assets/gameplay/" + archivo;
        videoPrincipal.play();
    };
});

// Cargar primer video al iniciar la página
videoPrincipal.src = "assets/gameplay/PET.mp4";
                    