// components/Loader.tsx
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

interface LoaderProps {
  duration?: number; // Optional duration in milliseconds
  message?: string; // Optional loading message
}

const Loader = ({ duration = 2000, message = "Loading Please wait..." }: LoaderProps) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (duration) {
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [duration]);

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white/80">
      <Image
        src="/assets/loader1.gif"
        alt="Loading..."
        width={100}
        height={100}
        unoptimized
      />
      <p className="mt-4 font-bold text-xl">{message}</p>
    </div>
  );
};

export default Loader;