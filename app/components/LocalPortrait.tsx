import Image from "next/image";

export function LocalPortrait() {
  return (
    <>
      <Image
        src="/jonas-cyrus-ponpon-card.jpg"
        alt="Close-up portrait of Jonas Cyrus Ponpon in graduation toga."
        fill
        priority
        unoptimized
        sizes="(min-width: 1024px) 390px, 88vw"
        className="portrait-card-image object-cover"
      />
      <div className="portrait-glass">
        <p>Jonas Cyrus Ponpon</p>
        <a href="#contact">Contact Me</a>
      </div>
    </>
  );
}
