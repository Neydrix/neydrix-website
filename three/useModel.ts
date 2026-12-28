import { useEffect, useMemo } from "react";
import { useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { KTX2Loader } from "three-stdlib";
import type { Mesh } from "three";

const DRACO = "https://www.gstatic.com/draco/versioned/decoders/1.5.7/";
const BASIS = "https://cdn.jsdelivr.net/npm/three@0.180.0/examples/jsm/libs/basis/";

export function useModel(url: string) {
  const gl = useThree((s) => s.gl);
  const ktx2 = useMemo(() => new KTX2Loader().setTranscoderPath(BASIS).detectSupport(gl), [gl]);
  const gltf = useGLTF(url, DRACO, true, (loader) => loader.setKTX2Loader(ktx2));
  useEffect(() => () => {
    gltf.scene.traverse((o) => {
      const m = o as Mesh;
      if (!m.isMesh) return;
      m.geometry.dispose();
      [m.material].flat().forEach((mat) => {
        Object.values(mat).forEach((v) => v?.isTexture && v.dispose());
        mat.dispose();
      });
    });
    useGLTF.clear(url);
    ktx2.dispose();
  }, [gltf, ktx2, url]);
  return gltf;
}
