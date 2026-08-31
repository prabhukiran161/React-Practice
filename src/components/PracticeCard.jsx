export const PracticeCard = ({ practice }) => {
  return (
    <div>
      <h1>
        Day {practice.id} - {practice.title}
      </h1>
      <p>{practice.description}</p>
      <h2>Topics Practiced:</h2>
      <ul>
        {practice.topics.map((topic) => (
          <li key={topic}>{topic}</li>
        ))}
      </ul>
    </div>
  );
};
