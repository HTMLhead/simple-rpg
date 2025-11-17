import { createFileRoute, Link } from "@tanstack/react-router";

import { getCourses } from "@/lib/courses";

export const Route = createFileRoute("/courses/")({
  component: CoursesPage,
  loader: async () => await getCourses(),
});

function CoursesPage() {
  const courses = Route.useLoaderData();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <header className="mb-12 text-center">
          <h1 className="text-5xl font-black mb-4 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            코스 목록
          </h1>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <Link
              key={course.id}
              to="/courses/$courseId"
              params={{ courseId: course.id }}
              className="group"
            >
              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 h-full flex flex-col">
                <div className="mb-4">
                  <h2 className="text-2xl font-semibold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                    {course.title}
                  </h2>
                  <p className="text-gray-400 leading-relaxed mb-4">
                    {course.description}
                  </p>
                </div>

                <div className="mt-auto flex items-center gap-4 text-sm text-gray-400">
                  <div className="flex items-center gap-1">
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span>{course.level}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
