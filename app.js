const apps = [
  { name: "AGENCY", source: "project", path: "C:\\Project\\Agency", description: "AI agent builder per trasformare un organigramma in una squadra di agenti.", command: "Terminale 1 — Backend:\nSet-Location 'C:\\Project\\Agency\\backend'; uv sync; uv run alembic upgrade head; uv run uvicorn app.main:app --reload --port 8000\n\nTerminale 2 — Frontend:\nSet-Location 'C:\\Project\\Agency\\frontend'; pnpm install; pnpm dev\n\nApri: http://localhost:3000", instruction: "Backend su 8000 · interfaccia su http://localhost:3000", ready: true },
  { name: "Agent OS", source: "project", path: "C:\\Project\\agent-os", description: "Command center locale per agenti, voce, app builder e automazioni.", command: "Set-Location 'C:\\Project\\agent-os\\source'; npm install; $env:PORT=3737; npm run build; npm start", instruction: "Windows: usa la cartella source · localhost:3737", ready: true },
  { name: "demoproj", source: "project", path: "C:\\Project\\demoproj", description: "Assistente interno per dipendenti con chat, RAG e task.", command: "cd C:\\Project\\demoproj && .\\.venv\\Scripts\\python.exe -m uvicorn app.main:app --reload --port 8010", instruction: "Prima installa requirements-dev.txt", ready: true },
  { name: "laya-demo", source: "project", path: "C:\\Project\\laya-demo", description: "Demo Streamlit in italiano per il motore decisionale Laya.", command: "cd C:\\Project\\laya-demo && .\\.venv\\Scripts\\python.exe -m streamlit run app.py", instruction: "Prima installa requirements.txt", ready: true },
  { name: "my_project", source: "project", path: "C:\\Project\\my_project", description: "Multi Model Router con ricerca web e revisione automatica.", command: "cd C:\\Project\\my_project && uv run crewai run", instruction: "Richiede OPENROUTER_API_KEY e SERPER_API_KEY", ready: true },
  { name: "Agent OS", source: "chatgpt", path: "C:\\Users\\Federico\\Documents\\ChatGPT\\Agent OS", description: "Repository locale Agent OS nella workspace ChatGPT.", command: "cd C:\\Users\\Federico\\Documents\\ChatGPT\\Agent OS", instruction: "Nessuna istruzione di avvio rilevata", ready: false },
  { name: "ARTEX", source: "chatgpt", path: "C:\\Users\\Federico\\Documents\\ChatGPT\\ARTEX", description: "Applicazione Go con interfaccia web statica compilata in Docker.", command: ["cd ~/ARTEX", "", "# Compila l’interfaccia usando Node Linux in Docker", "docker run --rm \\", "  --user \"$(id -u):$(id -g)\" \\", "  -e HOME=/tmp \\", "  -v \"$PWD\":/app \\", "  -w /app/web \\", "  node:22-bookworm \\", "  sh -c 'npm ci && npm run build:static'", "", "# Incorpora l’interfaccia e compila ARTEX", "mkdir -p server/webui/dist", "cp -a web/out/. server/webui/dist/", "CGO_ENABLED=0 go build -tags embedui -trimpath -o artex ./cmd/artex", "", "# Avvia con la configurazione database già creata", "./start.sh"].join("\n"), instruction: "Build statico in Docker · avvio con ./start.sh", ready: true },
  { name: "CrewAI Agent", source: "chatgpt", path: "C:\\Users\\Federico\\Documents\\ChatGPT\\CrewAI Agent", description: "Repository locale CrewAI con configurazione ambiente.", command: "cd C:\\Users\\Federico\\Documents\\ChatGPT\\CrewAI Agent", instruction: "Nessuna istruzione di avvio rilevata", ready: false },
  { name: "Safety", source: "chatgpt", path: "C:\\Users\\Federico\\Documents\\ChatGPT\\Safety", description: "Workspace locale per il progetto Safety.", command: "cd C:\\Users\\Federico\\Documents\\ChatGPT\\Safety", instruction: "Nessuna istruzione di avvio rilevata", ready: false },
  { name: "SmarMint", source: "chatgpt", path: "C:\\Users\\Federico\\Documents\\ChatGPT\\SmarMint", description: "Piattaforma proprietaria per la gestione remota di smartphone Android.", command: "cd C:\\Users\\Federico\\Documents\\ChatGPT\\SmarMint", instruction: "Progetto in fase di requisiti", ready: false }
];

const grid = document.querySelector("#app-grid");
const search = document.querySelector("#search");
const resultCount = document.querySelector("#result-count");
const emptyState = document.querySelector("#empty-state");
let activeFilter = "all";

const icons = {
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg>',
  copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="11" height="11" rx="1.5"/><path d="M5 16V5.5A1.5 1.5 0 0 1 6.5 4H17"/></svg>'
};

function render() {
  const query = search.value.trim().toLowerCase();
  const visible = apps.filter(app => (activeFilter === "all" || app.source === activeFilter) && [app.name, app.description, app.path].some(value => value.toLowerCase().includes(query)));
  grid.innerHTML = visible.map((app, index) => `
    <article class="app-card">
      <div class="card-top"><span class="source-label ${app.source}">${app.source === "project" ? "C:\\Project" : "ChatGPT"}</span><span class="card-index">${String(apps.indexOf(app) + 1).padStart(2, "0")}</span></div>
      <h3>${app.name}</h3><p class="card-description">${app.description}</p>
      <p class="card-meta">${app.path}</p><p class="card-instruction">${app.instruction}</p>
      <div class="card-footer"><button class="launch-button" data-command="${encodeURIComponent(app.command)}">Istruzioni ${icons.arrow}</button><button class="copy-button" title="Copia comando" aria-label="Copia comando per ${app.name}" data-copy="${encodeURIComponent(app.command)}">${icons.copy}</button></div>
      ${app.ready ? "" : `<div class="status-note">comando da definire</div>`}
    </article>`).join("");
  resultCount.textContent = `${visible.length} ${visible.length === 1 ? "applicazione" : "applicazioni"}`;
  emptyState.hidden = visible.length !== 0;
  grid.hidden = visible.length === 0;
  document.querySelectorAll(".launch-button").forEach(button => button.addEventListener("click", () => showInstructions(decodeURIComponent(button.dataset.command))));
  document.querySelectorAll(".copy-button").forEach(button => button.addEventListener("click", () => copyCommand(decodeURIComponent(button.dataset.copy), button)));
}

function showInstructions(command) { window.prompt("Copia e incolla questo comando in PowerShell:", command); }
async function copyCommand(command, button) { try { await navigator.clipboard.writeText(command); button.setAttribute("aria-label", "Comando copiato"); button.innerHTML = "✓"; setTimeout(() => { button.innerHTML = icons.copy; }, 1200); } catch { showInstructions(command); } }
document.querySelectorAll(".filter").forEach(button => button.addEventListener("click", () => { activeFilter = button.dataset.filter; document.querySelectorAll(".filter").forEach(item => item.classList.toggle("is-active", item === button)); render(); }));
search.addEventListener("input", render);
document.addEventListener("keydown", event => { if (event.key === "/" && document.activeElement !== search) { event.preventDefault(); search.focus(); } });
function updateClock() { document.querySelector("#clock").textContent = new Intl.DateTimeFormat("it-IT", { hour: "2-digit", minute: "2-digit" }).format(new Date()); }
updateClock(); setInterval(updateClock, 30000); render();
