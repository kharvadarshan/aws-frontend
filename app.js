const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = 3000;
const FLASK_BACKEND = 'http://3.110.213.76:5004';

// Middlewares
app.use(express.static(path.join(__dirname, 'public'))); // Serve static files
app.use(bodyParser.urlencoded({ extended: true })); // For form submissions
app.use(bodyParser.json()); // For JSON payloads
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
// GET: Display form
app.get('/', (req, res) => {
  res.render('form', { 
    message: null,
    responseData: null,
    error: null
  });
});

// POST: Send form data to Flask backend
app.post('/submit', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    
    // Basic validation
    if (!name || !email || !message) {
      return res.render('form', {
        message: 'All fields are required',
        responseData: null,
        error: null
      });
    }

    const formData = new URLSearchParams();
    formData.append('name', name);
    formData.append('email', email);
    formData.append('message', message);

    const response = await axios.post(`${FLASK_BACKEND}/submit`,formData, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    });

    // Render the form again with success message
    res.render('form', {
      message: 'Form submitted successfully!',
      responseData: response.data,
      error: null
    });

  } catch (err) {
    console.error('Error submitting to Flask:', err);
    
    // Render the form with error message
    res.render('form', {
      message: 'Failed to submit form',
      responseData: null,
      error: err.response?.data || err.message
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).render('error', { 
    message: 'Something went wrong!',
    error: err.message
  });
});

app.listen(PORT, () => {
  console.log(`Frontend server running at http://localhost:${PORT}`);
  console.log(`Connected to Flask backend at ${FLASK_BACKEND}`);
});
