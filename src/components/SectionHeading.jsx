import React from "react";
export default function SectionHeading({eyebrow,title,accent,desc}){return <div className="section-heading"><span className="section-kicker">{eyebrow}</span><h2>{title} <em>{accent}</em></h2>{desc&&<p>{desc}</p>}</div>}
