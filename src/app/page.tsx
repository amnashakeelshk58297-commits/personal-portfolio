import Header from './components/Header';
import Footer from './components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main className="max-w-4xl mx-auto px-6 py-12">
        <section className="text-center">
          <h2 className="text-3xl font-bold mb-4">Hi, I’m Amna Shakeel</h2>
          <p className="text-gray-600 text-lg">
            I build beautiful websites and web applications. I love creating clean and user-friendly designs.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
