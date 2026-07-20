import Link from "next/link";

export default function About() {
  return (
    <div>
      <h1>About Page</h1>

      <hr />

      <nav>
        <Link href="/">Home</Link> |{" "}
        <Link href="/about">About</Link> |{" "}
        <Link href="/students">Students</Link> |{" "}
        <Link href="/contact">Contact</Link>
      </nav>

      <hr />

      <h3>About This Portal</h3>

      <p>
        This Student Information Portal demonstrates File-Based Routing in
        Next.js.
      </p>
    </div>
  );
}