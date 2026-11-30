/**
 * Zero-WebGL fallback for the hero.
 * Uses layered CSS gradients, a faux monitor glow and a CSS-only particle
 * field so the first screen still feels designed on devices without WebGL.
 */
export default function SceneFallback() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      {/* Deep atmospheric wash */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_68%_45%,rgba(66,133,255,0.22),transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_40%_at_80%_65%,rgba(135,91,255,0.18),transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_20%_20%,rgba(0,212,255,0.10),transparent_70%)]" />

      {/* Faux desk + monitors silhouette */}
      <div className="absolute bottom-[18%] right-[6%] hidden w-[46%] max-w-[560px] md:block">
        <div className="relative flex items-end justify-center gap-3">
          {[0, 1].map((i) => (
            <div
              key={i}
              className="relative flex-1 overflow-hidden rounded-lg border border-white/12 bg-[#0b0d13] shadow-[0_0_60px_-10px_rgba(66,133,255,0.55)]"
              style={{ aspectRatio: '16 / 10' }}
            >
              <div className="absolute inset-0 bg-[linear-gradient(180deg,#0d1424_0%,#0a0f1c_100%)]" />
              <div className="absolute inset-[6%] space-y-[6px] overflow-hidden rounded-sm bg-[#070a12] p-2">
                {Array.from({ length: 9 }).map((_, row) => (
                  <div key={row} className="flex items-center gap-[5px]">
                    <span className="h-[3px] w-2 shrink-0 rounded-full bg-[#2c3348]" />
                    <span
                      className="h-[3px] rounded-full"
                      style={{
                        width: `${24 + ((row * 17) % 52)}%`,
                        background: ['#875bff', '#00d4ff', '#4285ff', '#4a5470'][row % 4],
                        opacity: 0.75,
                      }}
                    />
                    <span
                      className="h-[3px] rounded-full bg-[#4a5470]"
                      style={{ width: `${12 + ((row * 11) % 26)}%`, opacity: 0.5 }}
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-1 h-2 w-24 rounded-b-md bg-[#12151d]" />
        <div className="mx-auto mt-2 h-[2px] w-[92%] rounded-full bg-gradient-to-r from-brand/70 via-cyan/70 to-violet/70" />
        <div className="mx-auto mt-0 h-3 w-[94%] rounded-sm bg-[#0d1017]" />
      </div>

      {/* CSS particles */}
      <div className="absolute inset-0">
        {Array.from({ length: 26 }).map((_, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-cyan/70"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 61) % 100}%`,
              width: i % 5 === 0 ? 3 : 2,
              height: i % 5 === 0 ? 3 : 2,
              opacity: 0.25 + (i % 4) * 0.15,
              boxShadow: '0 0 10px rgba(0,212,255,0.8)',
              animation: `float-y ${6 + (i % 5)}s ease-in-out ${i * 0.3}s infinite`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
