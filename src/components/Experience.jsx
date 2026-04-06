import React, { useEffect, useRef } from 'react';

function Experience() {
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

  const experiences = [
    {
      title: 'Associate Developer',
      company: 'SAP Labs India',
      type: 'Full-time',
      duration: 'Jul 2023 - Present',
      location: '',
      responsibilities: [
        'Contributed to SAP S/4HANA Public Cloud PP development, focusing on Capacity Planning & Scheduling (CPS) topic',
        'Leveraged SAP Fiori UI5, ABAP, and Core Data Services (CDS) with development tools including Eclipse, Postman, and Git/GitHub for version control',
        'Implemented ABAP unit test classes and CDS hierarchical test classes to ensure code quality and reliability',
        'Developed and deployed a full-stack Document Translation PoC application with SAP Fiori UI5 and Node.js, integrating SAP REST APIs and hosting on SAP BTP Cloud Foundry platform',
      ],
    },
    {
      title: 'Associate Developer Intern',
      company: 'SAP Ariba',
      type: 'Internship',
      duration: 'Jun 2022 - Jul 2022',
      location: '',
      responsibilities: [
        'Developed and deployed a Spring Boot microservice application with RESTful APIs for KMS service tooling on a Kubernetes cluster using Docker containerization',
      ],
    },
  ];

  return (
    <section id="experience" className="section-gray" ref={sectionRef}>
      <div className="container">
        <h2 className="scroll-animate">Experience</h2>
        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="experience-item scroll-animate">
              <div className="experience-header">
                <div>
                  <h3 className="experience-title">{exp.title}</h3>
                  <p className="experience-company">{exp.company} · {exp.type}</p>
                  <p className="experience-duration">{exp.duration}</p>
                  {exp.location && <p className="experience-location">{exp.location}</p>}
                </div>
              </div>
              <ul className="experience-responsibilities">
                {exp.responsibilities.map((resp, i) => (
                  <li key={i}>{resp}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
