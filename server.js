const express = require('express');
const mongoose = require('mongoose');
const app = express();

// NUCLEAR CORS SOLUTION - This will definitely work
app.use((req, res, next) => {
  console.log('🚨 CORS Middleware triggered for:', req.method, req.url);
  console.log('🚨 Origin:', req.headers.origin);
  
  // Allow ALL origins during development
  const allowedOrigins = ['http://localhost:3000', 'http://localhost:3001', 'http://localhost:3002', 'http://localhost:3003'];
  const origin = req.headers.origin;
  
  if (allowedOrigins.includes(origin)) {
    res.header('Access-Control-Allow-Origin', origin);
  } else {
    res.header('Access-Control-Allow-Origin', '*'); // Fallback to allow all
  }
  
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS, PATCH');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization, Access-Control-Allow-Origin');
  res.header('Access-Control-Allow-Credentials', 'true');
  res.header('Access-Control-Max-Age', '86400'); // 24 hours

  // Handle preflight
  if (req.method === 'OPTIONS') {
    console.log('🚨 Handling OPTIONS preflight');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    return res.status(200).json({});
  }

  next();
});

// MongoDB Connection
mongoose.connect('mongodb+srv://glamgadgets_user:GlamGadgets2022@cluster0.ad1andu.mongodb.net/glamgadgets?retryWrites=true&w=majority&appName=Cluster0')
.then(() => console.log('🎉 MongoDB Cloud Connected Successfully!'))
.catch(err => console.log('MongoDB Connection Error:', err));

// Middleware
app.use(express.json());

// Routes - USE ONLY ONE SET OF ROUTES
app.use('/api/users', require('./routes/userRoutes')); // Use userRoutes.js
app.use('/api/products', require('./routes/productRoutes')); // Use productRoutes.js

// Test CORS endpoint
app.get('/test-cors', (req, res) => {
  res.json({ 
    message: 'CORS test successful!',
    timestamp: new Date().toISOString(),
    origin: req.headers.origin
  });
});

// Root route
app.get('/', (req, res) => {
  res.json({ 
    message: '🚀 Glam Gadgets Backend is running!',
    endpoints: {
      users: '/api/users',
      products: '/api/products',
      test: '/test-cors'
    }
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📍 API: http://localhost:${PORT}`);
  console.log(`🚨 NUCLEAR CORS enabled - should work now!`);
  console.log(`🧪 Test CORS: http://localhost:${PORT}/test-cors`);
});