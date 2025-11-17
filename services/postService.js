
import { Platform } from "react-native";   // ← ЭТО ДОЛЖНО БЫТЬ!
import { 
  addDoc, 
  collection, 
  deleteDoc, 
  doc, 
  updateDoc, 
  serverTimestamp 
} from "firebase/firestore";
import { auth, db } from "../firebaseConfig";
import axios from "axios";

export const postService = {
  // Создание текстового поста
  async createTextPost(text, userProfile) {
    console.log('Creating text post with userProfile:', userProfile);
    
    const postData = {
      text: text.trim(),
      userId: auth.currentUser.uid,
      email: auth.currentUser.email,
      username: userProfile?.username || auth.currentUser.displayName || auth.currentUser.email.split("@")[0],
      userAvatar: userProfile?.avatar || auth.currentUser.photoURL || "https://cdn-icons-png.flaticon.com/512/847/847969.png",
      createdAt: serverTimestamp(),
    };

    console.log('Post data to save:', postData);
    
    return await addDoc(collection(db, "posts"), postData);
  },

  // Загрузка фото и создание поста
  async createPhotoPost(text, photoUri, userProfile) {
    console.log('Creating photo post with userProfile:', userProfile);
    
    const imageUrl = await this.uploadImage(photoUri);
    
    const postData = {
      text: text.trim(),
      imageUrl,
      userId: auth.currentUser.uid,
      email: auth.currentUser.email,
      username: userProfile?.username || auth.currentUser.displayName || auth.currentUser.email.split("@")[0],
      userAvatar: userProfile?.avatar || auth.currentUser.photoURL || "https://cdn-icons-png.flaticon.com/512/847/847969.png",
      createdAt: serverTimestamp(),
    };

    console.log('Photo post data to save:', postData);
    
    return await addDoc(collection(db, "posts"), postData);
  },

  // Загрузка изображения на Cloudinary
async uploadImage(uri) {
  const CLOUDINARY_CLOUD_NAME = "dhpxp6rl2";              // твой cloud_name
  const CLOUDINARY_UPLOAD_PRESET = "instnative_unsigned"; // твой preset

  const CLOUDINARY_URL =
    `https://api.cloudinary.com/v1_1/dhpxp6rl2/image/upload`;

  console.log("Uploading image, uri =", uri);

  const data = new FormData();

  if (Platform.OS === "web") {
    // В браузере Cloudinary ждёт либо URL, либо File/Blob
    // Expo Web даёт uri типа blob:... — его можно передать строкой
    data.append("file", uri);
  } else {
    // На телефоне (iOS/Android) — как раньше
    data.append("file", {
      uri,
      type: "image/jpeg",
      name: "photo.jpg",
    });
  }

  data.append("upload_preset", "instnative_unsigned");

  try {
    const res = await axios.post(`https://api.cloudinary.com/v1_1/dhpxp6rl2/image/upload`, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    console.log("Cloudinary OK:", res.data);
    return res.data.secure_url;
  } catch (e) {
    console.log("Cloudinary error status:", e.response?.status);
    console.log("Cloudinary error data:", e.response?.data);
    throw e;
  }
},


  // Редактирование поста
  async updatePost(postId, text) {
    return await updateDoc(doc(db, "posts", postId), {
      text: text.trim(),
      updatedAt: serverTimestamp(),
    });
  },

  // Удаление поста
  async deletePost(postId) {
    return await deleteDoc(doc(db, "posts", postId));
  },
};