// src/styles/styles.js
import { applyResponsiveTweaks } from "./responsive";

export const styles = {
    page: {
        minHeight: "100vh",
        background: "#0b233c",
        color: "rgba(255,255,255,0.94)",
        fontFamily:
            'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji","Segoe UI Emoji"',
        lineHeight: 1.5,
    },

    container: {
        maxWidth: 1120,
        margin: "0 auto",
        padding: "0 18px",
    },

    header: {
        position: "sticky",
        top: 0,
        zIndex: 20,
        background:
            "linear-gradient(180deg, rgba(10,35,60,0.92) 0%, rgba(10,35,60,0.70) 100%)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid rgba(255,255,255,0.10)",
    },

    navRow: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "14px 0",
        gap: 14,
    },

    brand: { display: "flex", alignItems: "center", gap: 12 },

    brandName: { fontWeight: 900, letterSpacing: 0.2, fontSize: 15.5 },
    brandSub: { fontSize: 12.5, opacity: 0.78, marginTop: 2 },

    nav: { display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" },
    navLink: {
        color: "rgba(255,255,255,0.92)",
        textDecoration: "none",
        fontSize: 13.5,
        fontWeight: 800,
    },

    logoWrap: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "6px 10px",
        borderRadius: 12,
        border: "1px solid rgba(255,255,255,0.12)",
        background: "rgba(255,255,255,0.06)",
        boxShadow: "0 10px 24px rgba(0,0,0,0.18)",
    },
    logoTop: { fontWeight: 950, letterSpacing: 1.2, fontSize: 12.5 },
    logoBottom: { fontWeight: 800, opacity: 0.9, fontSize: 11.5 },

    heroSection: {
        position: "relative",
        padding: "54px 0 38px",
        minHeight: "70vh",
        backgroundImage:
            "linear-gradient(180deg, rgba(11,47,82,0.45) 0%, rgba(11,35,60,0.60) 70%, rgba(11,35,60,0.72) 100%)," +
            "radial-gradient(1100px 520px at 18% 0%, rgba(255,255,255,0.10), rgba(0,0,0,0))," +
            "url('/bg.png')",
        backgroundSize: "cover, cover, cover",
        backgroundPosition: "center, center, center",
        backgroundRepeat: "no-repeat, no-repeat, no-repeat",
        overflow: "hidden",
    },
    heroSkyline: {
        position: "absolute",
        left: 0,
        right: 0,
        bottom: -10,
        height: 210,
        opacity: 0.18,
        background:
            "linear-gradient(180deg, rgba(255,255,255,0.00), rgba(255,255,255,0.20)), " +
            "repeating-linear-gradient(90deg, rgba(255,255,255,0.10) 0px, rgba(255,255,255,0.10) 6px, rgba(255,255,255,0.00) 6px, rgba(255,255,255,0.00) 18px)",
        maskImage:
            "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 30%, rgba(0,0,0,1) 100%)",
        pointerEvents: "none",
    },
    heroGrid: {
        display: "grid",
        gridTemplateColumns: "1.25fr 0.75fr",
        gap: 22,
        alignItems: "start",
        position: "relative",
    },

    heroKicker: { display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 10 },

    h1: {
        fontSize: 48,
        lineHeight: 1.03,
        margin: "10px 0 10px",
        letterSpacing: -0.7,
        textShadow: "0 18px 40px rgba(0,0,0,0.35)",
    },
    h1Accent: {
        color: "#ff9a2b",
        textShadow: "0 10px 28px rgba(248,109,0,0.25)",
    },
    heroRule: {
        width: 180,
        height: 3,
        borderRadius: 999,
        background:
            "linear-gradient(90deg, rgba(255,176,74,1) 0%, rgba(248,109,0,1) 65%, rgba(255,255,255,0.0) 100%)",
        margin: "14px 0 14px",
    },
    heroLead: {
        fontSize: 17.5,
        opacity: 0.9,
        maxWidth: 720,
    },
    heroCtas: { display: "flex", gap: 10, flexWrap: "wrap", marginTop: 16 },

    heroSideList: {
        marginTop: 18,
        display: "grid",
        gap: 10,
        maxWidth: 720,
    },
    sideItem: {
        display: "grid",
        gridTemplateColumns: "36px 1fr",
        gap: 12,
        alignItems: "start",
        padding: "12px 14px",
        borderRadius: 14,
        border: "1px solid rgba(255,255,255,0.75)",
        background: "rgba(255,255,255,0.18)",
        backdropFilter: "blur(10px)",
        boxShadow: "0 16px 36px rgba(0,0,0,0.35)",
    },
    sideIcon: {
        width: 36,
        height: 36,
        display: "grid",
        placeItems: "center",
        borderRadius: 10,
        background:
            "linear-gradient(180deg, rgba(255,176,74,0.95), rgba(248,109,0,0.95))",
        color: "#0b1f35",
        fontWeight: 900,
        boxShadow: "0 12px 26px rgba(0,0,0,0.55)",
    },
    sideTitle: { fontWeight: 900, fontSize: 14.2 },
    sideBody: { opacity: 0.86, fontSize: 13.2, marginTop: 2 },

    heroRight: { display: "grid" },

    offerCardWrap: { position: "relative" },
    offerCardGlow: {
        position: "absolute",
        inset: -2,
        borderRadius: 30,
        background:
            "linear-gradient(135deg, rgba(37,99,235,0.35), rgba(0,212,255,0.16))",
        filter: "blur(30px)",
        zIndex: 0,
        pointerEvents: "none",
    },
    // somewhere inside your exported styles object:
    brandSuffix: {
        display: "inline",
    },
    offerCard: {
        position: "relative",
        zIndex: 1,
        borderRadius: 28,
        overflow: "hidden",
        border: "1px solid rgba(255,255,255,0.10)",
        background: "rgba(15,23,42,0.70)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        boxShadow:
            "0 30px 80px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.05) inset",
    },
    offerCardBg: {
        position: "absolute",
        inset: 0,
        backgroundImage:
            "linear-gradient(180deg, rgba(2,8,18,0.70) 0%, rgba(2,8,18,0.55) 55%, rgba(2,8,18,0.70) 100%), url('/card-bg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        filter: "saturate(1.05) contrast(1.05)",
        transform: "scale(1.02)",
    },
    offerCardContent: {
        position: "relative",
        padding: "34px 30px",
    },
    offerTitle: {
        fontSize: 20,
        fontWeight: 700,
        lineHeight: 1.05,
        letterSpacing: "-0.02em",
        color: "#ffffff",
        textShadow: "0 18px 40px rgba(0,0,0,0.40)",
    },
    offerSubtitle: {
        marginTop: 10,
        fontSize: 18.5,
        fontWeight: 650,
        color: "rgba(255,255,255,0.86)",
        textShadow: "0 12px 30px rgba(0,0,0,0.35)",
    },

    heroTrust: { marginTop: 18, display: "grid", gap: 12 },
    trustRow: { display: "flex", alignItems: "center", gap: 14 },
    trustDot: {
        width: 34,
        height: 34,
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(255,255,255,0.98)",
        boxShadow:
            "0 12px 24px rgba(0,0,0,0.22), inset 0 1px 0 rgba(255,255,255,0.9)",
        border: "1px solid rgba(255,255,255,0.70)",
        flex: "0 0 auto",
    },
    trustText: {
        fontSize: "1.25rem",
        fontWeight: 850,
        letterSpacing: "-0.01em",
        color: "#ffffff",
        textShadow: "0 12px 26px rgba(0,0,0,0.35)",
    },
    heroRightNote: {
        marginTop: 18,
        fontSize: 12.8,
        opacity: 0.92,
        borderTop: "1px solid rgba(255,255,255,0.14)",
        paddingTop: 14,
    },

    pillDark: {
        display: "inline-flex",
        padding: "6px 10px",
        borderRadius: 999,
        border: "1px solid rgba(255,255,255,0.18)",
        background: "rgba(0,0,0,0.18)",
        fontSize: 12.5,
        fontWeight: 800,
    },
    pillLight: {
        display: "inline-flex",
        padding: "6px 10px",
        borderRadius: 999,
        border: "1px solid rgba(8,23,40,0.14)",
        background: "rgba(255,255,255,0.95)",
        fontSize: 12.5,
        fontWeight: 800,
        color: "#081728",
    },

    section: { padding: "56px 0" },
    sectionLight: { background: "#f4f7fb", color: "#081728" },
    sectionDark: {
        background:
            "linear-gradient(180deg, rgba(11,35,60,1) 0%, rgba(11,35,60,0.92) 100%)",
        color: "rgba(255,255,255,0.94)",
    },

    eyebrow: {
        fontSize: 12,
        letterSpacing: 1.6,
        textTransform: "uppercase",
        opacity: 0.78,
        marginBottom: 10,
        fontWeight: 900,
    },

    h2: { fontSize: 32, margin: 0, letterSpacing: -0.3, fontWeight: 950 },
    lead: { fontSize: 16.5, opacity: 0.82, marginTop: 10, maxWidth: 860 },

    stripSection: {
        background: "#f4f7fb",
        padding: "26px 0 0",
    },
    stripGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
        gap: 12,
        transform: "translateY(-26px)",
    },
    stripCard: {
        zIndex: 10,
        padding: 18,
        textAlign: "center",
    },
    stripIcon: {
        width: 60,
        height: 50,
        margin: "0 auto 10px",
        borderRadius: 10,
        display: "grid",
        placeItems: "center",
        background:
            "linear-gradient(180deg, rgba(255,176,74,1), rgba(248,109,0,1))",
        color: "#0b1f35",
        fontWeight: 900,
        boxShadow: "0 14px 28px rgba(0,0,0,0.18)",
        fontSize: 20,
    },
    stripTitle: { fontWeight: 950, fontSize: 18.5, color: "#081728" },
    stripBody: { marginTop: 6, color: "rgba(8,23,40,0.72)", fontSize: 15.5 },

    cardDefault: {
        background: "rgba(255,255,255,0.06)",
        border: "1px solid rgba(255,255,255,0.12)",
        borderRadius: 16,
        padding: 16,
        boxShadow: "0 18px 50px rgba(0,0,0,0.25)",
    },
    cardGlass: {
        background: "rgba(255,255,255,0.08)",
        border: "1px solid rgba(255,255,255,0.14)",
        borderRadius: 16,
        boxShadow: "0 18px 50px rgba(0,0,0,0.25)",
    },
    cardWhite: {
        background: "#ffffff",
        border: "1px solid rgba(8,23,40,0.12)",
        borderRadius: 16,
        padding: 16,
        boxShadow: "0 18px 40px rgba(8,23,40,0.10)",
    },

    featuresGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
        gap: 14,
        marginTop: 10,
    },
    feature: {
        background: "#ffffff",
        border: "1px solid rgba(8,23,40,0.12)",
        borderRadius: 16,
        padding: 16,
        boxShadow: "0 18px 40px rgba(8,23,40,0.08)",
        display: "grid",
        gridTemplateColumns: "56px 1fr",
        gap: 14,
        alignItems: "start",
    },
    featureIconWrap: { display: "grid", placeItems: "start" },
    featureIcon: {
        width: 44,
        height: 44,
        borderRadius: 14,
        display: "grid",
        placeItems: "center",
        background:
            "linear-gradient(180deg, rgba(255,176,74,1), rgba(248,109,0,1))",
        color: "#0b1f35",
        fontWeight: 950,
        boxShadow: "0 14px 26px rgba(0,0,0,0.14)",
        fontSize: 18,
    },
    featureTitle: { fontWeight: 950, marginBottom: 6, color: "#081728" },
    featureBody: { opacity: 0.78, fontSize: 14.5, color: "#081728" },

    statsGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
        gap: 14,
    },
    stat: { padding: 6 },
    statValue: {
        fontSize: 30,
        fontWeight: 950,
        letterSpacing: -0.4,
        color: "#081728",
    },
    statLabel: {
        opacity: 0.82,
        marginTop: 4,
        fontWeight: 850,
        color: "#081728",
    },
    statNote: {
        opacity: 0.65,
        marginTop: 6,
        fontSize: 12.8,
        color: "#081728",
    },

    pricingGrid: {
        display: "grid",
        gridTemplateColumns: "1.1fr 0.9fr",
        gap: 14,
    },
    pricingCard: { border: "1px solid rgba(8,23,40,0.14)" },
    priceName: { fontWeight: 950, fontSize: 18, color: "#081728" },
    price: {
        fontSize: 34,
        fontWeight: 980,
        letterSpacing: -0.6,
        marginTop: 8,
        color: "#081728",
    },
    priceSmall: {
        fontSize: 14,
        fontWeight: 800,
        opacity: 0.7,
        marginLeft: 8,
        color: "#081728",
    },
    priceNote: {
        opacity: 0.78,
        marginTop: 8,
        fontSize: 13.5,
        color: "#081728",
    },

    bullets: { marginTop: 12, display: "grid", gap: 10 },
    bullet: {
        display: "flex",
        gap: 10,
        alignItems: "flex-start",
        fontSize: 14.5,
        color: "rgba(8,23,40,0.88)",
    },
    check: {
        display: "inline-flex",
        width: 18,
        height: 18,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 6,
        border: "1px solid rgba(8,23,40,0.12)",
        background: "rgba(255,176,74,0.22)",
        flex: "0 0 auto",
        fontWeight: 950,
        fontSize: 12,
        color: "#081728",
    },

    billingLine: {
        marginTop: 12,
        paddingTop: 12,
        borderTop: "1px solid rgba(8,23,40,0.10)",
        fontSize: 13,
        color: "rgba(8,23,40,0.78)",
    },

    smallTitle: {
        fontWeight: 950,
        fontSize: 16,
        marginBottom: 10,
        color: "#081728",
    },
    addonList: { display: "grid", gap: 12 },
    addonItem: {
        padding: 12,
        borderRadius: 14,
        border: "1px solid rgba(8,23,40,0.10)",
        background: "rgba(8,23,40,0.03)",
    },
    addonName: { fontWeight: 900, color: "#081728" },
    addonDesc: { opacity: 0.78, marginTop: 4, fontSize: 13.5, color: "#081728" },

    form: { display: "grid", gap: 12 },
    formGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
        gap: 12,
    },
    label: { display: "grid", gap: 8, fontSize: 13.5, opacity: 0.92 },
    input: {
        padding: "11px 12px",
        borderRadius: 10,
        border: "1px solid rgba(255,255,255,0.22)",
        background: "rgba(255,255,255,0.10)",
        color: "rgba(255,255,255,0.95)",
        outline: "none",
    },
    formRow: {
        display: "flex",
        alignItems: "center",
        gap: 12,
        flexWrap: "wrap",
        marginTop: 2,
    },
    formFineprint: { fontSize: 12.8, opacity: 0.85 },

    successTitle: { fontWeight: 950, fontSize: 18 },
    successBody: { opacity: 0.9, marginTop: 8 },

    faqItem: {
        borderRadius: 16,
        border: "1px solid rgba(8,23,40,0.12)",
        background: "#ffffff",
        overflow: "hidden",
        boxShadow: "0 18px 40px rgba(8,23,40,0.08)",
    },
    faqButton: {
        width: "100%",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 12,
        padding: "14px 14px",
        background: "transparent",
        border: "none",
        color: "#081728",
        cursor: "pointer",
        textAlign: "left",
        fontSize: 14.5,
    },
    faqBody: {
        padding: "0 14px 14px",
        opacity: 0.82,
        fontSize: 14,
        color: "#081728",
    },

    footer: {
        padding: "34px 0",
        borderTop: "1px solid rgba(255,255,255,0.12)",
        background:
            "linear-gradient(180deg, rgba(9,29,50,1) 0%, rgba(7,24,41,1) 100%)",
        color: "rgba(255,255,255,0.92)",
    },
    footerGrid: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        gap: 12,
        flexWrap: "wrap",
    },
    footerBrand: { fontWeight: 950 },
    footerSub: { opacity: 0.78, marginTop: 4, fontSize: 13.5 },
    footerTiny: { opacity: 0.78, marginTop: 10, fontSize: 12.8, maxWidth: 520 },
    footerLinks: { display: "flex", gap: 14, flexWrap: "wrap" },
    footerLink: {
        color: "rgba(255,255,255,0.92)",
        textDecoration: "none",
        fontWeight: 850,
    },
    footerFine: { marginTop: 18, fontSize: 12.5, opacity: 0.7 },
};

// Apply responsive tweaks once in-browser
if (typeof window !== "undefined") {
    applyResponsiveTweaks(styles);
}