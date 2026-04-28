const axios = require("axios");
const cheerio = require("cheerio");

async function obtenerTemperatura() {
try {

const url = "https://weather.com/es-MX/tiempo/hoy/l/a4dd1de5da5119b3c780ac580c2a6cac353a346773ed6bf39a59347788fa2a12";

// Descargar el HTML de la página
const { data } = await axios.get(url, {
headers: {
"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"
}
});

// Cargar el HTML en Cheerio para manipular el DOM
const $ = cheerio.load(data);

// Buscar la temperatura con data-testid="TemperatureValue"

let temperatura = $("[data-testid='TemperatureValue']").first().text();
    if (temperatura) {
        console.log(` La temperatura en Colima es: ${temperatura}`);
        } else {
        console.log(" No se encontró la temperatura en la página.");
        }
        } catch (error) {

        console.error(" Error al obtener la temperatura:",
        error.message);
        }
}
async function obtenerSensacion() {
try {

const url = "https://weather.com/es-MX/tiempo/hoy/l/a4dd1de5da5119b3c780ac580c2a6cac353a346773ed6bf39a59347788fa2a12";
// Descargar el HTML de la página
const { data } = await axios.get(url, {
headers: {
"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"
}
});

// Cargar el HTML en Cheerio para manipular el DOM
const $ = cheerio.load(data);

let sensacion = $("[data-testid='FeelsLikeSection'] [data-testid='TemperatureValue']").first().text();
    if (sensacion) {
        console.log(` La sensación térmica en Colima es: ${sensacion}`);
        } else {
        console.log(" No se encontró la sensación térmica en la página.");
        }
        } catch (error) {

        console.error(" Error al obtener la sensación térmica:",
        error.message);
        }
    }
obtenerTemperatura();
obtenerSensacion();