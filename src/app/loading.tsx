"use client";

import { useEffect, useState } from "react";
import { PixelLoadingView } from "@/components/PixelLoader";

export default function Loading() {
  const [progress, setProgress] = useState(20);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 94 ? 24 : prev + 10));
    }, 160);
    return () => clearInterval(interval);
  }, []);

  return (
    <PixelLoadingView
      progress={progress}
      message="LOADING NEXT STAGE..."
    />
  );
}
