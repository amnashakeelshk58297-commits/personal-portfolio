import './globals.css';

export const metadata = {
  title: 'Amna Shakeel Portfolio',
  description: 'Portfolio website of Amna Shakeel',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 font-sans">
        {children}
      </body>
    </html>
  );
}
