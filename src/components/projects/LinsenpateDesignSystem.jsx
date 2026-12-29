import { useState } from "react";
import { Reveal } from "../other/Reveal";
import "./LinsenpateDesignSystem.css";

// Every icon and logo is its own file, so the groups can wrap on any screen
const files = import.meta.glob("/src/assets/linsenpate/*", {
  eager: true,
  query: "?url",
  import: "default",
});
const asset = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [
    path.split("/").pop().replace(/\.\w+$/, ""),
    url,
  ])
);

const COLORS = [
  { title: "Brand", items: [
    ["Light Yellow", "#FEF17F"], ["Dark Yellow", "#FEE46D"],
    ["Light Blue", "#C5F8FF"], ["Dark Blue", "#83F1FF"], ["Lipstick Red", "#FF2D5E"],
  ] },
  { title: "Neutral", items: [
    ["White", "#FFFFFF"], ["Dark White", "#F1F1F1"], ["Grey", "#BDBDBD"],
    ["Dark Grey", "#606060"], ["Not Black", "#121212"], ["Black", "#000000"],
  ] },
  { title: "White overlays on Not Black", items: [
    ["2% White", 2], ["5% White", 5], ["7% White", 7], ["11% White", 11], ["20% White", 20],
  ] },
];

const ELEVATIONS = [2, 5, 7, 11];

const EMAIL = [
  { name: "Email H1", desktop: [72, 83], mobile: [54, 63] },
  { name: "Email H2", desktop: [50, 58], mobile: [42, 49] },
  { name: "Email H3", desktop: [44, 51], mobile: [50, 58] },
];

// name, font size, line height, letter spacing, style
const TYPE = [
  { title: "Headers", items: [
    ["H1", 34, 40, 0.6, "bold"], ["H2", 26, 35, 0.6, "bold"], ["H3", 22, 28, 0.6, "bold"],
    ["H4", 20, 24, 0.6, "bold"], ["H5", 18, 22, 0.6, "bold"], ["H6", 16, 20, 0.6, "bold"],
    ["H7", 14, 18, 0.6, "bold"],
  ] },
  { title: "Body", items: [
    ["Body XL", 20, 28, 0.6, ""], ["Body XL Link", 20, 28, 0.6, "link"],
    ["Body L", 18, 26, 0.6, ""], ["Body M", 16, 22, 0.6, ""],
    ["Body M Link", 16, 22, 0.6, "link"], ["Body S", 14, 18, 0.6, ""],
    ["Body S Link", 14, 18, 0.6, "link"],
  ] },
  { title: "Label", items: [
    ["Label", 12, 18, 0.3, ""], ["Label Bold", 12, 18, 0.3, "bold"],
    ["Label Caps", 12, 18, 0.3, "bold caps"],
  ] },
];
const STYLE_NAMES = {
  "": "Karla Regular",
  bold: "Karla Bold",
  link: "Karla Regular Underlined",
  "bold caps": "Karla Bold Caps",
};

const ICONS = [
  { title: "Navigation", items: ["chevron-left-l", "chevron-double", "chevron-left", "chevron-right", "chevron-down", "chevron-up", "close-s", "close-l", "dot-active", "dot", "menu", "filter"] },
  { title: "Account and cart", items: ["user-s", "user-m", "user-l", "cart-s", "cart-m", "cart-l", "edit", "trash"] },
  { title: "Service and delivery", items: ["phone-yellow", "phone-white", "phone-badge", "mail-yellow", "mail-white", "truck-s", "truck-l", "truck-badge", "piggy-s", "piggy-l"] },
  { title: "Form controls", items: ["radio", "radio-on", "checkbox", "checkbox-on"] },
  { title: "On light backgrounds", light: true, items: ["reorder", "list", "hide", "show", "download", "down-grey", "up-grey"] },
  { title: "Trust and offers", items: ["ehi", "dhl", "sale"] },
  { title: "Payment", items: ["amex", "apple", "klarna", "maestro", "mastercard", "paypal", "shop", "visa"] },
];
const LOGOS = ["logo-claim", "logo-l", "logo-s"];

const BUTTONS = [
  { name: "Main Action", kind: "main", text: "In den Warenkorb" },
  { name: "Secondary Action", kind: "second", text: "Einloggen und Werte laden" },
  { name: "On-page Action / Navigation", kind: "page", text: "Ändern", icon: "edit", hoverIcon: "edit-white" },
  { name: "Text Link", kind: "text", text: "Mehr Informationen", noHover: true },
];
const VARIATIONS = [
  { kind: "second", text: "Bezahlen mit", logo: "btn-apple-pay", alt: "Apple Pay" },
  { kind: "second", text: "Bezahlen mit", logo: "btn-google-pay", alt: "Google Pay" },
  { kind: "second", text: "Direkt zu", logo: "btn-paypal", alt: "PayPal" },
  { kind: "second", text: "Direkt zu", logo: "btn-shop-pay", alt: "Shop Pay" },
  { kind: "second", text: "Alle Bestellungen anzeigen", icon: "list" },
  { kind: "main", text: "Erneut bestellen", icon: "reorder" },
  { kind: "main small", text: "PDF-Rechnung", icon: "download" },
];

function Group({ title, children }) {
  return (
    <Reveal className="lpds-group">
      <h3>{title}</h3>
      {children}
    </Reveal>
  );
}

function Color({ name, value }) {
  const [copied, setCopied] = useState(false);
  const isOverlay = typeof value === "number";
  const css = isOverlay ? `rgb(255 255 255 / ${value}%)` : value;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(css);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      // Copying is a bonus: the value is always readable below the colour
    }
  };

  return (
    <button type="button" className="lpds-color" onClick={copy} aria-label={`Copy ${name}`}>
      <span
        className="lpds-swatch"
        style={isOverlay ? { background: `linear-gradient(${css}, ${css}), #121212` } : { background: css }}
      />
      <strong>{name}</strong>
      <small aria-live="polite">{copied ? "Copied" : isOverlay ? "on #121212" : value}</small>
    </button>
  );
}

function Button({ kind, text, icon, hoverIcon, logo, alt, hover }) {
  return (
    <button type="button" className={`lpds-button ${kind} ${hover ? "is-hover" : ""}`}>
      {icon && <img src={asset[hover && hoverIcon ? hoverIcon : icon]} alt="" />}
      <span>{text}</span>
      {logo && <img className="logo" src={asset[logo]} alt={alt} />}
    </button>
  );
}

export function LinsenpateDesignSystem() {
  return (
    <div className="lpds">
      <div className="lpds-inner">
        <Reveal>
          <h2>Design System</h2>
          <p>
            Here&apos;s a small sample of some of the pieces of the design system. The
            complete design system contained: colors, typography, shadows &amp;
            elevations, buttons, notifications, icons, images, components grouped in
            categories (menus, footers, banners, products, etc), and grids for mobile
            and desktop.
          </p>
        </Reveal>

        <Group title="Colors">
          {COLORS.map(({ title, items }) => (
            <div key={title} className="lpds-block">
              <h4>{title}</h4>
              <div className="lpds-colors">
                {items.map(([name, value]) => (
                  <Color key={name} name={name} value={value} />
                ))}
              </div>
            </div>
          ))}
        </Group>

        <Group title="Elevations and Shadows">
          <p>
            In the case of a dark themed design, the elevation is produced by the amount
            of white that the background has, that&apos;s why we have so many shades of
            grey as colors. However, all of these boxes/cards, can be even more elevated
            with a black shadow, like the one here as example.
          </p>
          <p>
            Read more here:{" "}
            <a href="https://material.io/design/color/dark-theme.html" target="_blank" rel="noopener noreferrer">
              Dark Theme by Material Design
            </a>
          </p>
          <div className="lpds-elevations">
            {ELEVATIONS.map((n) => (
              <div key={n} style={{ background: `linear-gradient(rgb(255 255 255 / ${n}%), rgb(255 255 255 / ${n}%)), #121212` }}>
                {n}% White
              </div>
            ))}
          </div>
        </Group>

        <Group title="Typography">
          <div className="lpds-block">
            <h4>Email Headers</h4>
            {EMAIL.map(({ name, desktop, mobile }) => (
              <div key={name} className="lpds-type">
                <span className="name">{name}</span>
                <span
                  className="sample bold switch"
                  style={{ "--d": `${desktop[0]}px`, "--dl": `${desktop[1]}px`, "--m": `${mobile[0]}px`, "--ml": `${mobile[1]}px` }}
                >
                  Karla Bold
                </span>
                <span className="spec">
                  <span className="for-mobile">Mobile {mobile.join(" / ")} px</span>
                  <span className="for-desktop">Desktop {desktop.join(" / ")} px</span>
                </span>
              </div>
            ))}
          </div>
          {TYPE.map(({ title, items }) => (
            <div key={title} className="lpds-block">
              <h4>{title}</h4>
              {items.map(([name, size, line, spacing, style]) => (
                <div key={name} className="lpds-type">
                  <span className="name">{name}</span>
                  <span className={`sample ${style}`} style={{ fontSize: size, lineHeight: `${line}px`, letterSpacing: spacing }}>
                    {STYLE_NAMES[style]}
                  </span>
                  <span className="spec">
                    {size} / {line} px, spacing {spacing} px
                  </span>
                </div>
              ))}
            </div>
          ))}
        </Group>

        <Group title="Icons & Logos">
          <div className="lpds-icon-groups">
            {ICONS.map(({ title, items, light }) => (
              <div key={title}>
                <h4>{title}</h4>
                <div className={`lpds-icons ${light ? "light" : ""}`}>
                  {items.map((name) => (
                    <img key={name} className={name} src={asset[name]} alt={name.replace(/-/g, " ")} />
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="lpds-logos">
            {LOGOS.map((name) => (
              <img key={name} src={asset[name]} alt="Der Linsenpate logo" />
            ))}
          </div>
        </Group>

        <Group title="Buttons">
          <div className="lpds-buttons">
            {BUTTONS.map(({ name, noHover, ...button }) => (
              <div key={name} className="lpds-button-row">
                <h4>{name}</h4>
                <Button {...button} />
                {!noHover && (
                  <div className="hover-state">
                    <Button {...button} hover />
                    <small>Hover</small>
                  </div>
                )}
              </div>
            ))}
          </div>
          <h4 className="lpds-variations-title">Button variations</h4>
          <div className="lpds-variations">
            {VARIATIONS.map((button) => (
              <Button key={button.logo || button.text} {...button} />
            ))}
          </div>
        </Group>
      </div>
    </div>
  );
}
