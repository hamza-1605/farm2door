const express = require('express')
const cors = require('cors')
const path = require('path')
require('dotenv').config()

const connectDB = require('./config/db')
const userRoutes = require('./routes/UserRoutes')
const productRoutes = require('./routes/ProductRoutes')
const orderRoutes = require('./routes/OrderRoutes')
const ratingRoutes = require('./routes/RatingRoutes')
const feedbackRoutes = require('./routes/FeedbackRoutes')
const notificationRoutes = require('./routes/NotificationRoutes')
const cartRoutes = require('./routes/CartRoutes')
const uploadRoutes = require("./routes/uploadRoutes");

connectDB() ;

const app = express();
// Middlewares
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));
app.use(express.json());

app.get('/' , (req, res) => {
    res.send(' Farm2Door API is running...')
})

app.use('/api/users' , userRoutes);
app.use('/api/products' , productRoutes)
app.use("/api/orders" , orderRoutes);
app.use("/api/ratings", ratingRoutes);
app.use("/api/feedback", feedbackRoutes);
app.use("/api/notifications" , notificationRoutes)
app.use("/api/cart" , cartRoutes) 



app.use("/api/upload", uploadRoutes);
// Serve uploaded files statically
app.use("/uploads", express.static(path.join(__dirname, "/uploads")));



const port = process.env.PORT
app.listen( port, () => 
    console.log(`★ Server running on port#${port}`)
); 