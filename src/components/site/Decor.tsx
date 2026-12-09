/** Voile givre, posé en fond d'un bloc positionné (panneau de réservation, en-tête de la fenêtre entreprise). */
export function Gradient({ variant }: { variant: "panneau" | "fenetre" }) {
  return <div aria-hidden="true" className={`degrade givre-${variant}`} />;
}

/** Les quatre coins du cadre de visée. */
export function Corners() {
  return (
    <>
      <span aria-hidden="true" className="coin coin-hg" />
      <span aria-hidden="true" className="coin coin-hd" />
      <span aria-hidden="true" className="coin coin-bg" />
      <span aria-hidden="true" className="coin coin-bd" />
    </>
  );
}
