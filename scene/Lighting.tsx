'use client';

/* Cinematic-but-restrained lighting: a warm key, a cold fill,
   a rim to peel objects off the off-white ground. No bloom on
   light backgrounds — form carries the image, not glow. */

export default function Lighting() {
  return (
    <>
      <hemisphereLight args={['#ffffff', '#c9c5bd', 0.85]} />
      <ambientLight intensity={0.25} />
      <directionalLight position={[6, 9, 7]} intensity={1.35} color="#fffaf2" />
      <directionalLight position={[-7, 3, -4]} intensity={0.5} color="#dbe2ea" />
      <directionalLight position={[0, -6, 6]} intensity={0.22} color="#ffffff" />
    </>
  );
}
