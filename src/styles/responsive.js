// src/styles/responsive.js
export function applyResponsiveTweaks(styles) {
  if (typeof window === "undefined" || !styles) return;

  // Stack/center hero at 900px and below
  const mqHeroStack = window.matchMedia("(max-width: 900px)");
  // Keep your existing “small” grid behavior
  const mqSmall = window.matchMedia("(max-width: 920px)");

  const apply = () => {
    const stackHero = mqHeroStack.matches; // <= 900
    const small = mqSmall.matches;         // <= 920

    // --- HERO: stack + center ---
    if (styles.heroGrid) {
      styles.heroGrid.gridTemplateColumns = stackHero ? "1fr" : "1.25fr 0.75fr";

      // ✅ IMPORTANT: stretch items so the left column becomes full-width.
      // Then our internal flex rows can actually "center".
      styles.heroGrid.justifyItems = stackHero ? "stretch" : "stretch";

      // Center text visually when stacked
      styles.heroGrid.textAlign = stackHero ? "center" : "left";

      // Optional max-width when stacked (only affects if you set it somewhere)
      styles.heroGrid.maxWidth = stackHero ? 980 : "none";
    }

    // ✅ Center the pills row (HVAC/Roofing/Houston)
    if (styles.heroKicker) {
      styles.heroKicker.justifyContent = stackHero ? "center" : "flex-start";
      styles.heroKicker.width = stackHero ? "100%" : "auto";
    }

    // ✅ Center the orange divider line under the headline
    if (styles.heroRule) {
      styles.heroRule.margin = stackHero ? "14px auto 14px" : "14px 0 14px";
    }

    // ✅ Center CTA row
    if (styles.heroCtas) {
      styles.heroCtas.justifyContent = stackHero ? "center" : "flex-start";
      styles.heroCtas.width = stackHero ? "100%" : "auto";
    }

    // tighten hero title a bit when stacked
    if (styles.h1) styles.h1.fontSize = stackHero ? 42 : 48;

    // --- RIGHT CARD ---
    // Keep the card centered and constrained when stacked
    if (styles.offerCard) {
      styles.offerCard.marginTop = stackHero ? 22 : 0;
      styles.offerCard.width = stackHero ? "100%" : "auto";
      styles.offerCard.maxWidth = stackHero ? 680 : "none";
      styles.offerCard.justifySelf = stackHero ? "center" : "stretch";
    }
    if (styles.portraitCard) {
      styles.portraitCard.marginTop = stackHero ? 22 : 0;
      styles.portraitCard.width = stackHero ? "100%" : "auto";
      styles.portraitCard.maxWidth = stackHero ? 680 : "none";
      styles.portraitCard.justifySelf = stackHero ? "center" : "stretch";
    }
    if (styles.heroCard) {
      styles.heroCard.marginTop = stackHero ? 22 : 0;
      styles.heroCard.width = stackHero ? "100%" : "auto";
      styles.heroCard.maxWidth = stackHero ? 680 : "none";
      styles.heroCard.justifySelf = stackHero ? "center" : "stretch";
    }

    // --- EXISTING “small” behavior (<= 920px) ---
    if (styles.stripGrid) {
      styles.stripGrid.gridTemplateColumns = small
        ? "1fr"
        : "repeat(3, minmax(0, 1fr))";
    }
    if (styles.featuresGrid) {
      styles.featuresGrid.gridTemplateColumns = small
        ? "1fr"
        : "repeat(2, minmax(0, 1fr))";
    }
    if (styles.statsGrid) {
      styles.statsGrid.gridTemplateColumns = small
        ? "1fr"
        : "repeat(3, minmax(0, 1fr))";
    }
    if (styles.pricingGrid) {
      styles.pricingGrid.gridTemplateColumns = small ? "1fr" : "1.1fr 0.9fr";
    }
    if (styles.formGrid) {
      styles.formGrid.gridTemplateColumns = small
        ? "1fr"
        : "repeat(2, minmax(0, 1fr))";
    }
    if (styles.navLink) styles.navLink.display = small ? "none" : "inline";

    // Offer card spacing tweaks
    if (styles.offerCardContent) {
      styles.offerCardContent.padding = small ? "26px 22px" : "34px 30px";
    }
    if (styles.offerTitle) {
      styles.offerTitle.fontSize = small ? 34 : 42;
    }
    if (styles.trustText) {
      styles.trustText.fontSize = small ? "1.1rem" : "1.25rem";
    }

    // smallest breakpoint headline
    if (small && styles.h1) styles.h1.fontSize = 38;
  };

  apply();

  // Some browsers use addListener/removeListener
  if (mqHeroStack.addEventListener) mqHeroStack.addEventListener("change", apply);
  else mqHeroStack.addListener?.(apply);

  if (mqSmall.addEventListener) mqSmall.addEventListener("change", apply);
  else mqSmall.addListener?.(apply);
}