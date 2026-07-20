import Link from "next/link";

export default function Contact() {
  return (
    <div>
      <h1>Contact Page</h1>

      <hr />

      <nav>
        <Link href="/">Home</Link> |{" "}
        <Link href="/about">About</Link> |{" "}
        <Link href="/students">Students</Link> |{" "}
        <Link href="/contact">Contact</Link>
      </nav>

      <hr />

      <h3>Contact Information</h3>

      <p>Email: admin@studentportal.com</p>
      <p>Phone: 0912-345-6789</p>
      <p>Address: CCDI Sorsogon Campus</p>
    </div>
  );
}