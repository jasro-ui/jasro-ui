import { useEffect, useState } from "react";

/** Копирует текст в буфер обмена; `copied` держится 2 секунды для иконки-галочки. */
export function useCopy() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch (error) {
      console.error("Failed to copy", error);
    }
  }

  return { copied, copy };
}
