"use client";

import Image from "next/image";
import { useSyncExternalStore, type ReactNode } from "react";

// Stand-in photos for the landscape hero on the draft pages. The strip under
// the hero switches between them so they can be compared in place, and the
// choice is remembered across options C and D. Credits are shown because two
// of them are Creative Commons and need attribution while they are on screen.
const heroPhotos = {
  jetty: {
    src: "/standins/standin-woody-point-dusk.jpg",
    label: "Woody Point jetty at dusk",
    credit: "Sheba_Also, CC BY-SA 2.0",
    className: "photo-clear photo-right",
  },
  cliffs: {
    src: "/standins/standin-shorncliffe-cliffs.jpg",
    label: "Shorncliffe at sunrise",
    credit: "zpunout, CC BY-SA 3.0",
    className: "photo-clear photo-right photo-cliffs",
  },
  sandgate: {
    src: "/standins/standin-sandgate-low-tide.jpg",
    label: "Sandgate at low tide",
    credit: "John Robert McPherson, public domain",
    className: "photo-clear",
  },
  mountains: {
    src: "/standins/standin-glass-house-mountains.jpg",
    label: "Glass House Mountains at sunrise",
    credit: "Unsplash",
    className: "",
  },
} as const;

type HeroPhoto = keyof typeof heroPhotos;

const storageKey = "draft-hero-photo";
const changeEvent = "draft-hero-photo-change";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(changeEvent, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(changeEvent, onChange);
  };
}

function readChoice(): HeroPhoto {
  const saved = window.localStorage.getItem(storageKey);
  return saved && saved in heroPhotos ? (saved as HeroPhoto) : "jetty";
}

function choose(photo: HeroPhoto) {
  window.localStorage.setItem(storageKey, photo);
  window.dispatchEvent(new Event(changeEvent));
}

export function NatureHero({
  blend = false,
  children,
}: {
  blend?: boolean;
  children: ReactNode;
}) {
  const photo = useSyncExternalStore<HeroPhoto>(
    subscribe,
    readChoice,
    () => "jetty",
  );
  const current = heroPhotos[photo];
  const others = (Object.keys(heroPhotos) as HeroPhoto[]).filter(
    (key) => key !== photo,
  );
  return (
    <>
      <section
        className={`hero nature-hero${blend ? " nature-blend" : ""} ${current.className}`}
      >
        <Image
          key={current.src}
          src={current.src}
          alt=""
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
        />
        <div className="container">{children}</div>
      </section>
      {/* Review strip under the hero, so nothing sits on top of the photo. */}
      <p className="nature-caption">
        <span className="container">
          Stand-in photo: {current.label} ({current.credit}). Try:{" "}
          {others.map((key, i) => (
            <span key={key}>
              {i > 0 ? ", " : ""}
              <button type="button" onClick={() => choose(key)}>
                {heroPhotos[key].label}
              </button>
            </span>
          ))}
        </span>
      </p>
    </>
  );
}
