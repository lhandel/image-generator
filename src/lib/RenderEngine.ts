import { Canvas, createCanvas, PNGStream } from "canvas";
import { Box } from "./Box";

type RenderEngineConfig = {
  quality?: "high" | "medium" | "low";
};
export class RenderEngine {
  quality: RenderEngineConfig["quality"];
  private canvas?: Canvas;
  constructor({ quality = "low" }: RenderEngineConfig) {
    this.quality = quality;
  }

  private getQualityMultiplier(): number {
    switch (this.quality) {
      case "high":
        return 5;
      case "medium":
        return 2;
      case "low":
        return 0.7;
      default:
        return 1;
    }
  }

  private getQualityResoulution(): number {
    switch (this.quality) {
      case "high":
        return 300;
      case "medium":
        return 120;
      case "low":
        return 72;
      default:
        return 72;
    }
  }
  async render(label: Box) {
    console.time("render");

    const qualityMultiplier = this.getQualityMultiplier();
    const canvas = createCanvas(
      label.width * qualityMultiplier,
      label.height * qualityMultiplier
    );
    const ctx = canvas.getContext("2d");

    ctx.scale(qualityMultiplier, qualityMultiplier);


    await label.draw(ctx);
    
    this.canvas = canvas;
    console.timeEnd("render");
    return this;
  }

  createPNGStream(): PNGStream {
    if (!this.canvas) throw new Error("Could not find canvas");
    const stream = this.canvas.createPNGStream({
      resolution: this.getQualityResoulution(),
    });
    return stream;
  }
}
