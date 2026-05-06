"use client";

import { useState } from "react";

export function useToast() {
  const [message, setMessage] = useState("");

  function showToast(nextMessage: string) {
    setMessage(nextMessage);
    window.setTimeout(() => setMessage(""), 1600);
  }

  return { message, showToast };
}

