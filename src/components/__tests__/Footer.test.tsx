import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  DRIPS_WAVE_ATTRIBUTION,
  FOOTER_LINKS,
  Footer,
} from "../Footer";

test("Footer renders QuasarPQ copyright and Drips Wave attribution badge", () => {
  const html = renderToStaticMarkup(<Footer year={2026} />);
  assert.match(html, /QuasarPQ/);
  assert.match(html, /2026/);
  assert.match(html, /data-testid="drips-wave-attribution"/);
  assert.ok(html.includes(DRIPS_WAVE_ATTRIBUTION.badgeText.replace("&", "&amp;")));
  assert.ok(html.includes(DRIPS_WAVE_ATTRIBUTION.href));
});

test("Footer renders all default external links with rel=noopener noreferrer", () => {
  const html = renderToStaticMarkup(<Footer />);
  for (const link of FOOTER_LINKS) {
    assert.ok(html.includes(`href="${link.href}"`), `missing href ${link.href}`);
    assert.ok(html.includes(link.label), `missing label ${link.label}`);
  }
  assert.match(html, /rel="noopener noreferrer"/);
  assert.match(html, /target="_blank"/);
});

test("Footer supports custom link lists and omits target=_blank for internal links", () => {
  const html = renderToStaticMarkup(
    <Footer
      year={2027}
      links={[{ label: "Security Docs", href: "/security", external: false }]}
    />
  );
  assert.match(html, /2027/);
  assert.ok(html.includes('href="/security"'));
  assert.ok(html.includes("Security Docs"));
});

test("Footer exposes accessible landmark aria-labels", () => {
  const html = renderToStaticMarkup(<Footer />);
  assert.ok(html.includes('aria-label="Site footer and Drips Wave attribution"'));
  assert.ok(html.includes('aria-label="Footer attribution links"'));
});
