// JudgePro - Header y Footer para toda la web
const headerEl = document.getElementById('header');
const esCuentaCliente = window.location.pathname.includes('cuenta_cliente.html');

if(headerEl && esCuentaCliente){
  headerEl.innerHTML = `
  <header class="header-cuenta">
    <a href="index.html"><img src="assets/logo.png" alt="JudgePro" class="logo-img"></a>
    <div class="usuario-zona">
      <span id="header-bienvenido">Bienvenido</span>
      <div class="usuario-menu-wrap">
        <button type="button" class="btn-usuario" onclick="toggleMenuUsuario(event)">👤</button>
        <div id="menu-usuario" class="menu-usuario">
          <p><b id="menu-nombre">...</b></p>
          <p id="menu-correo">...</p>
          <hr>
          <a href="editar_perfil.html">Editar perfil</a>
          <a href="pagos.html">Pagos y recibos</a>
          <a href="faq.html">Preguntas frecuentes</a>
          <hr>
          <a href="#" onclick="cerrarSesionHeader(event)">Cerrar sesión</a>
        </div>
      </div>
    </div>
  </header>`;
} else if(headerEl){
  headerEl.innerHTML = `
  <header>
    <a href="index.html"><img src="assets/logo.png" alt="JudgePro" class="logo-img"></a>
    <nav>
      <a href="index.html">INICIO</a>
      <a href="index.html#deportes">DEPORTES</a>
      <a href="index.html#planes">PLANES</a>
      <a href="index.html#contacto">CONTACTO</a>
      <a href="cuenta_cliente.html" class="btn-cuenta">MI CUENTA</a>
      <a href="panel.html" class="btn-admin">ADMIN</a>
    </nav>
  </header>`;
}

function toggleMenuUsuario(e){
  e.stopPropagation();
  document.getElementById('menu-usuario').classList.toggle('abierto');
}

document.addEventListener('click', function(){
  const menu = document.getElementById('menu-usuario');
  if(menu) menu.classList.remove('abierto');
});

async function cerrarSesionHeader(e){
  e.preventDefault();
  if(window.supabase && typeof SUPABASE_URL !== 'undefined'){
    const sbHeader = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
    await sbHeader.auth.signOut();
  }
  window.location.href = 'login.html';
}

const footerEl = document.getElementById('footer');
if(footerEl){
  footerEl.innerHTML = `
  <footer>
    <p><b>JUDGEPRO</b> - Gestión de campeonatos, jueces y resultados en vivo.</p>
    <p>Desarrollado por Fernando A. Arriaga, creador y propietario.</p>
    <p>© 2026 JudgePro - Todos los derechos reservados</p>
  </footer>`;
}
// ========== MENSAJE EMERGENTE ==========
// Detecta cuando un .msg recibe texto y le agrega el botón Aceptar
const textosCarga = ['Cargando...', 'Creando cuenta...', 'Bienvenido. Entrando...'];

document.querySelectorAll('.msg').forEach(function(msg){
  new MutationObserver(function(){
    const texto = msg.textContent.trim();
    if(!texto || textosCarga.includes(texto)) return;
    if(msg.querySelector('button')) return;
    const btn = document.createElement('button');
    btn.textContent = 'Aceptar';
    btn.onclick = function(){ msg.textContent = ''; };
    msg.appendChild(btn);
  }).observe(msg, { childList:true, characterData:true, subtree:true });
});
// ========== PLANES DENTRO DE MI CUENTA ==========
// Trae la sección de planes desde index.html sin salir de la cuenta
let planesCargados = false;

async function mostrarPlanes(event){
  event.preventDefault();
  document.querySelectorAll('.opcion').forEach(function(t){ t.hidden = true; });
  document.getElementById('vista-planes').hidden = false;
  if(planesCargados) return;
  const respuesta = await fetch('index.html');
  const html = await respuesta.text();
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const planes = doc.getElementById('planes');
  document.getElementById('planes-traidos').appendChild(planes);
  verPlanes('ind');
  planesCargados = true;
}

function volverCuenta(){
  document.getElementById('vista-planes').hidden = true;
  document.querySelectorAll('.opcion').forEach(function(t){
    if(t.id !== 'vista-planes') t.hidden = false;
  });
}
// ========== TIPO DE PLAN: INDIVIDUAL / COLECTIVO ==========
let tipoPlan = 'individual';

function verPlanes(t){
  tipoPlan = t === 'ind' ? 'individual' : 'colectivo';
  document.querySelectorAll('.cupo').forEach(c => c.innerText = c.dataset[t]);
  document.querySelectorAll('.plan-link').forEach(a => a.href = 'login.html?tipo=' + tipoPlan + '&plan=' + a.dataset.plan);
  const bi = document.getElementById('btn-ind'), bc = document.getElementById('btn-col');
  bi.style.background = t === 'ind' ? '#00ABE8' : '#F6F7F9';
  bc.style.background = t === 'col' ? '#00ABE8' : '#F6F7F9';
  bi.style.color = t === 'ind' ? '#fff' : '#0B1A2E';
  bc.style.color = t === 'col' ? '#fff' : '#0B1A2E';
}
