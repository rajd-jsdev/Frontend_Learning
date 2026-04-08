import { useEffect, useState } from "react";

interface Todo {
  id: number;
  todo: string;
  completed: boolean;
}

export default function Week5() {
  const [data, setData] = useState<Todo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await fetch("https://dummyjson.com/todos");

      if (!res.ok) {
        throw new Error("Failed to fetch data");
      }

      const d = await res.json();
      setData(d.todos || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) return <p>Loading todos...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div style={{ padding: "20px" }}>
      {data.map((todo) => (
        <Card key={todo.id} data={todo} />
      ))}
    </div>
  );
}

interface CardProps {
  data: Todo;
}

const Card = ({ data }: CardProps) => {
  return (
    <div
      style={{
        width: "100%",
        background: "#fff",
        color: "#000",
        margin: "10px 0",
        padding: "10px 15px",
        borderRadius: "8px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
      }}
    >
      <span>{data.todo}</span>

      <span
        style={{
          color: data.completed ? "green" : "orange",
          fontWeight: "bold",
        }}
      >
        {data.completed ? "Done" : "Pending"}
      </span>
    </div>
  );
};
