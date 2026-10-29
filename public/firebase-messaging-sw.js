importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-messaging-compat.js');

// Apni Firebase Console wali config yahan direct paste karein
firebase.initializeApp({
  apiKey: "AIzaSyB1qJwB3L0rEPDuw_9j2EGTX1Z12x_amM4",
  authDomain: "mierideuserapp.firebaseapp.com",
  projectId: "mierideuserapp",
  storageBucket: "mierideuserapp.firebasestorage.app",
  messagingSenderId: "1041232322898",
  appId: "1:1041232322898:web:4028def332b1a80d3a1a8b"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || 'MieRide Alert';
  const options = {
    body: payload.notification?.body,
    icon: '/favicon.webp', 
  };
  self.registration.showNotification(title, options);
});