import { Chip, useTheme } from "@mui/material";

// The site's one pill style: technology tags, timeline dates and similar labels.
// Colours come from theme.palette.tag so both themes stay consistent.
export default function Tag({ label, size = "small", sx }) {
  const theme = useTheme();
  const { tag } = theme.palette;

  return (
    <Chip
      label={label}
      size={size}
      sx={{
        bgcolor: tag.bg,
        color: tag.text,
        border: `1px solid ${tag.border}`,
        fontWeight: 600,
        fontSize: size === "small" ? "0.72rem" : "0.85rem",
        ...sx,
      }}
    />
  );
}
