// CORE - Layout JudgePro
// Menú y header común para toda la plataforma
// Colores vivos + minimalista, según manual de marca

function renderHeader(titulo = "JudgePro") {
  document.body.insertAdjacentHTML("afterbegin", `
    <header style="background:white; padding:14px 20px; display:flex; justify-content:space-between; align-items:center; box-shadow:0 2px 10px rgba(11,26,46,0.06);">
      <a href="/index.html" style="display:flex; align-items:center; gap:8px; text-decoration:none;">
        <img src="/assets/logo.png" alt="JudgePro" style="height:34px;">
        <span style="font-weight:800; font-size:20px;"><span style="color:#0B1A2E;">Judge</span><span style="color:#00ABE8;">Pro</span></span>
      </a>
      <nav style="display:flex; gap:10px; flex-wrap:wrap;">
        <a href="/index.html" style="text-decoration:none; color:#0B1A2E; font-weight:700;">Inicio</a>
        <a href="/deportes/deportes.html" style="text-decoration:none; color:#0B1A2E; font-weight:700;">Deportes</a>
        <a href="/cliente/cuenta_cliente.html" style="text-decoration:none; color:#0B1A2E; font-weight:700;">Mi Cuenta</a>
        <a href="/admin/admin.html" style="text-decoration:none; color:#0B1A2E; font-weight:700;">Admin</a>
      </nav>
    </header>
    <div style="max-width:1000px; margin:20px auto; padding:0 16px;">
      <h1 style="font-size:26px; margin:0 0 16px 0;">${titulo}</h1>
    </div>
  `);
}
//MI CUENTA
document.addEventListener('DOMContentLoaded', function(){

  const headerEl = document.getElementById('header');
  if(headerEl){
    headerEl.innerHTML = `
    <header>
      <a href="index.html"><assets src="logop.png" alt="JudgePro" class="logo-img"></a>
      <nav>
        <a href="index.html">INICIO</a>
        <a href="index.html#deportes">DEPORTES</a>
        <a href="index.html#planes">PLANES</a>
        <a href="index.html#contacto">CONTACTO</a>
        <a href="cuenta_cliente.html" class="btn-cuenta">MI CUENTA</a>
      </nav>
    </header>
    `;
  }

  const footerEl = document.getElementById('footer');
  if(footerEl){
    footerEl.innerHTML = `
    <footer>
      <p>Desarrollado por <b>Fernando A. Arriaga</b> creador y propietario.</p>
      <p>© 2026 JudgePro - Todos los derechos reservados</p>
    </footer>
    `;
  }

});
