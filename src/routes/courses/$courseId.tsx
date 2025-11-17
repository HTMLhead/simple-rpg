import { createFileRoute } from "@tanstack/react-router";
import { getCourseById, getCourseContent } from "@/lib/courses";
import { Link } from "@tanstack/react-router";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export const Route = createFileRoute("/courses/$courseId")({
  component: CoursePage,
  loader: async ({ params }) => {
    const course = await getCourseById(params.courseId);
    const content = await getCourseContent(params.courseId);
    return { course, content };
  },
});

function CoursePage() {
  const { course, content } = Route.useLoaderData();

  if (!course) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">코스를 찾을 수 없습니다</h1>
          <Link
            to="/courses"
            className="text-cyan-400 hover:text-cyan-300 underline"
          >
            코스 목록으로 돌아가기
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <Link
          to="/courses"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors"
        >
          <span>코스 목록으로 돌아가기</span>
        </Link>

        <header className="mb-8 pb-8 border-b border-slate-700">
          <div className="flex items-center gap-3 mb-4">
            <h1 className="text-4xl font-black bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              {course.title}
            </h1>
          </div>
          <p className="text-xl text-gray-300 mb-4">{course.description}</p>
          <div className="flex items-center gap-4 text-sm text-gray-400">
            <span>기간: {course.duration}</span>
            <span>•</span>
            <span>난이도: {course.level}</span>
          </div>
        </header>

        <article className="prose prose-invert prose-lg max-w-none">
          {content ? (
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                code: ({ className, children, ...props }) => {
                  return (
                    <code
                      className={`${className} bg-slate-800 px-2 py-1 rounded text-sm`}
                      {...props}
                    >
                      {children}
                    </code>
                  );
                },
                pre: ({ children }) => {
                  return (
                    <pre className="bg-slate-800 p-4 rounded-lg overflow-x-auto border border-slate-700">
                      {children}
                    </pre>
                  );
                },
                h1: ({ children }) => (
                  <h1 className="text-3xl font-bold mt-8 mb-4 text-white">
                    {children}
                  </h1>
                ),
                h2: ({ children }) => (
                  <h2 className="text-2xl font-semibold mt-6 mb-3 text-white">
                    {children}
                  </h2>
                ),
                h3: ({ children }) => (
                  <h3 className="text-xl font-semibold mt-4 mb-2 text-white">
                    {children}
                  </h3>
                ),
                p: ({ children }) => (
                  <p className="text-gray-300 leading-relaxed mb-4">
                    {children}
                  </p>
                ),
                ul: ({ children }) => (
                  <ul className="list-disc list-inside mb-4 text-gray-300 space-y-2">
                    {children}
                  </ul>
                ),
                ol: ({ children }) => (
                  <ol className="list-decimal list-inside mb-4 text-gray-300 space-y-2">
                    {children}
                  </ol>
                ),
                li: ({ children }) => (
                  <li className="text-gray-300">{children}</li>
                ),
                blockquote: ({ children }) => (
                  <blockquote className="border-l-4 border-cyan-400 pl-4 italic text-gray-400 my-4">
                    {children}
                  </blockquote>
                ),
                a: ({ href, children }) => (
                  <a
                    href={href}
                    className="text-cyan-400 hover:text-cyan-300 underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {children}
                  </a>
                ),
              }}
            >
              {content}
            </ReactMarkdown>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-400">콘텐츠를 불러올 수 없습니다.</p>
            </div>
          )}
        </article>
      </div>
    </div>
  );
}
