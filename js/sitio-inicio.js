// Protección contra iframes (clickjacking) e intro una vez por visita
if (window.top !== window.self) { try { window.top.location.replace(location.href); } catch (e) { document.documentElement.style.display = 'none'; } }
(function(){var mostrar=true;try{mostrar=!sessionStorage.getItem('intro-vista')&&!matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}
document.documentElement.classList.add(mostrar?'con-intro':'sin-intro')})();
