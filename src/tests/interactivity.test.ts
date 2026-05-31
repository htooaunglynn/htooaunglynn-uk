// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from "vitest";

// ── Pure helpers extracted for testing ───────────────────────────────────────

const smileFallbacks = [
  "Nice hover. You just unlocked bonus joy.",
  "You hover like an engineer with taste.",
  "That card felt appreciated.",
  "Micro-interaction approved.",
];

function randomSmileLine(): string {
  const index = Math.floor(Math.random() * smileFallbacks.length);
  return smileFallbacks[index];
}

function closestCheerTarget(node: EventTarget | null): Element | null {
  if (!(node instanceof Element)) return null;
  return node.closest("[data-cheer]");
}

function resetCardTilt(card: HTMLElement) {
  card.style.transform = "";
  card.style.boxShadow = "";
  card.style.setProperty("--shine-x", "50%");
  card.style.setProperty("--shine-y", "50%");
}

function calcScrollProgress(scrollY: number, scrollHeight: number, innerHeight: number): number {
  const scrollable = scrollHeight - innerHeight;
  const progress = scrollable > 0 ? (scrollY / scrollable) * 100 : 0;
  return Math.min(100, Math.max(0, progress));
}

function calcTiltTransform(
  clientX: number, clientY: number,
  rectLeft: number, rectTop: number,
  rectWidth: number, rectHeight: number,
): { rotateX: number; rotateY: number } {
  const px = (clientX - rectLeft) / rectWidth;
  const py = (clientY - rectTop) / rectHeight;
  return {
    rotateY: (px - 0.5) * 8,
    rotateX: (0.5 - py) * 8,
  };
}

function calcMagneticTranslate(
  clientX: number, clientY: number,
  rectLeft: number, rectTop: number,
  rectWidth: number, rectHeight: number,
): { tx: number; ty: number } {
  const x = clientX - rectLeft - rectWidth / 2;
  const y = clientY - rectTop - rectHeight / 2;
  return { tx: x * 0.12, ty: y * 0.14 };
}

// ── Tests ─────────────────────────────────────────────────────────────────────

describe("randomSmileLine", () => {
  it("always returns a non-empty string", () => {
    for (let i = 0; i < 20; i++) {
      expect(randomSmileLine().trim()).not.toBe("");
    }
  });

  it("only returns values from the fallbacks list", () => {
    for (let i = 0; i < 20; i++) {
      expect(smileFallbacks).toContain(randomSmileLine());
    }
  });
});

describe("closestCheerTarget", () => {
  it("returns null for non-Element targets", () => {
    expect(closestCheerTarget(null)).toBeNull();
    expect(closestCheerTarget({} as EventTarget)).toBeNull();
  });

  it("returns null when no [data-cheer] ancestor exists", () => {
    const el = document.createElement("div");
    expect(closestCheerTarget(el)).toBeNull();
  });

  it("returns the element itself when it has data-cheer", () => {
    const el = document.createElement("div");
    el.setAttribute("data-cheer", "hello");
    expect(closestCheerTarget(el)).toBe(el);
  });

  it("returns the closest ancestor with data-cheer", () => {
    const parent = document.createElement("section");
    parent.setAttribute("data-cheer", "parent cheer");
    const child = document.createElement("span");
    parent.appendChild(child);
    expect(closestCheerTarget(child)).toBe(parent);
  });
});

describe("resetCardTilt", () => {
  it("clears transform and boxShadow and resets shine CSS vars", () => {
    const card = document.createElement("div");
    card.style.transform = "perspective(1000px) rotateX(3deg)";
    card.style.boxShadow = "0 24px 42px rgba(0,0,0,0.2)";

    resetCardTilt(card);

    expect(card.style.transform).toBe("");
    expect(card.style.boxShadow).toBe("");
    expect(card.style.getPropertyValue("--shine-x")).toBe("50%");
    expect(card.style.getPropertyValue("--shine-y")).toBe("50%");
  });
});

describe("calcScrollProgress", () => {
  it("returns 0 when at top", () => {
    expect(calcScrollProgress(0, 2000, 800)).toBe(0);
  });

  it("returns 100 when scrolled to bottom", () => {
    expect(calcScrollProgress(1200, 2000, 800)).toBe(100);
  });

  it("returns ~50 at the halfway point", () => {
    expect(calcScrollProgress(600, 2000, 800)).toBeCloseTo(50, 1);
  });

  it("clamps to 0 when scrollY is negative", () => {
    expect(calcScrollProgress(-10, 2000, 800)).toBe(0);
  });

  it("clamps to 100 when scrollY exceeds scrollable range", () => {
    expect(calcScrollProgress(9999, 2000, 800)).toBe(100);
  });

  it("returns 0 when page is not scrollable (scrollHeight <= innerHeight)", () => {
    expect(calcScrollProgress(0, 800, 800)).toBe(0);
    expect(calcScrollProgress(0, 500, 800)).toBe(0);
  });
});

describe("calcTiltTransform", () => {
  it("returns zero rotation when pointer is at card center", () => {
    const result = calcTiltTransform(150, 150, 100, 100, 100, 100);
    expect(result.rotateX).toBeCloseTo(0);
    expect(result.rotateY).toBeCloseTo(0);
  });

  it("returns positive rotateY when pointer is to the right", () => {
    const result = calcTiltTransform(200, 150, 100, 100, 100, 100);
    expect(result.rotateY).toBeGreaterThan(0);
  });

  it("returns negative rotateY when pointer is to the left", () => {
    const result = calcTiltTransform(100, 150, 100, 100, 100, 100);
    expect(result.rotateY).toBeLessThan(0);
  });

  it("rotations stay within ±4 deg (half of 8 scale factor)", () => {
    const result = calcTiltTransform(200, 100, 100, 100, 100, 100);
    expect(Math.abs(result.rotateX)).toBeLessThanOrEqual(4);
    expect(Math.abs(result.rotateY)).toBeLessThanOrEqual(4);
  });
});

describe("calcMagneticTranslate", () => {
  it("returns zero translation when pointer is at button center", () => {
    const result = calcMagneticTranslate(150, 150, 100, 100, 100, 100);
    expect(result.tx).toBeCloseTo(0);
    expect(result.ty).toBeCloseTo(0);
  });

  it("translates right when pointer is right of center", () => {
    const result = calcMagneticTranslate(200, 150, 100, 100, 100, 100);
    expect(result.tx).toBeGreaterThan(0);
  });

  it("translates left when pointer is left of center", () => {
    const result = calcMagneticTranslate(100, 150, 100, 100, 100, 100);
    expect(result.tx).toBeLessThan(0);
  });
});
