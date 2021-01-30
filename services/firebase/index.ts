import firebase from "firebase/app";
import "firebase/analytics";
import "firebase/auth";
import "firebase/firestore";
import "firebase/firebase-functions";

const firebaseConfig = {
  apiKey: "AIzaSyATg4YpUFsC7czfUIN2FeKUC_fga_mutnk",
  authDomain: "beneleit-training.firebaseapp.com",
  databaseURL: "https://beneleit-training.firebaseio.com",
  projectId: "beneleit-training",
  storageBucket: "beneleit-training.appspot.com",
  messagingSenderId: "931934868215",
  appId: "1:931934868215:web:c303745ce080843e3cf9f2",
  measurementId: "G-YNPDHCSB54"
};

try {
  firebase.initializeApp(firebaseConfig);
} catch (e){
  console.error(e);
}

const firestore = firebase.firestore();

export {
  firestore,
  firebase,
};
