import type { MetaFunction } from "@remix-run/node";

export const meta: MetaFunction = () => {
  return [
    { title: "Turo Expense Tracker" },
    { name: "description", content: "Track your Turo expenses" },
  ];
};

export default function Index() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="rounded-lg bg-white p-8 shadow-xl">
        <h1 className="mb-4 text-4xl font-bold text-gray-900">
          Welcome to Turo Expense Tracker
        </h1>
        <p className="text-lg text-gray-600">
          Your application is ready to go! 🚀
        </p>
        <div className="mt-6 flex gap-4">
          <div className="rounded-md bg-blue-100 px-4 py-2 text-blue-800">
            Remix ✓
          </div>
          <div className="rounded-md bg-green-100 px-4 py-2 text-green-800">
            TypeScript ✓
          </div>
          <div className="rounded-md bg-purple-100 px-4 py-2 text-purple-800">
            Tailwind CSS ✓
          </div>
        </div>
      </div>
    </div>
  );
}
