import { personalInfo } from "@/data/personal";

export default function Hero() {
  return (
    <section
      id="about"
      className="flex min-h-screen items-center justify-center bg-gradient-to-br from-white via-blue-50 to-white px-6 pt-20"
    >
      <div className="mx-auto max-w-4xl text-center">
        {/* Avatar placeholder */}
        <div className="mx-auto mb-8 flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-blue-700 text-4xl font-bold text-white shadow-lg">
          {personalInfo.name
            .split(" ")
            .map((n) => n[0])
            .join("")}
        </div>

        <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
          Hi, I&apos;m{" "}
          <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
            {personalInfo.name}
          </span>
        </h1>

        <p className="mt-4 text-xl font-medium text-blue-600">
          {personalInfo.title}
        </p>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-600">
          {personalInfo.bio}
        </p>

        <div className="mt-10 flex justify-center gap-4">
          <a
            href="#projects"
            className="rounded-full bg-blue-600 px-8 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-700 hover:shadow-md"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="rounded-full border border-gray-300 px-8 py-3 text-sm font-semibold text-gray-700 transition-all hover:border-gray-400 hover:bg-gray-50"
          >
            Get In Touch
          </a>
        </div>
      </div>
    </section>
  );
}
