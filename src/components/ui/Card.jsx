import React from "react";

export default function Card({ children, className = "", hover = false }) {
  return (
    <div
      className={`bg-surface border border-line rounded-xl2 shadow-card ${
        hover ? "transition-transform duration-200 hover:-translate-y-1 hover:shadow-pop" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
