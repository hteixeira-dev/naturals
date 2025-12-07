// Teste3D.jsx
"use client";
import * as THREE from "three";
import { useRef, useLayoutEffect } from "react";
import { useFrame, useLoader, useThree } from "@react-three/fiber";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Environment } from "@react-three/drei";

gsap.registerPlugin(ScrollTrigger);
const deg = THREE.MathUtils.degToRad;
const ORIGIN = new THREE.Vector3(0, 0, 0);

export default function Teste3D({ onReady, onFirstFrame }) {
  const { camera, size, gl, viewport } = useThree();
  const { scene } = useLoader(GLTFLoader, "/models/celular_v01.glb");

  const wrapper = useRef();
  const tl = useRef();
  const cursor = useRef({ x: 0, y: 0 });
  const baseCamPos = useRef(camera.position.clone());

  const controls = {
    exposure: 0.87,
    envIntensity: 0.5,
    camZMobile: 11,
    camZDesktop: 6,
    fovMobile: 51,
    fovDesktop: 45,
    startYMobile: -2.1,
    startYDesktop: -5.0,
    endMultMobile: 1.2,
    endMultDesktop: 1.6,
    scale: 0.8,
  };

  // mouse → parallax
  useLayoutEffect(() => {
    const onMove = (e) => {
      cursor.current.x = e.clientX / size.width - 0.5;
      cursor.current.y = -(e.clientY / size.height - 0.5);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [size.width, size.height]);

  // ⚙️ Ajustes globais de render + intensidade de environment nos materiais
  useLayoutEffect(() => {
    // tone mapping / exposição global (impacta tudo)
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = controls.exposure; // ↑ mais claro | ↓ mais escuro

    // reforça reflexos/iluminação do HDRI nos meshes do GLB
    scene.traverse((o) => {
      if (o.isMesh) {
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        mats.forEach((m) => {
          if (m && (m.isMeshStandardMaterial || m.isMeshPhysicalMaterial)) {
            m.envMapIntensity = controls.envIntensity; // ajuste aqui (ex.: 0.6–2.5)
            m.needsUpdate = true;
          }
        });
      }
    });
  }, [gl, scene]);

  // GSAP timeline (animar SÓ o wrapper)
  useLayoutEffect(() => {
    if (!wrapper.current) return;

    const triggerEl = gl.domElement.parentElement;
    const isMobile = size.width <= 768;

    // Ajustes de câmera por breakpoint
    const mobileCam = new THREE.Vector3(0, 0, controls.camZMobile);
    const desktopCam = new THREE.Vector3(0, 0, controls.camZDesktop);
    baseCamPos.current.copy(isMobile ? mobileCam : desktopCam);
    camera.fov = isMobile ? controls.fovMobile : controls.fovDesktop;
    camera.updateProjectionMatrix();

    const ctx = gsap.context(() => {
      // nós nomeados do GLB
      const telaCima  = scene.getObjectByName("Tela_Cima");
      const telaBaixo = scene.getObjectByName("Tela_Baixo");

      // estado inicial
      wrapper.current.position.set(0, isMobile ? controls.startYMobile : controls.startYDesktop, 0);
      wrapper.current.rotation.set(0, 0, 0);
      wrapper.current.scale.set(controls.scale, controls.scale, controls.scale);

      tl.current = gsap.timeline({
        defaults: { duration: 1.2, ease: "power2.inOut" },
        scrollTrigger: {
          trigger: triggerEl,
          start: "+=1",
          end: "+=800",
          scrub: 1,
          pin: false,
          markers: false
        }
      })
      .to(wrapper.current.position, { x: 0, y: isMobile ? 2.4 : 1, z: -5 }, 0)
      .to(wrapper.current.rotation, { x: deg(-45), y: deg(10), z: deg(48) }, 0)
      .to(wrapper.current.scale, { x: 0.8, y: 0.8, z: 0.8 }, 0)
      // telas
      .to(telaCima?.position || {},  { x: 0, y:  2, z: 2 }, 0)
      .to(telaBaixo?.position || {}, { x: 0, y: -2, z: 2 }, 0);

      requestAnimationFrame(() => { if (typeof onReady === "function") onReady(); });
    });

    return () => {
      ctx.revert();
      tl.current?.kill();
      ScrollTrigger.getAll().forEach((s) => s.kill());
    };
  }, [gl, scene, size.width, size.height]);

  // parallax + lookAt
  const firstCalled = useRef(false);
  useFrame(() => {
    const camParallax = 0.6;
    const desired = baseCamPos.current
      .clone()
      .add(new THREE.Vector3(cursor.current.x * camParallax, -cursor.current.y * camParallax, 0));
    camera.position.lerp(desired, 0.08);
    camera.lookAt(ORIGIN);
    if (!firstCalled.current) {
      firstCalled.current = true;
      if (typeof onFirstFrame === "function") onFirstFrame();
    }
  });

  return (
    <>
      {/* HDRI para reflexos/iluminação. Sem background visível. */}
      <Environment files="/assets/hdr/studio_small_09_2k.hdr" />

      {/* Se quiser o HDR como fundo visível:
          <Environment files="/assets/hdr/studio_small_09_2k.hdr" background blur={0.3} />
          E opcionalmente:
          useLayoutEffect(() => {
            scene.backgroundIntensity = 0.85; // brilho do fundo (não afeta reflexos)
          }, [scene]);
      */}

      <group ref={wrapper}>
        <primitive object={scene} scale={controls.scale} />
      </group>
    </>
  );
}
