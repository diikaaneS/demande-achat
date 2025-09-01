require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const bodyParser = require('body-parser');
const { notFound, errorHandler } = require('./middlewares/error');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/product');
const userRoutes = require('./routes/user');
const demandeRoutes = require('./routes/demande');
const pdfRoutes = require('./routes/pdf');
const { sendSuccess } = require('./utils/response');

const app = express();

// Sécurité & middlewares
app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(bodyParser.json());
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));

// Test rapide
app.get('/health', (req, res) => sendSuccess(res, 'ok'));

// Routes principales
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/products', productRoutes);
app.use('/api/v1/users', userRoutes);

app.use('/api/v1/demandes', demandeRoutes);
app.use('/api/v1/pdf', pdfRoutes);


// 404 & gestion d'erreurs
app.use(notFound);
app.use(errorHandler);

// Connexion DB & lancement serveur
const PORT = process.env.PORT || 3000;
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
  });
});
