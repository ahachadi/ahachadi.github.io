import Image from "next/image";

type EcosystemFallbackProps = {
  className?: string;
};

/**
 * A captured render of the procedural Living Blueprint scene for reduced
 * motion, loading, and browsers without WebGL. The poster preserves the
 * authored visual state without asking the GPU to animate it.
 */
export default function EcosystemFallback({
  className = "",
}: EcosystemFallbackProps) {
  const classes = ["ecosystem-fallback", className].filter(Boolean).join(" ");

  return (
    <div className={classes} aria-hidden="true" data-ecosystem-fallback="true">
      <Image
        className="ecosystem-fallback__poster"
        src="/images/portfolio/blueprint-fallback.jpg"
        alt=""
        fill
        sizes="100vw"
      />
    </div>
  );
}
