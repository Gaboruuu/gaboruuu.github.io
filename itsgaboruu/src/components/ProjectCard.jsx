import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Box,
  useTheme,
} from "@mui/material";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { localizeProject } from "../data/projectsData";
import Tag from "./Tag";

export default function ProjectCard({ project: rawProject, variant = "default", sx }) {
  const theme = useTheme();
  const { i18n } = useTranslation();
  const project = localizeProject(rawProject, i18n.language);

  // Define variant styles
  const variantStyles = {
    default: {
      background: theme.palette.background.paper,
      "&:hover": {
        transform: "translateY(-8px)",
        transition: "all 0.3s ease",
        boxShadow: `0 8px 32px 0 ${theme.palette.primary.main}40`,
      },
    },
    featured: {
      background: theme.palette.background.paper,
      border: `1px solid ${theme.palette.divider}`,
    },
  };

  return (
    <Card
      component={Link}
      to={project.link}
      sx={{
        textDecoration: "none",
        // Base styles (common to all variants)
        backdropFilter: "blur(10px)",
        maxWidth: 400,
        width: "100%",
        // Stretch to the tallest card in the row so all cards match
        height: "100%",
        borderRadius: 3,
        boxShadow: theme.custom.shadows.card,
        display: "flex",
        flexDirection: "column",
        cursor: "pointer",
        p: variant === "featured" ? 1 : 0,

        // Variant-specific styles
        ...variantStyles[variant],
        // Custom overrides
        ...sx,
        "&:active": {
          transform: "translateY(-8px) scale(0.95)",
        },
      }}
    >
      <Box
        sx={{
          // Fixed image height keeps every title on the same line,
          // even when one card's tags wrap onto a second row
          height: variant === "featured" ? 210 : 190,
          flexShrink: 0,
          overflow: "hidden",
          p: 0,
          borderRadius: variant === "featured" ? 3 : 0,
        }}
      >
        <CardMedia
          component="img"
          image={project.thumbnail}
          alt={`${project.title} thumbnail`}
          sx={{
            height: "100%",
            width: "100%",
            objectFit: "cover",
            transition: "transform 0.3s ease",
            "&:hover": {
              transform: "scale(1.1)",
            },
          }}
        />
      </Box>
      <CardContent
        sx={{
          flexGrow: variant === "featured" ? 0 : 1,
          textAlign: variant === "featured" ? "center" : "left",
          p: variant === "featured" ? 0 : 2,
          pb: variant === "featured" ? 1 : 2,
        }}
      >
        <Typography
          variant="h6"
          sx={{
            color: theme.palette.text.primary,
            mb: variant === "featured" ? 1 : 0,
          }}
        >
          {project.title}
        </Typography>
        {variant !== "featured" && (
          <Typography
            variant="body2"
            sx={{ color: theme.palette.text.secondary }}
          >
            {project.descriptionShort}
          </Typography>
        )}
      </CardContent>
      <CardActions
        sx={{
          padding: 0,
          pt: 0,
          pb: 2,
          px: 2,
          justifyContent: variant === "featured" ? "center" : "flex-start",
        }}
      >
        <Box
          sx={{
            display: "flex",
            gap: 0.5,
            flexWrap: "wrap",
            justifyContent: variant === "featured" ? "center" : "flex-start",
          }}
        >
          {project.technologies.map((tech) => (
            <Tag key={tech} label={tech} />
          ))}
        </Box>
      </CardActions>
    </Card>
  );
}
