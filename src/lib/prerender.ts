import { createContext } from "react";

/**
 * True only while rendering the static prerendered home shell on the server.
 * Lets heavy below-the-fold sections be omitted from the initial HTML; they are
 * rendered by React as soon as the app boots on user interaction.
 */
export const PrerenderContext = createContext(false);
