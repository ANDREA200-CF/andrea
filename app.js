const htmlInput  = document.getElementById("htmlInput");
const cssOutput  = document.getElementById("cssOutput");
const htmlOutput = document.getElementById("htmlOutput");
const preview    = document.getElementById("preview");

const btnCSS  = document.getElementById("btnCSS");
const btnIA   = document.getElementById("btnIA");
const btnHTML = document.getElementById("btnHTML");

/* ---------------- CSS OFFLINE ---------------- */

function generateCSSFromHTML(html) {
  let css = `
/* RESET */
* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  font-family: Arial, sans-serif;
  background: #f1f5f9;
  padding: 20px;
}

/* CONTENEDOR */
.container {
  max-width: 1100px;
  margin: auto;
  background: white;
  border-radius: 12px;
  box-shadow: 0 8px 20px rgba(0,0,0,0.08);
}
`;

  if (html.includes("<header")) {
    css += `
/* HEADER (Flex) */
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 18px;
  background: #1e3a8a;
  color: white;
}
`;
  }

  if (html.includes("<form")) {
    css += `
/* FORMULARIO (Grid) */
form {
  display: grid;
  grid-template-columns: max-content 1fr;
  gap: 12px 16px;
  padding: 18px;
}
form label { font-weight: bold; }
form input, form button {
  padding: 8px;
  border-radius: 8px;
  border: 1px solid #cbd5f5;
}
`;
  }

  if (html.includes("<table")) {
    css += `
/* TABLA */
table {
  width: 100%;
  border-collapse: collapse;
}
th {
  background: #e5e7eb;
  padding: 10px;
}
td {
  padding: 10px;
  border-top: 1px solid #e5e7eb;
}
`;
  }

  return css;
}

/* ---------------- HTML MEJORADO ---------------- */

function generateImprovedHTML(html) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, "text/html");
  const body = doc.body;

  if (body.children.length === 1) {
    body.children[0].classList.add("container");
  }

  body.querySelectorAll("table").forEach(t => t.classList.add("auto-table"));
  body.querySelectorAll("form").forEach(f => f.classList.add("auto-form"));

  return body.innerHTML;
}

/* ---------------- PREVIEW ---------------- */

function render(html, css) {
  preview.srcdoc = `
    <style>${css}</style>
    ${html}
  `;
}

/* ---------------- BOTONES ---------------- */

btnCSS.onclick = () => {
  const html = htmlInput.value;
  const css = generateCSSFromHTML(html);
  cssOutput.value = css;
  render(html, css);
};

btnHTML.onclick = () => {
  htmlOutput.value = generateImprovedHTML(htmlInput.value);
};

btnIA.onclick = () => {
  if (!navigator.onLine) {
    alert("Modo IA requiere internet.");
    return;
  }
  alert("Aquí se conectará la IA cuando tengas internet.");
};
