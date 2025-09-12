import React from "react";

export function Footer() {
  return (
    <footer className="bg-white border-t px-6 py-4 mt-8">
      <div className="flex items-center justify-between text-sm text-gray-600">
        <div className="flex items-center gap-4">
          <span>About</span>
          <span>Help</span>
          <span>Contact</span>
          <span>Privacy Policy</span>
          <span>Terms</span>
        </div>
        <p>NAL India – Verified. Trusted. Transparent Real Estate.</p>
      </div>
    </footer>
  );
}