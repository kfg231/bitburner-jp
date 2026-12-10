import React from "react";
import Button from "@mui/material/Button";
import { setLanguage, useLanguage } from "../../i18n";
import { ThemeEvents } from "../../Themes/ui/Theme";

/** Always-visible switch between Japanese and English. The label names the language you will switch to. */
export function LanguageToggle(): React.ReactElement {
  const next = useLanguage() === "ja" ? "en" : "ja";
  return (
    <Button
      size="small"
      lang={next}
      aria-label={next === "ja" ? "日本語に切り替える" : "Switch to English"}
      onClick={() => {
        setLanguage(next);
        ThemeEvents.emit(); // Re-render the whole app, including strings translated outside <T>.
      }}
      sx={{ position: "fixed", right: 8, bottom: 8, zIndex: 1500, bgcolor: "background.paper" }}
    >
      {next === "ja" ? "日本語" : "English"}
    </Button>
  );
}
