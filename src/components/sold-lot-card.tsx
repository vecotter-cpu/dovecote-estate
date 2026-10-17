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
      <CardHeader className="relative z-10 flex-shrink-0 pb-3">
        <CardTitle className="text-xl text-gray-700 mb-1">{lot.name}</CardTitle>
        <span className="text-sm text-gray-600 font-normal mb-3 block">{lot.sqm} m²</span>
        <p className="text-gray-600 text-sm font-medium leading-relaxed">
          {lot.description}
        </p>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col pt-0">
        <ul className="relative z-10 text-sm text-gray-600 mb-6 space-y-2 flex-grow">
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
          className="block -rotate-[25deg] select-none text-[clamp(4.5rem,18vw,6.5rem)] font-black leading-none tracking-wider text-gray-700/35"
        >
          SOLD
        </span>
      </div>
    </Card>
  );
}
