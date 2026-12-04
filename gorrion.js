 const versiculo = document.querySelector("details summary");
    const gorrion = document.getElementById("gorrion-cursor");

    versiculo.addEventListener("pointermove", (evento) => {
      if (evento.pointerType !== "mouse" || !gorrion.naturalWidth) return;

      gorrion.style.left = (evento.clientX - 1) + "px";
      gorrion.style.top = (evento.clientY - 13) + "px";
      gorrion.hidden = false;
      versiculo.style.cursor = "none";
    });

    versiculo.addEventListener("pointerleave", () => {
      gorrion.hidden = true;
      versiculo.style.cursor = "";
    });
    const reflexion = document.getElementById("reflexion");
    const contador = document.getElementById("contador");

    function actualizarContador() {
      contador.textContent = [...reflexion.value].length;
    }

    reflexion.addEventListener("input", actualizarContador);
    actualizarContador();

    const enlaceReflexion = document.getElementById("enlace-reflexion");

    enlaceReflexion.addEventListener("click", () => {
      reflexion.focus();
    });
    const botonImprimir = document.getElementById("imprimir");

    botonImprimir.addEventListener("click", () => {
      window.print();
    });
    const salmo = document.querySelector("details");
    let salmoEstabaAbierto = false;

    window.addEventListener("beforeprint", () => {
      const fecha = new Date();
      document.getElementById("fecha-reflexion").textContent =
        fecha.toLocaleDateString("es-MX", { dateStyle: "long" });
      document.getElementById("reflexion-impresa").textContent = reflexion.value;
      salmoEstabaAbierto = salmo.open;
      salmo.open = true;
    });

    window.addEventListener("afterprint", () => {
      salmo.open = salmoEstabaAbierto;
    });