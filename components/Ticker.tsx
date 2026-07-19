const ITEMS = [
  "BATTLE OF BESAN",
  "8 AUGUST 2026",
  "INDIA EXPO CENTRE · GREATER NOIDA",
  "8 TEAMS",
  "3 ROUNDS",
  "1 CHAMPION",
  "PRESENTED BY AGROPURE",
  "IHE EXPO 2026",
];

export default function Ticker({
  reverse = false,
  flame = false,
}: {
  reverse?: boolean;
  flame?: boolean;
}) {
  const row = (
    <div className="flex shrink-0 items-center">
      {ITEMS.map((item, i) => (
        <span key={i} className="flex items-center">
          <span className="headline whitespace-nowrap px-6 text-lg md:text-xl">
            {item}
          </span>
          <span
            className={`text-xl ${flame ? "text-besan" : "text-flame"}`}
            aria-hidden
          >
            ✦
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={`overflow-hidden border-y-[3px] border-ink py-3 ${
        flame ? "bg-flame text-cream" : "bg-besan text-ink"
      }`}
    >
      <div className={`marquee-track ${reverse ? "marquee-track--rev" : ""}`}>
        {row}
        {row}
      </div>
    </div>
  );
}
