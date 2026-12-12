import { useEffect, useRef } from 'react';

function Projects() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.scroll-animate');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const projects = [
    {
      title: 'LLM-based Resume ATS Checker',
      description: 'An AI-powered resume analyzer that scores compatibility against job descriptions, identifies skill gaps, and suggests improvements. Supports multi-job comparison and real-time streaming feedback. Built with a FastAPI backend and Next.js frontend, using Groq API (Llama/Mixtral/Gemma) for LLM analysis.',
      image: 'https://via.placeholder.com/400x250',
      tech: ['Next.js', 'React', 'FastAPI', 'Groq API', 'Python', 'Tailwind CSS'],
      github: 'https://github.com/itsmona14/LLM-based-Resume-ATS-Checker',
      demo: '',
    },
    {
      title: 'AI Text Summarizer Agent',
      description: 'Built an AI-powered text summarization agent using Google\'s Agent Development Kit (ADK) and Gemini API. The agent intelligently extracts key insights from lengthy documents and generates concise summaries. Deployed on Google Cloud Run for scalable, serverless execution.',
      image: 'https://via.placeholder.com/400x250',
      tech: ['ADK', 'Gemini API', 'Cloud Run', 'Python'],
      github: 'https://github.com/itsmona14/ai-text-summarizer-adk',
      demo: '',
    },
    {
      title: 'Real-Time Weather App',
      description: 'Built a Python-based desktop application using PyQt5 that consumes the OpenWeatherMap API to display real-time weather insights. Implemented REST API integration, JSON parsing, and exception handling for HTTP/network errors',
      image: 'https://via.placeholder.com/400x250',
      tech: ['PyQt5', 'REST API', 'Python'],
      github: 'https://github.com/itsmona14/weather_app_pyqt5',
      demo: '',
    },
    {
      title: 'Blood Donation Web App',
      description: 'A web application built with JSF 2.0 that connects blood donors with patients in need. Features user authentication, blood inventory management with availability tracking by blood group and quantity, and streamlined donation/request workflows.',
      image: 'https://via.placeholder.com/400x250',
      tech: ['JavaServer Pages (JSP)', 'JSF 2.0', 'Java'],
      github: 'https://github.com/itsmona14/JSF---Blood-Donation-Web-App',
      demo: '',
    },
    {
      title: 'Notes and Password Generator App',
      description: 'An Android application combining secure note-taking with strong password generation. Features Gmail authentication, Firebase cloud storage for encrypted notes, and a cryptographically secure password generator with customizable complexity settings.',
      image: 'https://via.placeholder.com/400x250',
      tech: ['Android Studio', 'Java', 'Firebase'],
      github: 'https://github.com/itsmona14/NotesAndPasswordGeneratorApp',
      demo: '',
    },
    {
      title: 'Parkinson\'s Disease Detection using ML',
      description: 'This project aims to classify whether a person has Parkinson\'s disease or not, and labels the severity of the disease. Since Parkinson\'s disease does not have a cure, early detection of the disease is crucial. This project aims to use machine learning techniques to help detect Parkinson\'s disease.',
      image: 'https://via.placeholder.com/400x250',
      tech: ['Machine Learning', 'Python'],
      github: 'https://github.com/itsmona14/SRP---Parkinson-s-disease-detection',
      demo: '',
    },
  ];

  return (
    <section id="projects" className="section-gray" ref={sectionRef}>
      <div className="container">
        <h2 className="scroll-animate">My Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card scroll-animate">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-github-icon"
                aria-label="GitHub Repository"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
            )}
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tags">
                {project.tech.map((tech, i) => (
                  <span key={i} className="tag">
                    {tech}
                  </span>
                ))}
              </div>
              {project.demo && (
                <div className="project-links">
                  <a href={project.demo} target="_blank" rel="noopener noreferrer">Live Demo →</a>
                </div>
              )}
            </div>
          </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
