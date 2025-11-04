const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/restaurant')
  .then(() => console.log('✅ MongoDB connected successfully'))
  .catch(err => console.log('❌ MongoDB connection error:', err));

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/menu-items', require('./routes/menuItemRoutes'));

// Test route
app.get('/', (req, res) => {
  res.json({ 
    success: true,
    message: '🚀 Restaurant Backend API is working!'
  });
});

// TEMPORARY ROUTE - SAMPLE MENU ITEMS ADD KARNE KE LIYE (GET METHOD)
app.get('/api/add-samples', async (req, res) => {
  try {
    const MenuItem = require('./models/MenuItem');
    
    const sampleItems = [
      {
        name: "Grilled Salmon",
        description: "Fresh Atlantic salmon with lemon butter sauce",
        price: 24.99,
        category: "main-course",
        ingredients: ["Salmon", "Lemon", "Butter", "Garlic"],
        isVegetarian: false,
        isAvailable: true,
        preparationTime: 20
      },
      {
        name: "Beef Burger",
        description: "Juicy beef burger with cheese and vegetables",
        price: 12.99,
        category: "main-course", 
        ingredients: ["Beef", "Cheese", "Lettuce", "Tomato"],
        isVegetarian: false,
        isAvailable: true,
        preparationTime: 15
      },
      {
        name: "Caesar Salad", 
        description: "Fresh salad with Caesar dressing",
        price: 8.99,
        category: "appetizer",
        ingredients: ["Lettuce", "Cheese", "Croutons", "Dressing"],
        isVegetarian: true,
        isAvailable: true,
        preparationTime: 10
      },
      {
        name: "Chocolate Cake",
        description: "Delicious chocolate dessert",
        price: 6.99,
        category: "dessert",
        ingredients: ["Chocolate", "Flour", "Sugar", "Eggs"],
        isVegetarian: true,
        isAvailable: true,
        preparationTime: 5
      },
      {
        name: "Mango Shake",
        description: "Refreshing mango drink",
        price: 4.99,
        category: "beverage",
        ingredients: ["Mango", "Milk", "Sugar"],
        isVegetarian: true,
        isAvailable: true,
        preparationTime: 5
      }
    ];

    // Clear existing items
    await MenuItem.deleteMany({});
    
    // Add new items to database
    const createdItems = await MenuItem.insertMany(sampleItems);
    
    res.json({
      success: true,
      message: '✅ Sample menu items added successfully!',
      data: createdItems
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🎯 Server is running on http://localhost:${PORT}`);
  console.log(`🍽️  Sample data: http://localhost:${PORT}/api/add-samples`);
});