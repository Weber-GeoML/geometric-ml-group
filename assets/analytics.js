// Preserve the existing group site's GA4 property without recording preview/local visits.
// If deployed inside WordPress, remove this file's script tag when Beehive already loads GA.
(() => {
  if (window.location.hostname !== 'weber.seas.harvard.edu') return;
  if (document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) return;
  window.beehiveDataLayer = window.beehiveDataLayer || [];
  function gaplusu(){window.beehiveDataLayer.push(arguments);}
  gaplusu('js',new Date());
  gaplusu('config','G-GMEVN96PYN',{anonymize_ip:false,allow_google_signals:false});
  const script=document.createElement('script');
  script.async=true;
  script.src='https://www.googletagmanager.com/gtag/js?id=G-GMEVN96PYN&l=beehiveDataLayer';
  document.head.appendChild(script);
})();
