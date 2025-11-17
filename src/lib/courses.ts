export type Course = {
  id: string;
  title: string;
  description: string;
  duration: string;
  level: string;
};

// SPA 모드에서는 public 폴더의 파일을 fetch로 읽습니다
export async function getCourses(): Promise<Course[]> {
  try {
    const response = await fetch("/data/courses.json");
    console.log(response);
    if (!response.ok) {
      throw new Error("Failed to fetch courses");
    }
    return await response.json();
  } catch (error) {
    console.error("Failed to read courses.json:", error);
    return [];
  }
}

export async function getCourseById(courseId: string): Promise<Course | null> {
  const courses = await getCourses();
  return courses.find((course) => course.id === courseId) || null;
}

export async function getCourseContent(
  courseId: string
): Promise<string | null> {
  try {
    const response = await fetch(`/data/content/courses/${courseId}.md`);
    if (!response.ok) {
      throw new Error(`Failed to fetch course content for ${courseId}`);
    }
    return await response.text();
  } catch (error) {
    console.error(`Failed to read course content for ${courseId}:`, error);
    return null;
  }
}
