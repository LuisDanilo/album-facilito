import { SvgIcon, SvgIconProps } from "@mui/material";
import { ReactNode } from "react";

interface XIconProps extends SvgIconProps {
  children?: ReactNode;
}

export default function XIcon(props: XIconProps) {
  return (
    <SvgIcon viewBox="0 0 24 24" {...props}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 1.75h-6.303l5.62 7.097-1.584 2.094-4.035-5.003z" />
    </SvgIcon>
  );
}