import { useContext, useEffect } from "react";
import { UserContext } from "../../context/UserContext";
export const Dashboard = () => {
  const userContext = useContext(UserContext);
  if (!userContext) {
    throw new Error("Dashboard must be used inside UserProvider");
  }
  const { user } = userContext;
  if (!user) {
    throw new Error("User not found");
  }
  return (
    <div className="flex-1 flex flex-col justify-center items-center text-3xl">
      <div>Welcome {user?.firstName}</div>
    </div>
  );
};
