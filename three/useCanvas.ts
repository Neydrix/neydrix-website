import { useEffect, useMemo } from "react";
import { CanvasTexture, SRGBColorSpace } from "three";

export function useCanvas(w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void, key = "") {
  const texture = useMemo(() => {
    const c = document.createElement("canvas");
    const SCALE = 2; // twice the pixels, same drawing coordinates
    c.width = w * SCALE; c.height = h * SCALE;
    const g = c.getContext("2d")!;
    g.scale(SCALE, SCALE);
    g.textAlign = "center"; g.textBaseline = "middle"; g.font = "700 40px system-ui";
    draw(g, w, h);
    const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 16;
    return t;
  }, [w, h, key]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => texture.dispose(), [texture]);
  return texture;
}
