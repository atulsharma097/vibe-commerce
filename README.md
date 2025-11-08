# 🛍️ VibeCommerce (BuildBeast 🦾)
**A Full-Stack MERN Shopping Cart Application**

A complete full-stack e-commerce web app built with the MERN stack (MongoDB, Express, React, Node.js).
It demonstrates core e-commerce functionalities — fetching products from a backend API, managing a shopping cart, mock checkout, and seamless integration between frontend, backend, and database.

## 🚀 Overview
This project was developed as part of the Vibe Commerce Assignment to showcase understanding of full-stack development concepts. It includes:
- Product listing from MongoDB  
- Add to cart functionality  
- Quantity and price management  
- Dynamic cart updates  
- Checkout simulation  
- Responsive and animated UI with TailwindCSS  

## 🧩 Tech Stack

| Layer | Technology | Description |
|--------|-------------|-------------|
| **Frontend** | React + Vite | Modern UI for products and cart |
| **Backend** | Node.js + Express | REST API for data and logic |
| **Database** | MongoDB (Mongoose ORM) | Stores all products and cart items |
| **Styling** | Tailwind CSS | Responsive and professional design |
| **API Calls** | Axios | Handles all data communication between frontend and backend |

## 📁 Folder Structure

```
vibecommerce/
│
├── backend/
│   ├── server.js
│   ├── .env
│   ├── models/
│   │   └── Product.js
│   ├── routes/
│   │   └── productRoutes.js
│   ├── seed.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Products.jsx
│   │   │   ├── AddToCart.jsx
│   │   │   ├── Checkout.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── About.jsx
│   │   │   └── Contact.jsx
│   └── package.json
│
└── README.md
```

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository
```bash
git clone https://github.com/atulsharma097/VibeCommerce.git
cd VibeCommerce
```

### 2️⃣ Setup Backend
```bash
cd backend
npm install
```

Create a `.env` file:
```bash
MONGO_URI=mongodb://127.0.0.1:27017/vibecommerce
PORT=5000
```

Run the backend server:
```bash
npm start
```
✅ Server will run on: **http://localhost:5000**

### 3️⃣ Setup Frontend
```bash
cd frontend
npm install
npm run dev
```
✅ Frontend will run on: **http://localhost:5173**

## 🧠 How It Works

### Backend
- Express REST API connected to MongoDB using Mongoose.  
- Exposes routes to:
  - Fetch all products  
  - Add new products  
  - Delete single/all products  
- Provides seeding route for dummy data.  

### Frontend
- Fetches product data from `http://localhost:5000/api/products`.
- Uses React state to manage:
  - addToCart  
  - decreaseQuantity  
  - removeFromCart  
  - checkout (mocked)

### Cart Functionality
- Adds products dynamically with quantity tracking.  
- Calculates total cart value in real-time.  
- Prevents quantity from dropping below 1.  
- Removes items manually via delete button.  
- Shows cart count in Navbar.  

### Checkout Simulation
- Checkout page lists all cart items with total price.  
- “Confirm & Pay” button shows mock success message and clears the cart.

## 🧾 API Endpoints

| Method | Endpoint | Description |
|--------|-----------|-------------|
| **GET** | `/api/products` | Get all products |
| **POST** | `/api/products` | Add a new product |
| **POST** | `/api/products/seed` | Seed dummy data |
| **DELETE** | `/api/products/:id` | Delete single product by ID |
| **DELETE** | `/api/products/delete-all` | Delete all products |

## 🧰 Sample Dummy Data

You can use this JSON in Postman:
```json
[
  {
    "title": "Noise Cancelling Headphones",
    "description": "Premium over-ear headphones with active noise cancellation.",
    "price": 149,
    "category": "Audio",
    "image": "https://images.unsplash.com/photo-1580894894513-541e068a01d5?auto=format&fit=crop&w=800&q=80"
  },
  {
    "title": "4K Action Camera",
    "description": "Capture stunning adventures in ultra HD resolution.",
    "price": 249,
    "category": "Cameras",
    "image": "https://images.unsplash.com/photo-1519183071298-a2962eadc43b?auto=format&fit=crop&w=800&q=80"
  },
  {
    "title": "Bluetooth Speaker",
    "description": "Portable speaker with rich bass and waterproof design.",
    "price": 99,
    "category": "Audio",
    "image": "https://images.unsplash.com/photo-1596558450262-63b5827065a4?auto=format&fit=crop&w=800&q=80"
  }
]
```

## 💡 Key Features

✅ Full CRUD functionality  
✅ Dynamic cart management  
✅ Checkout flow simulation  
✅ MongoDB integration with Mongoose  
✅ Responsive TailwindCSS UI  
✅ Clean and modern React components  
✅ Deployed-ready architecture (frontend + backend separated)

## 💻 Demo User Flow

1. Visit the homepage — browse all products.  
2. Click Add to Cart → item appears in cart.  
3. Increase/decrease quantity from cart page.  
4. Navigate to Checkout, review items, and click Confirm & Pay.  
5. Success alert → redirects to homepage.  

## 🧠 Learning Objectives Covered
- REST API design  
- CRUD operations with MongoDB  
- State management in React  
- Props handling and routing with React Router  
- Clean component architecture  
- Responsive UI implementation  

## 👨‍💻 Author

**👤 Atul Sharma**  
Frontend Developer | MERN Stack Developer  
📧 atusharma1222@gmail.com  
🔗 [GitHub](https://github.com/atulsharma097)  
🔗 [LinkedIn](https://www.linkedin.com/in/atulsharma097)

## 🏁 Conclusion
This project demonstrates a complete understanding of the MERN stack, API integration, and user-centric design.
It’s a solid foundation for e-commerce development and production-ready architecture — perfect for real-world applications and job portfolio submissions.
