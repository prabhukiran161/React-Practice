import { useEffect, useState } from "react";

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  username: string;
  image: string;
}

interface UsersResponse {
  users: User[];
  total: number;
  skip: number;
  limit: number;
}

export const Datafetching = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    fetch("https://dummyjson.com/users")
      .then((res) => res.json())
      .then((data: UsersResponse) => {
        setUsers(data.users);
        setLoading(false);
      })
      .catch((err) => {
        setError("Something Went Wrong");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p>loading...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div className="mt-10">
      <h1 className="text-2xl mb-5">Users</h1>
      <div className="flex flex-wrap gap-5 mb-10">
        {users.map((user) => (
          <div
            key={user.id}
            className="border border-gray-300 w-70 rounded-2xl flex flex-col items-center"
          >
            <img src={user.image} alt={user.firstName} />
            <h2>
              {user.firstName} {user.lastName}
            </h2>
            <p>{user.email}</p>
            <p>@{user.username}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
