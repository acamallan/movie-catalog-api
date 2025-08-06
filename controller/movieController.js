import { db } from '../db.js';

export async function postMovie (req, res)  {
  const error = validateMovie(req.body);
  if (error) return res.status(400).json({ error });

  const { title, genre, year } = req.body;
  try {
    const [result] = await db.execute(
      'INSERT INTO movies (title, genre, year) VALUES (?, ?, ?)',
      [title, genre || null, year]
    );
    res.status(201).json({ id: result.insertId, title, genre, year });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function getMovie (req, res) {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const offset = (page - 1) * limit;

  try {
    const [movies] = await db.query('SELECT * FROM movies LIMIT ? OFFSET ?', [limit, offset]);
    res.json(movies);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function getMovieById (req, res) {
  try {
    const [movies] = await db.execute('SELECT * FROM movies WHERE id = ?', [req.params.id]);
    if (movies.length === 0) {
      return res.status(404).json({ error: "Movie not found" });
    }
    res.json(movies[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function updateMovieById (req, res) {
  const error = validateMovie(req.body);
  if (error) return res.status(400).json({ error });

  const { title, genre, year } = req.body;
  try {
    const [result] = await db.execute(
      'UPDATE movies SET title = ?, genre = ?, year = ? WHERE id = ?',
      [title, genre || null, year, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Movie not found" });
    }

    res.json({ id: req.params.id, title, genre, year });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function deleteMovieById (req, res) {
  try {
    const [result] = await db.execute('DELETE FROM movies WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Movie not found" });
    }
    res.json({ message: "Movie deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

const validateMovie = (movie) => {
  const { title, year } = movie;
  if (!title || !year) {
    return "Title and year are required.";
  }
  return null;
};