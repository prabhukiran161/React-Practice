import { useParams } from "react-router-dom";
import { PracticeCard } from "../components/PracticeCard";
import { PRACTICES } from "../data/practices";

export const Practice = () => {
  const { dayId } = useParams();
  const practice = PRACTICES.find((practice) => practice.id === dayId);
  if (!practice) {
    return <h1>Practice not found</h1>;
  }
  const Component = practice.component;
  return (
    <div className="w-7xl mx-auto pt-10">
      <PracticeCard {...practice} />
      {Component && <Component />}
    </div>
  );
};
