import { mount } from "svelte";
import AppShell from "./AppShell.svelte";

/**
 * Boots the SPA shell (client-rendered — the static hero is intentionally
 * replaced once the user interacts, so below-the-fold sections stay out of
 * the critical path).
 */
export function mountApp(rootElement: HTMLElement) {
  mount(AppShell, { target: rootElement });
}
