import React from "react";
import logo from "../assets/ccogo-suhel.webp";

function CopyRight() {
  return (
    <footer className="bg-white w-full py-3 px-4 sm:px-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-neutral-500">
        <p>
          &copy; {new Date().getFullYear()}{" "}
          <span className="font-semibold text-neutral-800">
            Agarwal &amp; Associates
          </span>
          . All rights reserved.
        </p>
console.log("api")
        <div className="flex items-center gap-2">
          <span>Designed by</span>
          <a
            href="https://www.codecrafter.co.in/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="CodeCrafter"
            className="inline-flex items-center"
          >
            <img
              src={logo}
              alt="CodeCrafter"
              className="h-5 sm:h-6 w-auto object-contain brightness-0 opacity-75 hover:opacity-100 transition-opacity"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default CopyRight;
