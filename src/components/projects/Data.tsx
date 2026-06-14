// File: data.tsx

import Image from 'next/image';
import { ChevronRight, Link } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

// --- PROJECT DATABASE ---
// This array holds the detailed information for each project.
const PROJECT_CONTENT = [
    {
    // --- NEW AI-NATIVE PORTFOLIO PROJECT ---
    title: 'AI-Native Portfolio',
    description:
      'Static portfolios are boring. Mine talks back. The world’s first AI-native portfolio where an AI avatar answers your questions about me in real time.',
    techStack: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Framer Motion',
      'Mistral AI API',
      'OpenAI API',
      'Node.js',
      'Vercel',
    ],
    date: 'June 2026',
    links: [
      {
        name: 'GitHub Repository',
        url: 'https://github.com/Nirmal3924/ai-native-portfolio',
      },
    ],
    images: [
      { src: '/projects/ai-portfolio-chat.png', alt: 'The AI Native Portfolio chat interface in action' },
      { src: '/projects/ai-portfolio-home.png', alt: 'Homepage of the AI Native Portfolio' },
    ],
  },
  {
    title: 'Foodlytics',
    description:
      'An AI-powered restaurant review analysis platform for extracting customer insights. Built NLP-based sentiment analysis and review classification workflows, backend APIs using FastAPI, and interactive dashboards for data visualization.',
    techStack: [
      'Python',
      'FastAPI',
      'React.js',
      'PostgreSQL',
      'NLP',
      'Sentiment Analysis',
    ],
    date: 'May 2026',
    links: [
      {
        name: 'GitHub Repository',
        url: 'https://github.com/Nirmal3924/Foodlytics',
      },
    ],
    images: [
      {
        src: '/projects/Foodlytics_userDashboard.png',
        alt: 'Foodlytics - User Dashboard',
      },
      {
        src: '/projects/Foodlytics_adminDashboard.png',
        alt: 'Foodlytics - Admin Dashboard',
      },
      {
        src: '/projects/Foodlytics_AI_Concierge.png',
        alt: 'Foodlytics - AI Concierge chat interface',
      },
      {
        src: '/projects/Foodlytics_Cuisines.png',
        alt: 'Foodlytics - Cuisine analysis and distribution',
      },
      {
        src: '/projects/Foodlytics_Admin_manage.png',
        alt: 'Foodlytics - Admin management dashboard',
      },
    ],
  },
  {
    title: 'NPS Vision',
    description:
      'An AR-enabled e-commerce platform for real-time 3D product visualization, integrating mobile camera support for immersive product preview experience.',
    techStack: [
      'React.js',
      'Express.js',
      'MongoDB',
      'AR.js',
      'Three.js',
    ],
    date: 'May 2025',
    links: [
      {
        name: 'GitHub Repository',
        url: 'https://github.com/Nirmal3924/NPS-Vision',
      },
    ],
    images: [
      { src: '/projects/NPS Vision_home.png', alt: 'NPS Vision Home page' },
      { src: '/projects/NPS Vision_AR.jpg', alt: 'AR product preview visualization' },
      { src: '/projects/NPS Vision_Category.png', alt: 'E-commerce category browsing page' },
      { src: '/projects/NPS Vision_chatbot.png', alt: 'Interactive AI Chatbot assistant' },
    ],
  },
  {
    title: 'Receflix',
    description:
      'A Netflix-inspired responsive OTT movie streaming platform. Features a clean catalog interface, movie category browsing, user registration, authentication, and session handling, all powered by a MySQL backend for storing user data, video details, and watch history.',
    techStack: [
      'PHP',
      'MySQL',
      'Bootstrap',
      'JavaScript',
      'HTML5',
      'CSS3',
    ],
    date: 'January 2025',
    links: [
      {
        name: 'GitHub Repository',
        url: 'https://github.com/Nirmal3924/Movies_Streaming',
      },
    ],
    images: [
      { src: '/projects/Reeceflix_home.jpg', alt: 'Receflix Home/Landing page showcasing movie banner' },
      { src: '/projects/Reeceflix_category.jpg', alt: 'Movie categories browser view' },
      { src: '/projects/Reeceflix_video.jpg', alt: 'Dynamic video streaming player interface' },
      { src: '/projects/Reeceflix_list.jpg', alt: 'Saved list of favorite movies' },
      { src: '/projects/Reeceflix_data_flow.png', alt: 'Backend data flow representation' },
      { src: '/projects/Reeceflix_searchbar.png', alt: 'Interactive search functionality' },
    ],
  },
];

// --- COMPONENT & INTERFACE DEFINITIONS ---
// Define interface for project prop
interface ProjectProps {
  title: string;
}

// This component dynamically renders the project details
const ProjectContent = ({ project }: { project: ProjectProps }) => {
  // Find the matching project data from the database
  const projectData = PROJECT_CONTENT.find((p) => p.title === project.title);

  if (!projectData) {
    return <div>Project details not available</div>;
  }

  return (
    <div className="space-y-10">
      {/* Header section with description */}
      <div className="rounded-3xl bg-[#F5F5F7] p-8 dark:bg-[#1D1D1F]">
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400">
            <span>{projectData.date}</span>
          </div>

          <p className="text-secondary-foreground font-sans text-base leading-relaxed md:text-lg">
            {projectData.description}
          </p>

          {/* Tech stack */}
          <div className="pt-4">
            <h3 className="mb-3 text-sm tracking-wide text-neutral-500 uppercase dark:text-neutral-400">
              Technologies
            </h3>
            <div className="flex flex-wrap gap-2">
              {projectData.techStack.map((tech, index) => (
                <span
                  key={index}
                  className="rounded-full bg-neutral-200 px-3 py-1 text-sm text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Links section */}
      {projectData.links && projectData.links.length > 0 && (
        <div className="mb-24">
          <div className="px-6 mb-4 flex items-center gap-2">
            <h3 className="text-sm tracking-wide text-neutral-500 dark:text-neutral-400">
              Links
            </h3>
            <Link className="text-muted-foreground w-4" />
          </div>
          <Separator className="my-4" />
          <div className="space-y-3">
            {projectData.links.map((link, index) => (
              <a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-[#F5F5F7] flex items-center justify-between rounded-xl p-4 transition-colors hover:bg-[#E5E5E7] dark:bg-neutral-800 dark:hover:bg-neutral-700"
              >
                <span className="font-light capitalize">{link.name}</span>
                <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Images gallery */}
      {projectData.images && projectData.images.length > 0 && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4">
            {projectData.images.map((image, index) => (
              <div
                key={index}
                className="relative aspect-video overflow-hidden rounded-2xl"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// --- MAIN DATA EXPORT ---
// This is the data used by your main portfolio page.
export const data = [
   {
    category: 'AI & Next.js',
    title: 'AI-Native Portfolio',
    src: '/projects/ai-portfolio-preview.png',
    content: (
      // The `title` here MUST match the full title in PROJECT_CONTENT
      <ProjectContent project={{ title: 'AI-Native Portfolio' }} />
    ),
  },
  {
    category: 'Full-Stack AI',
    title: 'Foodlytics',
    src: '/projects/Foodlytics_userDashboard.png',
    content: (
      <ProjectContent project={{ title: 'Foodlytics' }} />
    ),
  },
  {
    category: 'AR & E-commerce',
    title: 'NPS Vision',
    src: '/projects/NPS Vision_home.png',
    content: (
      <ProjectContent project={{ title: 'NPS Vision' }} />
    ),
  },
  {
    category: 'Web Development',
    title: 'Receflix',
    src: '/projects/Reeceflix_home.jpg',
    content: (
      <ProjectContent project={{ title: 'Receflix' }} />
    ),
  },
];