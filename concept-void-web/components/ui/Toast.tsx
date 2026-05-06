export function Toast({ message }: { message: string }) {
  if (!message) return null;

  return (
    <div className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-card bg-ink px-4 py-3 text-sm text-white shadow-lg">
      {message}
    </div>
  );
}

