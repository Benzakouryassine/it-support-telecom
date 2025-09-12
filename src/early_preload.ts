import heroBackground from "./assets/Fibre_Atkana_Telecom.webp";
import logo from './assets/logo.webp';

/**
 * Preloads an image and optionally adds a class to the document when loaded.
 * @param url The URL of the image to preload.
 * @param classNameOnLoad Optional class to add to the <html> element on load.
 */
function preloadImage(url: string, classNameOnLoad?: string) {
  try {
    const link = document.createElement("link");
    link.rel = "preload";
    link.as = "image";
    link.href = url;
    document.head.appendChild(link);
  } catch (e) {
    // ignore
  }

  // Use the Image object to know when the asset is decoded and ready
  const img = new Image();
  img.src = url;
  if (classNameOnLoad) {
    img.onload = () => {
      document.documentElement.classList.add(classNameOnLoad);
    };
  }
}

// Run preloads ASAP
preloadImage(heroBackground, "hero-bg-loaded");
preloadImage(logo); // Preload the logo without adding a class

// export nothing
export {};