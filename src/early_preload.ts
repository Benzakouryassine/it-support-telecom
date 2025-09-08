// early-preload.ts
import heroBackground from "./assets/Fibre_Atkana_Telecom.webp";

function preloadImage(url: string) {
  try {
    // add <link rel="preload"> so the browser can prioritize it
    const link = document.createElement("link");
    link.rel = "preload";
    link.as = "image";
    link.href = url;
    document.head.appendChild(link);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (e) {
    // ignore (document might not be ready in some contexts)
  }

  // also create an Image object so we get onload event
  const img = new Image();
  img.src = url;
  img.onload = () => {
    // optional: add a class to html/body to indicate the hero is ready
    document.documentElement.classList.add("hero-bg-loaded");
  };
}

// run ASAP
preloadImage(heroBackground);

// export nothing
export {};
