export async function enableNotifications() {
  if (typeof window === "undefined" || !("Notification" in window)) {
    return false;
  }
  if (Notification.permission === "granted") return true;
  if (Notification.permission === "denied") return false;
  const result = await Notification.requestPermission();
  return result === "granted";
}

export async function notify(title: string, body: string, tag?: string) {
  if (typeof window === "undefined" || Notification.permission !== "granted") {
    return;
  }
  const options: NotificationOptions = {
    body,
    tag: tag ?? "calltecnics",
    icon: "/icon-192",
    badge: "/icon-192",
    lang: "es-AR",
  };
  try {
    const reg = await navigator.serviceWorker?.ready;
    if (reg) {
      await reg.showNotification(title, options);
      return;
    }
  } catch {
    /* fall through */
  }
  new Notification(title, options);
}

export function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

export function isReminderHour(hour: number, minute: number) {
  const now = new Date();
  const t = now.getHours() * 60 + now.getMinutes();
  const target = hour * 60 + minute;
  return t >= target && t < target + 90;
}
