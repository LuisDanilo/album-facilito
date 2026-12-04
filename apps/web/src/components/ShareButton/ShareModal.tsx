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
      setTimeout(() => setCopied(false), 3000);
    } catch {
      // Fallback for older browsers or non-secure contexts
      try {
        const textArea = document.createElement("textarea");
        textArea.value = shareUrl;
        textArea.style.position = "fixed";
        textArea.style.left = "-9999px";
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);
        setCopied(true);
        setTimeout(() => setCopied(false), 3000);
      } catch {
        // Silently fail if fallback also fails
      }
    }
  };

  const handleSocialShare = (platform: keyof typeof SHARE_URLS) => {
    const url = SHARE_URLS[platform](shareUrl, shareTitle);
    window.open(url, "_blank", "noopener,noreferrer");
    onClose();
  };

  const handleClose = () => {
    onClose();
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      handleClose();
    }
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={handleClose}
        onKeyDown={handleKeyDown}
        maxWidth="sm"
        fullWidth
        aria-labelledby="share-modal-title"
        aria-describedby="share-modal-description"
      >
        <DialogTitle id="share-modal-title" sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Typography variant="h6">Compartir</Typography>
          <IconButton
            onClick={handleClose}
            aria-label="Cerrar"
            size="small"
            sx={{ p: 0 }}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </DialogTitle>
        <DialogContent id="share-modal-description" dividers>
          <Typography variant="body2" color="text.secondary" paragraph sx={{ mb: 2 }}>
            Comparte &quot;{shareTitle}&quot; con tus amigos
          </Typography>
          <List disablePadding dense>
            <ListItem disablePadding>
              <ListItemButton
                onClick={() => handleSocialShare("facebook")}
                sx={{ width: "100%", justifyContent: "flex-start", py: 1.5 }}
              >
                <ListItemIcon sx={{ minWidth: 40, color: "#1877F2" }}>
                  <FacebookIcon fontSize="large" />
                </ListItemIcon>
                <ListItemText primary="Facebook" />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
              <ListItemButton
                onClick={() => handleSocialShare("x")}
                sx={{ width: "100%", justifyContent: "flex-start", py: 1.5 }}
              >
                <ListItemIcon sx={{ minWidth: 40, color: "#000000" }}>
                  <XIcon fontSize="large" />
                </ListItemIcon>
                <ListItemText primary="X" />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
              <ListItemButton
                onClick={() => handleSocialShare("whatsapp")}
                sx={{ width: "100%", justifyContent: "flex-start", py: 1.5 }}
              >
                <ListItemIcon sx={{ minWidth: 40, color: "#25D366" }}>
                  <WhatsAppIcon fontSize="large" />
                </ListItemIcon>
                <ListItemText primary="WhatsApp" />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
              <ListItemButton
                onClick={handleCopyLink}
                sx={{ width: "100%", justifyContent: "flex-start", py: 1.5 }}
              >
                <ListItemIcon sx={{ minWidth: 40 }}>
                  {copied ? <CheckIcon fontSize="large" color="success" /> : <CopyIcon fontSize="large" />}
                </ListItemIcon>
                <ListItemText primary={copied ? "¡Copiado!" : "Copiar enlace"} />
              </ListItemButton>
            </ListItem>
          </List>
        </DialogContent>
        <DialogActions sx={{ px: 2, pb: 1 }}>
          <Button onClick={handleClose} variant="outlined">
            Cancelar
          </Button>
        </DialogActions>
      </Dialog>
      <Snackbar
        open={copied}
        autoHideDuration={3000}
        onClose={() => setCopied(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity="success" variant="filled" sx={{ width: "100%" }}>
          Enlace copiado al portapapeles
        </Alert>
      </Snackbar>
    </>
  );
}