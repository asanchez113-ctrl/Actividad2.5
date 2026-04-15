
// Traemos Axios para poder "viajar" por internet y Cheerio para "leer" el HTML.
const axios = require("axios");
const cheerio = require("cheerio");
// Usamos "async" porque las peticiones a internet no son instantáneas.
async function obtenerTemperatura() {
    
    // El bloque "try" es nuestra red de seguridad por si algo falla 
    try {
        // La URL de Weather.com para la zona de Colima.
        const url = "https://weather.com/es-MX/tiempo/hoy/l/a4dd1de5da5119b3c780ac580c2a6cac353a346773ed6bf39a59347788fa2a12";

        // Usamos "await" para que Node espere a que la página se descargue antes de seguir.
        // El { data } extrae el contenido HTML de la respuesta.
        const { data } = await axios.get(url, {
            headers: {
                // El User-Agent le dice a la web que somos un navegador normal.
                "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36"
            }
        });

        // Cargamos el HTML descargado en Cheerio usando el símbolo "$".
        const $ = cheerio.load(data);
        
        // Buscamos la temperatura usando su etiqueta especial "data-testid".
        // .first() toma el primer resultado y .text() limpia el código HTML.
        let temperatura = $("[data-testid='TemperatureValue']").first().text();

        // BUSCADOR AVANZADO:
        // Intentamos 3 caminos diferentes para no fallar
        let sensacion = $("[data-testid='FeelsLikeTemperature']").first().text() || 
                        $(".TodayDetailsCard--feelsLikeTempValue--26Z_F").text() ||
                        $("[class*='feelsLikeValue']").text();

        // Si después de eso sigue vacío, aplicamos "Fuerza Bruta":
        // Buscamos el elemento que está justo después del texto "Sensación térmica"
        if (!sensacion) {
            sensacion = $("span:contains('Sensación térmica')").next().text();
        }

        // Limpiamos espacios en blanco
        sensacion = sensacion.trim();

        // Si encontramos la temperatura y se muestra 
        if (temperatura) {
            console.log("---------------------------------------");
            console.log(`☔ Datos obtenidos de Colima 🌤️ :`); // win + . para ❤️
            console.log(`🌡️   Temperatura Actual: ${temperatura}`);
            console.log(`☁️  Sensación Térmica: ${sensacion}`);
            console.log("---------------------------------------");
        } else {
            // Este mensaje sale si la página web cambió su diseño.
            console.log("✖️  No se encontró el dato en la página. ✖️");
        }

    } catch (error) {
        // Si algo sale mal 
        console.error("❌ Error al obtener la temperatura:", error.message);
    }
}

// Llamamos a la función para que todo lo de arriba empiece a correr.
obtenerTemperatura();