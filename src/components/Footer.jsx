export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400 text-center py-10 mt-20 border-t border-yellow-600">
      <p className="text-sm tracking-wider">
        © {new Date().getFullYear()} <span className="text-yellow-500 font-semibold">Hill Resort</span>. All rights reserved.
      </p>
    </footer>
  );
}
