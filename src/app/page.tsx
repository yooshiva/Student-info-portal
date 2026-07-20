import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>Student Information Portal</h1>

      <hr />

      <nav>
        <Link href="/">Home</Link> |{" "}
        <Link href="/about">About</Link> |{" "}
        <Link href="/students">Students</Link> |{" "}
        <Link href="/contact">Contact</Link>
      </nav>

      <hr />

      <h3>Welcome</h3>

      <p>
        Welcome to the Student Information Portal.
        This website demonstrates File-Based Routing in Next.js.
      </p>
    </div>
  );
}