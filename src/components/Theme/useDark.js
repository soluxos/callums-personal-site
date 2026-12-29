"use client";

import { useSyncExternalStore } from "react";
import { isDark, onTheme } from "./theme";

/** For what can't be done in CSS. It's light until the page has started up, so CSS comes first. */
export const useDark = () => useSyncExternalStore(onTheme, isDark, () => false);
