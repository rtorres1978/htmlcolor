// --- UTILIDADES COLOR ---
/* 
Ejemplo:
bigint = 0xFF5733
Rojo: (0xFF5733 >> 16) & 255 → 0xFF → 255
Verde: (0xFF5733 >> 8) & 255 → 0x57 → 87
Azul: 0xFF5733 & 255 → 0x33 → 51
*/
function hexToRgb(hex) {
  hex = hex.replace(/^#/, ""); // es un string que representa un color en formato hexadecimal
  const bigint = parseInt(hex, 16); // convierte un string en un número entero.
  return { r: (bigint >> 16) & 255, g: (bigint >> 8) & 255, b: bigint & 255 }; // Aquí se separan los componentes rojo (R), verde (G) y azul (B) del número decimal.
}

function rgbToHex(r, g, b) {
  return (
    "#" +
    [r, g, b] //Se crea un array con los tres valores de color
      .map((v) => v.toString(16).padStart(2, "0")) //convierte el número decimal en hexadecimal.
      .join("") // Une los elementos del array en un solo string sin separadores
      .toUpperCase() // Convierte las letras a mayúsculas
  );
}

function mixColors(c1, c2) {
  const a = hexToRgb(c1),
    b = hexToRgb(c2); // Convierte los colores hexadecimales a su representación RGB.
  return rgbToHex(
    // Se suman los valores de cada componente y se divide entre 2 para obtener el promedio, usando Math.round para redondear al número entero más cercano.
    Math.round((a.r + b.r) / 2),
    Math.round((a.g + b.g) / 2),
    Math.round((a.b + b.b) / 2)
  );
}

// --- MEZCLADOR UI ---

const btnMix = document.getElementById("generateBtn");
btnMix.addEventListener("click", () => {
  const c1 = document.getElementById("color1").value; // Obtiene los valores de los campos de entrada (inputs) donde el usuario elige los colores.
  const c2 = document.getElementById("color2").value; // Obtiene los valores de los campos de entrada (inputs) donde el usuario elige los colores.
  const mixed = mixColors(c1, c2);
  document.getElementById("mixedColor").style.background = mixed; // Cambia el color de fondo del elemento con id "mixedColor" para mostrar el resultado visualmente.
  document.getElementById("hexColor").textContent = `Color mezclado: ${mixed}`; // Muestra el color mezclado como texto
  document.getElementById("colorInfo").textContent = `Tipo: ${getColorType(
    mixed
  )}`; // Muestra el tipo de color (por ejemplo, cálido, frío, neutro) usando una función getColorType(mixed) que tú mismo puedes definir.
})
// --- DIBUJO DEL CÍRCULO CROMÁTICO ---
const toggleTheoryBtn = document.getElementById("colorCircle"); // Busca el elemento <canvas> en tu documento HTML cuyo id sea "colorCircle".
const ctx = canvas.getContext("2d"); // Obtiene el contexto de dibujo 2D del lienzo.
/* Define tres constantes importantes:
W: ancho del canvas.
H: alto del canvas.
R: radio del círculo cromático, que se define como la mitad del ancho del lienzo. */
const W = canvas.width,
      H = canvas.height,
      R = W / 2;

function drawWheel() {
  for (let angle = 0; angle < 360; angle += 0.5) {
    ctx.beginPath();
    ctx.moveTo(R, R);
    ctx.arc(R, R, R, ((angle - 0.5) * Math.PI) / 180, (angle * Math.PI) / 180);
    ctx.closePath();
    ctx.fillStyle = `hsl(${angle},100%,50%)`;
    ctx.fill();
  }
  // dibujar círculo interior para efecto de anillo (opcional)
  ctx.beginPath();
  ctx.fillStyle = "#ffffff00";
  ctx.arc(R, R, R * 0.18, 0, Math.PI * 2);
  ctx.fill();
}
drawWheel();

// Obtener color en posición
function getColorAt(x, y) {
  const img = ctx.getImageData(x, y, 1, 1).data;
  const r = img[0],
    g = img[1],
    b = img[2];
  return rgbToHex(r, g, b);
}

// Mostrar detalles al mover y seleccionar dos colores
const colorDetails = document.getElementById("colorDetails");
const selA = document.getElementById("selA");
const selB = document.getElementById("selB");
let picks = [];

canvas.addEventListener("mousemove", (e) => {
  const rect = canvas.getBoundingClientRect();
  const x = Math.round(e.clientX - rect.left);
  const y = Math.round(e.clientY - rect.top);
  const dx = x - R,
    dy = y - R;
  const dist = Math.sqrt(dx * dx + dy * dy);
  if (dist <= R) {
    const hex = getColorAt(x, y);
    colorDetails.textContent = `Mover: ${hex} — ${getColorType(hex)}`;
  } else {
    colorDetails.textContent = "";
  }
});

canvas.addEventListener("click", (e) => {
  const rect = canvas.getBoundingClientRect();
  const x = Math.round(e.clientX - rect.left);
  const y = Math.round(e.clientY - rect.top);
  const dx = x - R,
    dy = y - R;
  const dist = Math.sqrt(dx * dx + dy * dy);
  if (dist > R) return;
  // registrar pick
  const hex = getColorAt(x, y);
  if (picks.length < 2) {
    picks.push(hex);
  } else {
    picks = [hex];
  }
  selA.textContent = picks[0] || "—";
  selB.textContent = picks[1] || "—";
  // si hay 2 picks, asignar a inputs y mezclar
  if (picks.length === 2) {
    document.getElementById("color1").value = picks[0];
    document.getElementById("color2").value = picks[1];
    // mostrar mezcla automáticamente
    const mixed = mixColors(picks[0], picks[1]);
    document.getElementById("mixedColor").style.background = mixed;
    document.getElementById(
      "hexColor"
    ).textContent = `Color mezclado: ${mixed}`;
    document.getElementById("colorInfo").textContent = `Tipo: ${getColorType(
      mixed
    )}`;
  }
});

// Botón: seleccionar desde el círculo (limpia o inicia selección)
document.getElementById("pickFromWheel").addEventListener("click", () => {
  picks = [];
  selA.textContent = "—";
  selB.textContent = "—";
  colorDetails.textContent =
    "Haz clic en dos colores del círculo para seleccionarlos.";
});

// --- Clasificación cálido/frío (simple por HSL hue) ---
function hexToHsl(hex) {
  const { r, g, b } = hexToRgb(hex);
  let r1 = r / 255,
    g1 = g / 255,
    b1 = b / 255;
  const max = Math.max(r1, g1, b1),
    min = Math.min(r1, g1, b1);
  let h = 0,
    s = 0,
    l = (max + min) / 2;
  const d = max - min;
  if (d === 0) {
    h = 0;
    s = 0;
  } else {
    s = d / (1 - Math.abs(2 * l - 1));
    switch (max) {
      case r1:
        h = ((g1 - b1) / d) % 6;
        break;
      case g1:
        h = (b1 - r1) / d + 2;
        break;
      case b1:
        h = (r1 - g1) / d + 4;
        break;
    }
    h = Math.round(h * 60);
    if (h < 0) h += 360;
  }
  return { h, s: +(s * 100).toFixed(1), l: +(l * 100).toFixed(1) };
}

function getColorType(hex) {
  const { h } = hexToHsl(hex);
  // Definimos cálidos: desde 330→360 y 0→60 (rojo→amarillo), fríos: 61→329
  if (h >= 330 || h <= 60) return "Cálido";
  return "Frío";
}

// --- NUEVA FUNCIÓN: Analizar un color y sugerir su mezcla ---
const analyzeInput = document.getElementById("analyzeColor");
const analyzeResult = document.getElementById("analyzeResult");

analyzeInput.addEventListener("input", () => {
  const hex = analyzeInput.value.toUpperCase();
  const info = analyzeColor(hex);
  analyzeResult.innerHTML = info;
});

// Diccionario de combinaciones conocidas (modelo RYB)
const knownMixes = {
  "#FFA500": "🟠 Naranja = Rojo + Amarillo",
  "#008000": "🟢 Verde = Amarillo + Azul",
  "#800080": "🟣 Violeta = Azul + Rojo",
  "#FF0000": "🔴 Rojo (Primario)",
  "#0000FF": "🔵 Azul (Primario)",
  "#FFFF00": "🟡 Amarillo (Primario)",
  "#00FFFF": "Cian ≈ Verde + Azul (modelo RGB)",
  "#FF00FF": "Magenta ≈ Rojo + Azul (modelo RGB)",
};

// Analizar color
function analyzeColor(hex) {
  const type = getColorType(hex);
  if (knownMixes[hex]) {
    return `${knownMixes[hex]}<br>Tipo: ${type}`;
  }

  // Buscar aproximación (comparar por distancia RGB)
  const { r, g, b } = hexToRgb(hex);
  let closest = null,
    minDist = 99999;
  for (const c in knownMixes) {
    const k = hexToRgb(c);
    const dist = Math.sqrt((r - k.r) ** 2 + (g - k.g) ** 2 + (b - k.b) ** 2);
    if (dist < minDist) {
      minDist = dist;
      closest = c;
    }
  }
  return `Color aproximado a ${knownMixes[closest]}<br>Tipo: ${type}`;
}

