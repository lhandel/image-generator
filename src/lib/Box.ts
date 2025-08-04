import {
  CanvasGradient,
  CanvasPattern,
  CanvasRenderingContext2D,
  Image,
} from "canvas";
import { BaseDrawer } from "./drawer";
import { Text, TextArgs } from "./Text";
import { CurvedText, CurvedTextArgs } from "./CurvedText";
import { Circle, CircleArgs } from "./Circle";

export type BoxArgs = {
  backgroundImage?: Image;
  top?: number;
  left?: number;
  right?: number;
  bottom?: number;
  radius?: number;
  width: number;
  height: number;
  borderWidth?: number;
  borderColor?: string;
  rotate?: number;
  backgroundSize?: "cover" | "contain";
  align?: "left" | "center" | "right";
  vAlign?: "top" | "bottom" | "center";
  background?: string | CanvasGradient | CanvasPattern;
};

export class Box extends BaseDrawer {
  children: BaseDrawer[] = [];
  x: number = 0;
  y: number = 0;
  width: number;
  height: number;
  borderWidth: number | undefined;
  borderColor: string | undefined;
  radius: number | undefined;
  backgroundSize: "cover" | "contain";
  rotate: number | undefined;
  align: "left" | "center" | "right" = "left";
  vAlign: "top" | "bottom" | "center" = "top";
  background: string | CanvasGradient | CanvasPattern = "transparent";
  backgroundImage?: Image;

  constructor(
    {
      width,
      height,
      background = "transparent",
      vAlign = "top",
      align = "left",
      borderColor,
      borderWidth,
      radius,
      right,
      left,
      top,
      bottom,
      rotate,
      backgroundSize,
      backgroundImage,
    }: BoxArgs,
    parent?: Box
  ) {
    super();
    this.width = width;
    this.height = height;
    this.radius = radius;
    this.align = align;
    this.vAlign = vAlign ?? "top";
    this.backgroundSize = backgroundSize ?? "contain";
    this.background = background;
    this.borderWidth = borderWidth;
    this.borderColor = borderColor;
    this.rotate = rotate;
    this.backgroundImage = backgroundImage;
    const parentWidth = parent ? parent.width : this.width;
    const parentHeight = parent ? parent.height : this.height;
    const y =
      vAlign === "top"
        ? 0
        : vAlign === "bottom"
        ? parentHeight - height
        : parentHeight / 2 - height / 2;

    const x =
      align === "left"
        ? 0
        : align === "center"
        ? parentWidth / 2 - width / 2
        : parentWidth - width;
    const yOffset = !!bottom ? 0 - bottom : 0 + (top ?? 0);
    const xOffset = !!right ? 0 - right : 0 + (left ?? 0);

    this.x = x + xOffset;
    this.y = y + yOffset;

    this.children = [];
    return this;
  }
  /*
  TODO: always top left anchor
  text: not default top?

  */

  addText(text: string, props?: TextArgs) {
    const textNode = new Text(text, props, this);
    this.children.push(textNode);
  }

  addCurvedText(text: string, props?: CurvedTextArgs) {
    const textNode = new CurvedText(text, props, this);
    this.children.push(textNode);
  }

  addCircle(config: CircleArgs): Circle {
    const circle = new Circle(config, this);
    this.children.push(circle);
    return circle;
  }

  // Add a child box relative to this box
  addBox(props: BoxArgs): Box {
    const child = new Box(props, this);
    this.children.push(child);
    return child;
  }

  // Draw this box and recursively draw children
  async draw(ctx: CanvasRenderingContext2D) {
    ctx.save();
    ctx.translate(this.x, this.y);
    if (this.background) {
      ctx.fillStyle = this.background;
    }
    ctx.fillRect(0, 0, this.width, this.height);

    // if (this.rotate) {
    // ctx.translate(this.x + this.width / 2, this.y + this.height / 2); // Move to center for rotation
    //   ctx.rotate(this._degreesToRadians(this.rotate)); // Rotate the context
    //   console.log({
    //     x: this.x,
    //     y: this.y,
    //     width: this.width,
    //     height: this.height,
    //   });
    //   ctx.fillRect(this.width / -2, this.height / -2, this.width, this.height);

    //   ctx.translate(this.x, this.y);
    // } else {

    // }

    // Draw background

    // // Draw border
    if (this.borderColor) {
      ctx.strokeStyle = this.borderColor;
      ctx.lineWidth = this?.borderWidth ?? 1;
      if (this.borderWidth) {
        ctx.lineWidth = this?.borderWidth ?? 1;
      }
      ctx.strokeRect(0, 0, this.width, this.height);
    }

    if (this.backgroundImage) {
      const imgWidth = this.backgroundImage.width;
      const imgHeight = this.backgroundImage.height;
      const imgAspect = imgWidth / imgHeight;
      const canvasAspect = this.width / this.height;

      let drawWidth = this.width,
        drawHeight = this.height,
        offsetX = 0,
        offsetY = 0;

      if (this.backgroundSize === "cover") {
        const canvasAspect = this.width / this.height;
        const imgAspect =
          this.backgroundImage.width / this.backgroundImage.height;

        let sx = 0,
          sy = 0,
          sWidth = this.backgroundImage.width,
          sHeight = this.backgroundImage.height;

        if (imgAspect > canvasAspect) {
          // Image is wider – crop sides
          sHeight = this.backgroundImage.height;
          sWidth = this.backgroundImage.height * canvasAspect;
          sx = (this.backgroundImage.width - sWidth) / 2;
          sy = 0;
        } else {
          // Image is taller – crop top/bottom
          sWidth = this.backgroundImage.width;
          sHeight = this.backgroundImage.width / canvasAspect;
          sx = 0;
          sy = (this.backgroundImage.height - sHeight) / 2;
        }

        // Destination fills entire canvas
        offsetX = 0;
        offsetY = 0;
        drawWidth = this.width;
        drawHeight = this.height;

        ctx.drawImage(
          this.backgroundImage,
          sx,
          sy,
          sWidth,
          sHeight, // source rect (crop)
          offsetX,
          offsetY,
          drawWidth,
          drawHeight // destination rect (canvas)
        );
      } else {
        // Contain the image within the box, maintaining aspect ratio
        if (imgAspect > canvasAspect) {
          // Image is wider relative to canvas
          drawWidth = this.width;
          drawHeight = this.width / imgAspect;
          offsetX = 0;
          offsetY = (this.height - drawHeight) / 2;
        } else {
          // Image is taller relative to canvas
          drawHeight = this.height;
          drawWidth = this.height * imgAspect;
          offsetY = 0;
          offsetX = (this.width - drawWidth) / 2;
        }
        ctx.drawImage(
          this.backgroundImage,
          offsetX,
          offsetY,
          drawWidth,
          drawHeight
        );
      }

      // ctx.drawImage(this.backgroundImage, 0, 0, this.width, this.height);
    }

    // Draw children
    for (const child of this.children) {
      await child.draw(ctx);
    }

    ctx.restore();
  }
}
