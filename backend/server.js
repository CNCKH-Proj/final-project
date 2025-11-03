import express from 'express';
import cors from 'cors';
import { initializeApp } from "firebase/app";
import { 
  getAuth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut 
} from "firebase/auth";
import { getDatabase, ref, set } from "firebase/database";

const app = express();
app.use(cors());
app.use(express.json());

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCQbKUqmEzGkiCVMAEYu3M-FpxjWenK5VY",
  authDomain: "farmers-protest-c1a86.firebaseapp.com",
  projectId: "farmers-protest-c1a86",
  storageBucket: "farmers-protest-c1a86.firebasestorage.app",
  messagingSenderId: "363680478971",
  appId: "1:363680478971:web:e3978732a02b2bf271625e",
  measurementId: "G-868MM1V9CK",
  databaseURL: "https://farmers-protest-c1a86-default-rtdb.firebaseio.com/" // Add this line
};

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);
const auth = getAuth(firebaseApp);
const database = getDatabase(firebaseApp); // Initialize Realtime Database

// Enhanced Signup endpoint that stores user data
app.post('/signup', async (req, res) => {
  try {
    const { email, password, username, userType } = req.body;

    // Input validation
    if (!email || !password || !username || !userType) {
      return res.status(400).json({
        error: 'All fields are required: email, password, username, userType'
      });
    }

    // Create user in Firebase Authentication
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Store additional user data in Firebase Realtime Database
    // This creates/updates a path in your database: users/{userId}
    await set(ref(database, 'users/' + user.uid), {
      username: username,
      email: email,
      userType: userType, // 'farmer' or 'trader'
      createdAt: new Date().toISOString(),
      uid: user.uid
    });

    // Return success response with user data
    res.status(201).json({
      message: 'User created successfully',
      user: {
        uid: user.uid,
        email: user.email,
        username: username,
        userType: userType
      }
    });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(400).json({
      error: error.message,
      code: error.code
    });
  }
});

// Enhanced Login endpoint that returns user data from database
app.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        error: 'Email and password are required'
      });
    }

    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // In a real app, you might want to fetch the user data from database here
    res.status(200).json({
      message: 'Login successful',
      user: {
        uid: user.uid,
        email: user.email
        // You can fetch additional data from database if needed
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(400).json({
      error: error.message,
      code: error.code
    });
  }
});

// Get user profile data from database
app.get('/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const userRef = ref(database, 'users/' + userId);
    
    // Note: In a real implementation, you'd use get() to fetch data
    // For now, we'll assume the client has the data
    res.json({
      message: 'User endpoint - implement get() to fetch user data'
    });
  } catch (error) {
    console.error('User data error:', error);
    res.status(500).json({ error: 'Failed to fetch user data' });
  }
});

// Keep your existing logout and other endpoints...
app.post('/logout', async (req, res) => {
  try {
    await signOut(auth);
    res.status(200).json({ message: 'Logout successful' });
  } catch (error) {
    console.error('Logout error:', error);
    res.status(400).json({ error: error.message });
  }
});

app.get('/profile', async (req, res) => {
  try {
    const currentUser = auth.currentUser;
    if (!currentUser) {
      return res.status(401).json({ error: 'Not authenticated' });
    }
    res.json({ user: { uid: currentUser.uid, email: currentUser.email } });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});