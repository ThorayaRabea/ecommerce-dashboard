"use client";

import { Provider } from "react-redux";
import { store } from "./lib/store";
import EmotionRegistry from "./EmotionRegistry";
import { ThemeModeProvider } from "./lib/ThemeContext";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <EmotionRegistry>
      <Provider store={store}>
        <ThemeModeProvider>{children}</ThemeModeProvider>
      </Provider>
    </EmotionRegistry>
  );
}
