import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebase";

const login = async (email, password) => {
  await signInWithEmailAndPassword(auth, email, password);
};
export default login;