"use client";

const orgs = [
  "YouthBuild Chicago",
  "Animal Rescue League",
  "STEM Futures Initiative",
  "Habitat for Community",
  "Green Cities Project",
  "Community Health Alliance",
  "Arts for All Foundation",
  "Literacy Now",
];

export function TrustedCarousel() {
  // Duplicate array enough times to fill the animation
  const items = [...orgs, ...orgs, ...orgs, ...orgs];

  return (
    <section className="border-y border-violet-200/20 bg-violet-50/20 py-10 overflow-hidden">
      <p className="text-center text-sm font-medium text-foreground/50 mb-5">
        TRUSTED BY ORGANIZATIONS NATIONWIDE
      </p>
      <div className="mx-auto max-w-4xl overflow-hidden">
        <div
          className="flex gap-12 whitespace-nowrap select-none"
          style={{
            animation: "scroll 30s linear infinite",
            width: "max-content",
          }}
        >
          {items.map((name, i) => (
            <span
              key={i}
              className="font-heading text-lg font-bold tracking-tight text-foreground/30 flex-shrink-0"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
      <style jsx>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
