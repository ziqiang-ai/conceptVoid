"use client";

import { useState } from "react";

export function useAsyncAction<TArgs extends unknown[], TResult>(
  action: (...args: TArgs) => Promise<TResult>,
) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  async function run(...args: TArgs) {
    setLoading(true);
    setError(null);
    try {
      return await action(...args);
    } catch (caught) {
      const nextError = caught instanceof Error ? caught : new Error("Unknown error");
      setError(nextError);
      throw nextError;
    } finally {
      setLoading(false);
    }
  }

  return { run, loading, error };
}

