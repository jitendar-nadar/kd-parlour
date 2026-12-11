"use client";

import Image from "next/image";
import { useState } from "react";
import { services } from "@/lib/content";

export function Menu() {
  const [active, setActive] = useState(0);
  const current = services[active];

  return (
    <div className="menu-layout">
      <ul className="menu-list">
        {services.map((service, index) => (
          <li key={service.name}>
            <button
              type="button"
              className={index === active ? "menu-row active" : "menu-row"}
              aria-pressed={index === active}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              onClick={() => setActive(index)}
            >
              <span className="idx">{String(index + 1).padStart(2, "0")}</span>
              <span className="row-thumb">
                <Image src={service.image} alt="" width={72} height={72} />
              </span>
              <span className="row-copy">
                <strong>{service.name}</strong>
                <small>
                  {service.time}
                  <span className="row-note"> · {service.note}</span>
                </small>
              </span>
              <span className="price">{service.price}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="menu-stage" aria-hidden="true">
        {services.map((service, index) => (
          <div key={service.name} className={index === active ? "stage-shot show" : "stage-shot"}>
            <Image src={service.image} alt="" fill sizes="(max-width: 900px) 100vw, 40vw" />
          </div>
        ))}
        <p className="stage-caption">
          <strong>{current.name}</strong>
          <span>{current.note}</span>
        </p>
      </div>
    </div>
  );
}
