const courses = ['Complete DSA in Java', 'DBMS for Placements', 'SQL Bootcamp', 'Operating System Basics', 'Aptitude Mastery'];

export default function CoursesPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-poppins text-3xl font-bold">Course Library</h1>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {courses.map((course) => (
            <div key={course} className="glass rounded-2xl p-5">
              <h3 className="font-semibold">{course}</h3>
              <p className="mt-2 text-sm text-slate-300">Chapters, videos, notes, assignments, quizzes, coding tasks.</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
