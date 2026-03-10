require('dotenv').config();

const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Views
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Static
app.use(express.static(path.join(__dirname, 'public')));

// Routes
const heroesRoutes = require('./routes/heroes');
app.use('/heroes', heroesRoutes);

// Home
app.get('/', (req, res) => {
    res.send('Marvel Rivals Wiki API Connected 🚀');
});

// Maps
const mapsRoutes = require("./routes/maps");

app.use("/maps", mapsRoutes);

// Skins
const skinsRoutes = require("./routes/skins");

app.use("/skins", skinsRoutes);

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});