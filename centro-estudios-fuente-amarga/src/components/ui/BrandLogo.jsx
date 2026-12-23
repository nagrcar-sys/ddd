import { cleanText } from "../../lib/utils";

// Logotipo tipográfico de marca: wordmark en mayúsculas (Fredoka) + subtítulo configurable.
// Todo el texto viene de businessConfig.identity.logoWordmark para no duplicar cabeceras.
const SIZE_STYLES = {
  md: {
    title: "text-[1.25rem] sm:text-[1.4rem] lg:text-[1.5rem] xl:text-[1.72rem]",
    subtitle: "mt-1.5 text-[0.5rem] sm:text-[0.53rem] lg:text-[0.56rem] xl:text-[0.62rem]",
  },
  lg: {
    title: "text-[1.6rem] sm:text-[1.8rem]",
    subtitle: "mt-2 text-[0.6rem] sm:text-[0.66rem]",
  },
};

const TONE_STYLES = {
  navy: {
    title: "text-primary",
    subtitle: "text-primary/80",
  },
  light: {
    title: "text-white",
    subtitle: "text-white/80",
  },
};

const BrandLogo = ({ wordmark, subtitle = "", tone = "navy", size = "md", className = "" }) => {
  const rawLines = Array.isArray(wordmark) ? wordmark : [wordmark];
  const lines = rawLines
    .map((line) => cleanText(line, "").toUpperCase())
    .filter(Boolean);

  if (lines.length === 0) return null;

  const sub = cleanText(subtitle, "").toUpperCase();
  const sizes = SIZE_STYLES[size] || SIZE_STYLES.md;
  const tones = TONE_STYLES[tone] || TONE_STYLES.navy;

  return (
    <span
      className={`inline-flex flex-col items-start select-none ${className}`}
      data-testid="brand-logo"
    >
      <span
        className={`font-brand font-bold uppercase leading-[0.94] tracking-[0.012em] ${sizes.title} ${tones.title}`}
      >
        {lines.map((line, index) => (
          <span key={`${line}-${index}`} className="block whitespace-nowrap">
            {line}
            {index === lines.length - 1 && (
              <span
                className="ml-[0.08em] inline-block h-[0.22em] w-[0.22em] rounded-full bg-accent align-baseline"
                aria-hidden="true"
              />
            )}
          </span>
        ))}
      </span>
      {sub && (
        <span
          className={`font-sans font-semibold uppercase leading-none tracking-[0.14em] whitespace-nowrap ${sizes.subtitle} ${tones.subtitle}`}
        >
          {sub}
        </span>
      )}
    </span>
  );
};

export default BrandLogo;
