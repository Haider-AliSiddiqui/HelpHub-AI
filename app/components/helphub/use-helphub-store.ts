"use client";

import { useMemo, useState } from "react";
import {
  DemoState,
  MessageItem,
  NotificationItem,
  RequestItem,
  User,
  loadStoredState,
  makeId,
  persistState,
} from "@/app/utils/helphub-data";

export function useHelphubStore() {
  const [state, setState] = useState<DemoState>(() => loadStoredState());
  const [toasts, setToasts] = useState<{ id: string; message: string }[]>([]);

  const currentUser = useMemo(
    () =>
      state.users.find((user) => user.id === state.currentUserId) ?? state.users[0] ?? null,
    [state.currentUserId, state.users],
  );

  const showToast = (message: string) => {
    const id = makeId("toast");
    setToasts((current) => [...current, { id, message }]);
    window.setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id));
    }, 2800);
  };

  const commitState = (updater: (current: DemoState) => DemoState) => {
    setState((current) => {
      const next = updater(current);
      persistState(next);
      return next;
    });
  };

  const updateUsers = (users: User[]) => commitState((current) => ({ ...current, users }));
  const updateRequests = (requests: RequestItem[]) =>
    commitState((current) => ({ ...current, requests }));
  const updateNotifications = (notifications: NotificationItem[]) =>
    commitState((current) => ({ ...current, notifications }));
  const updateMessages = (messages: MessageItem[]) =>
    commitState((current) => ({ ...current, messages }));

  return {
    ...state,
    currentUser,
    isReady: true,
    toasts,
    showToast,
    setCurrentUserId: (currentUserId: string) =>
      commitState((current) => ({ ...current, currentUserId })),
    updateUsers,
    updateRequests,
    updateNotifications,
    updateMessages,
  };
}
