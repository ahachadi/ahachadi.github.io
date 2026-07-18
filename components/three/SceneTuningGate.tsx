"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const SceneTuningPanel = dynamic(() => import("./SceneTuningPanel"), {
  ssr: false,
});

export default function SceneTuningGate() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const update = () => {
      setEnabled(
        new URLSearchParams(window.location.search).get("scene-tuning") === "1",
      );
    };

    update();
    window.addEventListener("popstate", update);
    return () => window.removeEventListener("popstate", update);
  }, []);

  return enabled ? <SceneTuningPanel /> : null;
}
