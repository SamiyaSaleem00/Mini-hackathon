import { collection, getDocs } from "firebase/firestore";

const querySnapshot = await getDocs(collection(db, "blogs"));
querySnapshot.forEach(doc => console.log(doc.data()));
export default querySnapshot;