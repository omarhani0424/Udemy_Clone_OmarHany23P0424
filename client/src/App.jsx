
import { useEffect, useState } from 'react';
import axios from 'axios';
import Nav from './../components/Nav';
import Hero from './../components/Hero';
import Benefits from './../components/Benefits';
import Categories from './../components/Categories';
import Trusted from './../components/Trusted';
import FeaturedCourses from './../components/FeaturedCourses';
import StudentsViewing from './../components/StudentsViewing';
import './App.css';

function App() {
  const [navLinks, setNavLinks] = useState([]);
  const [heroStats, setHeroStats] = useState([]);
  const [benefits, setBenefits] = useState([]);
  const [categories, setCategories] = useState([]);
  const [trusted, setTrusted] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [studentsViewing, setStudentsViewing] = useState([]);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [nav, hero, ben, cat, trust, feat, viewing] = await Promise.all([
          axios.get('/api/nav'),
          axios.get('/api/hero'),
          axios.get('/api/benefits'),
          axios.get('/api/categories'),
          axios.get('/api/trusted'),
          axios.get('/api/featured'),
          axios.get('/api/students-viewing')
        ]);

        setNavLinks(nav.data);
        setHeroStats(hero.data);
        setBenefits(ben.data);
        setCategories(cat.data);
        setTrusted(trust.data);
        setFeatured(feat.data);
        setStudentsViewing(viewing.data);
      } catch (err) {
        console.error('API Error:', err);
      }
    };
    fetchAll();
  }, []);

  return (
    <>
      <Nav links={navLinks} />
      <Hero stats={heroStats} />
      <Benefits items={benefits} />
      <Categories items={categories} />
     
      <FeaturedCourses courses={featured} />
      <StudentsViewing courses={studentsViewing} />
       <Trusted companies={trusted} />
    </>
  );
}

export default App;