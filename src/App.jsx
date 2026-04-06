import Header from './components/Header';
import Home from './components/Home';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';

function App() {
  return (
    <div>
      <Header />
      <main>
        <Home />
        <About />
        <Experience />
        <Projects />
        <Skills />
      </main>
      <footer>
        <div className="container">
          <p className="built-by">Built by Monashree K</p>
          <p>&copy; {new Date().getFullYear()} All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
