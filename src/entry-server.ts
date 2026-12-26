import { render as renderSvelte } from "svelte/server";
import App from "./App.svelte";

export function render(): string {
  const { body } = renderSvelte(App, { props: { prerender: true } });
  return body;
}
