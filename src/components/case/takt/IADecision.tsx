/**
 * The information-architecture decision, visual first: the three options side by side as equal cards, the chosen one
 * marked. What each option means, the context, why it was or wasn't chosen, the call and what it produces sit in a
 * ShowMore under the cards. Server component; drawn on with the sketch kit.
 */
import { ShowMore } from "@/components/case/CaseParts";
import DrawOnView from "@/components/sketch/DrawOnView";
import { Cross, Tick } from "@/components/sketch/glyphs";

type Option = { title: string; text: string; why: string; chosen: boolean };
const label = "font-mono text-xs uppercase tracking-[0.06em]";
const sk = (i: number) => ({ "--sk-i": i }) as React.CSSProperties;

export default function IADecision({ context, options, choice, result }: { context: string; options: Option[]; choice: string; result: string }) {
  return (
    <div>
      <DrawOnView>
        <ol className="grid gap-3 md:grid-cols-3">
          {options.map((o, i) => (
            <li
              key={o.title}
              className={`sk-fade flex flex-col gap-3 rounded-2xl p-5 ring-inset ${o.chosen ? "bg-accent-light/45 ring-2 ring-accent/40" : "border border-dashed border-border-strong bg-background"}`}
              style={sk(i)}
            >
              <div className="flex items-center justify-between gap-3">
                <p className={`${label} ${o.chosen ? "text-accent" : "text-muted"}`}>Option {i + 1}</p>
                <span className={`inline-flex items-center gap-1.5 text-caption ${o.chosen ? "font-medium text-accent" : "text-muted"}`}>
                  {o.chosen ? <Tick className="h-4 w-4 text-accent" i={i} /> : <Cross className="h-4 w-4 text-muted" i={i} />}
                  {o.chosen ? "Chosen" : "Not chosen"}
                </span>
              </div>
              <h4 className="text-lg leading-snug">{o.title}</h4>
            </li>
          ))}
        </ol>
      </DrawOnView>
      <ShowMore label="Show why location won">
        <p className="max-w-[62ch] text-compact text-muted">Three ways to organise it. The live tree test below puts the first and the third side by side.</p>
        <dl className="mt-5 grid max-w-[62ch] gap-5 text-compact">
          <div>
            <dt className={`${label} text-muted`}>Context</dt>
            <dd className="mt-1.5">{context}</dd>
          </div>
          {options.map((o, i) => (
            <div key={o.title}>
              <dt className={`${label} ${o.chosen ? "text-accent" : "text-muted"}`}>Option {i + 1} · {o.title}</dt>
              <dd className="mt-1.5">{o.text}</dd>
              <dd className="mt-1 text-muted">{o.why}</dd>
            </div>
          ))}
          <div>
            <dt className={`${label} text-accent`}>The call</dt>
            <dd className="mt-1.5">{choice}</dd>
          </div>
          <div>
            <dt className={`${label} text-muted`}>Result</dt>
            <dd className="mt-1.5">{result}</dd>
          </div>
        </dl>
      </ShowMore>
    </div>
  );
}
