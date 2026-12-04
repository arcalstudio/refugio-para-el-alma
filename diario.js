/* Diario local: nunca transmite las reflexiones por Internet. */
(() => {
    const clave = 'refugio-diario-v1';
    const caja = document.getElementById('reflexion');
    const guardar = document.getElementById('diario-guardar');
    const nueva = document.getElementById('diario-nueva');
    const lista = document.getElementById('diario-lista');
    const vacio = document.getElementById('diario-vacio');
    const estado = document.getElementById('diario-estado');
    let actual = null;
    let textoGuardado = '';
    let disponible = true;

    function leer() {
        const datos = JSON.parse(localStorage.getItem(clave) || '[]');
        if (!Array.isArray(datos) || !datos.every(e => e && typeof e.id === 'string' && typeof e.texto === 'string' && typeof e.fecha === 'string' && Number.isFinite(Date.parse(e.fecha)))) {
            throw new Error('Datos del diario no válidos');
        }
        return datos;
    }
    function escribir(datos) {
        localStorage.setItem(clave, JSON.stringify(datos));
    }
    function error() {
        estado.textContent = 'No se pudo acceder a las reflexiones guardadas. Revisa los permisos o el espacio del navegador; tu texto sigue en el recuadro.';
    }
    function editar(id, texto) {
        actual = id;
        textoGuardado = texto;
        caja.value = texto;
        caja.dispatchEvent(new Event('input', {bubbles:true}));
        guardar.textContent = id ? 'Actualizar reflexión 🌿' : 'Guardar reflexión 🌿';
        caja.focus();
    }
    function confirmarCambio() {
        return caja.value === textoGuardado || window.confirm('Tienes cambios sin guardar. ¿Deseas descartarlos?');
    }
    function mostrar() {
        let entradas;
        try { entradas = leer(); }
        catch (e) { error(); return; }
        lista.replaceChildren();
        vacio.hidden = entradas.length > 0;
        entradas.sort((a,b) => Date.parse(b.fecha) - Date.parse(a.fecha));
        entradas.forEach(entrada => {
            const item = document.createElement('li');
            const fecha = document.createElement('time');
            fecha.dateTime = entrada.fecha;
            fecha.textContent = new Date(entrada.fecha).toLocaleString('es-MX', {dateStyle:'long',timeStyle:'short'});
            const texto = document.createElement('p');
            texto.textContent = entrada.texto;
            const acciones = document.createElement('div');
            acciones.className = 'diario-botones';
            const abrir = document.createElement('button');
            abrir.type = 'button';
            abrir.textContent = 'Abrir / editar';
            abrir.addEventListener('click', () => {
                if (!confirmarCambio()) return;
                editar(entrada.id, entrada.texto);
                estado.textContent = 'Reflexión abierta. Puedes editarla o imprimirla.';
            });
            const eliminar = document.createElement('button');
            eliminar.type = 'button';
            eliminar.className = 'diario-eliminar';
            eliminar.textContent = 'Eliminar';
            eliminar.addEventListener('click', () => {
                if (!window.confirm('¿Eliminar esta reflexión guardada? Esta acción no se puede deshacer.')) return;
                try {
                    escribir(leer().filter(e => e.id !== entrada.id));
                    if (actual === entrada.id) {
                        actual = null;
                        textoGuardado = '';
                        guardar.textContent = 'Guardar reflexión 🌿';
                        caja.dispatchEvent(new Event('input', {bubbles:true}));
                    }
                    mostrar();
                    estado.textContent = 'Reflexión eliminada del diario.';
                } catch (e) { error(); }
            });
            acciones.append(abrir, eliminar);
            item.append(fecha, texto, acciones);
            lista.append(item);
        });
    }
    try { leer(); }
    catch(e) { disponible = false; guardar.disabled = true; error(); }
    guardar.addEventListener('click', () => {
        if (!disponible) return;
        const texto = caja.value;
        if (!texto.trim()) { estado.textContent = 'Escribe una reflexión antes de guardarla.'; caja.focus(); return; }
        try {
            const entradas = leer();
            const existente = entradas.find(e => e.id === actual);
            if (actual && !existente) { estado.textContent = 'Esta entrada ya no está guardada. Pulsa Nueva reflexión para comenzar otra o copia tu texto.'; return; }
            const id = actual || (typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`);
            const entrada = {id, texto, fecha: existente ? existente.fecha : new Date().toISOString()};
            escribir(existente ? entradas.map(e => e.id === id ? entrada : e) : [...entradas, entrada]);
            actual = id;
            textoGuardado = texto;
            guardar.textContent = 'Actualizar reflexión 🌿';
            mostrar();
            estado.textContent = existente ? 'Reflexión actualizada en este navegador.' : 'Reflexión guardada en este navegador. 🌿';
        } catch (e) { error(); }
    });
    nueva.addEventListener('click', () => {
        if (!confirmarCambio()) return;
        editar(null, '');
        estado.textContent = 'Puedes comenzar una nueva reflexión.';
    });
    // Descargar una copia del diario sin enviar datos a ningún servidor.
    const exportar = document.createElement('button');
    exportar.type = 'button';
    exportar.id = 'diario-exportar';
    exportar.textContent = 'Descargar mi diario ↓';
    const estadoExportar = document.createElement('p');
    estadoExportar.setAttribute('role', 'status');
    estadoExportar.className = 'diario-privacidad';
    estadoExportar.textContent = 'La copia contiene tus oraciones en texto sin cifrar. Guárdala en un lugar privado.';
    const importar = document.createElement('button');
    importar.type = 'button';
    importar.id = 'diario-importar';
    importar.textContent = 'Importar mi diario ↑';
    const selector = document.createElement('input');
    selector.type = 'file';
    selector.accept = '.json,application/json';
    selector.hidden = true;
    const accionesCopia = document.createElement('div');
    accionesCopia.className = 'diario-acciones';
    accionesCopia.append(exportar, importar, selector);
    vacio.before(accionesCopia, estadoExportar);

    // Validar toda la copia antes de escribir; nunca reemplazar entradas locales.
    function validarCopia(copia) {
        if (!copia || copia.formato !== 'refugio-diario' || copia.version !== 1 ||
            !Array.isArray(copia.entradas)) {
            throw new Error('Formato de copia no compatible.');
        }
        return copia.entradas.map(e => {
            if (!e || typeof e.id !== 'string' || !e.id.trim() ||
                typeof e.texto !== 'string' || !e.texto.trim() ||
                typeof e.fecha !== 'string' || !Number.isFinite(Date.parse(e.fecha))) {
                throw new Error('La copia contiene una reflexión no válida.');
            }
            return {id: e.id, texto: e.texto, fecha: e.fecha};
        });
    }
    function combinarEntradas(locales, nuevas) {
        const resultado = [...locales];
        const ids = new Map(locales.map(e => [e.id, e]));
        let agregadas = 0, repetidas = 0, conflictos = 0;
        for (const entrada of nuevas) {
            const previa = ids.get(entrada.id);
            if (previa) {
                if (previa.texto === entrada.texto && Date.parse(previa.fecha) === Date.parse(entrada.fecha)) repetidas++;
                else conflictos++;
                continue;
            }
            resultado.push(entrada);
            ids.set(entrada.id, entrada);
            agregadas++;
        }
        return {resultado, agregadas, repetidas, conflictos};
    }
    importar.addEventListener('click', () => selector.click());
    selector.addEventListener('change', async () => {
        const archivo = selector.files[0];
        selector.value = '';
        if (!archivo) return;
        importar.disabled = true;
        try {
            if (archivo.size > 5 * 1024 * 1024) throw new Error('La copia supera el límite de 5 MB.');
            let copia;
            try { copia = JSON.parse((await archivo.text()).replace(/^\uFEFF/, '')); }
            catch (e) { throw new Error('No se pudo leer el archivo JSON.'); }
            const nuevas = validarCopia(copia);
            if (!nuevas.length) {
                estadoExportar.textContent = 'La copia no contiene reflexiones.';
                return;
            }
            if (!window.confirm(`¿Importar ${nuevas.length} reflexión(es)? Se conservarán tus entradas actuales.`)) return;
            const {resultado, agregadas, repetidas, conflictos} = combinarEntradas(leer(), nuevas);
            if (agregadas) escribir(resultado);
            disponible = true;
            guardar.disabled = false;
            mostrar();
            estadoExportar.textContent = `Importadas: ${agregadas}. Ya guardadas: ${repetidas}. Conflictos omitidos: ${conflictos}.` +
                (conflictos ? ' Se conservaron las versiones locales; revisa las distintas en tu copia de seguridad.' : ' Tu diario actual se conservó.');
        } catch (e) {
            estadoExportar.textContent = 'No se pudo importar: ' + (e.message || 'Error de almacenamiento.') + ' Revisa el archivo o el espacio disponible.';
        } finally {
            importar.disabled = false;
        }
    });

    exportar.addEventListener('click', () => {
        let url;
        let enlace;
        try {
            const entradas = leer();
            if (!entradas.length) {
                estadoExportar.textContent = 'Todavía no tienes reflexiones guardadas para descargar.';
                return;
            }
            const copia = {
                formato: 'refugio-diario',
                version: 1,
                exportado: new Date().toISOString(),
                entradas
            };
            const archivo = new Blob([JSON.stringify(copia, null, 2)], {
                type: 'application/json;charset=utf-8'
            });
            url = URL.createObjectURL(archivo);
            enlace = document.createElement('a');
            enlace.href = url;
            const hoy = new Date();
            const fecha = `${hoy.getFullYear()}-${String(hoy.getMonth()+1).padStart(2,'0')}-${String(hoy.getDate()).padStart(2,'0')}`;
            enlace.download = `mi-diario-refugio-${fecha}.json`;
            document.body.append(enlace);
            enlace.click();
            estadoExportar.textContent = `Copia preparada: ${entradas.length} reflexión(es). Revisa Descargas y guarda el archivo en privado.`;
        } catch (e) {
            estadoExportar.textContent = 'No se pudo preparar la copia. Tus reflexiones no se han modificado.';
        } finally {
            if (enlace) enlace.remove();
            if (url) setTimeout(() => URL.revokeObjectURL(url), 30000);
        }
    });
    window.addEventListener('storage', e => { if (e.key === clave || e.key === null) mostrar(); });
    if (disponible) mostrar();
})();
