'use client';

/* Cinematic-but-restrained lighting: a warm key, a cold fill,
   a rim to peel objects off the off-white ground. No bloom on
   light backgrounds — form carries the image, not glow. */

export default function Lighting() {
  return (
    <>
      <hemisphereLight args={['#fff8ef', '#d9c3b8', 0.9]} />
      <ambientLight intensity={0.25} />
      <directionalLight position={[6, 9, 7]} intensity={1.35} color="#fff4ea" />
      <directionalLight position={[-7, 3, -4]} intensity={0.5} color="#efd9d3" />
      <directionalLight position={[0, -6, 6]} intensity={0.22} color="#fff6ee" />
    </>
  );
}
