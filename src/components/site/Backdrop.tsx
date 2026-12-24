/** Soft cream-to-blush page backdrop with large, blurred sculptural shapes. */
export function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-20 overflow-hidden bg-background">
      <div className="absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-blush opacity-80 blur-3xl" />
      <div className="absolute -right-48 top-[18%] h-[36rem] w-[36rem] rounded-full bg-lilac opacity-60 blur-3xl" />
      <div className="absolute -bottom-56 left-[12%] h-[38rem] w-[38rem] rounded-full bg-champagne opacity-90 blur-3xl" />
      <div className="absolute bottom-[8%] right-[6%] h-72 w-72 rounded-full bg-dusty-rose opacity-25 blur-3xl" />
    </div>
  );
}
