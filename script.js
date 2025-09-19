// Countdown to 2025-10-04 19:00 local time
(function(){
  function updateCountdown(){
    const target = new Date(2025,9,4,19,0,0); // month index 9 = October
    const now = new Date();
    let diff = target - now;
    if(diff < 0) diff = 0;
    const days = Math.floor(diff / (1000*60*60*24));
    const hours = Math.floor(diff / (1000*60*60) % 24);
    const mins = Math.floor(diff / (1000*60) % 60);
    const secs = Math.floor(diff / 1000 % 60);
    document.getElementById('d').innerText = days;
    document.getElementById('h').innerText = hours;
    document.getElementById('m').innerText = mins;
    document.getElementById('s').innerText = secs;
  }
  updateCountdown();
  setInterval(updateCountdown,1000);
})();

// EmailJS integration
(function(){
  // You must replace these placeholders with your EmailJS values.
  const EMAILJS_USER = 'YOUR_PUBLIC_KEY'; // e.g. user_xxx
  const EMAILJS_SERVICE = 'YOUR_SERVICE_ID'; // e.g. service_xxx
  const EMAILJS_TEMPLATE = 'YOUR_TEMPLATE_ID'; // e.g. template_xxx

  // initialize if emailjs present
  function initEmailJS(){
    if(window.emailjs && typeof window.emailjs.init === 'function'){
      window.emailjs.init(EMAILJS_USER);
    }
  }
  if(window.emailjs){
    initEmailJS();
  } else {
    // load emailjs script and init after load
    var s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/emailjs-com@2.4.1/dist/email.min.js';
    s.onload = initEmailJS;
    document.head.appendChild(s);
  }

  document.getElementById('rsvp-form').addEventListener('submit', function(e){
    e.preventDefault();
    var form = this;
    // ensure user replaced placeholders
    if(EMAILJS_USER==='YOUR_PUBLIC_KEY' || EMAILJS_SERVICE==='YOUR_SERVICE_ID' || EMAILJS_TEMPLATE==='YOUR_TEMPLATE_ID'){
      document.getElementById('form-msg').innerText = 'EmailJS ayarlarını yapılandırmadınız. Lütfen script.js içindeki service/template/public key değerlerini girin.';
      return;
    }
    // send form
    window.emailjs.sendForm(EMAILJS_SERVICE, EMAILJS_TEMPLATE, form)
      .then(function(){
        document.getElementById('form-msg').innerText = 'Teşekkürler! Cevabınız kaydedildi.';
        form.reset();
      }, function(err){
        document.getElementById('form-msg').innerText = 'Gönderimde hata oluştu: ' + JSON.stringify(err);
      });
  });
})();