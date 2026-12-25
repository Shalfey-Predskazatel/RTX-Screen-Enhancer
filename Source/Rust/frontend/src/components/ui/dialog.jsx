import { tr } from "../../lib/i18n.js";
import React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { Button } from "./button";

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;

export function DialogContent({ title, description, children, mode = "settings" }) {
  const close = mode==="updates" ? tr("Закрыть обновления") : mode==="export" ? tr("Закрыть экспорт") : tr("Закрыть настройки");
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="pv-dialog-scrim" />
      <DialogPrimitive.Content className="pv-dialog" data-mode={mode} data-glass>
        <div className="pv-dialog-head">
          <div><DialogPrimitive.Title>{title}</DialogPrimitive.Title><DialogPrimitive.Description>{description}</DialogPrimitive.Description></div>
          <DialogPrimitive.Close asChild><Button data-action-motion={`close-${mode}`} size="icon" variant="ghost" aria-label={close} data-tooltip={mode==="updates" ? undefined : close}><X size={18} /></Button></DialogPrimitive.Close>
        </div>
        {children}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}
