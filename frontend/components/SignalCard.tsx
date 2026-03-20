"use client";

// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/formatDate";
import { Separator } from "@/components/ui/separator"
import { getSignalTier } from "@/lib/signalTier"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

type Signal = {
  title: string;
  summary: string;
  description: string;
  why_it_matters: string;
  tags: string[];
  score: number;
  source: string;
  url: string;
  published_at: string;
};





export default function SignalCard({ signal }: { signal: Signal }) {
  const tier = getSignalTier(signal.score)
  return (
    <div className="pt-3 space-y-4 px-3">

      {/* Top metadata */}
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>
          {signal.source} • {formatDate(signal.published_at)}
        </span>
        <span className={tier.color}>
          {tier.label}
        </span>
      </div>

      {/* Title */}
      <h2 className="text-xl font-serif font-semibold leading-snug">
        <a href={signal.url} target="_blank" className="">
          {signal.title}
        </a>
      </h2>

      {/* Summary */}
      <p className="text-sm text-muted-foreground">
        {signal.summary}
      </p>

      {/* Tags */}
      <div className="flex gap-2 flex-wrap my-0">
        {signal.tags.map((tag) => (
          <Badge key={tag} variant="outline">
            {tag}
          </Badge>
        ))}
      </div>

      {/* Accordion */}
      <Accordion type="single" collapsible className="border-none">
        <AccordionItem value="description" className="border-none data-[state=open]:bg-transparent">

          <AccordionTrigger className="text-sm px-0 hover:no-underline hover:text-muted-foreground hover:cursor-pointer">
            Read more
          </AccordionTrigger>

          <AccordionContent className="text-sm text-muted-foreground space-y-4">

            <p>{signal.description}</p>

            <div>
              <p className="font-medium text-sm">Why it matters</p>

              <p className="text-sm text-muted-foreground">
                {signal.why_it_matters}
              </p>
            </div>

          </AccordionContent>

        </AccordionItem>
      </Accordion>

      {/* Divider */}
      <Separator className="mb-2" />

    </div>
  )
}
