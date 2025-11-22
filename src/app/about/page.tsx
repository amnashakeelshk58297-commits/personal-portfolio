export default function AboutPage() {
  return (
    <section className="max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold mb-6 text-blue-400">About Me</h1>

      <p className="text-gray-300 leading-7">
        Hello! I'm <b>Amna Shakeel</b>, a dedicated and creative web developer with experience
        in building modern, responsive, and user-friendly websites.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-3 text-blue-300">Skills</h2>

      <ul className="list-disc ml-6 text-gray-300">
        <li>Next.js 15</li>
        <li>TypeScript</li>
        <li>Tailwind CSS v4</li>
        <li>React.js</li>
        <li>Frontend UI/UX</li>
      </ul>
    </section>
  );
}
