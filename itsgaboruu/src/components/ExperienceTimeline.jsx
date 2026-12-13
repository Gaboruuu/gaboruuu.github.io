import React from "react";
import { Box, Typography, useTheme, useMediaQuery, Chip } from "@mui/material";
import { School, Work, LocationOn } from "@mui/icons-material";
import { useTranslation } from "react-i18next";

const timelineData = [
  {
    type: "work",
    title: "Software Engineer I",
    titleRo: "Inginer Software I",
    subtitle: "Yardi (CommercialCafe)",
    location: "Cluj-Napoca",
    date: "October 2026 – Present",
    dateRo: "Octombrie 2026 – Prezent",
    description: [
      "Promoted to a full-time role after completing my internship",
      "Develop full-stack features for CommercialCafe, a commercial real estate listing platform",
      "Build user interfaces in Angular and back-end services in .NET, working in an Agile team",
    ],
    descriptionRo: [
      "Promovat într-un rol full-time după finalizarea stagiului",
      "Dezvolt funcționalități full-stack pentru CommercialCafe, o platformă de anunțuri imobiliare comerciale",
      "Construiesc interfețe în Angular și servicii back-end în .NET, într-o echipă Agile",
    ],
  },
  {
    type: "work",
    title: "Software Engineering Intern",
    titleRo: "Stagiar Inginerie Software",
    subtitle: "Yardi (PropertyShark)",
    location: "Cluj-Napoca",
    date: "July 2026 – September 2026",
    dateRo: "Iulie 2026 – Septembrie 2026",
    description: [
      "Contributed to the development and maintenance of the PropertyShark real estate platform",
      "Collaborated with the engineering team in an Agile environment",
      "Gained hands-on experience with professional software development workflows and code review processes",
    ],
    descriptionRo: [
      "Am contribuit la dezvoltarea și întreținerea platformei imobiliare PropertyShark",
      "Am colaborat cu echipa de inginerie într-un mediu Agile",
      "Am acumulat experiență practică cu fluxuri profesionale de dezvoltare software și procese de code review",
    ],
  },
  {
    type: "education",
    title: "Bachelor's Degree in Computer Science",
    titleRo: "Licență în Informatică",
    subtitle: "Babeș-Bolyai University (UBB)",
    subtitleDetail: "English Line",
    subtitleDetailRo: "Linia Engleză",
    location: "Cluj-Napoca",
    date: "2024 – 2027 (Expected)",
    dateRo: "2024 – 2027 (Estimat)",
  },
];

// Dot size constants
const DOT_SIZE = 44;

export default function ExperienceTimeline({ isVisible }) {
  const theme = useTheme();
  const isMobile = useMediaQuery("(max-width:900px)");
  const { i18n } = useTranslation();
  const isRo = i18n.language === "ro";

  return (
    <Box
      sx={{
        position: "relative",
        maxWidth: "900px",
        margin: "0 auto",
        mt: 3,
        // Continuous vertical line through the center (or left on mobile)
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          bottom: 0,
          left: isMobile ? `${DOT_SIZE / 2}px` : "50%",
          transform: isMobile ? "none" : "translateX(-50%)",
          width: "2px",
          backgroundColor: `${theme.palette.primary.main}40`,
          zIndex: 0,
        },
      }}
    >
      {timelineData.map((item, index) => {
        const isWork = item.type === "work";
        const Icon = isWork ? Work : School;
        const title = isRo ? item.titleRo : item.title;
        const date = isRo ? item.dateRo : item.date;
        const detail = isRo ? item.subtitleDetailRo : item.subtitleDetail;
        const description = isRo ? item.descriptionRo : item.description;

        // Alternate sides: even = card on right, odd = card on left
        const isLeftCard = !isMobile && index % 2 !== 0;
        const textAlign = isLeftCard ? "right" : "left";

        return (
          <Box
            key={index}
            sx={{
              display: "flex",
              flexDirection: isMobile ? "row" : "row",
              alignItems: "center",
              mb: 4,
              position: "relative",
              transform: isVisible ? "translateY(0)" : "translateY(30px)",
              opacity: isVisible ? 1 : 0,
              transition: `all 0.6s ease ${index * 0.2 + 0.3}s`,
            }}
          >
            {/* LEFT SIDE */}
            {!isMobile && (
              <Box
                sx={{
                  flex: 1,
                  display: "flex",
                  justifyContent: "flex-end",
                  pr: 3,
                }}
              >
                {isLeftCard ? (
                  <TimelineCard
                    theme={theme}
                    title={title}
                    subtitle={item.subtitle}
                    detail={detail}
                    location={item.location}
                    date={date}
                    description={description}
                    textAlign={textAlign}
                    isLeftCard={isLeftCard}
                    isMobile={isMobile}
                  />
                ) : (
                  <Chip
                    label={date}
                    size="small"
                    sx={{
                      bgcolor: `${theme.palette.primary.main}18`,
                      color: theme.palette.primary.main,
                      border: `1px solid ${theme.palette.primary.main}40`,
                      fontWeight: 600,
                      fontSize: "0.78rem",
                    }}
                  />
                )}
              </Box>
            )}

            {/* CENTER DOT */}
            <Box
              sx={{
                width: DOT_SIZE,
                height: DOT_SIZE,
                minWidth: DOT_SIZE,
                borderRadius: "50%",
                bgcolor: theme.palette.primary.main,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: `0 0 12px ${theme.palette.primary.main}60`,
                zIndex: 1,
                transition: "all 0.3s ease",
                cursor: "pointer",
                "&:hover": {
                  boxShadow: `0 0 20px ${theme.palette.primary.main}`,
                  transform: "scale(1.15)",
                },
              }}
            >
              <Icon sx={{ fontSize: 20, color: theme.palette.primary.contrastText }} />
            </Box>

            {/* RIGHT SIDE */}
            {!isMobile && (
              <Box
                sx={{
                  flex: 1,
                  display: "flex",
                  justifyContent: "flex-start",
                  pl: 3,
                }}
              >
                {!isLeftCard ? (
                  <TimelineCard
                    theme={theme}
                    title={title}
                    subtitle={item.subtitle}
                    detail={detail}
                    location={item.location}
                    date={date}
                    description={description}
                    textAlign={textAlign}
                    isLeftCard={isLeftCard}
                    isMobile={isMobile}
                  />
                ) : (
                  <Chip
                    label={date}
                    size="small"
                    sx={{
                      bgcolor: `${theme.palette.primary.main}18`,
                      color: theme.palette.primary.main,
                      border: `1px solid ${theme.palette.primary.main}40`,
                      fontWeight: 600,
                      fontSize: "0.78rem",
                    }}
                  />
                )}
              </Box>
            )}

            {/* MOBILE: card on the right */}
            {isMobile && (
              <Box sx={{ flex: 1, pl: 1.5 }}>
                <TimelineCard
                  theme={theme}
                  title={title}
                  subtitle={item.subtitle}
                  detail={detail}
                  location={item.location}
                  date={date}
                  description={description}
                  textAlign="left"
                  isLeftCard={false}
                  isMobile={isMobile}
                />
              </Box>
            )}
          </Box>
        );
      })}
    </Box>
  );
}

// Extracted card component for reuse on left/right sides
function TimelineCard({
  theme,
  title,
  subtitle,
  detail,
  location,
  date,
  description,
  textAlign,
  isLeftCard,
  isMobile,
}) {
  return (
    <Box
      sx={{
        background: `${theme.palette.background.paper}ee`,
        backdropFilter: "blur(10px)",
        border: `1px solid ${theme.palette.primary.main}25`,
        borderRadius: 2.5,
        p: { xs: 2, md: 2.5 },
        textAlign,
        width: "100%",
        transition: "all 0.3s ease",
        "&:hover": {
          borderColor: `${theme.palette.primary.main}50`,
          boxShadow: `0 4px 20px ${theme.palette.primary.main}15`,
          transform: "translateY(-2px)",
        },
      }}
    >
      {/* Date chip on mobile */}
      {isMobile && (
        <Box sx={{ mb: 1.5 }}>
          <Chip
            label={date}
            size="small"
            sx={{
              bgcolor: `${theme.palette.primary.main}18`,
              color: theme.palette.primary.main,
              border: `1px solid ${theme.palette.primary.main}40`,
              fontWeight: 600,
              fontSize: "0.72rem",
            }}
          />
        </Box>
      )}

      {/* Title */}
      <Typography
        variant="h6"
        sx={{
          color: theme.palette.text.primary,
          fontWeight: 700,
          fontSize: { xs: "0.95rem", md: "1.05rem" },
          lineHeight: 1.3,
          mb: 0.5,
        }}
      >
        {title}
      </Typography>

      {/* Subtitle (company / university) */}
      <Typography
        variant="body2"
        sx={{
          color: theme.palette.primary.main,
          fontWeight: 500,
          fontSize: { xs: "0.82rem", md: "0.88rem" },
          mb: 0.3,
        }}
      >
        {subtitle}
        {detail && (
          <Typography
            component="span"
            sx={{
              color: theme.palette.text.secondary,
              fontWeight: 400,
              fontSize: "inherit",
            }}
          >
            {" "}
            · {detail}
          </Typography>
        )}
      </Typography>

      {/* Location */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 0.5,
          mt: 0.5,
          justifyContent: isLeftCard ? "flex-end" : "flex-start",
        }}
      >
        <LocationOn
          sx={{
            fontSize: 14,
            color: theme.palette.text.secondary,
          }}
        />
        <Typography
          variant="caption"
          sx={{
            color: theme.palette.text.secondary,
            fontSize: "0.78rem",
          }}
        >
          {location}
        </Typography>
      </Box>

      {/* Description bullets */}
      {description && description.length > 0 && (
        <Box
          component="ul"
          sx={{
            mt: 1.5,
            mb: 0,
            pl: isLeftCard ? 0 : 2,
            pr: isLeftCard ? 2 : 0,
            listStyle: "none",
          }}
        >
          {description.map((line, i) => (
            <Box
              component="li"
              key={i}
              sx={{
                display: "flex",
                alignItems: "flex-start",
                gap: 1,
                mb: 0.8,
                flexDirection: isLeftCard ? "row-reverse" : "row",
              }}
            >
              <Box
                sx={{
                  width: 5,
                  height: 5,
                  borderRadius: "50%",
                  bgcolor: theme.palette.primary.main,
                  flexShrink: 0,
                  mt: "6px",
                }}
              />
              <Typography
                variant="body2"
                sx={{
                  color: theme.palette.text.secondary,
                  fontSize: { xs: "0.78rem", md: "0.82rem" },
                  lineHeight: 1.5,
                  textAlign,
                }}
              >
                {line}
              </Typography>
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
}
