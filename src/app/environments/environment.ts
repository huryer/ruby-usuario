const production = true;
//const production = false;

export const environment = {
  FIREBASE_CONFIG: {
    apiKey: "AIzaSyClNu4Xb1f3CSiSxeU9XkJ7VEUvySyxVcU",
    authDomain: "ruby-44672.firebaseapp.com",
    databaseURL: "https://ruby-44672.firebaseio.com",
    projectId: "ruby-44672",
    storageBucket: "ruby-44672.appspot.com",
    messagingSenderId: "130940028529",
    appId: "1:130940028529:web:5daedd3028cafad0"
  }
};

export const rubyApiServerConfig = {
  baseUrl: production ? 'https://ruby-node-api.herokuapp.com/' : 'http://localhost:3002/',
  apiKey: 'ruby654321'
};

//chcp1252