import express from 'express';
import cors from 'cors';
import {
  navLinks, heroStats, learningBenefits,
  categories, trustedCompanies,featuredCourses, studentsViewing
} from './data/dummyData.js';

const app = express();
app.use(cors());

app.get('/api/nav', (req, res) => res.json(navLinks));
app.get('/api/hero', (req, res) => res.json(heroStats));
app.get('/api/benefits', (req, res) => res.json(learningBenefits));
app.get('/api/categories', (req, res) => res.json(categories));
app.get('/api/trusted', (req, res) => res.json(trustedCompanies));
app.get('/api/featured', (req, res) => res.json(featuredCourses));
app.get('/api/students-viewing', (req, res) => res.json(studentsViewing));

app.get('/', (req, res) => {
  res.send('<h1>Udemy MERN Backend Running – Dummy Data Only!</h1>');
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});