"use client";

import { useState } from "react";
import { IconButton, Tooltip } from "@mui/material";
import { Share as ShareIcon } from "@mui/icons-material";
import ShareModal from "./ShareModal";

export interface ShareButtonProps {
  shareUrl: string;
  shareTitle: string;
  size?: "small" | "medium" | "large";
}

const SIZE_MAP = {
  small: "small",
  medium: "medium",
  large: "large",
} as const;

export default function ShareButton({
  shareUrl,
  shareTitle,
  size = "medium",
}: ShareButtonProps) {
  const [modalOpen, setModalOpen] = useState(false);

  const handleOpenModal = () => {
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
  };

  const iconButtonSize = SIZE_MAP[size];

  return (
    <>
      <Tooltip title="Compartir">
        <IconButton
          size={iconButtonSize}
          onClick={handleOpenModal}
          aria-label="Compartir"
          color="primary"
        >
          <ShareIcon fontSize={size === "small" ? "small" : "medium"} />
        </IconButton>
      </Tooltip>
      <ShareModal
        open={modalOpen}
        onClose={handleCloseModal}
        shareUrl={shareUrl}
        shareTitle={shareTitle}
      />
    </>
  );
}