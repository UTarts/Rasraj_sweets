// A simple Service Worker to satisfy PWA installation requirements
self.addEventListener('install', (event) => {
    console.log('Service Worker installing.');
    self.skipWaiting();
  });
  
  self.addEventListener('activate', (event) => {
    console.log('Service Worker activating.');
  });
  
  self.addEventListener('fetch', (event) => {
    // We need a fetch event listener to be recognized as a PWA, 
    // but we don't need it to actually cache anything for this mockup.
    return; 
  });