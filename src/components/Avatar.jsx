import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { motion } from "framer-motion";

/* ================= AVATAR MODEL ================= */
function Model({ onIdle, setZoom, section }) {
  const group = useRef();
  const mixer = useRef();

  const modelPath = section === "about" ? "/wave.glb" : "/sitting.glb";
  const { scene, animations } = useGLTF(modelPath);

  useEffect(() => {
    if (!scene || !group.current) return;

    group.current.position.set(0, 0, 0);
    group.current.rotation.set(0, 0, 0);
    scene.position.set(0, 0, 0);

    const box = new THREE.Box3().setFromObject(scene);
    const size = box.getSize(new THREE.Vector3());
    const maxAxis = Math.max(size.x, size.y, size.z);

    scene.scale.setScalar(2 / maxAxis);

    box.setFromObject(scene);
    const center = box.getCenter(new THREE.Vector3());
    scene.position.sub(center);

    if (animations.length > 0) {
      mixer.current = new THREE.AnimationMixer(scene);
      const action = mixer.current.clipAction(animations[0]);
      action.reset().play();
    }

    onIdle && onIdle();
    setZoom && setZoom(true);

    return () => {
      mixer.current?.stopAllAction();
      mixer.current = null;
    };
  }, [scene, modelPath]);

  useFrame((_, delta) => {
    mixer.current?.update(delta);

    if (group.current) {
      let targetRotation = 0;

      if (section === "about") {
        targetRotation = Math.PI / -2.5;
      }

      group.current.rotation.y +=
        (targetRotation - group.current.rotation.y) * 0.08;

      let targetX = 0;

      if (section === "about") {
        targetX = -0.25;
      }

      group.current.position.x +=
        (targetX - group.current.position.x) * 0.08;
    }
  });

  return <primitive ref={group} object={scene} />;
}

/* ================= WORK MODEL ================= */
function WorkModel() {
  const group = useRef();
  const mixer = useRef();

  const { scene, animations } = useGLTF("/workingbench.glb");

  useEffect(() => {
    if (!scene || !group.current) return;

    group.current.position.set(0, 0, 0);
    group.current.rotation.set(0, 0, 0);

    scene.position.set(0, -1, -1);
    scene.scale.set(1.2, 1.2, 1.2);

    if (animations.length > 0) {
      mixer.current = new THREE.AnimationMixer(scene);
      const action = mixer.current.clipAction(animations[0]);
      action.reset().play();
    }

    return () => {
      mixer.current?.stopAllAction();
      mixer.current = null;
    };
  }, [scene]);

  useFrame((_, delta) => {
    mixer.current?.update(delta);
  });

  return <primitive ref={group} object={scene} />;
}

/* ================= LIGHT ================= */
function PulsingLight() {
  const lightRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    if (lightRef.current) {
      lightRef.current.intensity = 1.2 + Math.sin(t * 2) * 0.3;
    }
  });

  return (
    <directionalLight
      ref={lightRef}
      position={[-2, 2, -2]}
      color="#22c55e"
    />
  );
}

/* ================= CAMERA ================= */
function CameraController({ zoom, section }) {
  const { camera } = useThree();
  const zoomRef = useRef(3.5);

  useFrame(() => {
    const targetFullView =
      section === "work" || section === "about";

    if (targetFullView) {
      zoomRef.current += (2.2 - zoomRef.current) * 0.05;

      camera.position.lerp(
        new THREE.Vector3(-6.5, 1.6, zoomRef.current),
        0.1
      );

      camera.lookAt(new THREE.Vector3(2.5, -0.6, 0));
      return;
    }

    if (!zoom) {
      camera.position.lerp(
        new THREE.Vector3(0, 1.1, 3.5),
        0.1
      );

      camera.lookAt(0, 0.2, 0);
    } else {
      camera.position.lerp(
        new THREE.Vector3(0, 0, 1),
        0.08
      );

      camera.lookAt(0, 0.4, 0);
    }
  });

  return (
    <OrbitControls
      enableZoom={false}
      enablePan={false}
    />
  );
}

/* ================= MAIN ================= */
export default function Avatar({
  onIdle,
  children,
  section,
}) {
  const [zoom, setZoom] = useState(false);

  useEffect(() => {
    if (
      section === "work" ||
      section === "about"
    ) {
      setZoom(false);
    } else {
      setZoom(true);
    }
  }, [section]);

  return (
    <motion.div
      className="w-full h-screen relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >

      {/* BACKGROUND */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            "linear-gradient(to bottom, #000000, #001a0f, #000000)",
        }}
      />

      {/* REMOVE 3D ONLY IN CONTACT */}
      {section !== "contact" && (
        <Canvas
          camera={{
            position: [0, 1.1, 3.5],
            fov: 24,
          }}
        >
          <ambientLight intensity={0.4} />

          <directionalLight
            position={[0, 1.5, 2]}
            intensity={1.2}
            color="#ffffff"
          />

          <PulsingLight />

          <directionalLight
            position={[0, 5, 0]}
            intensity={0.6}
            color="#88ffcc"
          />

          {section === "work" ? (
            <WorkModel key="work-model" />
          ) : (
            <Model
              key={`avatar-${section}`}
              onIdle={onIdle}
              setZoom={setZoom}
              section={section}
            />
          )}

          <CameraController
            zoom={zoom}
            section={section}
          />
        </Canvas>
      )}

      {/* NORMAL UI ONLY */}
      <div className="absolute inset-0 z-20">
        {children}
      </div>
    </motion.div>
  );
}

/* ================= PRELOAD ================= */
useGLTF.preload("/sitting.glb");
useGLTF.preload("/workingbench.glb");
useGLTF.preload("/wave.glb");