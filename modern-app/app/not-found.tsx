import Link from "next/link";
export default function NotFound() {
  return (
    <div className="error-page">
      <h1>?File not found error</h1>
      <p>This program could not be found.</p>
      <Link href="/">Return home &gt;</Link>
    </div>
  );
}
