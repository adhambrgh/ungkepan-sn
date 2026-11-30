import {
  CalculateMetadataFunction,
  Composition,
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  Easing,
  staticFile,
} from "remotion";
import { loadFont } from "@remotion/google-fonts/Poppins";

const { fontFamily } = loadFont("normal", {
  weights: ["400", "600", "700", "800"],
  subsets: ["latin"],
});

type Props = {};

const calculateMetadata: CalculateMetadataFunction<Props> = () => {
  return {};
};

// Brand colors
const BRAND_ORANGE = "#EA580C";
const BRAND_ORANGE_LIGHT = "#F97316";
const BRAND_DARK = "#18181B";
const WHITE = "#FFFFFF";

// Assets
const LOGO_REFR = staticFile("refrensi/logo.png");
const BERANDA_IMG = staticFile("refrensi/beranda.png");
const PRODUCTS_IMG = staticFile("refrensi/products.png");
const FAVORIT_IMG = staticFile("refrensi/favorit.png");
const DETAIL_IMG = staticFile("refrensi/detailproducts.png");
const DETAIL_QTY_IMG = staticFile("refrensi/detailproductinputjumlah.png");
const CHECKOUT_IMG = staticFile("refrensi/chekout.png");
const SELECTPAY_IMG = staticFile("refrensi/selectpayment.png");
const RIWAYAT_IMG = staticFile("refrensi/riwayatpesanan.png");
const ROLADE_IMG = staticFile("refrensi/rolade.jpg");

// Typewriter effect helper
const Typewriter = ({
  text,
  delay = 0,
  speed = 3, // frames per character
  style = {},
}: {
  text: string;
  delay?: number;
  speed?: number;
  style?: React.CSSProperties;
}) => {
  const frame = useCurrentFrame();
  const visibleLength = Math.max(0, Math.floor((frame - delay) / speed));
  const displayText = text.slice(0, visibleLength);

  return (
    <span style={{ whiteSpace: "nowrap", ...style }}>{displayText}</span>
  );
};

// Customer character - flat SVG, bobbing.
// mood: confused | happy | wow | excited
const ConfusedCharacter = ({
  size = 320,
  mood = "confused",
  style = {},
}: {
  size?: number;
  mood?: "confused" | "happy" | "wow" | "excited";
  style?: React.CSSProperties;
}) => {
  const frame = useCurrentFrame();
  const bob = Math.sin(frame / 18) * 8;
  const sway = Math.sin(frame / 26) * 3;
  const excited = mood === "excited";
  const wow = mood === "wow";
  const happy = mood === "happy" || excited;

  return (
    <div
      style={{
        width: size,
        height: size,
        transform: `translateY(${bob}px) rotate(${sway}deg)`,
        ...style,
      }}
    >
      <svg viewBox="0 0 240 260" width="100%" height="100%">
        {/* Ground shadow */}
        <ellipse cx="120" cy="243" rx="70" ry="10" fill="rgba(0,0,0,0.25)" />

        {/* Body */}
        <path
          d="M72 150 Q120 128 168 150 L184 232 Q120 246 56 232 Z"
          fill={BRAND_ORANGE}
        />
        {/* Collar */}
        <path d="M100 140 L120 162 L140 140 Z" fill="#B4430A" />

        {excited ? (
          <>
            {/* Raised arms (cheering) */}
            <rect
              x="40"
              y="118"
              width="24"
              height="72"
              rx="12"
              fill="#D9500A"
              transform="rotate(-38 52 154)"
            />
            <rect
              x="176"
              y="118"
              width="24"
              height="72"
              rx="12"
              fill="#D9500A"
              transform="rotate(38 188 154)"
            />
            <circle cx="30" cy="108" r="13" fill="#F4B183" />
            <circle cx="210" cy="108" r="13" fill="#F4B183" />
          </>
        ) : (
          <>
            {/* Arms */}
            <rect x="46" y="158" width="24" height="66" rx="12" fill="#D9500A" />
            <rect x="170" y="158" width="24" height="66" rx="12" fill="#D9500A" />
            {/* Hands */}
            <circle cx="58" cy="226" r="13" fill="#F4B183" />
            <circle cx="182" cy="226" r="13" fill="#F4B183" />
          </>
        )}

        {/* Neck */}
        <rect x="108" y="118" width="24" height="26" fill="#F4B183" />

        {/* Head */}
        <circle cx="120" cy="86" r="46" fill="#F9C9A4" />
        {/* Hair */}
        <path
          d="M74 82 Q80 36 120 36 Q160 36 166 82 Q150 58 120 60 Q90 58 74 82 Z"
          fill="#2B2118"
        />

        {wow ? (
          <>
            {/* Raised eyebrows */}
            <path d="M96 66 Q106 58 116 66" stroke="#2B2118" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M124 66 Q134 58 144 66" stroke="#2B2118" strokeWidth="4" fill="none" strokeLinecap="round" />
            {/* Wide eyes */}
            <circle cx="104" cy="86" r="9" fill="#FFFFFF" />
            <circle cx="136" cy="86" r="9" fill="#FFFFFF" />
            <circle cx="104" cy="87" r="4.6" fill="#2B2118" />
            <circle cx="136" cy="87" r="4.6" fill="#2B2118" />
            {/* Open O mouth */}
            <ellipse cx="120" cy="110" rx="8" ry="10" fill="#2B2118" />
            {/* Sparkles */}
            <text x="178" y="56" fontSize="26" fill={BRAND_ORANGE_LIGHT} style={{ fontFamily }}>
              ✨
            </text>
            <text x="26" y="60" fontSize="20" fill={BRAND_ORANGE_LIGHT} style={{ fontFamily }}>
              ✨
            </text>
          </>
        ) : happy ? (
          <>
            {/* Happy eyebrows */}
            <path d="M98 70 Q106 66 114 70" stroke="#2B2118" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M128 70 Q136 66 144 70" stroke="#2B2118" strokeWidth="4" fill="none" strokeLinecap="round" />
            {/* Happy curved eyes */}
            <path d="M98 88 Q105 80 112 88" stroke="#2B2118" strokeWidth="4.5" fill="none" strokeLinecap="round" />
            <path d="M130 88 Q137 80 144 88" stroke="#2B2118" strokeWidth="4.5" fill="none" strokeLinecap="round" />
            {/* Big smile */}
            <path
              d="M100 102 Q120 124 140 102"
              stroke="#2B2118"
              strokeWidth="4.5"
              fill="none"
              strokeLinecap="round"
            />
            {/* Blush */}
            <ellipse cx="94" cy="100" rx="8" ry="5" fill="rgba(249,115,22,0.35)" />
            <ellipse cx="146" cy="100" rx="8" ry="5" fill="rgba(249,115,22,0.35)" />
            {excited && (
              <>
                <text x="180" y="50" fontSize="26" fill={BRAND_ORANGE_LIGHT} style={{ fontFamily }}>
                  ✨
                </text>
                <text x="20" y="52" fontSize="22" fill={BRAND_ORANGE_LIGHT} style={{ fontFamily }}>
                  ✨
                </text>
              </>
            )}
          </>
        ) : (
          <>
            {/* Eyebrows - one raised (confused) */}
            <path d="M98 72 Q106 66 114 71" stroke="#2B2118" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M128 66 Q136 62 144 68" stroke="#2B2118" strokeWidth="4" fill="none" strokeLinecap="round" />

            {/* Eyes */}
            <circle cx="105" cy="86" r="5.5" fill="#2B2118" />
            <circle cx="137" cy="86" r="5.5" fill="#2B2118" />
            <circle cx="107" cy="84" r="1.8" fill="#FFFFFF" />
            <circle cx="139" cy="84" r="1.8" fill="#FFFFFF" />

            {/* Squiggly confused mouth */}
            <path
              d="M104 108 Q112 100 120 108 Q128 116 136 108"
              stroke="#2B2118"
              strokeWidth="4"
              fill="none"
              strokeLinecap="round"
            />

            {/* Sweat drop */}
            <path
              d="M170 70 Q176 82 170 88 Q164 82 170 70 Z"
              fill="#7DD3FC"
            />

            {/* Floating question marks */}
            <text
              x="176"
              y="52"
              fontSize="52"
              fontWeight="800"
              fill={BRAND_ORANGE_LIGHT}
              style={{ fontFamily }}
            >
              ?
            </text>
            <text
              x="38"
              y="44"
              fontSize="30"
              fontWeight="800"
              fill="rgba(249,115,22,0.55)"
              style={{ fontFamily }}
            >
              ?
            </text>
          </>
        )}
      </svg>
    </div>
  );
};

// Shop owner character - flat SVG with cap, friendly smile
const ShopOwnerCharacter = ({
  size = 300,
  style = {},
}: {
  size?: number;
  style?: React.CSSProperties;
}) => {
  const frame = useCurrentFrame();
  const bob = Math.sin(frame / 20) * 7;
  const sway = Math.sin(frame / 28) * 2;

  return (
    <div
      style={{
        width: size,
        height: size,
        transform: `translateY(${bob}px) rotate(${sway}deg)`,
        ...style,
      }}
    >
      <svg viewBox="0 0 240 260" width="100%" height="100%">
        {/* Ground shadow */}
        <ellipse cx="120" cy="243" rx="72" ry="10" fill="rgba(0,0,0,0.25)" />

        {/* Body - white shirt */}
        <path
          d="M70 150 Q120 128 170 150 L186 232 Q120 246 54 232 Z"
          fill="#FFFFFF"
        />
        {/* Orange apron */}
        <path
          d="M88 168 L152 168 L158 234 Q120 242 82 234 Z"
          fill={BRAND_ORANGE}
        />
        {/* Apron strings */}
        <rect x="88" y="164" width="64" height="7" rx="3" fill="#B4430A" />

        {/* Left arm (raised, explaining gesture) */}
        <rect
          x="168"
          y="150"
          width="24"
          height="66"
          rx="12"
          fill="#FFFFFF"
          transform="rotate(-28 180 160)"
        />
        <circle cx="196" cy="152" r="13" fill="#F4B183" />
        {/* Right arm */}
        <rect x="46" y="160" width="24" height="64" rx="12" fill="#FFFFFF" />
        <circle cx="58" cy="226" r="13" fill="#F4B183" />

        {/* Neck */}
        <rect x="108" y="118" width="24" height="26" fill="#F4B183" />

        {/* Head */}
        <circle cx="120" cy="88" r="45" fill="#F9C9A4" />
        {/* Hair sides */}
        <path d="M76 88 Q74 58 90 50 L90 88 Z" fill="#2B2118" />
        <path d="M164 88 Q166 58 150 50 L150 88 Z" fill="#2B2118" />

        {/* Cap - brand orange with brim */}
        <path
          d="M76 66 Q120 22 164 66 Z"
          fill={BRAND_ORANGE}
        />
        <rect x="72" y="62" width="96" height="12" rx="6" fill="#B4430A" />
        {/* Cap band / logo dot */}
        <circle cx="120" cy="50" r="8" fill="#FFFFFF" opacity="0.9" />
        <text
          x="120"
          y="55"
          fontSize="10"
          fontWeight="800"
          fill={BRAND_ORANGE}
          textAnchor="middle"
          style={{ fontFamily }}
        >
          SN
        </text>

        {/* Friendly eyebrows */}
        <path d="M98 84 Q106 80 114 84" stroke="#2B2118" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M128 84 Q136 80 144 84" stroke="#2B2118" strokeWidth="4" fill="none" strokeLinecap="round" />

        {/* Eyes */}
        <circle cx="105" cy="96" r="5" fill="#2B2118" />
        <circle cx="137" cy="96" r="5" fill="#2B2118" />
        <circle cx="107" cy="94" r="1.7" fill="#FFFFFF" />
        <circle cx="139" cy="94" r="1.7" fill="#FFFFFF" />

        {/* Warm smile */}
        <path
          d="M102 110 Q120 126 138 110"
          stroke="#2B2118"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
        />

        {/* Blush */}
        <ellipse cx="94" cy="108" rx="7" ry="4.5" fill="rgba(249,115,22,0.3)" />
        <ellipse cx="146" cy="108" rx="7" ry="4.5" fill="rgba(249,115,22,0.3)" />
      </svg>
    </div>
  );
};

// Prolog Section - three story beats before the brand intro
const PrologSection = ({ frameStart = 0 }: { frameStart?: number }) => {
  const frame = useCurrentFrame();
  const localFrame = frame - frameStart;
  if (localFrame < 0) return null;

  // Three beats, 60 frames each (0-60, 60-120, 120-180) with 10f overlap fade
  const beats = [
    {
      eyebrow: "Malam-malam...",
      title: "Malam-malam lapar?",
      subtitle: "Tapi bingung mau masak apa?",
    },
    {
      eyebrow: "Akhir bulan...",
      title: "Mau makan enak tapi tetap hemat?",
      subtitle: "Dengan masak di rumah!",
    },
    {
      eyebrow: "Tenang...",
      title: "Kami punya solusinya!",
      subtitle: "",
    },
  ];

  const BEAT = 80;
  const activeIndex = Math.min(beats.length - 1, Math.floor(localFrame / BEAT));
  const beatLocal = localFrame - activeIndex * BEAT;

  // Fade in at beat start, fade out at beat end
  const beatOpacity =
    activeIndex === beats.length - 1
      ? interpolate(beatLocal, [0, 12], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : interpolate(beatLocal, [0, 10, BEAT - 12, BEAT], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  const beatY = interpolate(beatLocal, [0, 14], [24, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const beat = beats[activeIndex];
  const isFinal = activeIndex === beats.length - 1;

  // Character entrance
  const charScale = interpolate(localFrame, [0, 35], [0.6, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.4)),
  });
  const charOpacity = interpolate(localFrame, [0, 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Shop owner slides in on beat 3 ("Kami punya solusinya!")
  const ownerStart = BEAT * (beats.length - 1);
  const ownerOpacity = interpolate(localFrame, [ownerStart, ownerStart + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ownerX = interpolate(localFrame, [ownerStart, ownerStart + 25], [50, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.3)),
  });

  // Whole prolog fades out as intro slides up
  const prologExit = localFrame >= 240 ? 0 : 1;

  return (
    <AbsoluteFill style={{ opacity: prologExit }}>
      <AbsoluteFill style={{ backgroundColor: BRAND_DARK, zIndex: -1 }} hidden />
      <AbsoluteFill
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 20%, ${BRAND_ORANGE} 1px, transparent 1px),
            radial-gradient(circle at 80% 80%, ${BRAND_ORANGE} 1px, transparent 1px),
            radial-gradient(circle at 40% 60%, ${BRAND_ORANGE} 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
          opacity: 0.06,
          zIndex: 0,
        } as React.CSSProperties}
      />

      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: "70px",
          padding: "0 90px",
          zIndex: 10,
        } as React.CSSProperties}
      >
        {/* Left: story text */}
        <div
          style={{
            flex: "1 1 0",
            maxWidth: "560px",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            opacity: beatOpacity,
            transform: `translateY(${beatY}px)`,
          }}
        >
          <span
            style={{
              fontSize: "15px",
              fontWeight: 600,
              color: BRAND_ORANGE_LIGHT,
              textTransform: "uppercase",
              letterSpacing: "3px",
            }}
          >
            {beat.eyebrow}
          </span>
          <h2
            style={{
              fontSize: isFinal ? "60px" : "48px",
              fontWeight: 800,
              color: isFinal ? BRAND_ORANGE : WHITE,
              lineHeight: 1.18,
              margin: 0,
              textShadow: "0 4px 24px rgba(0,0,0,0.35)",
            }}
          >
            {beat.title}
          </h2>
          {beat.subtitle && (
            <p
              style={{
                fontSize: "24px",
                fontWeight: 400,
                color: "rgba(255,255,255,0.82)",
                lineHeight: 1.5,
                margin: 0,
              }}
            >
              {beat.subtitle}
            </p>
          )}
        </div>

        {/* Right: characters (owner appears on beat 3) */}
        <div
          style={{
            flexShrink: 0,
            display: "flex",
            alignItems: "flex-end",
            gap: "8px",
          }}
        >
          <div
            style={{
              opacity: charOpacity,
              transform: `scale(${charScale})`,
            }}
          >
            <ConfusedCharacter size={260} mood={isFinal ? "happy" : "confused"} />
          </div>

          <div
            style={{
              opacity: ownerOpacity,
              transform: `translateX(${ownerX}px) scale(${charScale})`,
            }}
          >
            <ShopOwnerCharacter size={280} />
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Opening Section - Logo + Typewriter text
const OpeningSection = ({ frameStart = 240 }: { frameStart?: number }) => {
  const frame = useCurrentFrame();
  const localFrame = frame - frameStart;
  const show = localFrame >= 0;

  if (!show) return null;

  // Logo fade in and scale up
  const logoScale = interpolate(localFrame, [0, 60], [0.3, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.elastic(1)),
  });
  const logoOpacity = interpolate(localFrame, [0, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Text content fade/slide in (right side of logo)
  const textOpacity = interpolate(localFrame, [60, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const textX = interpolate(localFrame, [60, 100], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Subtitle slide up (below logo and text)
  const subtitleY = interpolate(localFrame, [120, 160], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const subtitleOpacity = interpolate(localFrame, [120, 160], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Stay visible during wipe-in of next section, then hide once fully covered
  // (scroll section starts at 540; its slide-up reveal ends ~585)
  const exitOpacity = localFrame >= 345 ? 0 : 1;

  return (
    <AbsoluteFill style={{ opacity: exitOpacity }}>
      {/* Dark background with subtle pattern */}
      <AbsoluteFill style={{ backgroundColor: BRAND_DARK, zIndex: -1 }} />
      <AbsoluteFill
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 20%, ${BRAND_ORANGE} 1px, transparent 1px),
            radial-gradient(circle at 80% 80%, ${BRAND_ORANGE} 1px, transparent 1px),
            radial-gradient(circle at 40% 60%, ${BRAND_ORANGE} 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
          opacity: 0.06,
          zIndex: 0,
        } as React.CSSProperties}
      />

      {/* Centered content */}
      <AbsoluteFill
        style={{
          zIndex: 10,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "28px",
          padding: "0 60px",
        } as React.CSSProperties}
      >
        {/* Row: Logo left, typewriter text right */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "40px",
            opacity: logoOpacity,
          }}
        >
          <div
            style={{
              transform: `scale(${logoScale})`,
              filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.4))",
              flexShrink: 0,
            }}
          >
            <img
              src={LOGO_REFR}
              alt="Ungkepan SN Logo"
              style={{ width: "170px", height: "170px", objectFit: "contain" }}
            />
          </div>

          <div
            style={{
              transform: `translateX(${textX}px)`,
              opacity: textOpacity,
              flexShrink: 0,
            }}
          >
            <Typewriter
              text="Ungkepan SN"
              delay={frameStart + 60}
              speed={2}
              style={{
                fontSize: "52px",
                fontWeight: 800,
                color: WHITE,
                lineHeight: 1.1,
                textShadow: "0 4px 24px rgba(0,0,0,0.3)",
              }}
            />
          </div>
        </div>

        {/* Subtitle below */}
        <p
          style={{
            transform: `translateY(${subtitleY}px)`,
            opacity: subtitleOpacity,
            fontSize: "22px",
            color: "rgba(255,255,255,0.9)",
            lineHeight: 1.5,
            margin: 0,
            fontWeight: 400,
            textAlign: "center",
            maxWidth: "700px",
          }}
        >
          Platform belanja lauk ungkepan dengan mudah
        </p>
      </AbsoluteFill>

      {/* Decorative floating orbs */}
      {([
        { left: "5%", top: "15%", size: 90, color: BRAND_ORANGE, opacity: 0.1 },
        { right: "6%", bottom: "18%", size: 130, color: BRAND_ORANGE_LIGHT, opacity: 0.08 },
        { left: "12%", bottom: "10%", size: 60, color: BRAND_ORANGE, opacity: 0.12 },
        { right: "14%", top: "12%", size: 50, color: BRAND_ORANGE_LIGHT, opacity: 0.1 },
        { left: "48%", top: "6%", size: 40, color: BRAND_ORANGE, opacity: 0.1 },
        { left: "78%", bottom: "6%", size: 70, color: BRAND_ORANGE_LIGHT, opacity: 0.09 },
      ] as { left?: string; right?: string; top?: string; bottom?: string; size: number; color: string; opacity: number }[]).map((orb, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: orb.left,
            right: orb.right,
            top: orb.top,
            bottom: orb.bottom,
            width: orb.size,
            height: orb.size,
            borderRadius: "50%",
            background: orb.color,
            opacity: orb.opacity,
            transform: `translate(${Math.sin(localFrame / (60 + i * 12)) * 30}px, ${Math.cos(localFrame / (50 + i * 10)) * 25}px)`,
            zIndex: 0,
            pointerEvents: "none",
          }}
        />
      ))}
    </AbsoluteFill>
  );
};

// Scroll Showcase Section - website screenshot scrolling with text
const ScrollShowcaseSection = ({ frameStart = 540 }: { frameStart?: number }) => {
  const frame = useCurrentFrame();
  const localFrame = frame - frameStart;
  if (localFrame < 0) return null;

  // Browser frame size (right column) - enlarged
  const FRAME_W = 720;
  const FRAME_H = 600;
  // Image native 1920x5753 -> displayed at FRAME_W width
  const SCALE = FRAME_W / 1920;
  const IMG_DISPLAY_H = 5753 * SCALE;
  const MAX_SCROLL = IMG_DISPLAY_H - FRAME_H;

  // Slow, steady scroll across the whole section
  const scrollProgress = interpolate(localFrame, [20, 290], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const scrollY = -scrollProgress * MAX_SCROLL;

  // Slide up over intro: whole solid section rises from bottom
  const sectionReveal = interpolate(localFrame, [0, 45], [100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Entrance animations
  const textOpacity = interpolate(localFrame, [10, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const textX = interpolate(localFrame, [10, 45], [-30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const frameOpacity = interpolate(localFrame, [20, 55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const frameY = interpolate(localFrame, [20, 55], [40, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        transform: `translateY(${sectionReveal}%)`,
        backgroundColor: "#FAFAFA",
        zIndex: 20,
      } as React.CSSProperties}
    >

      {/* Two-column layout */}
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: "48px",
          padding: "0 40px",
          zIndex: 10,
        } as React.CSSProperties}
      >
        {/* Left: text */}
        <div
          style={{
            flex: "1 1 0",
            maxWidth: "380px",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            opacity: textOpacity,
            transform: `translateX(${textX}px)`,
          }}
        >
          <span
            style={{
              fontSize: "13px",
              fontWeight: 700,
              color: BRAND_ORANGE,
              textTransform: "uppercase",
              letterSpacing: "2.5px",
            }}
          >
            Tampilan Website
          </span>
          <h2
            style={{
              fontSize: "44px",
              fontWeight: 800,
              color: "#18181B",
              lineHeight: 1.15,
              margin: 0,
            }}
          >
            Sederhana &amp;{" "}
            <span style={{ color: BRAND_ORANGE }}>Mudah</span> Digunakan
          </h2>
          <p
            style={{
              fontSize: "19px",
              color: "#52525B",
              lineHeight: 1.65,
              margin: 0,
            }}
          >
            Dengan tampilan yang sederhana, memudahkan pembeli untuk melakukan
            transaksi.
          </p>
          <div
            style={{
              width: "56px",
              height: "4px",
              background: BRAND_ORANGE,
              borderRadius: "2px",
              marginTop: "6px",
            }}
          />
        </div>

        {/* Right: browser mockup with scrolling page */}
        <div
          style={{
            flex: "0 0 auto",
            width: FRAME_W,
            height: FRAME_H,
            borderRadius: "16px",
            background: WHITE,
            boxShadow: "0 30px 80px rgba(0,0,0,0.16)",
            border: "1px solid #E4E4E7",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            opacity: frameOpacity,
            transform: `translateY(${frameY}px)`,
          }}
        >
          {/* Browser chrome */}
          <div
            style={{
              height: "36px",
              background: "#F4F4F5",
              borderBottom: "1px solid #E4E4E7",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "0 14px",
              flexShrink: 0,
            }}
          >
            <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#FCA5A5" }} />
            <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#FCD34D" }} />
            <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#86EFAC" }} />
            <div
              style={{
                marginLeft: "10px",
                flex: 1,
                height: "20px",
                background: WHITE,
                borderRadius: "6px",
                border: "1px solid #E4E4E7",
                display: "flex",
                alignItems: "center",
                padding: "0 10px",
                fontSize: "11px",
                color: "#71717A",
              }}
            >
              ungkepansn.com
            </div>
          </div>

          {/* Scrolling viewport */}
          <div style={{ position: "relative", flex: 1, overflow: "hidden" }}>
            <img
              src={BERANDA_IMG}
              alt="Beranda Ungkepan SN"
              style={{
                width: `${FRAME_W}px`,
                height: "auto",
                display: "block",
                transform: `translateY(${scrollY}px)`,
              }}
            />
          </div>
        </div>
      </AbsoluteFill>

      {/* Shop owner - bottom right corner */}
      <div
        style={{
          position: "absolute",
          right: 10,
          bottom: -14,
          zIndex: 20,
          opacity: frameOpacity,
        }}
      >
        <ShopOwnerCharacter size={160} />
      </div>
    </AbsoluteFill>
  );
};

// Product & Favorite Section - two-column showcase
const BrowserCard = ({
  image,
  alt,
  address,
  height = 300,
  scrollY = 0,
  imgWidth,
  imgScale = 1,
}: {
  image: string;
  alt: string;
  address: string;
  height?: number;
  scrollY?: number;
  imgWidth?: number;
  imgScale?: number;
}) => {
  return (
    <div
      style={{
        width: "100%",
        height,
        borderRadius: "14px",
        background: WHITE,
        border: "1px solid #E4E4E7",
        boxShadow: "0 20px 50px rgba(0,0,0,0.12)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Browser chrome */}
      <div
        style={{
          height: "32px",
          background: "#F4F4F5",
          borderBottom: "1px solid #E4E4E7",
          display: "flex",
          alignItems: "center",
          gap: "7px",
          padding: "0 12px",
          flexShrink: 0,
        }}
      >
        <span style={{ width: "9px", height: "9px", borderRadius: "50%", background: "#FCA5A5" }} />
        <span style={{ width: "9px", height: "9px", borderRadius: "50%", background: "#FCD34D" }} />
        <span style={{ width: "9px", height: "9px", borderRadius: "50%", background: "#86EFAC" }} />
        <div
          style={{
            marginLeft: "8px",
            flex: 1,
            height: "18px",
            background: WHITE,
            borderRadius: "5px",
            border: "1px solid #E4E4E7",
            display: "flex",
            alignItems: "center",
            padding: "0 9px",
            fontSize: "10px",
            color: "#71717A",
          }}
        >
          {address}
        </div>
      </div>

      {/* Viewport */}
      <div style={{ position: "relative", flex: 1, overflow: "hidden" }}>
        <img
          src={image}
          alt={alt}
          style={{
            width: imgWidth ? `${imgWidth}px` : "100%",
            height: "auto",
            display: "block",
            transform: scrollY !== 0
              ? `translateY(${scrollY}px) scale(${imgScale})`
              : `scale(${imgScale})`,
            transformOrigin: "top center",
          }}
        />
      </div>
    </div>
  );
};

const ProductFavoriteSection = ({ frameStart = 900 }: { frameStart?: number }) => {
  const frame = useCurrentFrame();
  const localFrame = frame - frameStart;
  if (localFrame < 0) return null;

  // Slide up over previous section
  const sectionReveal = interpolate(localFrame, [0, 45], [100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Header entrance
  const headerOpacity = interpolate(localFrame, [10, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const headerY = interpolate(localFrame, [10, 45], [24, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Columns entrance (left from left, right from right)
  const leftOpacity = interpolate(localFrame, [25, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const leftX = interpolate(localFrame, [25, 60], [-40, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const rightOpacity = interpolate(localFrame, [35, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rightX = interpolate(localFrame, [35, 70], [40, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Gentle scroll inside mockups
  const productsScroll = interpolate(localFrame, [20, 340], [0, -110], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const favoritScroll = interpolate(localFrame, [20, 340], [0, -70], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        transform: `translateY(${sectionReveal}%)`,
        backgroundColor: "#FAFAFA",
        zIndex: 30,
      } as React.CSSProperties}
    >
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 60px",
          gap: "28px",
          zIndex: 10,
        } as React.CSSProperties}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "8px",
            textAlign: "center",
            opacity: headerOpacity,
            transform: `translateY(${headerY}px)`,
          }}
        >
          <span
            style={{
              fontSize: "13px",
              fontWeight: 700,
              color: BRAND_ORANGE,
              textTransform: "uppercase",
              letterSpacing: "2.5px",
            }}
          >
            Jelajahi Katalog
          </span>
          <h2
            style={{
              fontSize: "38px",
              fontWeight: 800,
              color: "#18181B",
              lineHeight: 1.15,
              margin: 0,
            }}
          >
            Produk Lengkap &amp;{" "}
            <span style={{ color: BRAND_ORANGE }}>Favorit</span> Pilihanmu
          </h2>
        </div>

        {/* Two columns */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "stretch",
            justifyContent: "center",
            gap: "48px",
            width: "100%",
            maxWidth: "1100px",
          }}
        >
          {/* Left: Produk */}
          <div
            style={{
              flex: "1 1 0",
              maxWidth: "520px",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              opacity: leftOpacity,
              transform: `translateX(${leftX}px)`,
            }}
          >
            <BrowserCard
              image={PRODUCTS_IMG}
              alt="Halaman Produk Ungkepan SN"
              address="ungkepansn.com/produk"
              height={300}
              scrollY={productsScroll}
            />
            <span
              style={{
                alignSelf: "flex-start",
                padding: "5px 12px",
                background: "rgba(234,88,12,0.1)",
                color: BRAND_ORANGE,
                borderRadius: "9999px",
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "1.5px",
              }}
            >
              KATALOG PRODUK
            </span>
            <h3
              style={{
                fontSize: "26px",
                fontWeight: 800,
                color: "#18181B",
                margin: 0,
                lineHeight: 1.2,
              }}
            >
              Harga Ramah Kantong
            </h3>
            <p
              style={{
                fontSize: "16px",
                color: "#52525B",
                lineHeight: 1.6,
                margin: 0,
              }}
            >
              Aneka lauk ungkepan dan frozen food mulai Rp 20.000. Enak, porsi
              pas, dan tetap hemat untuk makan sehari-hari.
            </p>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "15px",
                fontWeight: 700,
                color: BRAND_ORANGE,
              }}
            >
              <span
                style={{
                  width: "7px",
                  height: "7px",
                  borderRadius: "50%",
                  background: BRAND_ORANGE,
                }}
              />
              Mulai Rp 20.000
            </div>
          </div>

          {/* Right: Favorit */}
          <div
            style={{
              flex: "1 1 0",
              maxWidth: "520px",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              opacity: rightOpacity,
              transform: `translateX(${rightX}px)`,
            }}
          >
            <BrowserCard
              image={FAVORIT_IMG}
              alt="Halaman Favorit Ungkepan SN"
              address="ungkepansn.com/favorit"
              height={300}
              scrollY={favoritScroll}
            />
            <span
              style={{
                alignSelf: "flex-start",
                padding: "5px 12px",
                background: "rgba(234,88,12,0.1)",
                color: BRAND_ORANGE,
                borderRadius: "9999px",
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "1.5px",
              }}
            >
              FAVORIT SAYA
            </span>
            <h3
              style={{
                fontSize: "26px",
                fontWeight: 800,
                color: "#18181B",
                margin: 0,
                lineHeight: 1.2,
              }}
            >
              Simpan, Pesan Lagi Tanpa Ribet
            </h3>
            <p
              style={{
                fontSize: "16px",
                color: "#52525B",
                lineHeight: 1.6,
                margin: 0,
              }}
            >
              Tandai produk favoritmu dengan ikon hati. Saat ingin beli lagi,
              tinggal buka halaman Favorit — tidak perlu mencari dari awal.
            </p>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "15px",
                fontWeight: 700,
                color: BRAND_ORANGE,
              }}
            >
              <span style={{ fontSize: "15px" }}>❤</span>
              Produk tersimpan
            </div>
          </div>
        </div>
      </AbsoluteFill>

      {/* Shop owner - bottom right corner */}
      <div
        style={{
          position: "absolute",
          right: 10,
          bottom: -14,
          zIndex: 20,
          opacity: rightOpacity,
        }}
      >
        <ShopOwnerCharacter size={150} />
      </div>
    </AbsoluteFill>
  );
};

// Question & Answer dialog section - customer asks, shop owner answers
const QuestionSection = ({ frameStart = 1260 }: { frameStart?: number }) => {
  const frame = useCurrentFrame();
  const localFrame = frame - frameStart;
  if (localFrame < 0) return null;

  // Slide up over previous section
  const sectionReveal = interpolate(localFrame, [0, 45], [100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Dialog beats: customer -> owner -> happy customer
  const BEAT = 120;
  const activeIndex = Math.min(2, Math.floor(localFrame / BEAT));
  const beatLocal = localFrame - activeIndex * BEAT;

  const beatOpacity = interpolate(
    beatLocal,
    [0, 12, BEAT - 12, BEAT],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const beatY = interpolate(beatLocal, [0, 14], [18, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const dialogues = [
    {
      speaker: "Pelanggan",
      text: "Tapi aku mau simpan ungkepannya buat 1 bulan…",
      side: "left" as const,
    },
    {
      speaker: "Pemilik Ungkepan SN",
      text: "Wah pas banget! Produk kita bisa disimpan selama 2 bulan di kulkas maupun freezer.",
      side: "right" as const,
    },
    {
      speaker: "Pelanggan",
      text: "Enak banget ya! Kalau begitu aku mau beli buat stok bulan ini.",
      side: "left" as const,
    },
  ];
  const dialogue = dialogues[activeIndex];
  const customerHappy = activeIndex === 2;

  // Customer mood flips to happy from beat 3
  const customerMood = customerHappy ? "happy" : "confused";

  // Characters entrance
  const charOpacity = interpolate(localFrame, [15, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        transform: `translateY(${sectionReveal}%)`,
        backgroundColor: BRAND_DARK,
        zIndex: 40,
      } as React.CSSProperties}
    >
      {/* Dot pattern */}
      <AbsoluteFill
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 20%, ${BRAND_ORANGE} 1px, transparent 1px),
            radial-gradient(circle at 80% 80%, ${BRAND_ORANGE} 1px, transparent 1px),
            radial-gradient(circle at 40% 60%, ${BRAND_ORANGE} 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
          opacity: 0.06,
          zIndex: 0,
        } as React.CSSProperties}
      />

      {/* Header */}
      <div
        style={{
          position: "absolute",
          top: "8%",
          left: 0,
          right: 0,
          textAlign: "center",
          zIndex: 10,
          opacity: charOpacity,
        }}
      >
        <span
          style={{
            fontSize: "13px",
            fontWeight: 700,
            color: BRAND_ORANGE_LIGHT,
            textTransform: "uppercase",
            letterSpacing: "2.5px",
          }}
        >
          Tanya Jawab
        </span>
      </div>

      {/* Speech bubble */}
      <div
        style={{
          position: "absolute",
          top: "16%",
          left: dialogue.side === "left" ? "12%" : "auto",
          right: dialogue.side === "right" ? "12%" : "auto",
          width: "52%",
          maxWidth: "620px",
          zIndex: 12,
          opacity: beatOpacity,
          transform: `translateY(${beatY}px)`,
        }}
      >
        <div
          style={{
            fontSize: "12px",
            fontWeight: 700,
            color: BRAND_ORANGE_LIGHT,
            textTransform: "uppercase",
            letterSpacing: "1.5px",
            marginBottom: "8px",
            textAlign: dialogue.side === "left" ? "left" : "right",
          }}
        >
          {dialogue.speaker}
        </div>
        <div
          style={{
            position: "relative",
            padding: "24px 28px",
            borderRadius: "20px",
            background: dialogue.side === "left" ? WHITE : BRAND_ORANGE,
            color: dialogue.side === "left" ? "#27272A" : WHITE,
            fontSize: "23px",
            fontWeight: 600,
            lineHeight: 1.45,
            boxShadow: "0 20px 50px rgba(0,0,0,0.3)",
          }}
        >
          {dialogue.text}
          {/* Tail */}
          <div
            style={{
              position: "absolute",
              bottom: "-14px",
              left: dialogue.side === "left" ? "48px" : "auto",
              right: dialogue.side === "right" ? "48px" : "auto",
              width: 0,
              height: 0,
              borderLeft: "14px solid transparent",
              borderRight: "14px solid transparent",
              borderTop: `14px solid ${dialogue.side === "left" ? WHITE : BRAND_ORANGE}`,
            }}
          />
        </div>
      </div>

      {/* Characters at bottom */}
      <div
        style={{
          position: "absolute",
          bottom: "4%",
          left: 0,
          right: 0,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          padding: "0 18%",
          zIndex: 10,
          opacity: charOpacity,
        }}
      >
        <ConfusedCharacter size={230} mood={customerMood} />
        <ShopOwnerCharacter size={250} />
      </div>
    </AbsoluteFill>
  );
};

// Small numbered step badge
const StepBadge = ({ index, active }: { index: number; active: boolean }) => (
  <div
    style={{
      width: 34,
      height: 34,
      borderRadius: "50%",
      flexShrink: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 15,
      fontWeight: 800,
      background: active ? BRAND_ORANGE : "#E4E4E7",
      color: active ? WHITE : "#71717A",
      transition: "none",
    }}
  >
    {index}
  </div>
);

// Success check card
const SuccessCard = ({ scale }: { scale: number }) => (
  <div
    style={{
      width: 360,
      padding: "28px 26px",
      background: WHITE,
      borderRadius: 22,
      boxShadow: "0 30px 70px rgba(0,0,0,0.3)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 12,
      textAlign: "center",
      transform: `scale(${scale})`,
    }}
  >
    <svg width="72" height="72" viewBox="0 0 72 72">
      <circle cx="36" cy="36" r="34" fill="#22C55E" />
      <path
        d="M22 37 L32 47 L51 27"
        stroke={WHITE}
        strokeWidth="6"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
    <div style={{ fontSize: 22, fontWeight: 800, color: "#18181B" }}>
      Pembayaran Berhasil!
    </div>
    <div style={{ fontSize: 14, color: "#52525B", lineHeight: 1.5 }}>
      Pesananmu sedang disiapkan. Terima kasih sudah belanja di Ungkepan SN!
    </div>
  </div>
);

// Checkout flow section - step by step purchase journey
const CheckoutFlowSection = ({ frameStart = 1620 }: { frameStart?: number }) => {
  const frame = useCurrentFrame();
  const localFrame = frame - frameStart;
  if (localFrame < 0) return null;

  // Slide up over previous section
  const sectionReveal = interpolate(localFrame, [0, 45], [100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Step timing (frames relative to section start)
  const S1 = 0;    // products
  const S1E = 150;
  const S2 = 150;  // detail + scroll to buy button
  const S2E = 300;
  const S3 = 300;  // quantity modal
  const S3E = 450;
  const S4 = 450;  // checkout form + payment method
  const S4E = 660;
  const S5 = 660;  // select payment popup
  const S5E = 750;
  const S6 = 750;  // success
  const S6E = 900;

  // Cross-fade helper
  const fadeIn = (start: number, len = 15) =>
    interpolate(localFrame, [start, start + len], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  const fadeOut = (end: number, len = 15) =>
    interpolate(localFrame, [end - len, end], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  // Step 1: products page
  const op1 = Math.min(fadeIn(S1), fadeOut(S1E));
  const scroll1 = interpolate(localFrame, [S1, S1E], [0, -60], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Step 2: detail page scrolls down so "Beli Sekarang" (≈30% down the image)
  // lands near the middle of the viewport.
  const op2 = Math.min(fadeIn(S2), fadeOut(S2E));
  const scroll2 = interpolate(localFrame, [S2 + 10, S2E - 10], [0, -150], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Step 3: quantity modal over the detail page
  const op3 = Math.min(fadeIn(S3), fadeOut(S3E));

  // Step 4: checkout form scrolling through data -> payment method
  const op4 = Math.min(fadeIn(S4), fadeOut(S4E));
  const scroll4 = interpolate(localFrame, [S4 + 15, S4E - 30], [0, -360], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  // second half highlights payment method cards
  const methodFocus = interpolate(localFrame, [S4 + 110, S4 + 140], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Step 5: select payment popup
  const op5 = Math.min(fadeIn(S5), localFrame >= S6 ? 1 : fadeOut(S5E));
  const popupScale = interpolate(localFrame, [S5, S5 + 18], [0.82, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });

  // Step 6: success card
  const op6 = fadeIn(S6, 20);
  const successScale = interpolate(localFrame, [S6 + 5, S6 + 30], [0.7, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.5)),
  });

  // Step list (left column)
  const steps = [
    { n: 1, title: "Buka Halaman Produk", from: S1, to: S1E },
    { n: 2, title: "Lihat Detail Produk", from: S2, to: S2E },
    { n: 3, title: "Atur Jumlah", from: S3, to: S3E },
    { n: 4, title: "Isi Data & Metode Bayar", from: S4, to: S4E },
    { n: 5, title: "Pilih Pembayaran", from: S5, to: S5E },
    { n: 6, title: "Pembayaran Berhasil", from: S6, to: S6E },
  ];

  // Left-column "active step" copy
  const activeStep = localFrame < S1E ? 0
    : localFrame < S2E ? 1
    : localFrame < S3E ? 2
    : localFrame < S4E ? 3
    : localFrame < S5E ? 4
    : 5;

  const descriptions = [
    "Pilih produk favoritmu dari katalog.",
    "Baca detail, berat, dan cara penyajian. Setelah yakin, klik Beli Sekarang.",
    "Masukkan jumlah yang mau kamu beli, lalu klik Checkout.",
    methodFocus > 0.5
      ? "Pilih pembayaran: COD bayar saat barang tiba, atau cashless (transfer, QRIS, e-wallet)."
      : "Isi data diri & alamat — sebentar saja, simpel banget.",
    "Pilih metode pembayaran, lalu selesaikan pembayaran.",
    "Selesai! Pesananmu langsung diproses.",
  ];

  // Owner pops up near start of section
  const ownerOpacity = fadeIn(30, 25);
  const ownerY = interpolate(localFrame, [30, 55], [40, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.3)),
  });

  return (
    <AbsoluteFill
      style={{
        transform: `translateY(${sectionReveal}%)`,
        backgroundColor: "#FAFAFA",
        zIndex: 50,
      } as React.CSSProperties}
    >
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: 56,
          padding: "0 70px",
          zIndex: 10,
        } as React.CSSProperties}
      >
        {/* Left: steps + copy */}
        <div
          style={{
            flex: "0 0 420px",
            maxWidth: 420,
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          <span
            style={{
              fontSize: 13,
              fontWeight: 700,
              color: BRAND_ORANGE,
              textTransform: "uppercase",
              letterSpacing: 2.5,
            }}
          >
            Alur Pemesanan
          </span>
          <h2
            style={{
              fontSize: 36,
              fontWeight: 800,
              color: "#18181B",
              lineHeight: 1.15,
              margin: 0,
            }}
          >
            Belanja Sampai{" "}
            <span style={{ color: BRAND_ORANGE }}>Pembayaran</span> Selesai
          </h2>

          {/* Step list */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 4 }}>
            {steps.map((s, i) => {
              const active = i === activeStep;
              const done = i < activeStep;
              return (
                <div
                  key={s.n}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "7px 12px",
                    borderRadius: 10,
                    background: active ? "rgba(234,88,12,0.08)" : "transparent",
                  }}
                >
                  <StepBadge index={s.n} active={active || done} />
                  <span
                    style={{
                      fontSize: 15,
                      fontWeight: active ? 700 : 500,
                      color: active ? BRAND_ORANGE : "#71717A",
                    }}
                  >
                    {s.title}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Active description */}
          <p
            style={{
              fontSize: 16,
              color: "#52525B",
              lineHeight: 1.55,
              margin: 0,
              borderLeft: `3px solid ${BRAND_ORANGE}`,
              paddingLeft: 14,
              minHeight: 74,
            }}
          >
            {descriptions[activeStep]}
          </p>
        </div>

        {/* Right: screen mockup */}
        <div style={{ position: "relative", flex: "0 0 640px", height: 430 }}>
          {/* Step 1 - products */}
          <div style={{ position: "absolute", inset: 0, opacity: op1 }}>
            <BrowserCard
              image={PRODUCTS_IMG}
              alt="Halaman produk"
              address="ungkepansn.com/produk"
              height={430}
              scrollY={scroll1}
            />
          </div>

          {/* Step 2 - detail */}
          <div style={{ position: "absolute", inset: 0, opacity: op2 }}>
            <BrowserCard
              image={DETAIL_IMG}
              alt="Detail produk"
              address="ungkepansn.com/produk/usus"
              height={430}
              scrollY={scroll2}
            />
          </div>

          {/* Step 3 - quantity modal over the detail page */}
          <div style={{ position: "absolute", inset: 0, opacity: op3 }}>
            <BrowserCard
              image={DETAIL_IMG}
              alt="Halaman detail produk"
              address="ungkepansn.com/produk/usus"
              height={430}
              scrollY={-40}
            />
            {/* Dim backdrop */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "rgba(0,0,0,0.45)",
                borderRadius: 14,
              }}
            />
            {/* Quantity modal */}
            <img
              src={DETAIL_QTY_IMG}
              alt="Atur jumlah pembelian"
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                height: 380,
                width: "auto",
                borderRadius: 12,
                boxShadow: "0 24px 60px rgba(0,0,0,0.35)",
              }}
            />
          </div>

          {/* Step 4 - checkout form */}
          <div style={{ position: "absolute", inset: 0, opacity: op4 }}>
            <BrowserCard
              image={CHECKOUT_IMG}
              alt="Halaman checkout"
              address="ungkepansn.com/checkout"
              height={430}
              scrollY={scroll4}
            />
            {/* Method highlight outline (payment method cards area) */}
            <div
              style={{
                position: "absolute",
                left: 130,
                right: 265,
                top: 230,
                height: 105,
                border: `2px solid ${BRAND_ORANGE}`,
                borderRadius: 12,
                opacity: methodFocus * 0.9,
                pointerEvents: "none",
              }}
            />
          </div>

          {/* Step 5 & 6 - payment popup */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: Math.max(op5, op6),
            }}
          >
            <BrowserCard
              image={CHECKOUT_IMG}
              alt="Halaman checkout"
              address="ungkepansn.com/checkout"
              height={430}
              scrollY={-880}
            />
            {/* Backdrop */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "rgba(0,0,0,0.45)",
                borderRadius: 14,
                opacity: Math.max(op5, op6),
              }}
            />
            {/* Midtrans popup */}
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: `translate(-50%, -50%) scale(${popupScale})`,
                opacity: op5,
                height: 380,
                borderRadius: 12,
                overflow: "hidden",
                boxShadow: "0 30px 80px rgba(0,0,0,0.5)",
              }}
            >
              <img
                src={SELECTPAY_IMG}
                alt="Pilih metode pembayaran"
                style={{ height: "100%", width: "auto", display: "block" }}
              />
            </div>
          </div>

          {/* Step 6 - success card */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              opacity: op6,
              zIndex: 5,
            }}
          >
            <SuccessCard scale={successScale} />
          </div>
        </div>
      </AbsoluteFill>

      {/* Shop owner explaining - bottom right corner */}
      <div
        style={{
          position: "absolute",
          right: 26,
          bottom: 0,
          zIndex: 20,
          opacity: ownerOpacity,
          transform: `translateY(${ownerY}px)`,
        }}
      >
        <ShopOwnerCharacter size={180} />
      </div>
    </AbsoluteFill>
  );
};

// Order history section - track orders, owner explains, customer wows
const OrderHistorySection = ({ frameStart = 2520 }: { frameStart?: number }) => {
  const frame = useCurrentFrame();
  const localFrame = frame - frameStart;
  if (localFrame < 0) return null;

  const sectionReveal = interpolate(localFrame, [0, 45], [100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const contentOpacity = interpolate(localFrame, [15, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const contentY = interpolate(localFrame, [15, 50], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Slow scroll through order list (image is shorter than frame -> upscale, gentle drift)
  const scrollY = interpolate(localFrame, [30, 280], [0, -46], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Customer "wow" pops in from left
  const customerOpacity = interpolate(localFrame, [40, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const customerX = interpolate(localFrame, [40, 75], [-50, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.3)),
  });

  // Owner explains from bottom right
  const ownerOpacity = interpolate(localFrame, [25, 55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ownerY = interpolate(localFrame, [25, 55], [40, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.3)),
  });

  return (
    <AbsoluteFill
      style={{
        transform: `translateY(${sectionReveal}%)`,
        backgroundColor: "#FAFAFA",
        zIndex: 60,
      } as React.CSSProperties}
    >
      {/* Main content */}
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: 56,
          padding: "0 70px",
          zIndex: 10,
        } as React.CSSProperties}
      >
        {/* Left text */}
        <div
          style={{
            flex: "0 0 400px",
            maxWidth: 400,
            display: "flex",
            flexDirection: "column",
            gap: 18,
            opacity: contentOpacity,
            transform: `translateY(${contentY}px)`,
          }}
        >
          <span
            style={{
              fontSize: 13,
              fontWeight: 700,
              color: BRAND_ORANGE,
              textTransform: "uppercase",
              letterSpacing: 2.5,
            }}
          >
            Pantau Pesanan
          </span>
          <h2
            style={{
              fontSize: 36,
              fontWeight: 800,
              color: "#18181B",
              lineHeight: 1.15,
              margin: 0,
            }}
          >
            Lihat Riwayat &amp;{" "}
            <span style={{ color: BRAND_ORANGE }}>Status</span> Pesanan
          </h2>
          <p
            style={{
              fontSize: 17,
              color: "#52525B",
              lineHeight: 1.6,
              margin: 0,
            }}
          >
            Setelah itu kalian bisa melihat riwayat pesanan dan memantau pesanan —
            dari diproses, dikirim, sampai selesai.
          </p>
          <div
            style={{
              display: "flex",
              gap: 10,
              marginTop: 4,
              flexWrap: "wrap",
            }}
          >
            {["Diproses", "Dikirim", "Selesai"].map((s) => (
              <span
                key={s}
                style={{
                  padding: "6px 14px",
                  borderRadius: 9999,
                  background: "rgba(234,88,12,0.1)",
                  color: BRAND_ORANGE,
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* Right: browser mockup of order history */}
        <div style={{ flex: "0 0 620px", height: 430 }}>
          <BrowserCard
            image={RIWAYAT_IMG}
            alt="Riwayat pesanan"
            address="ungkepansn.com/pesanan"
            height={430}
            scrollY={scrollY}
            imgScale={1.28}
          />
        </div>
      </AbsoluteFill>

      {/* Customer wow - bottom left */}
      <div
        style={{
          position: "absolute",
          left: 30,
          bottom: 0,
          zIndex: 20,
          opacity: customerOpacity,
          transform: `translateX(${customerX}px)`,
        }}
      >
        <ConfusedCharacter size={190} mood="wow" />
      </div>

      {/* Shop owner explaining - bottom right */}
      <div
        style={{
          position: "absolute",
          right: 26,
          bottom: 0,
          zIndex: 20,
          opacity: ownerOpacity,
          transform: `translateY(${ownerY}px)`,
        }}
      >
        <ShopOwnerCharacter size={180} />
      </div>
    </AbsoluteFill>
  );
};

// Food ready section - "just cook 10 minutes", customer cheering with plate
const FoodReadySection = ({ frameStart = 2760 }: { frameStart?: number }) => {
  const frame = useCurrentFrame();
  const localFrame = frame - frameStart;
  if (localFrame < 0) return null;

  const sectionReveal = interpolate(localFrame, [0, 45], [100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const textOpacity = interpolate(localFrame, [15, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const textY = interpolate(localFrame, [15, 50], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Plate of food: zoom-in + slight rise
  const foodScale = interpolate(localFrame, [10, 70], [0.82, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.15)),
  });
  const foodOpacity = interpolate(localFrame, [10, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Slow Ken Burns drift
  const foodDrift = interpolate(localFrame, [0, 300], [0, -14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Cheering customer slides up from bottom-left
  const customerOpacity = interpolate(localFrame, [45, 80], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const customerY = interpolate(localFrame, [45, 85], [70, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.4)),
  });
  // Little jump loop for excitement
  const jump = Math.abs(Math.sin((localFrame - 45) / 22)) * -10;

  return (
    <AbsoluteFill
      style={{
        transform: `translateY(${sectionReveal}%)`,
        backgroundColor: BRAND_DARK,
        zIndex: 70,
      } as React.CSSProperties}
    >
      <AbsoluteFill
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 20%, ${BRAND_ORANGE} 1px, transparent 1px),
            radial-gradient(circle at 80% 80%, ${BRAND_ORANGE} 1px, transparent 1px),
            radial-gradient(circle at 40% 60%, ${BRAND_ORANGE} 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
          opacity: 0.06,
          zIndex: 0,
        } as React.CSSProperties}
      />

      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: 70,
          padding: "0 90px 0 170px",
          zIndex: 10,
        } as React.CSSProperties}
      >
        {/* Left text */}
        <div
          style={{
            flex: "0 0 430px",
            maxWidth: 430,
            display: "flex",
            flexDirection: "column",
            gap: 18,
            opacity: textOpacity,
            transform: `translateY(${textY}px)`,
          }}
        >
          <span
            style={{
              fontSize: 13,
              fontWeight: 700,
              color: BRAND_ORANGE_LIGHT,
              textTransform: "uppercase",
              letterSpacing: 2.5,
            }}
          >
            Siap Disantap
          </span>
          <h2
            style={{
              fontSize: 42,
              fontWeight: 800,
              color: WHITE,
              lineHeight: 1.15,
              margin: 0,
            }}
          >
            Makanan Sudah Datang,
            <br />
            <span style={{ color: BRAND_ORANGE_LIGHT }}>
              Tinggal Masak 10 Menit!
            </span>
          </h2>
          <p
            style={{
              fontSize: 18,
              color: "rgba(255,255,255,0.8)",
              lineHeight: 1.6,
              margin: 0,
            }}
          >
            Cukup panaskan atau kukus sebentar, lauk ungkepan siap menemani
            makanmu. Praktis, hemat waktu, rasa tetap juara.
          </p>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginTop: 6,
            }}
          >
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "10px 18px",
                background: BRAND_ORANGE,
                color: WHITE,
                borderRadius: 10,
                fontSize: 15,
                fontWeight: 700,
              }}
            >
              ⏱ 10 menit saja
            </span>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "10px 18px",
                background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.2)",
                color: WHITE,
                borderRadius: 10,
                fontSize: 15,
                fontWeight: 600,
              }}
            >
              🍽 Rasa rumahan
            </span>
          </div>
        </div>

        {/* Right: food photo card */}
        <div
          style={{
            flexShrink: 0,
            opacity: foodOpacity,
            transform: `scale(${foodScale}) translateY(${foodDrift}px)`,
          }}
        >
          <div
            style={{
              width: 430,
              height: 430,
              borderRadius: 26,
              overflow: "hidden",
              boxShadow: "0 40px 90px rgba(0,0,0,0.5)",
              border: "3px solid rgba(255,255,255,0.12)",
            }}
          >
            <img
              src={ROLADE_IMG}
              alt="Rolade ungkepan siap disantap"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </div>
        </div>
      </AbsoluteFill>

      {/* Cheering customer - bottom left, clear of the text column */}
      <div
        style={{
          position: "absolute",
          left: 10,
          bottom: -30,
          zIndex: 20,
          opacity: customerOpacity,
          transform: `translateY(${customerY + jump}px)`,
        }}
      >
        <ConfusedCharacter size={175} mood="excited" />
      </div>
    </AbsoluteFill>
  );
};

// Closing section - contact info cards on black
const ClosingSection = ({ frameStart = 3120 }: { frameStart?: number }) => {
  const frame = useCurrentFrame();
  const localFrame = frame - frameStart;
  if (localFrame < 0) return null;

  // Three animated lines
  const lineStyle = (start: number) => {
    const opacity = interpolate(localFrame, [start, start + 30], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const y = interpolate(localFrame, [start, start + 30], [24, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    return { opacity, transform: `translateY(${y}px)` };
  };

  // Underline grow under "menikmati"
  const underlineWidth = interpolate(localFrame, [120, 160], [0, 120], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Cards stagger
  const cardStyle = (start: number) => {
    const opacity = interpolate(localFrame, [start, start + 25], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const y = interpolate(localFrame, [start, start + 25], [16, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    const border = interpolate(localFrame, [start, start + 25, start + 60], [0, 1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return { opacity, transform: `translateY(${y}px)`, border };
  };

  // Logo closing
  const logoScale = interpolate(localFrame, [250, 285], [0.7, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.4)),
  });
  const logoOpacity = interpolate(localFrame, [250, 280], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const copyrightOpacity = interpolate(localFrame, [300, 330], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cards = [
    {
      key: "website",
      label: "WEBSITE",
      value: "ungkepansn.com",
      icon: (
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: 10,
            background: WHITE,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          <img
            src={LOGO_REFR}
            alt="Logo Ungkepan SN"
            style={{ width: 34, height: 34, objectFit: "contain" }}
          />
        </div>
      ),
    },
    {
      key: "instagram",
      label: "INSTAGRAM",
      value: "@ungkepansn_malang",
      icon: (
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: 10,
            background: "linear-gradient(135deg, #F58529 0%, #DD2A7B 50%, #8134AF 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="3" width="18" height="18" rx="5" stroke={WHITE} strokeWidth="2" />
            <circle cx="12" cy="12" r="4" stroke={WHITE} strokeWidth="2" />
            <circle cx="17.2" cy="6.8" r="1.2" fill={WHITE} />
          </svg>
        </div>
      ),
    },
    {
      key: "email",
      label: "EMAIL",
      value: "baarighadham0@gmail.com",
      icon: (
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: 10,
            background: BRAND_ORANGE,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="5" width="18" height="14" rx="2.5" stroke={WHITE} strokeWidth="2" />
            <path d="M4 7 L12 13 L20 7" stroke={WHITE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      ),
    },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#0A0A0A", zIndex: 80 }}>
      {/* Soft orange glow */}
      <AbsoluteFill
        style={{
          backgroundImage: `radial-gradient(ellipse at 50% 115%, rgba(234,88,12,0.28) 0%, rgba(10,10,10,0) 62%)`,
          zIndex: 0,
        } as React.CSSProperties}
      />

      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
          padding: "0 80px",
          zIndex: 10,
        } as React.CSSProperties}
      >
        {/* Line 1 */}
        <div style={lineStyle(10)}>
          <p
            style={{
              fontSize: 28,
              fontWeight: 400,
              color: "rgba(255,255,255,0.85)",
              margin: 0,
              textAlign: "center",
              lineHeight: 1.4,
            }}
          >
            Kunjungi website kami dengan perangkat yang kamu miliki
          </p>
        </div>

        {/* Line 2 */}
        <div style={lineStyle(50)}>
          <p
            style={{
              fontSize: 36,
              fontWeight: 700,
              color: WHITE,
              margin: 0,
              textAlign: "center",
              lineHeight: 1.3,
            }}
          >
            Ditunggu pesananmu
          </p>
        </div>

        {/* Line 3 with underline */}
        <div style={{ ...lineStyle(90), display: "flex", flexDirection: "column", alignItems: "center" }}>
          <p
            style={{
              fontSize: 40,
              fontWeight: 800,
              color: WHITE,
              margin: 0,
              textAlign: "center",
              lineHeight: 1.3,
            }}
          >
            Silahkan <span style={{ color: BRAND_ORANGE_LIGHT }}>menikmati</span>
          </p>
          <div
            style={{
              width: underlineWidth,
              height: 4,
              borderRadius: 2,
              background: BRAND_ORANGE,
              marginTop: 8,
            }}
          />
        </div>

        {/* Contact cards */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 12,
            marginTop: 28,
            alignItems: "center",
          }}
        >
          {cards.map((c, i) => {
            const st = cardStyle(160 + i * 30);
            return (
              <div
                key={c.key}
                style={{
                  width: 520,
                  height: 64,
                  borderRadius: 14,
                  background: "rgba(255,255,255,0.05)",
                  border: `1px solid ${st.border > 0 ? `rgba(234,88,12,${0.55 * st.border})` : "rgba(255,255,255,0.1)"}`,
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  padding: "0 18px",
                  opacity: st.opacity,
                  transform: st.transform,
                }}
              >
                {c.icon}
                <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 700,
                      color: "rgba(255,255,255,0.45)",
                      letterSpacing: 1.6,
                    }}
                  >
                    {c.label}
                  </span>
                  <span style={{ fontSize: 16, fontWeight: 600, color: WHITE }}>
                    {c.value}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Logo + brand closing */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginTop: 26,
            opacity: logoOpacity,
            transform: `scale(${logoScale})`,
          }}
        >
          <img
            src={LOGO_REFR}
            alt="Ungkepan SN"
            style={{ width: 46, height: 46, objectFit: "contain" }}
          />
          <span style={{ fontSize: 22, fontWeight: 800, color: WHITE }}>
            Ungkepan SN
          </span>
        </div>

        {/* Copyright */}
        <p
          style={{
            fontSize: 12,
            color: "rgba(255,255,255,0.35)",
            margin: 0,
            marginTop: 12,
            opacity: copyrightOpacity,
            textAlign: "center",
          }}
        >
          © 2026 Ungkepan SN — Dari hati ke masakan yang pasti.
        </p>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const MyComposition = () => {
  // Total: 3480 frames = 116s at 30fps
  // prolog 0-240, intro 240-540, scroll 540-900, produk & favorit 900-1260,
  // dialog 1260-1620, alur checkout 1620-2520, riwayat 2520-2760,
  // makanan siap 2760-3120, penutup 3120-3480
  return (
    <Composition
      id="UngkepanSN-Promo"
      component={MyComponent}
      durationInFrames={3480}
      fps={30}
      width={1280}
      height={720}
      calculateMetadata={calculateMetadata}
    />
  );
};

export const MyComponent: React.FC<Props> = () => {
  return (
    <AbsoluteFill
      style={{
        fontFamily,
        backgroundColor: BRAND_DARK,
      }}
    >
      <PrologSection frameStart={0} />
      <OpeningSection frameStart={240} />
      <ScrollShowcaseSection frameStart={540} />
      <ProductFavoriteSection frameStart={900} />
      <QuestionSection frameStart={1260} />
      <CheckoutFlowSection frameStart={1620} />
      <OrderHistorySection frameStart={2520} />
      <FoodReadySection frameStart={2760} />
      <ClosingSection frameStart={3120} />
    </AbsoluteFill>
  );
};