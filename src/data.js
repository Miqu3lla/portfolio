export const techStack = [
    { title: 'React', description: 'frontend library', category: 'Frontend' },
    { title: 'JavaScript', description: 'programming language', category: 'Frontend' },
    { title: 'HTML', description: 'markup language', category: 'Frontend' },
    { title: 'CSS', description: 'styling', category: 'Frontend' },
    { title: 'Tailwind', description: 'css framework', category: 'Frontend' },
    { title: 'NodeJS', description: 'backend runtime', category: 'Backend' },
    { title: 'MongoDB', description: 'document database', category: 'Database' },
    { title: 'VueJS', description: 'frontend framework', category: 'Frontend' },
    { title: 'ExpressJS', description: 'backend framework', category: 'Backend' },
    { title: 'PostgreSQL', description: 'relational database', category: 'Database' },
    { title: 'Redis', description: 'in-memory cache', category: 'Database' },
    { title: 'Git', description: 'version control', category: 'Tools' }
];

export const projects = [
    {
        title: 'Expense Management System',
        description: 'A web application to track and manage personal expenses with data visualization using Chart.js. Features include adding, editing, and deleting expenses, categorization, and monthly reports.',
        image: '/Project1.png',
        liveDemoLink: 'https://personal-expense-management-system.vercel.app/Dashboard',
        githubLink: 'https://github.com/Miqu3lla/Personal-Expense-Management-System',
        stack: ['VueJS', 'Tailwind', 'Chart.js']
    },
    {
        title: 'Simple Weather App',
        description: 'A web application that fetches and displays live weather data using the OpenWeatherMap API, it has features like search by city and a live search suggestion every time you type',
        image: '/Project2.png',
        liveDemoLink: 'https://simple-weather-app-6qea.vercel.app',
        githubLink: 'https://github.com/Miqu3lla/Simple-Weather-App',
        stack: ['VueJS', 'Tailwind', 'OpenWeather API']
    },
    {
        title: 'Moonlit Thoughts',
        description: 'Built with VueJS. A Full-Stack personal blog website where i share my Learning Experiences as a developer, with a clean and responsive design using Tailwind CSS. Features include guest and user authentication, CRUD operations for posts a Dashboard for posts management.',
        image: '/Project3.png',
        liveDemoLink: 'https://miq-s-journey.vercel.app/home',
        githubLink: 'https://github.com/Miqu3lla/Miq-s-Journey',
        stack: ['VueJS', 'Tailwind', 'NodeJS', 'ExpressJS', 'MongoDB']
    },
    {
        title: 'VersaDocs',
        description: 'A SaaS resume building system built with NextJS and Tailwind CSS. It offers a user-friendly interface for creating and customizing resumes with various templates. Users can easily input their information, choose a template, and download their polished resume in PDF format.',
        image: '/Project4.png',
        liveDemoLink: 'https://versadocs.vercel.app',
        githubLink: 'https://github.com/Necookie/VersaDocs',
        stack: ['NextJS', 'Tailwind', 'ReactPDF', 'Cloudflare']
    },
    {
        title: 'LifeHub',
        description: 'LifeHub is your own very personal central hub built in with a personal expense management and a habit tracker to track your daily habits everyday',
        image: '/Project5.png',
        liveDemoLink: 'https://lifehub.vercel.app',
        githubLink: 'https://github.com/Miqu3lla/LifeHub',
        stack: ['React', 'Tailwind', 'NodeJS', 'ExpressJS', 'PostgreSQL', 'Drizzle ORM']
    },
    {
        title: 'TheraMotion Mobile App',
        description: 'A thesis project during my 3rd year. Is an Ai assisted mobile app aimed to help patients from 3-6 months recovery from stroke in clinic',
        image: '/Project6.png',
        liveDemoLink: '#',
        githubLink: 'https://github.com/Miqu3lla/Stroke_Rehab_System',
        stack: ['React Native', 'FastAPI', 'Pytorch', 'Supabase', 'MediaPipe Pose']
    },
    {
        title: 'TheraMotion Web App',
        description: 'The website version of it, mainly used by the clinic to monitor active patients and to monitor their results',
        image: '/Project7.png',
        liveDemoLink: 'https://theramotion-web-app.vercel.app',
        githubLink: '#',
        stack: ['React', 'Tailwind', 'Supabase']
    }
];

export const certifications = [
    {
        image: '/cert1.png',
        title: 'Udemy Full Stack Developer course - Angela Yu',
        description: 'A udemy course thet covers the fundamentals of Full stack web development, it includes technologies like HTML, CSS, Javascript, Node, React, PostgreSQL, Web3 and DApps',
        link: 'https://www.udemy.com/certificate/UC-9a74d3e1-95db-4bf7-bb16-c7651636d061/'
    },
    {
        image: '/cert2.png',
        title: 'Claude Code 101 - Anthropic',
        description: 'A certificate of completion from Anthropic covering the fundamentals of using Claude Code as an agentic coding tool.',
        link: 'https://verify.skilljar.com/c/dfbwjk3xtp2s'
    }
];
