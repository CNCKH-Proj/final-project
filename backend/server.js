import express from "express";
import cors from "cors";
import { initializeApp } from "firebase/app";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { getDatabase, ref, set, get } from "firebase/database";

const app = express();
app.use(cors());
app.use(express.json());

const firebaseConfig = {
  apiKey: "AIzaSyCQbKUqmEzGkiCVMAEYu3M-FpxjWenK5VY",
  authDomain: "farmers-protest-c1a86.firebaseapp.com",
  projectId: "farmers-protest-c1a86",
  storageBucket: "farmers-protest-c1a86.firebasestorage.app",
  messagingSenderId: "363680478971",
  appId: "1:363680478971:web:e3978732a02b2bf271625e",
  measurementId: "G-868MM1V9CK",
  databaseURL: "https://farmers-protest-c1a86-default-rtdb.firebaseio.com/",
};

const firebaseApp = initializeApp(firebaseConfig);
const auth = getAuth(firebaseApp);
const database = getDatabase(firebaseApp);

// Enhanced Login endpoint that fetches user data
app.post("/login", async (req, res) => {
  try {
    const { email, password, walletAddress } = req.body;

    if (!email || !password || !walletAddress) {
      return res.status(400).json({
        error: "Email ,password and wallet sync are required",
      });
    }

    // Authenticate user
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );
    const user = userCredential.user;

    // Fetch user data from database
    const userRef = ref(database, "users/" + user.uid);
    const userSnapshot = await get(userRef);

    if (!userSnapshot.exists()) {
      return res.status(404).json({
        error: "User data not found",
      });
    }

    const userData = userSnapshot.val();
    const userWalletAddress = userData.walletAddress;

    console.log(userWalletAddress);

    // 5. Perform your validation check
    if (userWalletAddress !== walletAddress) {
      return res.status(403).json({ error: "Missing or Invalid wallet used" });
    }

    res.status(200).json({
      message: "Login successful",
      user: {
        uid: user.uid,
        email: user.email,
        username: userData.username,
        userType: userData.userType, // 'farmer' or 'trader'
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(400).json({
      error: error.message,
      code: error.code,
    });
  }
});

// Keep your existing signup and other endpoints...
app.post("/signup", async (req, res) => {
  try {
    const { email, password, username, userType, walletAddress } = req.body;

    if (!email || !password || !username || !userType || !walletAddress) {
      return res.status(400).json({
        error: "All fields are required",
      });
    }

    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password,
      walletAddress
    );
    const user = userCredential.user;

    await set(ref(database, "users/" + user.uid), {
      username: username,
      email: email,
      userType: userType,
      walletAddress: walletAddress,
      createdAt: new Date().toISOString(),
      uid: user.uid,
    });

    res.status(201).json({
      message: "User created successfully",
      user: {
        uid: user.uid,
        email: user.email,
        username: username,
        userType: userType,
        walletAddress: walletAddress,
      },
    });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(400).json({
      error: error.message,
      code: error.code,
    });
  }
});

// Other endpoints remain the same...
app.post("/logout", async (req, res) => {
  try {
    await signOut(auth);
    res.status(200).json({ message: "Logout successful" });
  } catch (error) {
    console.error("Logout error:", error);
    res.status(400).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
