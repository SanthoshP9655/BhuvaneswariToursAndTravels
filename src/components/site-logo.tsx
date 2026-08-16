import Image from "next/image";

export function SiteLogo() {
  return (
    <span className="site-logo">
      <span className="logo-image-wrap" aria-hidden="true">
        <Image
          src="/images/bhuvaneswari-logo.jpeg"
          alt=""
          width={54}
          height={54}
          priority
        />
      </span>
      <span className="logo-type">
        <strong>Bhuvaneswari</strong>
        <small>Tours &amp; Travels</small>
      </span>
    </span>
  );
}
