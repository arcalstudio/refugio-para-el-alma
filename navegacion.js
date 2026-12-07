(() => {
    'use strict';
    const vistas = ['inicio', 'reflexiones', 'musica', 'oracion', 'promesas'];
    const audio = document.getElementById('audio-refugio');
    const reproductor = document.getElementById('reproductor-global');
    const estado = document.getElementById('estado-audio');
    const menu = document.getElementById('menu-refugio');
    const volumenFinal = 0.25;
    const duracion = 4000;
    let intentoAutomatico = false;
    let entradaHecha = false;
    let intervalo = null;
    let volumenAnterior = 0;
    let vistaActual = null;
    let ultimaRuta = null;
    history.scrollRestoration = 'manual';

    try { audio.volume = 0; } catch (_) { /* El dispositivo controla el volumen. */ }
    audio.addEventListener('playing', () => {
        estado.textContent = 'Reproduciendo';
        if (entradaHecha) return;
        entradaHecha = true;
        // Si el visitante o el dispositivo ya eligió otro volumen, no lo alteramos.
        if (audio.volume !== 0) return;
        volumenAnterior = audio.volume;
        const inicio = performance.now();
        intervalo = setInterval(() => {
            if (audio.volume !== volumenAnterior) {
                clearInterval(intervalo); intervalo = null; return;
            }
            if (audio.paused) {
                clearInterval(intervalo); intervalo = null; audio.volume = volumenFinal; return;
            }
            const progreso = Math.min((performance.now() - inicio) / duracion, 1);
            audio.volume = progreso * volumenFinal;
            volumenAnterior = audio.volume;
            if (progreso >= 1) { clearInterval(intervalo); intervalo = null; }
        }, 50);
    });
    audio.addEventListener('pause', () => {
        if (intervalo !== null) {
            clearInterval(intervalo); intervalo = null;
            if (audio.volume === volumenAnterior) audio.volume = volumenFinal;
        }
        estado.textContent = audio.ended ? 'Melodía finalizada' : 'En pausa';
    });
    audio.addEventListener('ended', () => { estado.textContent = 'Melodía finalizada'; });
    const avisoError = () => { estado.textContent = 'No se encontró o no se pudo abrir el audio'; };
    audio.addEventListener('error', avisoError);
    audio.querySelector('source').addEventListener('error', avisoError);

    function iniciarMusica() {
        reproductor.hidden = false;
        document.body.classList.add('reproductor-activo');
        if (intentoAutomatico) return; // No reiniciar ni romper una pausa elegida.
        intentoAutomatico = true;
        estado.textContent = 'Cargando música…';
        const promesa = audio.play();
        if (promesa) promesa.catch(error => {
            if (error.name === 'NotAllowedError') estado.textContent = 'Pulsa ▶ si el navegador bloqueó el inicio';
            else avisoError();
        });
    }

    function leerRuta() {
        try { return decodeURIComponent(location.hash.slice(1)) || 'inicio'; }
        catch (_) { return 'inicio'; }
    }

function vistaDe(ruta) {
    if (ruta === 'reflexiones' || ruta === 'fuerza-para-seguir') return 'reflexiones';
    if (ruta === 'musica' || ruta === 'levantate-una-vez-mas') return 'musica';
    if (ruta === 'oracion') return 'oracion';
    if (ruta === 'promesas') return 'promesas';

    return 'inicio';
}

    function mostrarRuta(ruta, forzar = false) {
        if (!forzar && ruta === ultimaRuta) return;
        ultimaRuta = ruta;
        const nuevaVista = vistaDe(ruta);
        if (nuevaVista !== vistaActual) {
            const visor = document.getElementById('visor-imagen');
            if (visor.open) visor.close();
            if (nuevaVista === 'inicio') {
                terminadas.clear();
                titulo.classList.remove('destello');
            }

for (const vista of vistas) {

    document.getElementById('vista-' + vista).hidden =
        vista !== nuevaVista;

    const hojaEstilos = document.getElementById('css-' + vista);

    if (hojaEstilos) {
        hojaEstilos.media =
            vista === nuevaVista ? 'all' : 'not all';
    }

}
            menu.querySelectorAll('a').forEach(enlace => {
                if (enlace.dataset.ruta === nuevaVista) enlace.setAttribute('aria-current', 'page');
                else enlace.removeAttribute('aria-current');
            });

document.title = ({
     inicio: 'Refugio para el alma',
     reflexiones: 'Reflexiones | Refugio para el alma',
     musica: 'Música para el alma | Refugio para el alma',
     oracion: 'A solas con Dios | Refugio para el alma',
     promesas: 'Promesas de Dios | Refugio para el alma'
 })[nuevaVista];

if (nuevaVista === 'musica') iniciarMusica();

vistaActual = nuevaVista;

        }
        if (['fuerza-para-seguir','levantate-una-vez-mas','reflexion'].includes(ruta)) {
            const destino = document.getElementById(ruta);
            if (ruta === 'fuerza-para-seguir') destino.classList.add('visible');
            requestAnimationFrame(() => requestAnimationFrame(() => {
                if (ultimaRuta === ruta) destino.scrollIntoView({block:'start'});
            }));
        } else {
            // Sin animación de scroll al cambiar de sección, aunque Inicio use scroll suave.
            window.scrollTo({top:0, behavior:'instant'});
        }
    }
    document.addEventListener('click', evento => {
        if (evento.defaultPrevented || evento.button !== 0 || evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.altKey) return;
        const enlace = evento.target.closest('a[data-ruta]');
        if (!enlace) return;
        evento.preventDefault();
        const ruta = enlace.dataset.ruta;
        if (location.hash !== '#' + ruta) history.pushState(null, '', '#' + ruta);
        // El play se llama dentro del clic real, sin esperar una carga de página.
        mostrarRuta(ruta, true);
    });
    window.addEventListener('popstate', () => mostrarRuta(leerRuta()));
    window.addEventListener('hashchange', () => mostrarRuta(leerRuta()));
    document.getElementById('ir-reproductor').addEventListener('click', () => {
        audio.focus();
    });

    // Conservar la animación de las cuatro palabras y su luz final.
    const titulo = document.getElementById('inicio');
    const palabras = [...titulo.querySelectorAll('span')];
    const terminadas = new Set();
    palabras.forEach(palabra => {
        palabra.addEventListener('animationend', evento => {
            if (evento.animationName !== 'reunir-titulo') return;
            terminadas.add(palabra);
            if (terminadas.size === palabras.length) titulo.classList.add('destello');
        });
    });

    // El contador se consulta una sola vez por carga; la sesión evita POST repetido.
    async function consultarVisitas() {
        const contador = document.getElementById('total-visitas');
        const URL_API = 'https://refugio-contador.holy-forest-8cbd.workers.dev/visitas';
        try {
            let sessionId = sessionStorage.getItem('refugio-sesion-id');
            if (!sessionId) {
                sessionId = crypto.randomUUID();
                sessionStorage.setItem('refugio-sesion-id', sessionId);
            }
            const visitaRegistrada = sessionStorage.getItem('refugio-visita-registrada') === 'si';
            const respuesta = await fetch(URL_API, {
                method: visitaRegistrada ? 'GET' : 'POST',
                headers: visitaRegistrada
                    ? {}
                    : {'Content-Type': 'application/json'},
                ...(!visitaRegistrada
                    ? {body: JSON.stringify({sessionId})}
                    : {}),
                cache: 'no-store'
            });
            if (!respuesta.ok) throw new Error('Error al consultar visitas');
            const datos = await respuesta.json();
            if (!visitaRegistrada) sessionStorage.setItem('refugio-visita-registrada','si');
            contador.textContent = datos.total.toLocaleString('es-MX');
        } catch(error) {
            console.error('Error del contador:', error);
            contador.textContent = '—';
        }
    }
    mostrarRuta(leerRuta());
    consultarVisitas();
})();
