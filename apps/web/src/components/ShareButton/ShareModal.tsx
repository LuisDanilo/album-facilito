"use client";

import { useState, useEffect, useRef } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  IconButton,
  Snackbar,
  Alert,
  Typography,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import {
  Close as CloseIcon,
  Facebook as FacebookIcon,
  ContentCopy as CopyIcon,
  Check as CheckIcon,
} from "@mui/icons-material";
import XIcon from "./icons/XIcon";
import WhatsAppIcon from "./icons/WhatsAppIcon";

interface ShareModalProps {
  open: boolean;
  onClose: () => void;
  shareUrl: string;
  shareTitle: string;
}

const SHARE_URLS = {
  facebook: (url: string, title: string) =>
    `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(title)}`,
  x: (url: string, title: string) =>
    `https://x.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
  whatsapp: (url: string, title: string) =>
    `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`,
} as const;

export default function ShareModal({
  open,
  onClose,
  shareUrl,
  shareTitle,
}: ShareModalProps) {
  const [copied, setCopied] = useState(false);
  const focusRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open && focusRef.current) {
      focusRef.current.focus();
    }
  }, [open]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
    } catch (err) {
      // Fallback for IE
      const textarea = document.createElement("textarea");
      textarea.value = shareUrl;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      textarea.style.left = "-100%";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
    }
  };

  const handleClose = () => {
    setCopied(false);
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>Compartir álbum</DialogTitle>
      <DialogContent>
        <Typography variant="body1">{shareTitle}</Typography>
        <div style={{ display: "flex", gap: 2, my: 4 }}>
          <Button
            variant="outlined"
            onClick={() => {
              window.open(SHARE_URLS.facebook(shareUrl, shareTitle), "_blank");
            }}
          >
            Facebook
          </Button>
          <Button
            variant="outlined"
            onClick={() => {
              window.open(SHARE_URLS.x(shareUrl, shareTitle), "_blank");
            }}
          >
            X
          </Button>
          <Button
            variant="outlined"
            onClick={() => {
              window.open(SHARE_URLS.whatsapp(shareUrl, shareTitle), "_blank");
            }}
          >
            WhatsApp
          </Button>
        </div>
        {copied ? (
          <Alert severity="info">Enlace copiado al portapapeles</Alert>
        ) : (
          <></>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Cerrar</Button>
        <Button onClick={handleCopyLink} disabled={copied}>
          Copiar enlace
        </Button>
      </DialogActions>
    </Dialog>
  );
}