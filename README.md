
# 🛍️ ShopEase - Full Stack E-commerce Store

A fully functional e-commerce web application built with modern web technologies as part of **CodeAlpha Full Stack Development Internship**.

## 🌟 Live Demo
 https://amnashakeel-dev.github.io/ecommerce/
---

## 📸 Project Overview

ShopEase is a complete online shopping platform where users can browse products, add items to cart, place orders, and leave reviews. Admins can manage products and track orders.

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| Authentication | JWT (JSON Web Tokens) |
| Password Security | Bcrypt.js |
| API Testing | Postman |

---

## ✨ Features

### 👤 User Features
- ✅ User registration and login
- ✅ Browse all products
- ✅ Search products by name
- ✅ Filter by category (Electronics, Clothing, Food, Books)
- ✅ Sort by price and rating
- ✅ View product details
- ✅ Add to cart / Remove from cart
- ✅ Update cart quantity
- ✅ Place orders with shipping details
- ✅ Multiple payment options (COD, JazzCash, Easypaisa)
- ✅ Free shipping on orders above Rs. 2000
- ✅ Write product reviews and ratings
- ✅ Cancel orders

### 👨‍💼 Admin Features
- ✅ Add new products
- ✅ Update product details
- ✅ Delete products
- ✅ View all orders
- ✅ Update order status
- ✅ View total revenue

### 🎨 UI Features
- ✅ Responsive design (Mobile + Desktop)
- ✅ Beautiful gradient design
- ✅ Toast notifications
- ✅ Loading states
- ✅ Empty state handling

---

## 📁 Project Structure

```

ShopEase/
├── backend/
│   ├── models/
│   │   ├── User.js        # User schema
│   │   ├── Product.js     # Product schema
│   │   └── Order.js       # Order schema
│   ├── routes/
│   │   ├── auth.js        # Login & Register
│   │   ├── products.js    # Product CRUD
│   │   └── orders.js      # Order management
│   ├── middleware/
│   │   └── auth.js        # JWT verification
│   └── server.js          # Main server file
├── frontend/
│   ├── css/
│   │   └── style.css      # All styles
│   ├── js/
│   │   ├── main.js        # Products & cart logic
│   │   ├── auth.js        # Login & register
│   │   └── cart.js        # Cart & checkout
│   ├── images/            # Product images
│   ├── index.html         # Home page
│   ├── product.html       # Product detail page
│   ├── cart.html          # Cart page
│   └── login.html         # Login & register page
├── .env.example           # Environment variables template
├── .gitignore
├── package.json
└── README.md

```

## 🔗 API Endpoints

### Auth Routes
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login user |
| GET | /api/auth/me | Get current user |

### Product Routes
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/products | Get all products |
| GET | /api/products/:id | Get single product |
| POST | /api/products | Add product (Admin) |
| PUT | /api/products/:id | Update product (Admin) |
| DELETE | /api/products/:id | Delete product (Admin) |
| POST | /api/products/:id/review | Add review |

### Order Routes
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/orders | Place new order |
| GET | /api/orders/my-orders | Get my orders |
| GET | /api/orders/:id | Get single order |
| GET | /api/orders | Get all orders (Admin) |
| PUT | /api/orders/:id/status | Update status (Admin) |
| PUT | /api/orders/:id/cancel | Cancel order |

---

## 👩‍💻 Developer

**Amna Shakeel**

- 🏢 CodeAlpha Full Stack Development Internship
- 🆔 Student ID: CA/DF1/82022
- 📅 Duration: 20th May 2026 - 20th June 2026

---

## 📄 License
This project is built for educational purposes as part of CodeAlpha Internship Program.
```
