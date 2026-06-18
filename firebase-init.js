// Firebase v8 Compat — works with script tag CDN (no npm/bundler needed)
// Project: leo-house-website (firebase.google.com)
// Realtime Database rules must be set to allow read/write:
//   { "rules": { ".read": true, ".write": true } }

const firebaseConfig = {
    apiKey: "AIzaSyCOmZvtmkzP_AdBiEbIG96dvqnqhdqNeL0",
    authDomain: "aquarius-website-66cb7.firebaseapp.com",
    databaseURL: "https://aquarius-website-66cb7-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "aquarius-website-66cb7",
    storageBucket: "aquarius-website-66cb7.firebasestorage.app",
    messagingSenderId: "234711924181",
    appId: "1:234711924181:web:4e37c6046fc8d42e62515c",
    measurementId: "G-FYG23HF88T"
};

// Initialize Firebase (v8 compat)
let db;
let usingFirebase = false;

try {
    if (typeof firebase !== 'undefined' && firebaseConfig.apiKey && firebaseConfig.databaseURL) {
        if (!firebase.apps.length) {
            firebase.initializeApp(firebaseConfig);
        }
        db = firebase.database();
        usingFirebase = true;
        console.log("Firebase Realtime Database initialized successfully.");
    }
} catch (err) {
    console.warn("Firebase initialization failed. Falling back to local storage.", err);
}

if (!usingFirebase) {
    console.log("Running in LocalStorage fallback mode (no active Firebase database).");
    
    // Create a mock Firebase Database API using localStorage
    db = {
        ref: function(path) {
            return {
                on: function(event, callback, errorCallback) {
                    if (event === 'value') {
                        // Read from localStorage
                        const data = localStorage.getItem(path);
                        const parsedData = data ? JSON.parse(data) : null;
                        
                        // Simulate asynchronous database retrieval
                        setTimeout(() => {
                            callback({
                                val: () => parsedData
                            });
                        }, 50);
                    }
                },
                set: function(value) {
                    localStorage.setItem(path, JSON.stringify(value));
                    return Promise.resolve();
                }
            };
        }
    };
}

