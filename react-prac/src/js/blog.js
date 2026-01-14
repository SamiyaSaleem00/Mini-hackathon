import { db } from "./firebase.js";
import { doc, getDoc } 
from "https://www.gstatic.com/firebasejs/9.22.2/firebase-firestore.js";

const id = new URLSearchParams(location.search).get("id");

const titleEl = document.getElementById("title");
const descEl = document.getElementById("description");
const metaEl = document.getElementById("meta");

async function loadBlog(){
  const snap = await getDoc(doc(db,"blogs",id));

  if(snap.exists()){
    const data = snap.data();

    titleEl.textContent = data.title;
    descEl.textContent = data.description;
    metaEl.textContent = `Author: ${data.authorEmail} • Published: ${data.createdAt?.toDate().toLocaleDateString()}`;
  }else{
    titleEl.textContent = "Blog not found";
  }
}

loadBlog();