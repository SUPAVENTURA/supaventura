/* Mensaje de WhatsApp en el idioma en que se está viendo la página.
   Cada par: [inglés, español]. La palabra clave (SURF WEEK, TERESA...) es la misma en los dos. */
(function () {
  var pairs = [
    ["Hi Juli! SURF WEEK 🏄 I'd like more info about the Surf Week package in Santa Teresa.", "Hola Juli! SURF WEEK 🏄 Quiero info del paquete Surf Week en Santa Teresa."],
    ["Hi Juli! SURF WEEK 🏄 I'd like to book my week. My dates are: ", "Hola Juli! SURF WEEK 🏄 Quiero reservar mi semana. Mis fechas son: "],
    ["Hi Juli! TERESA 🌴 I'd like more info about the Costa Rica trip (March 20-27 or April 10-17).", "Hola Juli! TERESA 🌴 Quiero info del viaje a Costa Rica (20 al 27 de marzo o 10 al 17 de abril)."],
    ["Hi Juli! TERESA 🌴 I'd like to reserve my spot for Costa Rica (March 20-27 or April 10-17).", "Hola Juli! TERESA 🌴 Quiero reservar mi lugar para Costa Rica (20 al 27 de marzo o 10 al 17 de abril)."],
    ["Hi! I'd like to know more about the Costa Rica surf trip 2027.", "Hola! Quiero saber más del viaje de surf a Costa Rica 2027."],
    ["Hi Juli! PUNTA 🌅 I'd like more info about the Punta del Este trip (January 8-11).", "Hola Juli! PUNTA 🌅 Quiero info del viaje a Punta del Este (8 al 11 de enero)."],
    ["Hi Juli! DELTA 🌊 I'd like to know about the next Delta outing.", "Hola Juli! DELTA 🌊 Quiero enterarme de la próxima salida en el Delta."],
    ["Hi Juli! PORTUGAL 🌊 I'd like to be the first to know about the trip.", "Hola Juli! PORTUGAL 🌊 Quiero enterarme primero del viaje."],
    ["Hi Juli! BUZIOS 🌴 I'd like to be the first to know about the Brazil trip.", "Hola Juli! BUZIOS 🌴 Quiero enterarme primero del viaje a Brasil."],
    ["Hi Juli! I'm interested in your wellness experiences in Santa Teresa. Can you tell me more?", "Hola Juli! Me interesan tus experiencias en Santa Teresa. Me contás más?"],
    ["Hi Juli! I'm interested in a personalized wellness experience. What do you recommend?", "Hola Juli! Me interesa una experiencia personalizada. Qué me recomendás?"],
    ["Hi Juli! I'd like to know more about your experiences.", "Hola Juli! Quiero saber más de tus experiencias."],
    ["Hi Juli! I'd like to book a Beach Yoga session.", "Hola Juli! Quiero reservar una clase de yoga en la playa."],
    ["Hi Juli! I'm interested in a private/group yoga session. Can you tell me more?", "Hola Juli! Me interesa una clase de yoga privada o grupal. Me contás más?"],
    ["Hi Juli! I'd like to book the Sunset SUP Yoga experience.", "Hola Juli! Quiero reservar el SUP Yoga al atardecer."],
    ["Hi Juli! I'd like to book the Cacao Ceremony + Sound Healing.", "Hola Juli! Quiero reservar la ceremonia de cacao + sound healing."],
    ["Hi Juli! I'd like to book the Cacao Ceremony + Sound Healing experience.", "Hola Juli! Quiero reservar la experiencia de ceremonia de cacao + sound healing."],
    ["Hi Juli! I'd like to book a Sound Healing + Oracle session.", "Hola Juli! Quiero reservar una sesión de sound healing + oráculo."],
    ["Hi Juli! I'd love to know more about your sound healing / cacao ceremonies.", "Hola Juli! Quiero saber más del sound healing y las ceremonias de cacao."],
    ["Hi Juli! I'd like to book the Cacao Plant to Ceremony experience.", "Hola Juli! Quiero reservar la experiencia de cacao, de la planta a la ceremonia."],
    ["Hi Juli! I'd like to book the ATV Waterfall Adventure.", "Hola Juli! Quiero reservar la aventura en cuatri a las cascadas."]
  ];
  var toggle = document.getElementById('langToggle');
  if (!toggle) return;
  function apply() {
    var i = toggle.textContent.trim() === 'ES' ? 0 : 1; // el botón muestra el otro idioma
    document.querySelectorAll('a[href*="wa.me/"]').forEach(function (a) {
      var url = new URL(a.href), text = url.searchParams.get('text');
      if (!text) return;
      for (var n = 0; n < pairs.length; n++) {
        if (pairs[n][0].trim() === text.trim() || pairs[n][1].trim() === text.trim()) {
          a.href = url.origin + url.pathname + '?text=' + encodeURIComponent(pairs[n][i]);
          return;
        }
      }
    });
  }
  new MutationObserver(apply).observe(toggle, { childList: true, characterData: true, subtree: true });
  apply();
})();
