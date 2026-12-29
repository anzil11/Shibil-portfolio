export const profile = {
  name: 'Muhammed Shibil K', email: 'muthuppashibil@gmail.com', phone: '+971 55 652 3957', location: 'Al Ain, UAE', company: 'Exouzia',
  linkedin: 'https://www.linkedin.com/in/muhammed-shibil-a34690330?trk=contact-info', github: 'https://github.com/Shibil9895', resume: '/resume/MUHD SHIBIL.pdf', photo: '/Selected%20photo%20(2).jpg',
  introduction: "I'm Muhammed Shibil K, a PHP Laravel Developer and Full-Stack Web Developer with experience in building web applications, managing databases, handling deployments, and coordinating development teams.",
  summary: 'Experienced PHP Laravel Developer with expertise in full-stack web development, MySQL, cPanel server management, and modern web technologies. Skilled in developing scalable and secure applications with strong knowledge of backend development, database optimization, MVC architecture, deployment, and server handling. Experienced in team leadership, project coordination, problem-solving, and delivering software solutions within deadlines.',
};
export interface SkillCategory { title: string; icon: 'frontend' | 'backend' | 'database' | 'server' | 'team'; items: string[] }
export const skills: SkillCategory[] = [
 {title:'Frontend Development',icon:'frontend',items:['HTML5','CSS3','JavaScript','Bootstrap','Tailwind CSS','jQuery','AJAX','Responsive Web Design']},
 {title:'Backend Development',icon:'backend',items:['PHP','Laravel Framework','CodeIgniter','MVC Architecture','RESTful APIs','Backend Application Development']},
 {title:'Database & Data Management',icon:'database',items:['MySQL','Database Design','Database Optimization','SQL','Database Management']},
 {title:'Server & DevOps',icon:'server',items:['cPanel Handling','Server Management','Application Deployment','Git','Version Control']},
 {title:'Professional Skills',icon:'team',items:['Team Leadership','Project Coordination','Technical Planning','Problem-Solving','Communication','Time Management']},
];
export const experiences = [
 {role:'Team Leadership & Project Handling',company:'Exouzia',period:'2025 – Present',description:'Leading development teams and coordinating project activities. Managing project workflows, task allocation, and timely delivery of software solutions.',responsibilities:['Handling client requirements, technical planning, and project execution','Managing development workflows, task allocation, and delivery','Managing deployment processes, server handling, and cPanel management','Collaborating with designers, developers, testers, and project managers','Supporting the software development lifecycle'],tags:['Team Leadership','Project Coordination','cPanel','Deployment']},
 {role:'PHP Laravel Developer',company:'Exouzia',period:'2024 – 2026',description:'Developed and maintained web applications using PHP Laravel and CodeIgniter. Managed backend development, database design, and optimization.',responsibilities:['Backend application development, database design, and optimization','Responsive frontend interfaces using Bootstrap, Tailwind CSS, JavaScript, and jQuery','Application security, bug fixing, and feature enhancements','Application deployment and maintenance'],tags:['PHP','Laravel','CodeIgniter','MySQL','JavaScript']},
];
export const leadership = [
 ['Team Coordination','Leading development teams, coordinating responsibilities, and managing project workflows.'],
 ['Project Execution','Handling requirements, technical planning, task allocation, and software delivery.'],
 ['Technical Operations','Managing deployment processes, server handling, and cPanel administration.'],
 ['Collaborative Development','Working with designers, developers, testers, and project managers throughout the development lifecycle.'],
];
export interface Project { id: string; title: string; category: string; technologies: string[]; description: string; placeholder: boolean; github: string; live: string }
// Replace these clearly labelled slots with verified real projects. No sample client work is claimed.
export const projects: Project[] = [
 {id:'laravel',title:'Laravel Web Application',category:'Laravel Web Applications',technologies:['PHP','Laravel','MySQL'],description:'A space for a real Laravel application, its architecture, features, and development story.',placeholder:true,github:'',live:''},
 {id:'dashboard',title:'Admin Dashboard',category:'Admin Dashboards',technologies:['PHP','JavaScript','MySQL'],description:'A space for a real dashboard with screenshots, workflows, and your contribution.',placeholder:true,github:'',live:''},
 {id:'api',title:'REST API Solution',category:'REST API Solutions',technologies:['Laravel','RESTful APIs','MySQL'],description:'A space for a real API project, integrations, and technical challenges.',placeholder:true,github:'',live:''},
];
export const projectCategories = ['Laravel Web Applications','PHP Applications','CodeIgniter Projects','Admin Dashboards','Business Applications','Database-Driven Websites','REST API Solutions'];
export const processSteps = [
 ['Requirements','Understanding client requirements, business needs, and project objectives.'],
 ['Architecture','Planning backend structure, MVC architecture, database relationships, and application workflow.'],
 ['Development','Building responsive interfaces, backend functionality, secure application logic, and database integrations.'],
 ['Optimization','Improving database performance, fixing bugs, enhancing features, and maintaining code quality.'],
 ['Deployment','Handling deployment, server management, cPanel operations, and application delivery.'],
];
export const services = [
 ['PHP Laravel Development','Building modern web applications using PHP and Laravel with maintainable backend logic.'],
 ['Full-Stack Web Development','Creating complete web solutions with responsive frontend interfaces, backend functionality, and database integrations.'],
 ['CodeIgniter Application Development','Developing and maintaining applications using the CodeIgniter framework.'],
 ['Database Design & Optimization','Managing MySQL databases, designing data structures, and optimizing database performance.'],
 ['RESTful API Development','Building and integrating APIs to connect applications and services.'],
 ['Server Management & Deployment','Managing cPanel, server operations, application deployment, and production handling.'],
 ['Project Coordination & Team Leadership','Coordinating development teams, managing project workflows, planning tasks, and supporting timely delivery.'],
];
export const education = [
 {qualification:'Bachelor of Computer Applications (BCA)',institution:'Suresh Gyan Vihar University',period:'2025 – Present'},
 {qualification:'Higher Secondary Education — Commerce',institution:'Kerala State Education Board',period:'2021 – 2022'},
];
export const values = [
 ['Technical Expertise','Practical knowledge of PHP, Laravel, CodeIgniter, JavaScript, MySQL, and modern web technologies.'],
 ['Full-Stack Perspective','Understanding frontend development, backend functionality, database management, and application deployment.'],
 ['Leadership & Coordination','Experience in team leadership, project coordination, task allocation, and technical planning.'],
 ['Delivery & Problem Solving','Focused on application reliability, bug fixing, feature enhancements, project execution, and timely delivery.'],
];
