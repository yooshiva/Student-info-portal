import Link from "next/link";

export default function Students() {
  return (
    <div>
      <h1>Students Page</h1>

      <hr />

      <nav>
        <Link href="/">Home</Link> |{" "}
        <Link href="/about">About</Link> |{" "}
        <Link href="/students">Students</Link> |{" "}
        <Link href="/contact">Contact</Link>
      </nav>

      <hr />

      <h3>Students</h3>

      <ol>
        <li>Juan Dela Cruz</li>
        <li>Maria Santos</li>
        <li>Pedro Reyes</li>
      </ol>

      <button>View Student Profile</button>
    </div>
  );
}