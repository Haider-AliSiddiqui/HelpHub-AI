"use client";

export function ToastStack({
  toasts,
}: {
  toasts: {
    id: string;
    message: string;
  }[];
}) {
  if (!toasts.length) {
    return null;
  }

  return (
    <div className="toast-wrap">
      {toasts.map((toast) => (
        <div key={toast.id} className="toast">
          {toast.message}
        </div>
      ))}
    </div>
  );
}
