const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const config = require('./config/config');
const { notFound, errorHandler } = require('./middleware/errorHandler');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const corsOptions = {
  origin: 'http://localhost:3000',
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  credentials: true,
  optionsSuccessStatus: 204,
};

app.use(express.static(path.join(__dirname, 'uploads')));

app.use(cors(corsOptions));

const users = require('./routes/users');
const auth = require('./routes/auth');
const common = require('./routes/common');
const property = require('./routes/property');
const email = require('./routes/email');

mongoose.connect(config.localDB, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log('MongoDB connected');
}).catch((err) => {
  console.error('MongoDB connection error:', err.message);
});

app.get('/', (req, res) => { res.status(200).send('Success'); });

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/user', users);
app.use('/api/auth', auth);
app.use('/api/common', common);
app.use('/api/property', property);
app.use('/api/email', email);
app.use(notFound);
app.use(errorHandler);
const PORT = process.env.PORT || 5001;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});