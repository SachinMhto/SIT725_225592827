require('dotenv').config();
const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/movieCollectionDB';

const movieSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    genre: {
      type: String,
      required: true,
      trim: true
    },
    releaseYear: {
      type: Number,
      required: true,
      min: 1900,
      max: 2100
    },
    rating: {
      type: Number,
      required: true,
      min: 0,
      max: 10
    }
  },
  {
    timestamps: true
  }
);

const Movie = mongoose.model('Movie', movieSchema);

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/materialize', express.static(path.join(__dirname, 'node_modules', 'materialize-css', 'dist')));

async function seedMovies() {
  const count = await Movie.countDocuments();

  if (count === 0) {
    await Movie.insertMany([
      { title: 'Interstellar', genre: 'Sci-Fi', releaseYear: 2014, rating: 8.6 },
      { title: 'Coco', genre: 'Animation', releaseYear: 2017, rating: 8.4 },
      { title: '3 Idiots', genre: 'Comedy/Drama', releaseYear: 2009, rating: 8.4 },
      { title: 'Spirited Away', genre: 'Fantasy', releaseYear: 2001, rating: 8.6 }
    ]);
    console.log('Sample movie data inserted into MongoDB.');
  }
}

app.get('/api/movies', async (req, res, next) => {
  try {
    res.json(await Movie.find().sort({ createdAt: -1, _id: -1 }).lean());
  } catch (error) {
    next(error);
  }
});

app.post('/api/movies', async (req, res, next) => {
  const { title, genre, releaseYear, rating } = req.body;
  if (typeof title !== 'string' || !title.trim() ||
      typeof genre !== 'string' || !genre.trim() ||
      !Number.isInteger(releaseYear) || !Number.isFinite(rating)) {
    return res.status(400).json({ message: 'Enter a title, genre, whole release year and numeric rating.' });
  }

  try {
    const movie = await Movie.create({ title, genre, releaseYear, rating });
    res.status(201).json(movie);
  } catch (error) {
    next(error);
  }
});

app.delete('/api/movies/:id', async (req, res, next) => {
  if (!mongoose.isObjectIdOrHexString(req.params.id)) {
    return res.status(400).json({ message: 'Invalid movie ID.' });
  }

  try {
    const movie = await Movie.findByIdAndDelete(req.params.id);
    if (!movie) return res.status(404).json({ message: 'Movie not found.' });
    res.status(204).end();
  } catch (error) {
    next(error);
  }
});

app.use((error, req, res, next) => {
  if (error instanceof mongoose.Error.ValidationError) {
    return res.status(400).json({ message: 'Use a release year from 1900 to 2100 and a rating from 0 to 10.' });
  }
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Invalid JSON.' });
  }
  console.error(error);
  res.status(500).json({ message: 'Could not complete the movie request.' });
});

async function startServer() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB successfully.');

    await seedMovies();

    app.listen(PORT, () => {
      console.log(`Server is running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    process.exitCode = 1;
  }
}

startServer();
