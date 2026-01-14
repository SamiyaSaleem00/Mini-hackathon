import { auth } from './firebase.js';
import { createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    sendPasswordResetEmail,
     sendEmailVerification,
     GoogleAuthProvider,
      signInWithPopup,
       signOut,
 } from "https://www.gstatic.com/firebasejs/9.22.2/firebase-auth.js";


//signup
const signup = async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        alert("Sign-up successful!");

 await sendEmailVerification(auth.currentUser);
        alert("Sign-up successful! Verification email sent. Please check your inbox.");
       

window.location.href = "./login.html"
    } catch (error) {
        console.error(error.message);
        alert(error.message);
    }
};

const signupbtn = document.getElementById("signupbtn")

if (signupbtn) {
    signupbtn.addEventListener("submit", signup);
}


///login

const login =async(e)=>{
        e.preventDefault();   

     const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    try {
   const user =await signInWithEmailAndPassword(auth,
    email,
    password
   )
window.location.href = "./dashbord.html"


    } catch (error) {
        console.error(error.message);
        
    }
}


const loginForm = document.getElementById("loginform");

if (loginForm) {
    loginForm.addEventListener("submit", login);
}

//forget password


const forgetPasword = document.getElementById("forget-password")
const password =async()=>{
    try {
const emailInput = document.getElementById("email")
 const email = emailInput.value.trim();

    if (!email) {
        alert("Please enter your email first");
        return;
    }

      const forget =await sendPasswordResetEmail(auth,email)
       alert("Password reset email sent! Check your inbox.");
    } catch (error) {
        console.error(error.message);
        
    }
}

if (forgetPasword) {
   forgetPasword .addEventListener("click", password);
}



//contonue with google

const provider = new GoogleAuthProvider();
provider.setCustomParameters({ prompt: "select_account" });
const google =document.getElementById("google")

const continueGoogle =async()=>{

try {
    const signingoogle =await signInWithPopup(auth, provider);
window.location.href = "./dashbord.html"

} catch (error) {
        console.error(error.message);
    
}

}

if (google) {
   google .addEventListener("click", continueGoogle);
}



//logout

const logoutbtn = document.getElementById("logout-btn")
const logot =async()=>{
    try {
        await signOut(auth)
        localStorage.removeItem("role");
                alert("Logout successful");
 window.location.href = "./login.html";
    } catch (error) {
        console.error(error.message);
        
    }
}

if (logoutbtn) {
   logoutbtn .addEventListener("click", logot);
}