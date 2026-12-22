// JudgePro - Header y Footer para toda la web
const headerEl = document.getElementById('header');
if(headerEl){
  headerEl.innerHTML = `
  <header>
    <a href="index.html"><img src="assets/logop.png" alt="JudgePro" class="logo-img"></a>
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

const footerEl = document.getElementById('footer');
if(footerEl){
  footerEl.innerHTML = `
  <footer>
    <p><b>JUDGEPRO</b> - Gestión de campeonatos, jueces y resultados en vivo.</p>
    <p>Desarrollado por Fernando A. Arriaga, creador y propietario.</p>
    <p>© 2026 JudgePro - Todos los derechos reservados</p>
  </footer>`;
}
