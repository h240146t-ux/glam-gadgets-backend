/*const express = require('express');
const Product = require('../models/Product');
const { protect, admin } = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();

// Get all products
router.get('/product', async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single product
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create product (Admin only)
router.post('/', protect, admin, upload.single('image'), async (req, res) => {
  try {
    const { name, description, price, category, countInStock } = req.body;

    const product = new Product({
      name,
      description,
      price,
      category,
      countInStock,
      image: req.file ? `/uploads/${req.file.filename}` : '/uploads/default.jpg',
      createdBy: req.user._id,
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update product (Admin only)
router.post('/:id', protect, admin, upload.single('image'), async (req, res) => {
  try {
    const { name, description, price, category, countInStock } = req.body;

    const product = await Product.findById(req.params.id);

    if (product) {
      product.name = name || product.name;
      product.description = description || product.description;
      product.price = price || product.price;
      product.category = category || product.category;
      product.countInStock = countInStock || product.countInStock;
      
      if (req.file) {
        product.image = `/uploads/${req.file.filename}`;
      }

      const updatedProduct = await product.save();
      res.json(updatedProduct);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete product (Admin only)
router.delete('/:id', protect, admin, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      await Product.deleteOne({ _id: req.params.id });
      res.json({ message: 'Product removed' });
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;*/
export const products = [
  {
    id: 1,
    name: "iPhone 15 Pro",
    price: 999.99,
    category: "smartphones",
    image: "/images/smartphone.jpeg",
    description: "The ultimate iPhone experience with titanium design and powerful camera system.",
    features: ["Titanium design", "A17 Pro chip", "48MP Main camera", "USB-C"],
    inStock: true,
    rating: 4.8
  },
  {
    id: 2,
    name: "MacBook Air M3",
    price: 1299.99,
    category: "laptops",
    image: "💻",
    description: "Supercharged by M3 chip with incredible battery life and stunning display.",
    features: ["M3 chip", "13.6-inch display", "18-hour battery", "8GB RAM"],
    inStock: true,
    rating: 4.7
  },
  {
    id: 3,
    name: "Apple Watch Series 9",
    price: 399.99,
    category: "wearables",
    image: "⌚",
    description: "Smarter, brighter, and more powerful than ever before.",
    features: ["S9 chip", "Always-on display", "Health monitoring", "GPS"],
    inStock: true,
    rating: 4.6
  },
  {
    id: 4,
    name: "AirPods Pro",
    price: 249.99,
    category: "audio",
    image: "🎧",
    description: "Active Noise Cancellation and Adaptive Transparency mode.",
    features: ["Noise cancellation", "Spatial audio", "Sweat resistant", "6hr battery"],
    inStock: true,
    rating: 4.5
  },
  {
    id: 5,
    name: "iPad Pro",
    price: 1099.99,
    category: "tablets",
    image: "📱",
    description: "The ultimate iPad experience with M2 chip and stunning display.",
    features: ["M2 chip", "Liquid Retina display", "5G capable", "Face ID"],
    inStock: false,
    rating: 4.7
  },
  {
    id: 6,
    name: "Samsung Galaxy S24",
    price: 899.99,
    category: "smartphones",
    image: "📱",
    description: "Next-level AI features and professional-grade camera.",
    features: ["AI features", "200MP camera", "Snapdragon 8 Gen 3", "8K video"],
    inStock: true,
    rating: 4.4
  },
  {
    id: 7,
    name: "Sony WH-1000XM5",
    price: 399.99,
    category: "audio",
    image: "🎧",
    description: "Industry-leading noise cancellation with exceptional sound quality.",
    features: ["Noise cancellation", "30hr battery", "Touch controls", "Voice assistant"],
    inStock: true,
    rating: 4.6
  },
  {
    id: 8,
    name: "Dell XPS 13",
    price: 1199.99,
    category: "laptops",
    image: "💻",
    description: "InfinityEdge display and powerful performance in a compact design.",
    features: ["Intel Core i7", "13.4-inch display", "16GB RAM", "512GB SSD"],
    inStock: true,
    rating: 4.5
  },
  {
    id: 9,
    name: "Google Pixel Watch",
    price: 349.99,
    category: "wearables",
    image: "⌚",
    description: "Fitbit integration and Google Assistant in a sleek design.",
    features: ["Fitbit integration", "Google Assistant", "24hr battery", "GPS"],
    inStock: true,
    rating: 4.3
  },
  {
    id: 10,
    name: "Microsoft Surface Pro 9",
    price: 1249.99,
    category: "tablets",
    image: "📱",
    description: "Laptop-to-tablet versatility with powerful Intel processors.",
    features: ["Intel Core i5", "13-inch display", "8GB RAM", "Windows 11"],
    inStock: true,
    rating: 4.4
  },
  {
    id: 11,
    name: "Bose QuietComfort 45",
    price: 329.99,
    category: "audio",
    image: "🎧",
    description: "World-class noise cancellation for peaceful listening.",
    features: ["Noise cancellation", "24hr battery", "Comfortable fit", "Voice control"],
    inStock: true,
    rating: 4.5
  },
  {
    id: 12,
    name: "OnePlus 12",
    price: 799.99,
    category: "smartphones",
    image: "📱",
    description: "Flagship performance with Hasselblad camera technology.",
    features: ["Snapdragon 8 Gen 3", "Hasselblad camera", "100W charging", "120Hz display"],
    inStock: true,
    rating: 4.4
  }
];
