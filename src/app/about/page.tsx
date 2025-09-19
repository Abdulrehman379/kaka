import Image from "next/image";

export default function About() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
      <div>
        <Image src="/about.jpg" alt="About Abdul Rehman" width={500} height={400} className="rounded-xl shadow-lg" />
      </div>
      <div>
        <h1 className="text-3xl font-bold text-purple-600 mb-6">About Me</h1>
        <p className="text-gray-600 mb-4">
          Hi, I’m <span className="font-semibold">Abdul Rehman</span>, a passionate web developer who loves building modern and scalable web applications. I focus on clean code, smooth user experiences, and creative UI designs.
        </p>
        <ul className="space-y-2 text-gray-700">
          <li>✅ Full-stack Development (Next.js, Node.js, MongoDB)</li>
          <li>🎨 UI/UX with TailwindCSS</li>
          <li>🚀 Deployment with Vercel & Cloud Platforms</li>
        </ul>
      </div>
    </section>
  );
}
