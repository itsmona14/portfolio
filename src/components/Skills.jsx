import React, { useEffect, useRef } from 'react';

function Skills() {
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

  const skillCategories = [
    {
      category: 'Programming Languages',
      skills: ['Java', 'Python', 'JavaScript', 'C++', 'C', 'SAP ABAP'],
    },
    {
      category: 'Frontend Development',
      skills: ['React.js', 'SAP Fiori UI5', 'HTML5/CSS3', 'JavaScript ES6+'],
    },
    {
      category: 'Backend & Frameworks',
      skills: ['Spring Boot', 'Node.js', 'RESTful APIs', 'Microservices'],
    },
    {
      category: 'SAP Technologies',
      skills: ['SAP S/4HANA', 'SAP ABAP', 'SAP Fiori', 'Core Data Services (CDS)', 'SAP BTP'],
    },
    {
      category: 'Cloud & DevOps',
      skills: ['Google Cloud Run', 'SAP BTP Cloud Foundry', 'Docker', 'Kubernetes', 'Git/GitHub'],
    },
    {
      category: 'Database',
      skills: ['MySQL', 'SQL', 'Firebase'],
    },
    {
      category: 'AI/ML Technologies',
      skills: ['Google ADK', 'Google Gemini API', 'LLM Integration', 'Machine Learning', 'Gen AI'],
    },
    {
      category: 'Tools & Development',
      skills: ['Eclipse', 'Android Studio', 'Postman', 'VS Code', 'ABAP Unit Testing'],
    },
  ];

  return (
    <section id="skills" className="section-white" ref={sectionRef}>
      <div className="container">
        <h2 className="scroll-animate">Skills & Technologies</h2>
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category scroll-animate">
              <h3>{category.category}</h3>
              <ul>
                {category.skills.map((skill, i) => (
                  <li key={i}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
