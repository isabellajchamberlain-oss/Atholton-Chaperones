importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyDrNqwjlEvKfW8VUBGUmVal0rqJfJBdf88",
  authDomain: "atholton-chaperones.firebaseapp.com",
  databaseURL: "https://atholton-chaperones-default-rtdb.firebaseio.com",
  projectId: "atholton-chaperones",
  storageBucket: "atholton-chaperones.firebasestorage.app",
  messagingSenderId: "1034037699719",
  appId: "1:1034037699719:web:99a7553365cfd0fd204422",
  measurementId: "G-EH7W0T70QX"
});

firebase.messaging();
