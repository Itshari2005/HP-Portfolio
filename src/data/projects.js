export const projectCategories = [
  "All Projects",
  "Full Stack",
  "Frontend",
  "Mobile Apps",
  "UI/UX",
];

export const projects = [
  {
    id: "realtyengage",
    title: "RealtyEngage",
    subtitle: "Real Estate Customer Engagement Platform",
    category: "Full Stack",
    featured: true,
    image: "/assets/projects/realtyengage.jpg",

    description:
      "A full-stack real estate platform integrating property discovery, customer engagement, payment management and AI-powered assistance.",

    overview:
      "RealtyEngage is a MERN stack application designed to bridge the gap between real estate developers and customers. It provides a centralized platform for property discovery, enquiries, reservations, EMI management and customer support. The application features role-based dashboards, secure authentication, Razorpay payment integration and a context-aware AI chatbot powered by Groq.",

    technologies: [
      "React.js",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Google OAuth",
      "Razorpay",
      "Groq AI",
    ],

    features: [
      "Role-based admin and customer dashboards",
      "Property discovery with advanced search and filters",
      "Personalized property wishlist",
      "Property token reservation and EMI management",
      "Razorpay payment integration",
      "Context-aware AI customer assistant",
      "Customer enquiry and support ticket management",
      "Site visit and maintenance request management",
      "JWT authentication and Google OAuth",
      "Centralized customer and project management",
    ],

    github: "https://github.com/Itshari2005/RealtyEngage2.0",
    live: "https://realty-engage2-0.vercel.app",
  },

  {
    id: "hp-taskflow",
    title: "HP TaskFlow",
    subtitle: "Full Stack Task Management Application",
    category: "Full Stack",
    featured: true,
    image: "/assets/projects/hp-taskflow.jpg",

    description:
      "A full-stack productivity application featuring advanced task management, OAuth authentication and secure session handling.",

    overview:
      "HP TaskFlow is a MERN stack task management application developed to help users organize, prioritize and track their daily activities. It combines an intuitive dashboard with advanced search, filtering, sorting and pagination. The application supports Google and GitHub OAuth authentication, JWT-based authorization and token revocation to prevent the reuse of revoked authentication tokens after logout.",

    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Google OAuth",
      "GitHub OAuth",
      "REST API",
    ],

    features: [
      "Create, edit and delete tasks",
      "Task priority, status and deadline management",
      "Advanced search, filtering and sorting",
      "Server-side pagination",
      "Google and GitHub OAuth authentication",
      "JWT-based authentication and authorization",
      "Token revocation for secure logout",
      "Task progress and overdue task dashboard",
      "Responsive user interface",
    ],

    github: "https://github.com/Itshari2005/HP-TaskFlow-Hackathon",
    live: "https://hp-task-flow-hackathon.vercel.app",
  },

  {
    id: "eventflow",
    title: "EventFlow",
    subtitle: "College Event Management Platform",
    category: "Frontend",
    featured: false,
    image: "/assets/projects/eventflow.jpg",

    description:
      "A responsive college event management interface designed to simplify event discovery, student participation and faculty event management.",

    overview:
      "EventFlow is a React-based frontend application designed to streamline college event management. It provides dedicated interfaces for students and faculty, allowing users to explore events, navigate dashboards and interact with event registration and management interfaces. The project focuses on reusable components, responsive layouts and an intuitive user experience.",

    technologies: ["React.js", "JavaScript", "HTML5", "CSS3"],

    features: [
      "Dedicated student and faculty interfaces",
      "College event discovery and browsing",
      "Event registration interface",
      "Event creation and management interface",
      "Student and faculty profile pages",
      "Responsive dashboard layouts",
      "Reusable React components",
      "Intuitive navigation and user experience",
    ],

    github: "https://github.com/Itshari2005/EventFlow",
    live: null,
  },

  {
    id: "planit",
    title: "PlanIt",
    subtitle: "Personal Task Management Application",
    category: "Mobile Apps",
    featured: false,
    image: "/assets/projects/planit.png",

    description:
      "An Android productivity application designed to simplify daily task organization and personal planning through an intuitive mobile interface.",

    overview:
      "PlanIt is a personal productivity application developed using Java and XML in Android Studio. The application focuses on simplifying everyday task management through a clean and user-friendly mobile interface. This project demonstrates Android application development, mobile UI design and activity organization.",

    technologies: ["Java", "XML", "Android Studio", "Android SDK"],

    features: [
      "Personal task organization",
      "Daily activity planning",
      "Intuitive mobile user interface",
      "XML-based Android layouts",
      "Simple and accessible navigation",
      "Clean and minimal interface design",
    ],

    github: "https://github.com/Itshari2005/PlanIt",
    live: null,
    demoVideo:
      "https://drive.google.com/file/d/1o5imatbYav2dkFkhL0vd0vSNVIzYq4aL/view?usp=sharing",
  },

  {
    id: "spendy",
    title: "Spendy",
    subtitle: "Personal Expense Tracking Application",
    category: "Mobile Apps",
    featured: false,
    image: "/assets/projects/spendy.png",

    description:
      "An Android expense tracking application designed to simplify everyday spending management through a clean and intuitive mobile interface.",

    overview:
      "Spendy is a personal finance application developed using Java and XML in Android Studio. It focuses on simplifying everyday expense tracking and helping users organize their spending. The project demonstrates Android application development, mobile interface design and a user-friendly approach to personal finance management.",

    technologies: ["Java", "XML", "Android Studio", "Android SDK"],

    features: [
      "Personal expense tracking",
      "Daily spending organization",
      "Expense management interface",
      "XML-based Android layouts",
      "Simple and intuitive navigation",
      "User-friendly mobile interface",
    ],

    github: "https://github.com/Itshari2005/Spendy",
    live: null,
    demoVideo:
      "https://drive.google.com/file/d/1VHoMHzFQw9e3H8u2qTEKmMuD_QVhh1KX/view?usp=sharing",
  },

  {
    id: "weather-app",
    title: "Weather Application",
    subtitle: "Weather Information Dashboard",
    category: "Frontend",
    featured: false,
    image: "/assets/projects/weather.jpg",

    description:
      "A lightweight weather application that retrieves and displays location-based weather information through a clean and intuitive interface.",

    overview:
      "Weather Application is a frontend project developed using HTML, CSS and JavaScript. It integrates a weather API to retrieve weather information based on user searches and dynamically displays the results. The project demonstrates asynchronous JavaScript, REST API integration, DOM manipulation and frontend interface development.",

    technologies: ["HTML5", "CSS3", "JavaScript", "REST API"],

    features: [
      "Location-based weather search",
      "Weather API integration",
      "Dynamic weather information display",
      "Asynchronous data fetching",
      "Dynamic DOM manipulation",
      "Clean and intuitive user interface",
    ],

    github: "https://github.com/Itshari2005/Weather-app",
    live: null,
  },

  {
    id: "ui-ux-design",
    title: "UI/UX Design Collection",
    subtitle: "User Interface Design & Prototyping",
    category: "UI/UX",
    featured: false,
    image: "/assets/projects/uiux.jpg",

    description:
      "A collection of creative interface designs and prototypes focused on usability, visual consistency and intuitive user experiences.",

    overview:
      "A collection of UI/UX design explorations created using Figma, focusing on modern interface design, visual hierarchy and user-centered experiences. These designs demonstrate my interest in combining creativity with functionality through thoughtful layouts, typography, color palettes and interactive prototypes.",

    technologies: [
      "Figma",
      "UI Design",
      "UX Design",
      "Wireframing",
      "Prototyping",
    ],

    features: [
      "Modern user interface design",
      "Wireframing and layout exploration",
      "Interactive prototyping",
      "Typography and color palette selection",
      "Visual hierarchy and consistency",
      "User-centered design approach",
    ],

    github: "https://github.com/Itshari2005/Figma-UI-UX",
    live: null,
  },
];
