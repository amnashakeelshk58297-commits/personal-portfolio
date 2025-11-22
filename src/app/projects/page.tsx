import Header from '../components/Header';
import Footer from '../components/Footer';

type Project = {
  title: string;
  description: string;
  link: string;
};

const projects: Project[] = [
  {
    title: 'Portfolio Website',
    description: 'My personal portfolio built with Next.js and TailwindCSS.',
    link: 'https://github.com/yourusername/portfolio',
  },
  {
    title: 'E-commerce App',
    description: 'A modern e-commerce web app with shopping cart functionality.',
    link: 'https://github.com/yourusername/ecommerce-app',
  },
  {
    title: 'Blog Platform',
    description: 'A full-stack blog platform using Next.js, TypeScript, and MongoDB.',
    link: 'https://github.com/yourusername/blog-platform',
  },
];

export default function Projects() {
  return (
    <>
      <Header />
      <main className="max-w-5xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold mb-8 text-center">My Projects</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-lg p-6 hover:shadow-xl transition-shadow"
            >
              <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
              <p className="text-gray-600 mb-4">{project.description}</p>
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="text-blue-600 hover:underline"
              >
                View Project
              </a>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
