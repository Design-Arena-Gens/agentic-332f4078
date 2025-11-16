"use client";

import { useState } from "react";

interface PromptCardProps {
  title: string;
  scenario: string;
  prompt: string;
  keywords: string[];
}

export function PromptCard({ title, scenario, prompt, keywords }: PromptCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy prompt", error);
    }
  };

  return (
    <article className="prompt-card">
      <header className="prompt-card__header">
        <h2>{title}</h2>
        <button type="button" onClick={handleCopy} aria-label={`Copy prompt: ${title}`}>
          {copied ? "Copied" : "Copy"}
        </button>
      </header>
      <p className="prompt-card__scenario">{scenario}</p>
      <pre className="prompt-card__prompt">{prompt}</pre>
      <footer className="prompt-card__footer">
        {keywords.map((kw) => (
          <span key={kw} className="prompt-card__keyword">
            {kw}
          </span>
        ))}
      </footer>
    </article>
  );
}
