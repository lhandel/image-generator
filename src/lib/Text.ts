import {
  CanvasRenderingContext2D,
  CanvasTextAlign,
  CanvasTextBaseline,
} from "canvas";
import { BaseDrawer } from "./drawer";
import { Box } from "./Box";
import { CanvasFont } from "./Font";

export type TextArgs = {
  top?: number;
  bottom?: number;
  left?: number;
  right?: number;
  fontSize?: number;
  font?: CanvasFont | string;
  color?: string;
  fontWeight?: string;
  rotate?: number;
  textAlign?: CanvasTextAlign;
  vAlign?: "top" | "bottom" | "center";
  align?: "left" | "center" | "right";
};

export class Text extends BaseDrawer {
  text: string;
  config: TextArgs;
  parent?: Box;

  constructor(text: string, config: TextArgs = {}, parent?: Box) {
    super();
    this.config = config;
    this.text = text;
    this.parent = parent;
  }

  private _degreesToRadians(degrees: number) {
    return degrees * (Math.PI / 180);
  }

  getX(ctx: CanvasRenderingContext2D) {
    const parentWidth = this.parent?.width;
    const x =
      this.config.align === "center"
        ? (parentWidth ?? 0) / 2 - ctx.measureText(this.text).width / 2
        : this.config.align === "right"
        ? (parentWidth ?? 0) - ctx.measureText(this.text).width
        : 0;

    return x;
  }

  getY(ctx: CanvasRenderingContext2D) {
    const parentHeight = this.parent?.height;
    const metrics = ctx.measureText(this.text);

    const y =
      this.config.vAlign === "top"
        ? metrics.actualBoundingBoxAscent
        : this.config.vAlign === "bottom"
        ? parentHeight
        : (parentHeight ?? 0) / 2;
    return y ?? 0;
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.save();

    const {
      font = "Arial",
      fontSize = 20,
      color = "black",
      align = "left",
      fontWeight = "normal",
      top,
      bottom,
      vAlign = "top",
      textAlign = "left",
    } = this.config;

    const fontName = typeof font === "string" ? font : font.name;
    const textBaseline: CanvasTextBaseline =
      vAlign === "top" ? "top" : vAlign === "bottom" ? "bottom" : "middle";

    const parentHeight = this.parent?.height;
    const parentWidth = this.parent?.width;
    if (!parentHeight && vAlign) {
      throw new Error(
        "Parent height is not defined, cannot align text vertically."
      );
    }
    if (!parentWidth && align) {
      throw new Error(
        "Parent height is not defined, cannot align text vertically."
      );
    }

    // ctx.textAlign = textAlign;

    ctx.font = `${fontWeight} ${fontSize}px ${fontName}`;
    ctx.fillStyle = color;

    const metrics = ctx.measureText(this.text);
    const actualWidth = metrics.width || 0;
    let actualHeight =
      metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent;

    ctx.textBaseline = textBaseline;

    const y = this.getY(ctx);
    const x = this.getX(ctx);

    if (this.config.rotate) {
      ctx.translate(x + actualWidth / 2, y + actualHeight / 2); // Move to center for rotation
      ctx.rotate(this._degreesToRadians(this.config.rotate)); // Rotate the context
      ctx.fillText(this.text, actualWidth / -2, actualHeight / -2);
    } else {
      ctx.translate(x, y);
      ctx.fillText(this.text, 0, 0);
    }

    // const offsetY = vAlign === "top" ? metrics.actualBoundingBoxAscent : 0; // can also try using -metrics.actualBoundingBoxAscent
    // const calucaltedY = (y ?? 0) + offsetY;

    // console.log({ x, calucaltedY, offsetY, acctoulY: (y ?? 0) + yOffset });

    ctx.restore();
  }
}
