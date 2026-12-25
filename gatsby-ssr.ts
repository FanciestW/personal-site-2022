import type { GatsbySSR } from "gatsby";

export const onRenderBody: GatsbySSR["onRenderBody"] = ({
  setHtmlAttributes,
  setBodyAttributes,
}) => {
  setHtmlAttributes({ lang: "en", className: "motion-safe:scroll-smooth" });
  setBodyAttributes({
    className:
      "bg-canvas font-sans text-ink antialiased selection:bg-accent selection:text-white",
  });
};
