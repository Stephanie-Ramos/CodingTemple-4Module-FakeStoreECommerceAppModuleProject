# 🛒 FakeStore E-Commerce App

A React-based e-commerce application built using **React, React Router, Axios, and React Bootstrap**. This project allows users to browse products, view product details, add new products, edit existing products, and delete products using API requests to the FakeStore API.

This project was created as part of a React module project to practice frontend development, state management, routing, API integration, and reusable component architecture.

---

## 🚀 Features

### Product Management (CRUD)

✅ View all products  
- Fetches products from FakeStore API
- Displays products using reusable product cards

✅ View product details  
- Dynamic routing using React Router
- Displays individual product information

✅ Add products  
- Uses POST requests with Axios
- Includes controlled React forms

✅ Edit products  
- Uses PUT requests with Axios
- Loads existing product information into a reusable form

✅ Delete products  
- Uses DELETE requests with Axios
- Updates the user interface after deletion

---

## 🛠 Technologies Used

### Frontend

- React
- React Router DOM
- Axios
- React Bootstrap
- Bootstrap CSS
- Vite

### API

- FakeStore API  
  https://fakestoreapi.com/

---

## 📚 React Concepts Practiced

This project demonstrates:

- Components
- Props
- State management with `useState`
- Side effects with `useEffect`
- Dynamic routing with `useParams`
- Navigation with React Router
- Controlled forms
- Conditional rendering
- Reusable components
- API requests with Axios

---

## 📂 Project Structure

```
fakestore-app
│
├── src
│   │
│   ├── components
│   │   ├── Navbar.jsx
│   │   ├── ProductCard.jsx
│   │   └── ProductForm.jsx
│   │
│   ├── pages
│   │   ├── Home.jsx
│   │   ├── Products.jsx
│   │   ├── ProductDetails.jsx
│   │   ├── AddProduct.jsx
│   │   └── EditProduct.jsx
│   │
│   ├── services
│   │   └── api.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── public
│
├── package.json
├── vite.config.js
└── README.md
```

---

# ⚙️ Installation and Setup

## 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

## 2. Navigate into the project folder

```bash
cd fakestore-app
```

## 3. Install dependencies

```bash
npm install
```

## 4. Start the development server

```bash
npm run dev
```

The application will run at:

```
http://localhost:5173/
```

---

# 🔌 API Configuration

The application uses Axios to communicate with FakeStore API.

API service configuration:

```javascript
const api = axios.create({
  baseURL: "https://fakestoreapi.com",
});
```

Example requests:

### Get all products

```
GET /products
```

### Get single product

```
GET /products/:id
```

### Create product

```
POST /products
```

### Update product

```
PUT /products/:id
```

### Delete product

```
DELETE /products/:id
```

---

# ⚠️ API Limitation

FakeStore API is a testing API.

Although POST, PUT, and DELETE requests return successful responses, changes are **not permanently saved**.

For example:

- Adding a product returns a success response
- Editing a product returns a success response
- Deleting a product returns a success response

However, refreshing the application may restore the original product data from the API.

This behavior is expected.

---

# 📱 Application Pages

## Home Page

Provides an overview of the application and navigation to products.

## Products Page

Displays all products using responsive Bootstrap cards.

Users can:

- View details
- Edit products
- Delete products

## Product Details Page

Displays:

- Product image
- Title
- Description
- Category
- Price

## Add Product Page

Allows users to create new products using a reusable form component.

## Edit Product Page

Allows users to update existing products using the same reusable form component.

---

# 🎨 UI Features

The application uses React Bootstrap for:

- Responsive grid layout
- Navigation bar
- Cards
- Forms
- Buttons
- Alerts
- Loading indicators

---

# 🔮 Future Improvements

Possible improvements:

- Add user authentication
- Add shopping cart functionality
- Connect to a real backend database
- Add product search and filtering
- Add product categories
- Add persistent data storage

---
