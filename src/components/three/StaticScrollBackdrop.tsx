/**
 * Zero-JS, zero-repaint Studio Spotlight backdrop supporting Dark & Light modes.
 * The moving blue light halo is attached directly to the 3D card via `.signature-card-halo`,
 * avoiding any full-viewport gradient re-rasterization during scroll.
 */
export function StaticScrollBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="studio-backdrop absolute inset-0" />
    </div>
  );
}
