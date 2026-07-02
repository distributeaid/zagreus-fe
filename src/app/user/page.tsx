"use client";
import { type FormEvent, useState } from "react";

async function getCategoryNames() {
  const res = await fetch("/api/categories/fetch", {
    method: "GET",
  });

  const json = await res.json();
  const categories = json.data;
  return categories.map((category) => category.category);
}

export default function User() {
  const [categoryNames, setCategoryNames] = useState([]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setCategoryNames(await getCategoryNames());
  };

  return (
    <div>
      <h2>User page</h2>
      <p>
        For now I'm going to display categories because they don't need auth.
      </p>

      <form onSubmit={handleSubmit}>
        <button type="submit">Fetch categories</button>
      </form>

      <div>
        {categoryNames.length > 0 ? (
          <div>
            <p>{categoryNames.length} items:</p>
            <ul>
              {categoryNames.map((category) => (
                <li>{category}</li>
              ))}
            </ul>
          </div>
        ) : (
          <p>Click above to load!</p>
        )}
      </div>
    </div>
  );
}
