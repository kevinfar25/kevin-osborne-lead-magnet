import { QuizFlow } from "@/components/quiz/QuizFlow";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-4 py-12">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            Discover Your Perfect Marketing Tech Stack
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Answer a few questions and get a personalized report with tool
            recommendations tailored to your business goals.
          </p>
        </header>
        <QuizFlow />
      </div>
    </main>
  );
}
