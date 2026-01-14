import { auth, db } from "./firebase.js";
import {
  addDoc,
  collection,
  query,
  where,
  onSnapshot,
  doc,
  getDoc,
  updateDoc,
  deleteDoc
} from "https://www.gstatic.com/firebasejs/9.22.2/firebase-firestore.js";


const publishBlog = async () => {
  const title = document.getElementById("text").value.trim();
  const description = document.getElementById("description").value.trim();

  if (!title || !description) {
    alert("Please fill all fields");
    return;
  }

  try {
    await addDoc(collection(db, "blogs"), {
      title,
      description,
      authorId: auth.currentUser.uid,
      authorEmail: auth.currentUser.email,
      createdAt: new Date()
    });

    alert("Blog published successfully!");
    document.getElementById("text").value = "";
    document.getElementById("description").value = "";
  } catch (err) {
    console.error(err.message);
    alert(err.message);
  }
};

const publishBtn = document.getElementById("publishBtn");
if (publishBtn) publishBtn.addEventListener("click", publishBlog);

// -----------------------------
// EDIT BLOG
// -----------------------------
const editBlog = async (docId) => {
  try {
    const blogRef = doc(db, "blogs", docId);
    const blogSnap = await getDoc(blogRef);

    if (!blogSnap.exists()) {
      alert("Blog not found!");
      return;
    }

    const blog = blogSnap.data();
    const newTitle = prompt("Edit Title:", blog.title);
    const newDescription = prompt("Edit Description:", blog.description);

    if (!newTitle || !newDescription) {
      alert("Both fields are required!");
      return;
    }

    await updateDoc(blogRef, {
      title: newTitle,
      description: newDescription,
      updatedAt: new Date()
    });

    alert("Blog updated successfully!");
  } catch (err) {
    console.error(err.message);
    alert(err.message);
  }
};

// Make globally accessible for inline onclick
window.editBlog = editBlog;

// -----------------------------
// DELETE BLOG
// -----------------------------
const deleteBlog = async (docId) => {
  if (!confirm("Are you sure you want to delete this blog?")) return;

  try {
    await deleteDoc(doc(db, "blogs", docId));
    alert("Blog deleted successfully!");
  } catch (err) {
    console.error(err.message);
    alert(err.message);
  }
};

// Make globally accessible for inline onclick
window.deleteBlog = deleteBlog;

// -----------------------------
// LOAD BLOGS (SHOW IN UI)
// -----------------------------
const loadBlogs = () => {
  const blogContainer = document.getElementById("blogsContainer");
  if (!blogContainer) return;

  const q = query(
    collection(db, "blogs"),
    where("authorId", "==", auth.currentUser.uid)
  );

  onSnapshot(q, (snapshot) => {
    blogContainer.innerHTML = "";

    if (snapshot.empty) {
      blogContainer.innerHTML = "<p>No blogs found!</p>";
      return;
    }

    snapshot.forEach((docSnap) => {
      const blog = docSnap.data();

      const blogCard = document.createElement("div");
      blogCard.classList.add("blog-card");

      blogCard.innerHTML = `
        <h4>${blog.title}</h4>
        <p>${blog.description}</p>
        <div class="card-actions">
          <button onclick="editBlog('${docSnap.id}')">Edit</button>
          <button onclick="deleteBlog('${docSnap.id}')">Delete</button>
        </div>
      `;

      blogContainer.appendChild(blogCard);
    });
  });
};

// -----------------------------
// Run when auth is ready
// -----------------------------
auth.onAuthStateChanged((user) => {
  if (!user) return;
  loadBlogs();
});