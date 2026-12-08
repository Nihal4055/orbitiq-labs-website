/** Anything on the site can open Arjun's desk, optionally with a first message. */
export const openArjun = (prompt?: string) =>
  window.dispatchEvent(new CustomEvent("arjun:open", { detail: { prompt } }));
