// Example: app/about/page.tsx
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function About() {
  return (
    <>
      <Header />
      <main className="max-w-4xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold mb-4">About Me</h2>
        <p className="text-gray-600">
          I am a passionate web developer focusing on modern UI/UX design using React, Next.js, and TailwindCSS.
        </p>
      </main>
      <Footer />
    </>
  );
}
