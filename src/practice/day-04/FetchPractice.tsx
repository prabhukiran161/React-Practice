import { useEffect, useState } from "react";

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
}

interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

interface PatchPost {
  id?: number;
  userId?: number;
  title?: string;
  body?: string;
}

const BASE_URL = "https://jsonplaceholder.typicode.com";

export const GetUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");

    fetch(BASE_URL + "/users", {
      headers: {
        Accept: "application/json",
      },
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Response failed:${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        setUsers(data);
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : "Something went Wrong");
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="flex flex-wrap gap-5 mt-8">
      {/* <p>Issue empty state issue can still appear while loading</p> */}
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      {users.length === 0 && <p>Users not found</p>}
      {users.map((user) => (
        <div
          key={user.id}
          className="border border-gray-300 rounded-md p-5 w-60"
        >
          <h1>{user.name}</h1>
          <p>{user.email}</p>
        </div>
      ))}
    </div>
  );
};

export const CreatePost = () => {
  const [post, setPost] = useState<Post>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const newPost = {
    title: "Learning Native Fetch",
    body: "I am practicing POST requests in React.",
    userId: 1,
  };
  const createPost = () => {
    setLoading(true);
    setError("");

    fetch(BASE_URL + "/posts", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(newPost),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Response failed:" + res.status);
        }
        return res.json();
      })
      .then((data) => {
        if (!data) {
          setError("Post not created successfully");
          return;
        }
        setPost(data);
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : "Something went Wrong");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="flex flex-col items-center gap-4 w-80 h-55 border border-gray-300 p-4 rounded-md mt-8">
      <button onClick={createPost} className="bg-gray-400 px-4 py-1 rounded-md">
        Create Post
      </button>
      {error && <p>{error}</p>}
      {loading && <p>Loading...</p>}
      {post && (
        <div className="border border-gray-300 rounded-md px-4 py-2">
          <p>Post Created Sucessfully</p>
          <h1>{post?.title}</h1>
          <p>{post?.body}</p>
          <p>User:{post.userId}</p>
        </div>
      )}
    </div>
  );
};

export const UpdatePost = () => {
  const [post, setPost] = useState<Post>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const updatedPost = {
    title: "Updated Fetch Post",
    body: "This post was completely updated using PUT",
    userId: 1,
  };
  const updateCall = async (input: PatchPost) => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(BASE_URL + "/posts/1", {
        method: "PUT",
        headers: {
          "content-type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(input),
      });
      if (!response.ok) {
        throw new Error("Response failed" + response.status);
      }
      const data = await response.json();
      if (!data) {
        setError("Post not updated successfully");
        return;
      }
      setPost(data);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Something went Wrong");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="flex flex-col items-center gap-4 w-80 h-70 border border-gray-300 p-4 rounded-md mt-8">
      <button
        onClick={() => updateCall(updatedPost)}
        className="bg-gray-400 px-4 py-1 rounded-md"
      >
        Update Post
      </button>
      <button
        onClick={() => updateCall({ title: "Title Changed Using PATCH" })}
        className="bg-gray-400 px-4 py-1 rounded-md"
      >
        PATCH Post
      </button>
      {error && <p>{error}</p>}
      {loading && <p>Loading...</p>}
      {post && (
        <div className="border border-gray-300 rounded-md px-4 py-2">
          <p>Post Updated Sucessfully</p>
          <h1>Title: {post.title}</h1>
          <p>Body:{post.body}</p>
          <p>User:{post.userId}</p>
        </div>
      )}
    </div>
  );
};

export const DeletePost = () => {
  const [status, setStatus] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const postDelete = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(BASE_URL + "/posts/1", {
        method: "DELETE",
      });
      if (!response.ok) {
        throw new Error("Response status:" + response.status);
      }
      console.log(response);
      setStatus(true);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Something went Wrong");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="flex flex-col items-center gap-4 w-80 h-35 border border-gray-300 p-4 rounded-md mt-8">
      <button onClick={postDelete} className="bg-gray-400 px-4 py-1 rounded-md">
        Delete Post
      </button>
      {error && <p>{error}</p>}
      {loading && <p>Loading...</p>}
      {status && (
        <p className="border border-gray-300 rounded-md px-4 py-2">
          Deleted Sucessfully
        </p>
      )}
    </div>
  );
};

export const FetchPractice = () => {
  return (
    <div className="flex flex-wrap gap-5 mb-10">
      <GetUsers />
      <CreatePost />
      <UpdatePost />
      <DeletePost />
    </div>
  );
};
