
"use client";

import { useEffect, useState } from "react";

interface WishlistButtonProps {
  slug: string;
}

export default function WishlistButton({ slug }: WishlistButtonProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);

  useEffect(() => {
    const savedWishlist = JSON.parse(
      localStorage.getItem("wishlist") || "[]"
    );

    setIsWishlisted(savedWishlist.includes(slug));
  }, [slug]);

  const toggleWishlist = () => {
    const savedWishlist: string[] = JSON.parse(
      localStorage.getItem("wishlist") || "[]"
    );

    let updatedWishlist: string[];

    if (savedWishlist.includes(slug)) {
      updatedWishlist = savedWishlist.filter((item) => item !== slug);
    } else {
      updatedWishlist = [...savedWishlist, slug];
    }

    localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));
    setIsWishlisted(!isWishlisted);
  };

  return (
    <button
      onClick={toggleWishlist}
      className="mt-4 rounded-lg border px-4 py-2 text-xl"
      aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
    >
      {isWishlisted ? "❤️ Added to Wishlist" : "♡ Add to Wishlist"}
    </button>
  );
}
