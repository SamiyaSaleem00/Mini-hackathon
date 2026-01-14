import { db }from "./firebase.js";
import { collection, onSnapshot } 
from "https://www.gstatic.com/firebasejs/9.22.2/firebase-firestore.js";

const blogsContainer = document.getElementById("blogsContainer");

onSnapshot(collection(db, "blogs"), (snapshot)=>{
  blogsContainer.innerHTML = "";

  snapshot.forEach(doc=>{
    const blog = doc.data();
    const id = doc.id;

    blogsContainer.innerHTML += `
      <div class="blog-card">
        <h3>${blog.title}</h3>
        <p>${blog.description.slice(0,80)}...</p>
        
        <a class="read-btn" href="blog-detail.html?id=${id}">
          Read More
        </a>
      </div>
    `;
  });
});

let allBlogs = [];
const searchInput = document.getElementById("searchInput");

// Search Listener
searchInput.addEventListener("input", ()=>{
  const text = searchInput.value.toLowerCase();

  const filtered = allBlogs.filter(blog =>
    blog.title.toLowerCase().includes(text) ||
    blog.description.toLowerCase().includes(text) // optional better match
  );

  displayBlogs(filtered);
});

onSnapshot(collection(db, "blogs"), (snapshot)=>{
  allBlogs = [];
  
  snapshot.forEach(doc=>{
    allBlogs.push({ id: doc.id, ...doc.data() });
  });

  displayBlogs(allBlogs); // first load
});

function displayBlogs(list){
  blogsContainer.innerHTML = "";

  if(list.length === 0){
    blogsContainer.innerHTML = `<h3 style="text-align:center;opacity:.6">No results found</h3>`;
    return;
  }

  list.forEach(blog=>{
    blogsContainer.innerHTML += `
      <div class="blog-card">
        <h3>${blog.title}</h3>
        <p>${blog.description.slice(0,80)}...</p>
        <a class="read-btn" href="blog-detail.html?id=${blog.id}">Read More</a>
      </div>
    `;
  });
}