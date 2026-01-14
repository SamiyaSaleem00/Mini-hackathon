import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebase";

const signup = async (email, password) => {
  await createUserWithEmailAndPassword(auth, email, password);
};
export default signup;