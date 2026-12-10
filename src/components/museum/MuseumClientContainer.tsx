"use client";

import React, { useEffect, useState } from "react";
import { MuseumRecord, getMuseumById } from "@/lib/supabase/service";
import { DynamicMuseumViewer } from "./DynamicMuseumViewer";
import { InvalidMuseum } from "@/components/ui/InvalidMuseum";

interface MuseumClientContainerProps {
  initialMuseum?: MuseumRecord | null;
  museumId: string;
}

export function MuseumClientContainer({
  initialMuseum,
  museumId,
}: MuseumClientContainerProps) {
  const [museum, setMuseum] = useState<MuseumRecord | null>(
    initialMuseum || null
  );
  const [isLoading, setIsLoading] = useState(!initialMuseum);

  useEffect(() => {
    if (initialMuseum) {
      setMuseum(initialMuseum);
      setIsLoading(false);
      return;
    }

    // Retrieve from Supabase
    getMuseumById(museumId)
      .then((record) => {
        setMuseum(record);
      })
      .catch((err) => {
        console.error("Error fetching museum from Supabase:", err);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [initialMuseum, museumId]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0d0f12] flex flex-col items-center justify-center space-y-4">
        <div className="w-10 h-10 border-2 border-[#c5a880] border-t-transparent rounded-full animate-spin" />
        <span className="text-xs font-mono tracking-widest text-[#c5a880] uppercase animate-pulse">
          Opening Exhibition from Supabase...
        </span>
      </div>
    );
  }

  if (!museum) {
    return <InvalidMuseum id={museumId} />;
  }

  return <DynamicMuseumViewer museum={museum} />;
}
