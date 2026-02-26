# EduSmart: Gamified MERN Stack Educational Platform

EduSmart is a cutting-edge educational platform designed to make learning engaging and interactive. Built on the powerful **MERN** (MongoDB, Express.js, React, Node.js) stack and styled with modern **Tailwind CSS**, EduSmart features a beautifully gamified UI to enhance the user experience.

## 🚀 Key Features

- **Gamified Interactive UI**: Built with modern Vite + React and Tailwind CSS v4, featuring a fully glassmorphism and animated experience.
- **Admin Dashboard**: A secure, centralized console for platform administrators to instantly manage content.
- **Live Quiz System**: Time-limited interactive quizzes with dynamic score calculation and immediate results.
- **3D Interactive Flashcards**: Visually stunning, flippable flashcards to help master new languages and tough concepts.
- **Resource Marketplace (Cheat Sheets)**: A cloud-hosted document library leveraging **Cloudinary** architecture for uploading and sharing PDFs and Word Documents.
- **Global Leaderboards**: Real-time score tracking fostering healthy competition.
- **Robust JWT Authentication**: Secure user management with differentiated roles (Student vs. Admin).

## 🛠️ Technology Stack

- **Frontend**: React (Vite), Tailwind CSS v4, React Router, Axios, Lucide-React (Icons)
- **Backend**: Node.js, Express.js, MongoDB (Atlas), Mongoose
- **Cloud Infrastructure**: Cloudinary (for robust document storage)
- **Security**: JWT (JSON Web Tokens), bcryptjs

## 💻 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed along with a [MongoDB Atlas](https://www.mongodb.com/atlas) Cluster and a [Cloudinary](https://cloudinary.com/) free tier account.

### 1. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd EduSmart/backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend` directory based on these keys:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_atlas_connection_string
   JWT_SECRET=your_super_secret_jwt_key
   CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret
   ```
4. Start the backend Node server:
   ```bash
   npm run dev
   ```

### 2. Frontend Setup
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd EduSmart/frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```

### 3. Open the Application
Navigate to `http://localhost:5173` in your browser. 

> **Admin Access:** By default all users register as `student`. To test admin dashboard features such as uploading quizzes, modify a user account's role to `"admin"` directly within your MongoDB Atlas cluster.

## 🌟 License
This project is for educational purposes. Feel free to use and modify the code as you wish!
