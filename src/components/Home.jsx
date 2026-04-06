import { useState, useEffect } from 'react';

function Home() {
  const [displayText, setDisplayText] = useState('');
  const fullText = "Hi, Monashree here";
  const [isTypingComplete, setIsTypingComplete] = useState(false);

  useEffect(() => {
    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        setIsTypingComplete(true);
        clearInterval(typingInterval);
      }
    }, 100);

    return () => clearInterval(typingInterval);
  }, []);

  // Split text to highlight "Monashree"
  const renderText = () => {
    const text = displayText;
    const nameIndex = text.indexOf('Monashree');

    if (nameIndex === -1 || nameIndex + 9 > text.length) {
      return text;
    }

    return (
      <>
        {text.slice(0, nameIndex)}
        <span className="highlight">{text.slice(nameIndex, nameIndex + 9)}</span>
        {text.slice(nameIndex + 9)}
      </>
    );
  };

  return (
    <section id="home" className="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <h1 className="typing-container">
            {renderText()}
            <span className={`typing-cursor ${isTypingComplete ? 'blink' : ''}`}>|</span>
          </h1>
          <p className="subtitle fade-in delay-2">Software Developer</p>
          <div className="hero-highlights fade-in delay-3">
            <p className="highlight-item">
              ⏱️ <span className="tech-highlight">2.5 years</span> of professional software development experience
            </p>
            <p className="highlight-item">
              💻 Strong foundation in <span className="tech-highlight">Java, DSA, SQL & System Design</span>
            </p>
            <p className="highlight-item">
              🤝 Thrive in large codebases, cross-functional teams & high-ownership environments
            </p>
            <p className="highlight-item">
              🚀 Building expertise in <span className="tech-highlight">Gen AI & Agentic AI</span> — automating workflows & turning LLM capabilities into production-grade applications
            </p>
          </div>
          <div className="cta-buttons fade-in delay-4">
            <a href="#projects" className="btn btn-primary">
              View My Work
            </a>
            <a href="mailto:kmona200181@gmail.com" className="btn btn-secondary">
              Contact Me
            </a>
          </div>
        </div>

        <div className="hero-terminal fade-in delay-2">
          <div className="terminal-window">
            <div className="terminal-header">
              <div className="terminal-buttons">
                <span className="terminal-button close"></span>
                <span className="terminal-button minimize"></span>
                <span className="terminal-button maximize"></span>
              </div>
              <div className="terminal-title">profile.json</div>
            </div>
            <div className="terminal-body">
              <div className="terminal-command">~cat profile.json</div>
              <pre className="terminal-output">{`{
  "name": "Monashree K",
  "role": "Software Developer",
  "education": "BTech IT from AU CEG'23",
  "location": "India",
  "skills": ["Java", "Python", "React", "Node.js"],
  "interests": [
        "Full Stack Development",
        "Gen AI and Agentic AI",
        "Machine Learning",
        "Problem Solving"
  ],
  "experience": 2.5,
  "available": true,
  "status": "Building great things✨"
  }

  ~`}<span className="terminal-cursor">█</span></pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
