"use client";

export type ToastVariant = "neutral" | "info" | "success" | "warning" | "error";
export type ToastOptions = { description?: string; variant?: ToastVariant; duration?: number };
export type ToastNotification = ToastOptions & { id: number; message: string };

const empty: readonly ToastNotification[] = [];
let notifications = empty;
let nextId = 0;
const listeners = new Set<() => void>();
const publish = (next: readonly ToastNotification[]) => { notifications = next; listeners.forEach((listener) => listener()); };
const show = (message: string, options: ToastOptions = {}) => { const id = ++nextId; publish([{ ...options, id, message }, ...notifications].slice(0, 3)); return id; };

export const toast = Object.assign(show, {
  neutral: (message: string, options?: ToastOptions) => show(message, { ...options, variant: "neutral" }),
  info: (message: string, options?: ToastOptions) => show(message, { ...options, variant: "info" }),
  success: (message: string, options?: ToastOptions) => show(message, { ...options, variant: "success" }),
  warning: (message: string, options?: ToastOptions) => show(message, { ...options, variant: "warning" }),
  error: (message: string, options?: ToastOptions) => show(message, { ...options, variant: "error" }),
  dismiss: (id?: number) => publish(id === undefined ? empty : notifications.filter((item) => item.id !== id)),
});

export const toastStore = {
  subscribe(listener: () => void) { listeners.add(listener); return () => listeners.delete(listener); },
  getSnapshot: () => notifications,
  getServerSnapshot: () => empty,
};
