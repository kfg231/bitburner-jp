import React, { memo } from "react";
import Badge from "@mui/material/Badge";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";

import type { Page } from "../../ui/Router";
import { t, useLanguage } from "../../i18n";

export interface ICreateProps {
  key_: Page;
  icon: React.ReactElement["type"];
  count?: number;
  active?: boolean;
  alternateKeys?: Page[];
}

export interface SidebarItemProps extends ICreateProps {
  clickFn: () => void;
  flash: boolean;
  classes: Record<"listitem" | "active", string>;
  sidebarOpen: boolean;
}

export const SidebarItem = memo(function SidebarItem(props: SidebarItemProps): React.ReactElement {
  useLanguage(); // This component is memoized, so it has to subscribe to language changes itself.
  const color = props.flash ? "error" : props.active ? "primary" : "secondary";
  return (
    <ListItem
      classes={{ root: props.classes.listitem }}
      key={props.key_}
      className={props.active ? props.classes.active : ""}
      disablePadding
    >
      <ListItemButton onClick={props.clickFn}>
        <ListItemIcon>
          <Badge badgeContent={(props.count ?? 0) > 0 ? props.count : undefined} color="error">
            <Tooltip title={!props.sidebarOpen ? t(props.key_) : ""}>
              <props.icon color={color} />
            </Tooltip>
          </Badge>
        </ListItemIcon>
        <ListItemText>
          <Typography color={color}>{t(props.key_)}</Typography>
        </ListItemText>
      </ListItemButton>
    </ListItem>
  );
});
