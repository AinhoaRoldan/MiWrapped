// Cada escucha es un array con: canción, artista y minutos
let plays = [
    ["Columbia", "Quevedo", 3],
    ["Cuando nadie ve", "Morat", 4],
    ["Cruel Summer", "Taylor Swift", 3],
    ["Columbia", "Quevedo", 3],
    ["Como camarón", "Estopa", 4],
    ["Levitating", "Dua Lipa", 3],
    ["La reina", "Lola Índigo", 3],
    ["Cuando nadie ve", "Morat", 4],
    ["Anti-Hero", "Taylor Swift", 3],
    ["Sin documentos", "Los Rodríguez", 5],
    ["Columbia", "Quevedo", 3],
    ["Vamos a la playa", "Quevedo", 3],
    ["Cruel Summer", "Taylor Swift", 3],
    ["Houdini", "Dua Lipa", 3],
    ["Tu jardín con enanitos", "Melendi", 4],
    ["Como camarón", "Estopa", 4],
    ["Cruel Summer", "Taylor Swift", 3],
    ["Yo contigo, tú conmigo", "Morat", 3],
    ["La reina", "Lola Índigo", 3],
    ["Columbia", "Quevedo", 3],
    ["Me quedo contigo", "Los Chunguitos", 4],
    ["Anti-Hero", "Taylor Swift", 3]
];

function mostrar(texto) {
    document.getElementById("resultado").innerHTML = texto;
}

// ---------- Funciones que calculan ----------

// Meto los artistas en un Set para que no se repitan
function artistasDistintos() {
    let artistas = new Set();
    plays.forEach(function (escucha) {
        artistas.add(escucha[1]);
    });
    return artistas;
}

// Cuento las veces de cada artista con un Map, lo paso a array y lo ordeno de más a menos
function topArtistas() {
    let contador = new Map();
    plays.forEach(function (escucha) {
        let artista = escucha[1];
        if (contador.has(artista)) {
            contador.set(artista, contador.get(artista) + 1);
        } else {
            contador.set(artista, 1);
        }
    });
    let lista = [...contador];
    lista.sort((a, b) => b[1] - a[1]);
    return lista;
}

// Lo mismo que antes pero con las canciones, y devuelvo solo la primera
function cancionMasEscuchada() {
    let contador = new Map();
    plays.forEach(function (escucha) {
        let cancion = escucha[0];
        if (contador.has(cancion)) {
            contador.set(cancion, contador.get(cancion) + 1);
        } else {
            contador.set(cancion, 1);
        }
    });
    let lista = [...contador];
    lista.sort((a, b) => b[1] - a[1]);
    return lista[0];
}

// Función recursiva: sumo los minutos de la primera escucha más los del resto del array.
// El caso base es cuando el array está vacío, que devuelvo 0.
function sumarMinutos(lista) {
    if (lista.length === 0) {
        return 0;
    } else {
        return lista[0][2] + sumarMinutos(lista.slice(1));
    }
}

// ---------- Funciones de los botones ----------

// Botón 1
function anadirEscucha() {
    let cancion = prompt("Nombre de la canción:");
    let artista = prompt("Nombre del artista:");
    let minutos = prompt("Minutos que dura:");

    // Si se pulsa Cancelar el prompt devuelve null
    if (cancion === null || artista === null || minutos === null ||
        cancion.trim() === "" || artista.trim() === "" || minutos.trim() === "") {
        mostrar("No se ha guardado nada: tienes que rellenar todos los datos.");
        return;
    }

    minutos = parseInt(minutos);
    // Si no es un número parseInt da NaN, y NaN > 0 es false
    if (minutos > 0) {
        plays.push([cancion.trim(), artista.trim(), minutos]);
        mostrar(`Has añadido <b>${cancion}</b> de ${artista} (${minutos} min).<br>
                 Ya hay ${plays.length} escuchas en total.`);
    } else {
        mostrar("No se ha guardado nada: los minutos tienen que ser un número mayor que 0.");
    }
}

// Botón 2
function verHistorial() {
    let texto = "<h2>Historial</h2>";
    plays.forEach(function (escucha, indice) {
        texto += `${indice + 1}. ${escucha[0]} - ${escucha[1]} (${escucha[2]} min)<br>`;
    });
    mostrar(texto);
}

// Botón 3
function verArtistasDistintos() {
    let artistas = artistasDistintos();
    let texto = `<h2>Artistas distintos: ${artistas.size}</h2>`;
    for (let artista of artistas) {
        texto += artista + "<br>";
    }
    mostrar(texto);
}

// Botón 4
function verTopArtistas() {
    // Con slice cojo los 5 primeros (si hay menos, coge los que haya)
    let top = topArtistas().slice(0, 5);
    let texto = "<h2>Top 5 artistas</h2>";
    top.forEach(function (artista, indice) {
        texto += `${indice + 1}. ${artista[0]} - ${artista[1]} escuchas<br>`;
    });
    mostrar(texto);
}

// Botón 5
function verCancionMasEscuchada() {
    let cancion = cancionMasEscuchada();
    mostrar(`<h2>Canción más escuchada</h2>${cancion[0]} con ${cancion[1]} escuchas`);
}

// Botón 6
function verMinutos() {
    let total = sumarMinutos(plays);
    let horas = Math.floor(total / 60);
    let minutos = total % 60;
    mostrar(`<h2>Minutos escuchados</h2>${total} minutos, que son ${horas} h y ${minutos} min`);
}

// Botón 7
function buscarArtista() {
    let buscado = prompt("¿Qué artista quieres buscar?");
    if (buscado === null || buscado.trim() === "") {
        mostrar("No has escrito ningún artista.");
        return;
    }

    // Paso los dos a minúsculas para que dé igual cómo lo escriba
    let escuchas = plays.filter(escucha => escucha[1].toLowerCase() === buscado.trim().toLowerCase());

    if (escuchas.length === 0) {
        mostrar(`No hay ninguna escucha de "${buscado}".`);
        return;
    }

    // Saco los nombres de las canciones y con el Set quito las repetidas
    let canciones = new Set(escuchas.map(escucha => escucha[0]));

    let texto = `<h2>${escuchas[0][1]}</h2>Lo has escuchado ${escuchas.length} veces.<br>Canciones:<br>`;
    for (let cancion of canciones) {
        texto += "- " + cancion + "<br>";
    }
    mostrar(texto);
}

// Botón 8: llamo a las funciones que ya tengo hechas
function verWrapped() {
    let total = sumarMinutos(plays);
    let artistaFavorito = topArtistas()[0];
    let cancionDelAnio = cancionMasEscuchada();

    let perfil;
    if (total < 60) {
        perfil = "Oyente tranquilo";
    } else if (total < 120) {
        perfil = "Fan de la música";
    } else {
        perfil = "Melómano total";
    }

    mostrar(`<h2>Mi Wrapped 2026</h2>
        Minutos totales: ${total}<br>
        Artistas distintos: ${artistasDistintos().size}<br>
        Artista favorito: ${artistaFavorito[0]} (${artistaFavorito[1]} escuchas)<br>
        Canción del año: ${cancionDelAnio[0]} (${cancionDelAnio[1]} escuchas)<br>
        Tu perfil: <b>${perfil}</b>`);
}
