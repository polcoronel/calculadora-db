console.log("script cargado");

// Convierte varias formas de notación científica a Number.
// Acepta: 1e-10 | 1E-10 | 1x10^-10 | 1X10^-10 | 1*10^-10 | 1 * 10 ^ -10
function parseCientifica(valorRaw) {
  if (!valorRaw && valorRaw !== 0) return NaN;

  let v = String(valorRaw).trim();

  // Normalizar coma a punto (por si el usuario usa 1,23)
  v = v.replace(',', '.');

  // Quitar espacios repetidos
  v = v.replace(/\s+/g, ' ');

  // 1) Intentar conversión directa
  const directo = Number(v);
  if (Number.isFinite(directo)) return directo;

  // 2) Formatos: a x 10 ^ b ,  a*10^-3 ,  a X 10 ^ b , etc.
  const regexFlex =
    /^([\+\-]?\d*\.?\d+)\s*[xX*]?\s*10\s*(?:\^)?\s*([\+\-]?\d+)$/;

  const m = v.match(regexFlex);
  if (m) {
    return Number(`${m[1]}e${m[2]}`);
  }

  return NaN;
}

function mostrarResultado(html, isError = false) {
  const cont = document.getElementById('resultado');
  cont.className = isError ? 'resultado error' : 'resultado';
  cont.innerHTML = html;
}

function calcular() {
  console.log("botón presionado");

  const input = document.getElementById('intensidad');
  const raw = input.value;
  const I = parseCientifica(raw);
  const I0 = 1e-12;

  if (Number.isNaN(I)) {
    mostrarResultado(
      'Formato inválido. Usa números o notación científica (ej. 1e-10, 1x10^-10 o 1*10^-10).',
      true
    );
    return;
  }

  if (!(I >= 1e-12 && I <= 1)) {
    mostrarResultado('El valor debe estar entre 1×10⁻¹² y 1 W/m².', true);
    return;
  }

  const dB = 10 * Math.log10(I / I0);
  mostrarResultado(`<strong>${dB.toFixed(2)} dB</strong>`);
}

// ------------------------------
// 🔒 Restringir las teclas permitidas
// ------------------------------
document.addEventListener('DOMContentLoaded', () => {
  console.log("DOM listo");

  const input = document.getElementById('intensidad');

  input.addEventListener('keydown', (e) => {
    const permitido = [
      // números
      '0','1','2','3','4','5','6','7','8','9',
      // decimales
      '.', ',',
      // notación científica
      'e','E',
      // operadores
      'x', 'X',
      '*',
      '^',
      '+','-',
      // navegación y edición
      'Backspace','Delete','Tab',
      'ArrowLeft','ArrowRight','ArrowUp','ArrowDown',
      'Home','End',' ',
      'Enter'
    ];

    if (!permitido.includes(e.key)) {
      e.preventDefault();
    }
  });

  document.getElementById('btnCalcular').addEventListener('click', calcular);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') calcular();
  });
});
