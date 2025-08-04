import {
  CanvasGradient,
  CanvasPattern,
  CanvasRenderingContext2D,
  Image,
} from "canvas";
import { BaseDrawer } from "./drawer";
import { Text, TextArgs } from "./Text";
import { CurvedText, CurvedTextArgs } from "./CurvedText";
import { Box } from "./Box";

export type CircleArgs = {
  background?: string | CanvasGradient | CanvasPattern;
  align?: "left" | "center" | "right";
  vAlign?: "top" | "bottom" | "center";
  borderWidth?: number;
  borderColor?: string;
  radius: number;
  top?: number;
  left?: number;
  right?: number;
  bottom?: number;
};

export class Circle extends BaseDrawer {
  config: CircleArgs;
  parent?: Box;

  constructor(config: CircleArgs, parent?: Box) {
    super();
    this.config = config;
    this.parent = parent;
    return this;
  }

  getX(ctx: CanvasRenderingContext2D) {
    const offsetLeft = this.config.left ?? 0;
    const offsetRight = this.config.right ?? 0;
    const parentWidth = this.parent?.width;
    if (!parentWidth) throw new Error("Parent width is not defined");
    if (this.config.align === "left") {
      return this.config.radius + offsetLeft;
    } else if (this.config.align === "right") {
      return parentWidth - this.config.radius - offsetRight;
    } else {
      return (parentWidth ?? 0) / 2;
    }
  }
  getY(ctx: CanvasRenderingContext2D) {
    const offsetTop = this.config.top ?? 0;
    const offsetBottom = this.config.bottom ?? 0;
    const parentHeight = this.parent?.height;
    if (!parentHeight) throw new Error("Parent height is not defined");
    if (this.config.vAlign === "top") {
      return this.config.radius + offsetTop;
    } else if (this.config.vAlign === "bottom") {
      return parentHeight - this.config.radius - offsetBottom;
    } else {
      return parentHeight / 2;
    }
  }

  // Draw this box and recursively draw children
  async draw(ctx: CanvasRenderingContext2D) {
    ctx.save();

    ctx.beginPath();
    ctx.fillStyle = this.config.background || "transparent";
    ctx.arc(this.getX(ctx), this.getY(ctx), this.config.radius, 0, 2 * Math.PI);
    ctx.strokeStyle = this.config.borderColor || "black";
    ctx.lineWidth = this.config.borderWidth || 1;

    ctx.fill();
    ctx.closePath();

    ctx.restore();
  }
}
