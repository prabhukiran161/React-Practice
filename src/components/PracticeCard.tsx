import { Practice } from "../data/practices";
export const PracticeCard = (practice: Practice) => {
  return (
    <div>
      <h1>
        Day {practice.id} - {practice.title}
      </h1>
      <p>{practice.description}</p>
      <h2>Topics Practiced:</h2>
      <ul>
        {practice.topics.map((topic: string) => (
          <li key={topic}>{topic}</li>
        ))}
      </ul>
    </div>
  );
};
