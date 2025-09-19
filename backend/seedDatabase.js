import mongoose from 'mongoose';
import productModel from './models/productModel.js';
import userModel from './models/userModel.js';
import orderModel from './models/orderModel.js';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';

dotenv.config();

// Sample products data
const sampleProducts = [
  {
    name: "Women Round Neck Cotton Top",
    description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.",
    price: 100,
    image: ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400", "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=400"],
    category: "Women",
    subCategory: "Topwear",
    sizes: ["S", "M", "L"],
    bestseller: true,
    date: Date.now()
  },
  {
    name: "Men Round Neck Pure Cotton T-shirt",
    description: "A comfortable and stylish cotton t-shirt perfect for casual wear. Made from 100% pure cotton for maximum comfort.",
    price: 200,
    image: ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400", "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=400"],
    category: "Men",
    subCategory: "Topwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
    date: Date.now()
  },
  {
    name: "Girls Round Neck Cotton Top",
    description: "Cute and comfortable cotton top for girls. Perfect for everyday wear with soft fabric and vibrant colors.",
    price: 150,
    image: ["https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400", "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400"],
    category: "Kids",
    subCategory: "Topwear",
    sizes: ["S", "M", "L"],
    bestseller: true,
    date: Date.now()
  },
  {
    name: "Men Tapered Fit Flat-Front Trousers",
    description: "Modern tapered fit trousers with flat-front design. Perfect for office wear and formal occasions.",
    price: 300,
    image: ["https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400", "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400"],
    category: "Men",
    subCategory: "Bottomwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
    date: Date.now()
  },
  {
    name: "Women Palazzo Pants with Waist Belt",
    description: "Elegant palazzo pants with matching waist belt. Comfortable and stylish for both casual and semi-formal occasions.",
    price: 250,
    image: ["https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400", "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400"],
    category: "Women",
    subCategory: "Bottomwear",
    sizes: ["S", "M", "L"],
    bestseller: true,
    date: Date.now()
  },
  {
    name: "Women Zip-Front Relaxed Fit Jacket",
    description: "Comfortable relaxed fit jacket with zip-front closure. Perfect for layering and casual outings.",
    price: 400,
    image: ["https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400", "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400"],
    category: "Women",
    subCategory: "Winterwear",
    sizes: ["S", "M", "L"],
    bestseller: false,
    date: Date.now()
  },
  {
    name: "Men Slim Fit Relaxed Denim Jacket",
    description: "Classic denim jacket with slim fit design. A timeless piece that goes well with any casual outfit.",
    price: 350,
    image: ["https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400", "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400"],
    category: "Men",
    subCategory: "Winterwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: true,
    date: Date.now()
  },
  {
    name: "Girls Pink Floral Dress",
    description: "Beautiful pink floral dress for girls. Perfect for parties and special occasions with comfortable fit.",
    price: 180,
    image: ["https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400", "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400"],
    category: "Kids",
    subCategory: "Topwear",
    sizes: ["S", "M", "L"],
    bestseller: false,
    date: Date.now()
  },
  {
    name: "Men Regular Fit Cotton Shirt",
    description: "Classic regular fit cotton shirt suitable for both office and casual wear. Made from premium cotton fabric.",
    price: 220,
    image: ["https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400", "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400"],
    category: "Men",
    subCategory: "Topwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: true,
    date: Date.now()
  },
  {
    name: "Women Floral Print Summer Dress",
    description: "Light and breezy summer dress with beautiful floral prints. Perfect for warm weather and outdoor events.",
    price: 280,
    image: ["https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400", "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400"],
    category: "Women",
    subCategory: "Dresses",
    sizes: ["S", "M", "L"],
    bestseller: false,
    date: Date.now()
  }
  ,
  {
    name: "Women Elegant Evening Gown",
    description: "Floor-length elegant evening gown with a flattering silhouette, perfect for formal events.",
    price: 1200,
    image: [
      "https://images.unsplash.com/photo-1520975922322-91187e6d81e0?w=400",
      "https://images.unsplash.com/photo-1542063585-4be4a7c53fd3?w=400"
    ],
    category: "Women",
    subCategory: "Dresses",
    sizes: ["S", "M", "L", "XL"],
    bestseller: true,
    date: Date.now()
  },
  {
    name: "Women Casual A-Line Dress",
    description: "Comfortable A-line casual dress suitable for daily wear.",
    price: 699,
    image: [
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400",
      "https://images.unsplash.com/photo-1520975916090-3105956dac38?w=400"
    ],
    category: "Women",
    subCategory: "Dresses",
    sizes: ["S", "M", "L"],
    bestseller: false,
    date: Date.now()
  },
  {
    name: "Women Floral Midi Dress",
    description: "Breezy floral midi dress with short sleeves and a tie waist.",
    price: 899,
    image: [
      "https://images.unsplash.com/photo-1520975682031-923f5d1a8d1b?w=400",
      "https://images.unsplash.com/photo-1520975661595-6453be3d0402?w=400"
    ],
    category: "Women",
    subCategory: "Dresses",
    sizes: ["S", "M", "L"],
    bestseller: true,
    date: Date.now()
  },
  {
    name: "Women Bodycon Party Dress",
    description: "Stylish bodycon party dress with stretch fabric and a chic neckline.",
    price: 999,
    image: [
      "https://images.unsplash.com/photo-1544441893-675973e31985?w=400",
      "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=400"
    ],
    category: "Women",
    subCategory: "Dresses",
    sizes: ["S", "M", "L"],
    bestseller: false,
    date: Date.now()
  },
  {
    name: "Girls Summer Sundress",
    description: "Cute and colorful sundress for girls, perfect for summer outings.",
    price: 499,
    image: [
      "https://images.unsplash.com/photo-1516822003754-cca485356ecb?w=400",
      "https://images.unsplash.com/photo-1487412912498-0447578fcca8?w=400"
    ],
    category: "Kids",
    subCategory: "Dresses",
    sizes: ["S", "M", "L"],
    bestseller: false,
    date: Date.now()
  },
  {
    name: "Girls Party Tulle Dress",
    description: "Adorable tulle party dress for special occasions.",
    price: 799,
    image: [
      "https://images.unsplash.com/photo-1495121553079-4c61bcce1894?w=400",
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=400"
    ],
    category: "Kids",
    subCategory: "Dresses",
    sizes: ["S", "M", "L"],
    bestseller: true,
    date: Date.now()
  }
];

// Sample users data
const sampleUsers = [
  {
    name: "Admin User",
    email: "admin@shopease.com",
    password: "admin123",
    cartData: {}
  },
  {
    name: "John Doe",
    email: "john@example.com",
    password: "password123",
    cartData: {}
  },
  {
    name: "Jane Smith",
    email: "jane@example.com",
    password: "password123",
    cartData: {}
  }
];

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("DB Connected");
  } catch (error) {
    console.error("DB connection error:", error);
    process.exit(1);
  }
};

// Seed products
const seedProducts = async () => {
  try {
    await productModel.deleteMany({});
    console.log("Existing products cleared");
    
    const products = await productModel.insertMany(sampleProducts);
    console.log(`${products.length} products inserted successfully`);
    return products;
  } catch (error) {
    console.error("Error seeding products:", error);
  }
};

// Seed users
const seedUsers = async () => {
  try {
    await userModel.deleteMany({});
    console.log("Existing users cleared");
    
    // Hash passwords
    const usersWithHashedPasswords = await Promise.all(
      sampleUsers.map(async (user) => ({
        ...user,
        password: await bcrypt.hash(user.password, 10)
      }))
    );
    
    const users = await userModel.insertMany(usersWithHashedPasswords);
    console.log(`${users.length} users inserted successfully`);
    return users;
  } catch (error) {
    console.error("Error seeding users:", error);
  }
};

// Create sample orders
const seedOrders = async (users, products) => {
  try {
    await orderModel.deleteMany({});
    console.log("Existing orders cleared");
    
    const sampleOrders = [
      {
        userId: users[1]._id.toString(), // John Doe
        items: [
          {
            _id: products[0]._id.toString(),
            name: products[0].name,
            price: products[0].price,
            quantity: 2,
            size: "M"
          }
        ],
        address: {
          firstName: "John",
          lastName: "Doe",
          email: "john@example.com",
          street: "123 Main St",
          city: "New York",
          state: "NY",
          zipcode: "10001",
          country: "USA",
          phone: "1234567890"
        },
        amount: 249, // 200 + 49 delivery
        status: "Order Placed",
        paymentMethod: "COD",
        payment: false,
        date: Date.now()
      },
      {
        userId: users[2]._id.toString(), // Jane Smith
        items: [
          {
            _id: products[4]._id.toString(),
            name: products[4].name,
            price: products[4].price,
            quantity: 1,
            size: "L"
          }
        ],
        address: {
          firstName: "Jane",
          lastName: "Smith",
          email: "jane@example.com",
          street: "456 Oak Ave",
          city: "Los Angeles",
          state: "CA",
          zipcode: "90210",
          country: "USA",
          phone: "0987654321"
        },
        amount: 299, // 250 + 49 delivery
        status: "Shipped",
        paymentMethod: "COD",
        payment: false,
        date: Date.now() - 86400000 // 1 day ago
      }
    ];
    
    const orders = await orderModel.insertMany(sampleOrders);
    console.log(`${orders.length} orders inserted successfully`);
    return orders;
  } catch (error) {
    console.error("Error seeding orders:", error);
  }
};

// Main seeding function
const seedDatabase = async () => {
  try {
    await connectDB();
    
    console.log("🌱 Starting database seeding...");
    
    const products = await seedProducts();
    const users = await seedUsers();
    const orders = await seedOrders(users, products);
    
    console.log("✅ Database seeding completed successfully!");
    console.log("📊 Summary:");
    console.log(`   - Products: ${products?.length || 0}`);
    console.log(`   - Users: ${users?.length || 0}`);
    console.log(`   - Orders: ${orders?.length || 0}`);
    console.log("\n🔐 Admin Login Credentials:");
    console.log("   Email: admin@shopease.com");
    console.log("   Password: admin123");
    
    process.exit(0);
  } catch (error) {
    console.error("❌ Database seeding failed:", error);
    process.exit(1);
  }
};

// Run the seeding
seedDatabase();
