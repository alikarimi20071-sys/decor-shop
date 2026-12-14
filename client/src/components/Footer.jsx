import React from 'react';

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 py-8 text-center text-sm text-stone-500">
      &copy; {new Date().getFullYear()} Clay &amp; Cloud. Handmade with care.
    </footer>
  );
}
