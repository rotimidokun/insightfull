import { GlobeCanvas } from "@/components/landing/GlobeCanvas";

export function Hero() {
  return (
    <section className="relative flex min-h-[calc(100svh-88px)] flex-col justify-between overflow-hidden px-[clamp(20px,3.7vw,64px)] pt-6 pb-16">
      <GlobeCanvas />

      <div className="pointer-events-none relative flex items-center justify-between text-sm text-[#aaa]">
        <span>Lagos, Nigeria</span>
        <span>Since 2017</span>
      </div>

      <h1 className="pointer-events-none relative m-0 font-display text-[clamp(46px,10vw,170px)] leading-[1.05] font-bold text-paper [text-shadow:0_0_16px_#000]">
        Shaping culture
        <br />
        <i className="italic">globally.</i>
      </h1>
    </section>
  );
}
