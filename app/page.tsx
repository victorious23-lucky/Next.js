
import Link from "next/link";

export default function UsersPage() {
  return (
    <main>
      <h1>Users Page</h1>

      <p>Manage your users here.</p>

      <Link href="/users/new">
        Create New User
      </Link>
    </main>
  );
}
