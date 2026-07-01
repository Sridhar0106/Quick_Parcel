# Quick Parcel 🚀

Quick Parcel is a premium, real-time food delivery web application built using the MERN stack (MongoDB, Express, React, Node.js). It features seamless user authentication, interactive restaurant menus, real-time order status tracking via Socket.io, and a stunning, responsive frontend powered by GSAP, Framer Motion, and Tailwind CSS.

## Features

- **Interactive UI/UX**: Fluid page transitions, smooth scroll animations (Lenis), and modern micro-interactions built with GSAP and Framer Motion.
- **Dynamic Restaurants & Menus**: Browse available restaurants and their menus dynamically.
- **Real-Time Updates**: Order synchronization and real-time status tracking using Socket.io.
- **Secure Authentication**: User registration and login utilizing JWT (JSON Web Tokens) and secure passwords.
- **Admin Dashboard**: Full dashboard interface for managing listings, restaurants, menus, and orders.
- **Responsive Design**: Clean and responsive layout optimized for mobile, tablet, and desktop devices.

## Tech Stack

- **Frontend**: React.js (Vite), Tailwind CSS, GSAP, Framer Motion, Axios, Socket.io-client
- **Backend**: Node.js, Express.js, Socket.io, Mongoose
- **Database**: MongoDB

## Getting Started

### Prerequisites

- Node.js (v16+)
- MongoDB (running locally or a cloud instance like Atlas)

### Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Sridhar0106/Quick_Parcel.git
   cd Quick_Parcel
   ```

2. **Configure Backend:**
   - Navigate to the `server` directory.
   - Create a `.env` file based on `.env.example` (or configure your variables):
     ```env
     PORT=5000
     MONGO_URI=mongodb://127.0.0.1:27017/quick_parcel
     JWT_SECRET=your_jwt_secret
     ```
   - Install dependencies and start the backend:
     ```bash
     cd server
     npm install
     npm run dev
     ```

3. **Configure Frontend:**
   - Navigate to the `client` directory.
   - Install dependencies and start the client:
     ```bash
     cd ../client
     npm install
     npm run dev
     ```

4. **Access the App**:
   - Open your browser and go to `http://localhost:5173`.
