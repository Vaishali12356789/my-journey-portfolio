export interface Milestone {
  id: string;
  label: string;
  year: string;
  title: string;
  subtitle: string;
  story: string;
  tags: string[];
  image: string;
  link?: string;
  linkLabel?: string;
}

export interface ProjectLink {
  name: string;
  category: string;
  role: string;
  url: string;
  note: string;
  number: string;
}

export const projectLinks: ProjectLink[] = [
  {
    name: "AroundU",
    category: "PRODUCT / STARTUP",
    role: "Founder",
    url: "https://aroundu.app",
    note: "Building a digital product from idea to execution.",
    number: "01",
  },
  {
    name: "TerraGuard",
    category: "SMART INDIA HACKATHON",
    role: "Team Leader",
    url: "https://terraguard-three.vercel.app",
    note: "AI-powered early warning and landslide monitoring prototype.",
    number: "02",
  },
  {
    name: "AICTE OneDesk",
    category: "SMART INDIA HACKATHON",
    role: "Team Leader",
    url: "https://aicte-onedesk-live.vercel.app",
    note: "Centralized grievance and monitoring platform.",
    number: "03",
  },
  {
    name: "3 Art Architecture",
    category: "CLIENT PROJECT",
    role: "Web Developer & Social Media Manager",
    url: "https://3art-architecture-red.vercel.app/",
    note: "Designed and developed a business website and manage its social media presence.",
    number: "04",
  },
];

export const journeyData: Milestone[] = [
  {
    id: "education",
    label: "Education",
    year: "Present",
    title: "From Computer Science to AI & ML",
    subtitle: "Diploma in CS • B.Tech in AI & ML",
    story:
      "Started my technical journey with a Diploma in Computer Science and continued growing my knowledge through B.Tech in Artificial Intelligence and Machine Learning. Exploring technology, development and intelligent solutions.",
    tags: ["Computer Science", "B.Tech", "AI & ML"],
    image: "/images/image1.jpeg",
  },
  {
    id: "experience",
    label: "Experience",
    year: "1 Year",
    title: "My First Professional Experience",
    subtitle: "Web Developer at Benfie Consultancy",
    story:
      "Worked for one year at Benfie Consultancy as a Web Developer, gaining practical experience in website development, coding, problem-solving and working in a professional environment.",
    tags: ["Web Development", "Professional Experience", "Coding"],
    image: "/images/image2.jpeg",
  },
  {
    id: "sih",
    label: "Leadership",
    year: "SIH",
    title: "Leading Ideas into Innovation",
    subtitle: "Internal Round Winner • Team Leader",
    story:
      "Won the internal round of Smart India Hackathon and worked as a Team Leader. Led the development of TerraGuard and AICTE OneDesk, contributing to planning, development, coordination and project execution.",
    tags: ["SIH", "Team Leadership", "TerraGuard", "AICTE OneDesk"],
    image: "/images/image3.jpeg",
    link: "https://terraguard-three.vercel.app",
    linkLabel: "Explore TerraGuard",
  },
  {
    id: "freelance",
    label: "Freelance",
    year: "Client Work",
    title: "Building Digital Experiences",
    subtitle: "3 Art Architecture • Web & Social Media",
    story:
      "Developed the website for 3 Art Architecture and manage its social media presence. Working on digital branding, content creation and visual communication to build its online identity.",
    tags: ["Web Development", "Social Media", "Client Project"],
    image: "/images/image4.jpeg",
    link: "https://3art-architecture-red.vercel.app/",
    linkLabel: "Visit Website",
  },
  {
    id: "founder",
    label: "Founder",
    year: "AroundU",
    title: "Building Something of My Own",
    subtitle: "Founder of AroundU",
    story:
      "Working on AroundU as a founder, taking an idea forward through product thinking, development and execution. My goal is to turn meaningful ideas into useful digital experiences.",
    tags: ["AroundU", "Founder", "Product Development"],
    image: "/images/image1.jpeg",
    link: "https://aroundu.app",
    linkLabel: "Explore AroundU",
  },
  {
    id: "creative",
    label: "Creative",
    year: "Beyond Code",
    title: "Creativity Has No Boundaries",
    subtitle: "Dancer • Choreographer • Video Creator",
    story:
      "I also enjoy dance, choreography, video shooting and editing. From capturing moments to creating visual stories, creativity is an important part of who I am.",
    tags: ["Dance", "Choreography", "Video Editing", "Photography"],
    image: "/images/image4.jpeg",
  },
];