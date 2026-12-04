$(document).ready(() => {
    // Elimina agresivamente el header y footer al terminar de cargar el DOM
    $("header, footer, nav, .navbar").remove();
    
    // Remueve márgenes automáticos que impiden el alto exacto del 100vh
    $("body").css({
        "overflow": "hidden",
        "height": "100vh",
        "margin": "0",
        "padding": "0"
    });
});



$(document).ready(function() {
    document.title = "Chat Web Consultas";

    let link = document.querySelector("link[rel*='icon']") || document.createElement('link');
    link.type = 'image/x-icon';
    link.rel = 'shortcut icon';
    // Reemplaza con la ruta absoluta o parcial exacta que genera Power Pages para tu archivo
    link.href = '/MiraGroup.ico'; 
    document.getElementsByTagName('head')[0].appendChild(link);
});

        function refreshChatbot() {
          var oldIframe = document.getElementById('chatIframe');
          if (!oldIframe) return;

          // Guarda la URL original del chat
          var chatUrl = oldIframe.getAttribute('src');

          // Crea un iframe nuevo con los mismos atributos y estilos
          // (así se reinicia por completo, como un F5 pero solo del chat)
          var newIframe = oldIframe.cloneNode(false);
          newIframe.setAttribute('src', chatUrl);

          oldIframe.parentNode.replaceChild(newIframe, oldIframe);
        }

        // Delegación de eventos: funciona aunque el botón se cargue después
        // o Power Pages modifique el DOM
        document.addEventListener('click', function (e) {
          var btn = e.target.closest ? e.target.closest('#refreshChat') : null;
          if (btn) {
            e.preventDefault();
            refreshChatbot();
          }
        });