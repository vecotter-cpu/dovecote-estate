import { Check } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

interface SoldLot {
  id: string;
  name: string;
  sqm: number;
  description: string;
  features: string[];
}

export default function SoldLotCard({ lot }: { lot: SoldLot }) {
  return (
    <Card
      role="article"
      aria-label="Lot 2 — Sold"
      className="relative isolate flex flex-col overflow-hidden border-gray-300 bg-gray-200 text-gray-600"
    >
      {/* Sold lot information with contained diagonal SOLD watermark */}
      <div className="relative overflow-hidden">
        <CardHeader className="relative z-10 flex-shrink-0 pb-3">
          <CardTitle className="text-xl text-gray-700 mb-1">{lot.name}</CardTitle>
          <span className="text-sm text-gray-600 font-normal mb-3 block">{lot.sqm} m²</span>
          <p className="text-gray-600 text-sm font-medium leading-relaxed">
            {lot.description}
          </p>
        </CardHeader>
        <CardContent className="relative z-10 pt-0 pb-5">
          <ul className="text-sm text-gray-600 space-y-2">
            {lot.features.map((feature) => (
              <li key={feature} className="flex items-start">
                <Check className="mr-2 mt-0.5 flex-shrink-0 text-gray-500" size={16} />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </CardContent>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <span
            className="block -rotate-[22deg] select-none text-[clamp(4rem,16vw,5.75rem)] font-black leading-none tracking-wider text-gray-700/30"
          >
            SOLD
          </span>
        </div>
      </div>

      {/* Builder partnership announcement */}
      <div className="mt-auto border-t border-gray-300/90 bg-white/60 px-6 py-5 text-center">
        <h3
          className="text-base text-forest-green mb-1.5"
          style={{ fontFamily: "Prata, serif" }}
        >
          Future Display Home
        </h3>
        <p
          className="text-xs text-gray-600 leading-relaxed max-w-xs mx-auto mb-4"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          Lot 2 will be home to a new display home by our building partner, Mitch Jaeger Building &amp; Maintenance.
        </p>

        {/* Centred brand lockup */}
        <div className="flex flex-col items-center">
          <img
            src="/images/mitch-jaeger-logo.png"
            alt="Mitch Jaeger Building & Maintenance"
            className="w-44 max-w-full h-auto object-contain mb-3"
          />
          <address
            className="not-italic text-gray-600 space-y-0.5"
            style={{ fontFamily: "Inter, sans-serif", fontSize: "0.8rem", lineHeight: "1.45" }}
          >
            <div>6 Rocklyn Road, Smithton, TAS 7330</div>
            <div>
              <a
                href="tel:0439471180"
                className="text-gray-700 hover:text-forest-green hover:underline transition-colors font-medium"
              >
                0439 471 180
              </a>
            </div>
            <div>
              <a
                href="mailto:mitchell.jaeger@outlook.com"
                className="text-gray-700 hover:text-forest-green hover:underline transition-colors"
              >
                mitchell.jaeger@outlook.com
              </a>
            </div>
          </address>
        </div>
      </div>
    </Card>
  );
}
