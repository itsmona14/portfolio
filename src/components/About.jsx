import React, { useEffect, useRef } from 'react';

function About() {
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

  return (
    <section id="about" className="section-white" ref={sectionRef}>
      <div className="container">
        <h2 className="scroll-animate">About Me</h2>
        <div className="about-content-single scroll-animate scroll-animate-delay">
          <div className="about-box">
            <p>
              <span className="highlight">Associate Developer</span> at <span className="highlight">SAP Labs India</span> with 2.5 years of experience in the S/4HANA Public Cloud Production Planning domain, specializing in Capacity Planning & Scheduling (CPS).
            </p>
            <p>
              My technical stack spans <strong>full-stack development</strong> with SAP Fiori UI5, ABAP, Core Data Services (CDS), React and Node.js. I work with modern cloud platforms, RESTful APIs, and maintain code quality through comprehensive unit testing and version control practices.
            </p>
            <p className="about-passion">
              Beyond professional work, I'm passionate about <span className="highlight">Gen AI and Agentic AI</span>. I build PoC applications leveraging LLMs to automate workflows and solve real-world problems; turning AI capabilities into production-ready solutions.
            </p>
            <p>
              I continuously sharpen my problem-solving skills through <strong>DSA</strong> practice and stay current with emerging technologies through hands-on experimentation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
