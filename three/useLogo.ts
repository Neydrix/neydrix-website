import { useEffect, useMemo } from "react";
import { SRGBColorSpace, TextureLoader } from "three";

export function useLogo() {
  const texture = useMemo(() => {
    const t = new TextureLoader().load("/logo.png");
    t.colorSpace = SRGBColorSpace;
    t.anisotropy = 16;
    return t;
  }, []);
  useEffect(() => () => texture.dispose(), [texture]);
  return texture;
}
