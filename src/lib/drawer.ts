import { CanvasRenderingContext2D } from "canvas";

export class BaseDrawer {
  draw(ctx: CanvasRenderingContext2D): Promise<void> | void {}
}
