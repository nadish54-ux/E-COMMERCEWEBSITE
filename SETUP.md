# ShopEase - Setup Instructions

## Project Overview
ShopEase is a full-stack MERN e-commerce application with three main components:
- **Frontend**: Customer-facing React application
- **Backend**: Node.js/Express API server
- **Admin**: Admin panel for managing products and orders

## Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- Git

## Quick Setup

### 1. Environment Variables
Create a `.env` file in the `backend` directory using the provided template:

```bash
cd backend
cp .env.example .env
```

Edit the `.env` file with your actual values:
```env
MONGODB_URI=mongodb://localhost:27017
JWT_SECRET=your_secure_jwt_secret_here
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_SECRET_KEY=your_cloudinary_secret_key
STRIPE_SECRET_KEY=your_stripe_secret_key
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
PORT=4000
```

### 2. Install Dependencies
All dependencies have been installed and security vulnerabilities fixed:

```bash
# Frontend (✅ Completed)
cd frontend
npm install

# Backend (✅ Completed)
cd ../backend
npm install

# Admin Panel (✅ Completed)
cd ../admin
npm install
```

### 3. Start the Applications

#### Backend Server
```bash
cd backend
npm run server  # Development with nodemon
# or
npm start      # Production
```
Server will run on: http://localhost:4000

#### Frontend Application
```bash
cd frontend
npm run dev
```
Frontend will run on: http://localhost:5173

#### Admin Panel
```bash
cd admin
npm run dev
```
Admin panel will run on: http://localhost:5174

## Required Services Setup

### MongoDB
- **Local**: Install MongoDB and start the service
- **Cloud**: Create a MongoDB Atlas cluster and update MONGODB_URI

### Cloudinary (Image Storage)
1. Sign up at https://cloudinary.com
2. Get your cloud name, API key, and secret
3. Update the environment variables

### Payment Gateways

#### Stripe
1. Create account at https://stripe.com
2. Get your secret key from the dashboard
3. Update STRIPE_SECRET_KEY

#### Razorpay (Alternative)
1. Create account at https://razorpay.com
2. Get your key ID and secret
3. Update RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET

## Project Structure
```
fullstack-ecommerce-main/
├── frontend/          # Customer React app (Vite + Tailwind)
├── backend/           # Express.js API server
├── admin/             # Admin React app (Vite + Tailwind)
└── README.md          # Project documentation
```

## Features
- 🛒 Product catalog with filtering
- 🔐 JWT authentication
- 💳 Stripe/Razorpay payment integration
- 📱 Responsive design with Tailwind CSS
- 🖼️ Image upload with Cloudinary
- 📊 Admin dashboard for product/order management

## Development Notes
- All security vulnerabilities have been fixed
- Modern React 19 with Vite for fast development
- Environment variables template provided
- CORS enabled for cross-origin requests

## Troubleshooting
1. **MongoDB Connection**: Ensure MongoDB is running and URI is correct
2. **Port Conflicts**: Check if ports 4000, 5173, 5174 are available
3. **Environment Variables**: Verify all required variables are set
4. **Dependencies**: Run `npm install` in each directory if issues persist

## Next Steps
1. Configure your environment variables
2. Set up MongoDB database
3. Configure Cloudinary for image uploads
4. Set up payment gateway (Stripe/Razorpay)
5. Start all three applications
6. Access the frontend at http://localhost:5173
7. Access the admin panel at http://localhost:5174
