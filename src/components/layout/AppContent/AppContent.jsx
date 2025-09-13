import React from "react";
import { useProgress } from "@/context/progressContext";
import "./AppContent.css";

export default function AppContent() {
  const { assets, toggleStatus } = useProgress();

  return (
    <div className="grid-container">
      {assets.map((item, index) => {
        const isLastOdd =
          index === assets.length - 1 && assets.length % 2 !== 0;

        return (
          <div
            key={index}
            className={`grid-item ${isLastOdd ? "full-width" : ""} ${
              item.status ? "active" : ""
            }`}
            onClick={() => toggleStatus(index)}
          >
            <h3>{item.name}</h3>
            <p>{item.description}</p>
          </div>
        );
      })}
    </div>
  );
}
