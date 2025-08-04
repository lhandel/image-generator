import { registerFont } from "canvas";
import { register } from "module";

export class CanvasFont {
  name: string;
  src: string;
  constructor({ name, src }: { name: string; src: string }) {
    this.name = name;
    this.src = src;
    // Initialize font properties
    registerFont(this.src, {
      family: this.name,
    });
  }
}
