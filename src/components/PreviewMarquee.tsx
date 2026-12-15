"use client";

import { useState } from "react";

const previews = ["preview-1.png", "preview-2.png", "preview-3.png", "preview-4.png"];

export function PreviewMarquee() {
  const [selected, setSelected] = useState<string | null>(null);
  const loop = [...previews, ...previews];
  return <>
    <section className="preview-marquee" aria-label="PDF page previews">
      <div className="section-pad preview-marquee-heading"><span className="eyebrow dark">LOOK INSIDE</span><h2>Real pages. Real production depth.</h2><p>See the level of detail before you make a decision.</p></div>
      <div className="marquee-viewport"><div className="marquee-track">{loop.map((file, index) => <button className={`preview-frame frame-${index % 4}`} key={`${file}-${index}`} onClick={() => setSelected(file)} aria-label={`Zoom preview ${file}`}><img src={`/previews/${file}`} alt={`Interview Questions & Answers PDF preview ${index % 4 + 1}`} /></button>)}</div></div>
    </section>
    {selected && <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setSelected(null)}><button aria-label="Close preview" onClick={() => setSelected(null)}>×</button><img src={`/previews/${selected}`} alt="Enlarged PDF preview" onClick={(event) => event.stopPropagation()} /></div>}
  </>;
}
