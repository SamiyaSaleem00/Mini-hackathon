[
{
  "title": "My First Blog",
  "description": "Blog content...",
  "category": "Tech",
  "image": "imageURL",
  "userId": "firebase_uid",
  "createdAt": Timestamp
}
]

/////add blog///

import { addDoc, collection } from "firebase/firestore";
import { db } from "../firebase/firebase";

await addDoc(collection(db, "blogs"), {
  title,
  description,
  category,
  image,
  userId: auth.currentUser.uid,
  createdAt: new Date()
});
export default blogPost;

//////////////////update blog///////

import { updateDoc, doc } from "firebase/firestore";

await updateDoc(doc(db, "blogs", blogId), {
  title,
  description,
  category
});


/////////////////delete blog/////////

import { deleteDoc, doc } from "firebase/firestore";

await deleteDoc(doc(db, "blogs", blogId));



import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

const imageRef = ref(storage, `blogs/${file.name}`);
await uploadBytes(imageRef, file);
const imageURL = await getDownloadURL(imageRef);


