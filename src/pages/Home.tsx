import { DayCard } from "../components/DayCard";
import { PRACTICES } from "../data/practices";

export const Home = () => {
  
  return <div className="w-7xl mx-auto py-10 flex flex-wrap gap-4">
    {PRACTICES.map((practice) => ( <DayCard key={practice.id} {...practice}/> ))}
  </div>;
};
