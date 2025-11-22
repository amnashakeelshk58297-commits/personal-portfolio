import Image from 'next/image';

export default function Header() {
  return (
    <header className="flex items-center justify-between p-6 bg-white shadow-md">
      {/* Left: Profile pic */}
      <div className="flex items-center gap-4">
        <Image
          src="/img.jpeg" // use public folder path directly
          alt="Profile"
          width={50}
          height={50}
          className="rounded-full"
        />
        <div>
          <h1 className="text-xl font-bold">Amna Shakeel</h1>
          <p className="text-sm text-gray-500">
            Hi! I am a front-end developer & designer.
          </p>
        </div>
      </div>

      {/* Right: Navigation */}
      <nav className="space-x-6 font-medium">
        <a href="/" className="hover:text-blue-600">Home</a>
        <a href="/about" className="hover:text-blue-600">About</a>
        <a href="/projects" className="hover:text-blue-600">Projects</a>
        <a href="/contact" className="hover:text-blue-600">Contact</a>
      </nav>
    </header>
  );
}
