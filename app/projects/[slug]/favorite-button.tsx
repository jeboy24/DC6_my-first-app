"use client";

import { useState } from "react";

export default function FavoriteButton() {
  const [isFavorited, setIsFavorited] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setIsFavorited(!isFavorited)}
      className="mb-8 rounded-lg bg-blue-700 px-4 py-2 font-semibold text-white hover:bg-blue-800"
    >
      {isFavorited ? "Favorited" : "Add to favorites"}
    </button>
  );
}
