'use client';

export function AmbientGlassBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute -top-32 -left-24 h-[520px] w-[520px] rounded-full bg-[#D8E7FF]/70 blur-[110px] dark:bg-[#19305C]/45 transition-colors duration-500" />
      <div className="absolute top-[28%] -right-24 h-[480px] w-[480px] rounded-full bg-[#F5DFEC]/65 blur-[115px] dark:bg-[#3A2152]/40 transition-colors duration-500" />
      <div className="absolute bottom-[-120px] left-[28%] h-[460px] w-[520px] rounded-full bg-[#DCEFE9]/65 blur-[120px] dark:bg-[#133A42]/38 transition-colors duration-500" />
    </div>
  );
}
