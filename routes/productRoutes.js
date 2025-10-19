const express = require('express');
const router = express.Router();

// GET all products - MAKE SURE THIS IS / (not /product)
router.get('/', async (req, res) => {
  try {
    console.log('📦 Fetching products from backend...');
    
    const products = [
      {
        id: 1,
        name: "Wireless Earbuds",
        price: 79.99,
        category: "Audio",
        description: "Noise cancellation with premium sound",
        image: "https://via.placeholder.com/300x200/667eea/white?text=Wireless+Earbuds",
        countInStock: 10,
        inStock: true,
        rating: 4.5,
        numReviews: 28,
        features: ["Noise cancellation", "24hr battery", "Wireless charging case"]
      },
      {
        id: 2,
        name: "Smart Watch", 
        price: 199.99,
        category: "Wearables",
        description: "Health monitoring with GPS",
        image: "https://via.placeholder.com/300x200/764ba2/white?text=Smart+Watch",
        countInStock: 5,
        inStock: true,
        rating: 4.2,
        numReviews: 15,
        features: ["Heart rate monitor", "GPS tracking", "Water resistant"]
      },
      // ... rest of your products
    ];
    
    res.json({
      success: true,
      count: products.length,
      products: products
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;