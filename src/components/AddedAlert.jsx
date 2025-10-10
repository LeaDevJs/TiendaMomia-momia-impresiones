import React, { useEffect } from "react";

export default function AddedAlert({ message, onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => onClose(), 2000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="added-alert">
      ✅ {message}
    </div>
  );
}
