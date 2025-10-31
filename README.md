# 🌸 Aroma E-commerce Backend

Complete MERN stack backend for Attar, Agarbatti, Soap and Aroma products e-commerce platform.

## 🚀 Features

### 📦 Product Management

- ✅ Dynamic category & subcategory system
- ✅ Product variants (multiple sizes/ml options)
- ✅ Multiple product images
- ✅ SEO-friendly product URLs (slugs)
- ✅ Product reviews & ratings
- ✅ Featured products
- ✅ Related products
- ✅ Advanced search & filters

### 🛒 E-commerce Features

- ✅ User authentication (Register/Login/Logout)
- ✅ Wishlist functionality
- ✅ Shopping cart
- ✅ Order management
- ✅ Order tracking
- ✅ Multiple payment options

### 💳 Payment Integration

- ✅ **Razorpay** (Test & Live mode)
- ✅ **Cash on Delivery (COD)**
- ✅ Secure payment verification

### 👨‍💼 Admin Panel APIs

- ✅ Category CRUD operations
- ✅ Product CRUD operations
- ✅ Order management
- ✅ User management
- ✅ Dashboard analytics APIs

### 🔐 Security

- ✅ JWT authentication
- ✅ Password hashing (bcrypt)
- ✅ Role-based authorization
- ✅ HTTP-only cookies
- ✅ Input validation

### 📧 Email System

- ✅ Welcome emails
- ✅ Password reset emails
- ✅ Order confirmation emails
- ✅ Nodemailer integration

### ☁️ Cloud Integration

- ✅ Cloudinary (Image uploads)
- ✅ MongoDB Atlas ready

## 📁 Project Structure

```
backend/
├── config/
│   ├── config.env          # Environment variables
│   ├── database.js         # MongoDB connection
│   └── seedCategories.js   # Seed script
├── controllers/
│   ├── categoryController.js
│   ├── productController.js
│   ├── userController.js
│   ├── orderController.js
│   ├── paymentController.js
│   └── wishlistController.js
├── middleware/
│   ├── auth.js            # Authentication middleware
│   ├── catchAsyncErrors.js
│   └── error.js           # Error handling
├── models/
│   ├── categoryModel.js
│   ├── productModel.js
│   ├── userModel.js
│   ├── orderModel.js
│   └── wishlistModel.js
├── routes/
│   ├── categoryRoute.js
│   ├── productRoute.js
│   ├── userRoute.js
│   ├── orderRoute.js
│   ├── paymentRoute.js
│   └── wishlistRoute.js
├── utils/
│   ├── apifeatures.js     # Search, filter, pagination
│   ├── errorhandler.js
│   ├── jwtToken.js
│   └── sendEmail.js
├── app.js                 # Express app
├── server.js              # Entry point
├── package.json
├── .gitignore
└── README.md
```

## 🛠️ Installation

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- Cloudinary account
- Razorpay account (for payments)
- Gmail account (for emails)

### Step 1: Install Dependencies

```bash
cd backend
npm install
```

### Step 2: Configure Environment

Create `config/config.env`:

```env
PORT=4000
NODE_ENV=DEVELOPMENT

DB_URI=mongodb://localhost:27017/AromaEcommerce

JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d
COOKIE_EXPIRE=7

CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

SMTP_SERVICE=gmail
SMTP_MAIL=your_email@gmail.com
SMTP_PASSWORD=your_gmail_app_password
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465

RAZORPAY_KEY_ID=rzp_test_your_key_id
RAZORPAY_KEY_SECRET=your_key_secret

FRONTEND_URL=http://localhost:3000
```

### Step 3: Seed Categories

```bash
npm run seed
```

### Step 4: Start Server

```bash
# Development
npm run dev

# Production
npm start
```

Server runs on: `http://localhost:4000`

## 📚 API Documentation

### Base URL: `http://localhost:4000/api/v1`

### Authentication Required

Add JWT token in Cookie header:

```
Cookie: token=your_jwt_token
```

### Key Endpoints

**Categories:**

- `GET /categories` - Get all categories
- `POST /admin/category/new` - Create category

**Products:**

- `GET /products` - Get all products (with filters)
- `GET /product/:id` - Get product by ID
- `GET /product/slug/:slug` - Get product by slug (SEO)
- `POST /admin/product/new` - Create product

**Users:**

- `POST /register` - Register user
- `POST /login` - Login user
- `GET /me` - Get profile

**Orders:**

- `POST /order/new` - Create order
- `GET /orders/me` - My orders
- `GET /admin/orders` - All orders (Admin)

**Payment:**

- `POST /payment/razorpay/order` - Create Razorpay order
- `POST /payment/razorpay/verify` - Verify payment
- `POST /payment/cod` - COD order

**Wishlist:**

- `GET /wishlist` - Get wishlist
- `POST /wishlist` - Add to wishlist
- `DELETE /wishlist/:productId` - Remove from wishlist

## 🧪 Testing

### Test Admin Login:

```bash
POST http://localhost:4000/api/v1/login

Body:
{
  "email": "admin@aromastore.com",
  "password": "admin123456"
}
```

### Test Razorpay (Test Mode):

Use Razorpay test cards:

- Card: 4111 1111 1111 1111
- CVV: Any 3 digits
- Expiry: Any future date

## 📦 NPM Scripts

```json
{
  "start": "node backend/server.js",
  "dev": "nodemon backend/server.js",
  "seed": "node backend/config/seedCategories.js"
}
```

## 🗄️ Database Collections

1. **categories** - Product categories with subcategories
2. **products** - Products with variants, images, SEO
3. **users** - Users and admins
4. **orders** - Customer orders
5. **wishlists** - User wishlists

## 🔐 Default Admin

After seeding, create admin user:

1. Register via API
2. Update role to "admin" in MongoDB

## 🌟 Key Features Explained

### Product Variants

Products can have multiple size options:

```json
{
  "variants": [
    { "size": "10ml", "price": 300, "stock": 50 },
    { "size": "30ml", "price": 800, "stock": 30 }
  ]
}
```

### SEO Features

- Auto-generated slugs
- Meta titles & descriptions
- Keyword tagging
- Schema-ready product data

### Wishlist

- User-specific wishlists
- Add/Remove products
- Check wishlist status
- Clear wishlist

### Payment Flow

1. Create Razorpay order → Get order_id
2. Frontend: Show Razorpay checkout
3. Verify payment signature
4. Create order in database

## 🚀 Deployment

### Deploy to Heroku

```bash
# Add to Heroku
heroku create your-app-name

# Set env variables
heroku config:set KEY=VALUE

# Push code
git push heroku main
```

### Deploy to Railway/Render

1. Connect GitHub repository
2. Add environment variables
3. Deploy

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## 📝 License

MIT License

## 👨‍💻 Developer

Created with ❤️ for Aroma Products E-commerce

## 📞 Support

For issues and questions:

- Email: support@aromastore.com
- GitHub Issues: Create an issue

---

**Made with MERN Stack** 🚀
