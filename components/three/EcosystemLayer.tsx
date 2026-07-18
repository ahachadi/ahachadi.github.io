import EcosystemCanvas from "./EcosystemCanvas";
import SceneTuningGate from "./SceneTuningGate";

type EcosystemLayerProps = {
  className?: string;
};

/** Decorative fixed layer shared by every portfolio section. */
export default function EcosystemLayer({
  className = "",
}: EcosystemLayerProps) {
  const classes = ["ecosystem-layer", className].filter(Boolean).join(" ");

  return (
    <>
      <div className={classes} aria-hidden="true" data-ecosystem-layer="true">
        <div className="ecosystem-layer__wash" />
        <EcosystemCanvas className="ecosystem-layer__canvas" />
        <div className="ecosystem-layer__vignette" />
      </div>
      {process.env.NODE_ENV === "development" ? <SceneTuningGate /> : null}
    </>
  );
}
