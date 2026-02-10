export default function Footer() {
  return (
    <footer className="bg-black text-gray-400 py-6 text-center">
      <p className="text-sm">
        © {new Date().getFullYear()} AI Solutions. All rights reserved.
      </p>
    </footer>
  );
}
