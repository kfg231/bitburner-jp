import { AlertEvents } from "./AlertManager";

import React from "react";
import { Typography } from "@mui/material";
import { t } from "../../i18n";

export function dialogBoxCreate(
  txt: string | React.JSX.Element,
  { html, canBeDismissedEasily } = { html: false, canBeDismissedEasily: true },
): void {
  AlertEvents.emit(
    typeof txt !== "string" ? (
      txt
    ) : html ? (
      <div dangerouslySetInnerHTML={{ __html: t(txt) }}></div>
    ) : (
      <Typography component="span" style={{ whiteSpace: "pre-wrap" }}>
        {t(txt)}
      </Typography>
    ),
    canBeDismissedEasily,
  );
}
