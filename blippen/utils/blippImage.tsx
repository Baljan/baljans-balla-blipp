import { CSSProperties, ReactNode } from "react";

// Keeps the elements around so that the browser does not drop the images.
const preloaded = new Map<string, HTMLImageElement>();

export function preloadImage(url: string) {
  if (typeof window === "undefined" || preloaded.has(url)) return;
  const img = new Image();
  img.src = url;
  preloaded.set(url, img);
}

// Creating one costs nothing, the image is fetched when shown or preloaded.
export default class BlippImage {
  private url: string;
  private size: number;

  // size is a multiplier on the image's natural display size (1 = default,
  // 0.7 = 70 %, 1.5 = 150 %). It scales around the bottom centre so a bigger
  // image grows upward instead of overlapping the message below.
  constructor(url: string, size = 1) {
    this.url = url;
    this.size = size;
  }

  preload() {
    preloadImage(this.url);
  }

  getReactNode(): ReactNode {
    const style: CSSProperties =
      this.size !== 1
        ? { transform: `scale(${this.size})`, transformOrigin: "center bottom" }
        : {};
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={this.url} alt="" style={style} />;
  }
}
