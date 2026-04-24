const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
require('dotenv').config()

const app = express()
app.use(cors())
app.use(express.json())

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected!'))
  .catch(err => console.log(err))

// Contact Message Schema
const messageSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  item: String,
  date: String,
  message: String,
  createdAt: { type: Date, default: Date.now }
})
const Message = mongoose.model('Message', messageSchema)

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Treats by Sara API is running!' })
})

app.get('/api/menu', (req, res) => {
  res.json({
    items: [
      {
        name: 'Cinnamon Rolls',
        variants: [
          { size: 'Box of 2', price: 250 },
          { size: 'Box of 4', price: 420 },
          { size: 'Box of 6', price: 550 }
        ],
        addon: 'Extra cream cheese frosting +₹45'
      },
      {
        name: 'Fudge Brownies',
        variants: [
          { size: '6 pieces', price: 450 },
          { size: '9 pieces', price: 550 }
        ]
      },
      {
        name: 'Nutella Brownies',
        variants: [
          { size: '6 pieces', price: 500 },
          { size: '9 pieces', price: 620 }
        ]
      },
      {
        name: 'Assorted Brownie Box',
        variants: [
          { size: '9 pieces (3 each: Fudge, Nutella, Oreo)', price: 850 }
        ]
      }
    ]
  })
})

app.get('/api/testimonials', (req, res) => {
  res.json({
    testimonials: [
      { name: 'Fatima A.', review: "Sara's cinnamon rolls are out of this world!", rating: 5 },
      { name: 'Zara K.', review: 'The Nutella brownies are absolutely sinful!', rating: 5 },
      { name: 'Mehnaz R.', review: 'Ordered the assorted box as a gift — everyone loved it!', rating: 5 }
    ]
  })
})

app.post('/api/contact', async (req, res) => {
  try {
    const message = new Message(req.body)
    await message.save()
    res.json({ success: true, message: 'Order request received!' })
  } catch (err) {
    res.status(500).json({ success: false, error: err.message })
  }
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))