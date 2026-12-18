// hooks/useLoader.ts
"use client";

import { useState } from "react";

export const useLoader = (initialState = false) => {
  const [isLoading, setIsLoading] = useState(initialState);

  const showLoader = (duration?: number) => {
    setIsLoading(true);
    if (duration) {
      setTimeout(() => setIsLoading(false), duration);
    }
  };

  const hideLoader = () => setIsLoading(false);

  return { isLoading, showLoader, hideLoader };
};