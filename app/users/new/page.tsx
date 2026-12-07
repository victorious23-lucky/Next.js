
interface User {
  id: number;
  name: string;
  username: string;
  email: string;
}

export default async function UsersPage() {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/users",
    {
      next: { revalidate: 10 },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  const users: User[] = await response.json();

  return (
    <main>
      <h1>Users Page</h1>

      <p>List of registered users</p>

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <h3>{user.name}</h3>
            <p>{user.email}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
