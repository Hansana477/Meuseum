"use client";

import React from "react";
import { Heart, Feather, Calendar, Tag } from "lucide-react";

interface DedicationFormProps {
  recipientName: string;
  museumTitle: string;
  dedicationMessage: string;
  signature: string;
  date: string;
  onChange: (field: string, value: string) => void;
}

export function DedicationForm({
  recipientName,
  museumTitle,
  dedicationMessage,
  signature,
  date,
  onChange,
}: DedicationFormProps) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-serif text-white tracking-wide">
          Exhibition Dedication
        </h3>
        <p className="text-xs text-neutral-400 font-light">
          This message will be engraved on the entrance dedication plaque and featured in the museum foyer.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Recipient Name */}
        <div>
          <label className="block text-xs font-mono text-neutral-300 mb-1.5 flex items-center space-x-1.5">
            <Heart className="w-3.5 h-3.5 text-[#c5a880]" />
            <span>Recipient Name *</span>
          </label>
          <input
            type="text"
            required
            value={recipientName}
            onChange={(e) => onChange("recipientName", e.target.value)}
            placeholder="e.g. Emma"
            className="w-full px-4 py-2.5 bg-black/40 border border-white/10 rounded-xl text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880] transition-colors"
          />
        </div>

        {/* Museum Title */}
        <div>
          <label className="block text-xs font-mono text-neutral-300 mb-1.5 flex items-center space-x-1.5">
            <Tag className="w-3.5 h-3.5 text-[#c5a880]" />
            <span>Museum Title *</span>
          </label>
          <input
            type="text"
            required
            value={museumTitle}
            onChange={(e) => onChange("museumTitle", e.target.value)}
            placeholder="e.g. A Museum of Memories"
            className="w-full px-4 py-2.5 bg-black/40 border border-white/10 rounded-xl text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880] transition-colors"
          />
        </div>
      </div>

      {/* Dedication Message */}
      <div>
        <label className="block text-xs font-mono text-neutral-300 mb-1.5 flex items-center justify-between">
          <span className="flex items-center space-x-1.5">
            <Feather className="w-3.5 h-3.5 text-[#c5a880]" />
            <span>Personal Dedication Message *</span>
          </span>
          <span className="text-[11px] text-neutral-500 font-mono">
            {dedicationMessage.length} / 500
          </span>
        </label>
        <textarea
          rows={4}
          required
          maxLength={500}
          value={dedicationMessage}
          onChange={(e) => onChange("dedicationMessage", e.target.value)}
          placeholder="Every photograph tells a story, and every story reminds me of something special..."
          className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880] transition-colors leading-relaxed"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Signature */}
        <div>
          <label className="block text-xs font-mono text-neutral-300 mb-1.5 flex items-center space-x-1.5">
            <Feather className="w-3.5 h-3.5 text-[#c5a880]" />
            <span>Closing Signature *</span>
          </label>
          <input
            type="text"
            required
            value={signature}
            onChange={(e) => onChange("signature", e.target.value)}
            placeholder="e.g. With love, Forever & Always"
            className="w-full px-4 py-2.5 bg-black/40 border border-white/10 rounded-xl text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880] transition-colors"
          />
        </div>

        {/* Date */}
        <div>
          <label className="block text-xs font-mono text-neutral-300 mb-1.5 flex items-center space-x-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#c5a880]" />
            <span>Date or Season</span>
          </label>
          <input
            type="text"
            value={date}
            onChange={(e) => onChange("date", e.target.value)}
            placeholder="e.g. November 2024"
            className="w-full px-4 py-2.5 bg-black/40 border border-white/10 rounded-xl text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880] transition-colors"
          />
        </div>
      </div>
    </div>
  );
}

