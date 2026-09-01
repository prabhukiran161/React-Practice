import { Link } from "react-router-dom";
import { Practice } from "../data/practices";

export const DayCard = (practice: Practice) => {
  return (
    <div className="border border-gray-400/40 w-50 px-4 py-6 rounded-xl flex flex-col items-center">
      <h1 className="text-4xl pb-2 font-medium">Day {practice.id}</h1>
      <p className="text-sm pb-2 text-center">{practice.title}</p>
      <Link to={`/day/${practice.id}`} className="font-medium text-sm">View</Link>
    </div>
  );
};
