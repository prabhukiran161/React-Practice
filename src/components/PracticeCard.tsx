import { Practice } from "../data/practices";

export const PracticeCard = (practice: Practice) => {
  return (
    <div className="rounded-lg border-2 border-gray-200 p-4 w-xl">
      <h1 className="mb-2 text-xl font-bold ">
        Day {practice.id} - {practice.title}
      </h1>

      <p className="mb-3 text-[15px]  ">
        {practice.description}
      </p>

      <div className="mb-2 flex flex-wrap gap-1.5">
        {practice.topics.map((topic) => (
          <span
            key={topic}
            className="rounded-full bg-gray-200 border border-gray-400 px-2.5 py-1 text-[12px] font-medium"
          >
            {topic}
          </span>
        ))}
      </div>
    </div>
  );
};
