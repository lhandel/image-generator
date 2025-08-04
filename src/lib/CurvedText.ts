import { CanvasRenderingContext2D, loadImage } from "canvas";
import { Box } from "./Box";
import { BaseDrawer } from "./drawer";
import { TextArgs } from "./Text";
import { Resvg } from "@resvg/resvg-js";
import { CanvasFont } from "./Font";

export type CurvedTextArgs = Pick<
  TextArgs,
  "font" | "fontWeight" | "fontSize" | "color"
> & {
  letterSpacing?: number;
  radius?: number;
  wordSpacing?: number;
  firstLetterIncrease?: number;
};

const topCurve = ({
  width,
  height,
  radius,
  textHeight,
  letterSpacing,
  text,
  fontSize,
  color,
  wordSpacing,
  firstLetterIncrease,
}: {
  width: number;
  height: number;
  radius: number;
  textHeight: number;
  text: string;
  fontSize: number;
  color: string;
  wordSpacing?: number | "normal";
  letterSpacing: number;
  firstLetterIncrease: number;
}) => {
  const x = width / 2;
  const y = Math.max(height / 2, radius) + textHeight;

  const startOffset = "25%";
  const d = `M ${x},${y} m -${radius},0 a ${radius},${radius} 0 1,1 ${
    radius * 2
  },0 a ${radius},${radius} 0 1,1 -${radius * 2},0`;

  return `
  <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <path 
        id="halfCircle"
        fill="none"
        d="${d}" />
    </defs>
    <path 
     stroke="none"
      fill="none"
      d="${d}"  />
    <!-- Text following the path -->
    <text  letter-spacing="${letterSpacing}" word-spacing="${wordSpacing}" font-family="ITC-Stone-Serif-Bold" font-size="${fontSize}" fill="${color}">
      <textPath href="#halfCircle" startOffset="${startOffset}" text-anchor="middle">
        ${text
          .split(" ")
          .map((word) => {
            const [firstLetter, ...rest] = word.split("");
            return `<tspan font-size="${
              fontSize + firstLetterIncrease
            }">${firstLetter}</tspan>${rest.join("")}`;
          })
          .join(" ")} 
        
      </textPath>
    </text>
  </svg>`;
};

export class CurvedText extends BaseDrawer {
  text: string;
  config: CurvedTextArgs;
  parent?: Box;

  constructor(text: string, config: CurvedTextArgs = {}, parent?: Box) {
    super();
    this.config = config;
    this.text = text;
    this.parent = parent;
  }

  async draw(ctx: CanvasRenderingContext2D) {
    ctx.save();

    const {
      font = "Arial",
      fontSize = 20,
      wordSpacing = "normal",
      color = "black",
      fontWeight = "normal",
      letterSpacing = 1,
      firstLetterIncrease = 0,
    } = this.config;
    const fontName = typeof font === "string" ? font : font.name;

    const fontFiles =
      this.config.font instanceof CanvasFont ? [this.config.font.src] : [];
    ctx.font = `${fontWeight} ${fontSize + firstLetterIncrease}px ${fontName}`;
    ctx.textBaseline = "middle";

    const metrics = ctx.measureText(this.text);
    let textHeight =
      metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent;
    const hasSpecialChars = ["å", "ä", "ö"].some((char) =>
      this.text.toLowerCase().includes(char)
    );
    if (hasSpecialChars) {
      console.log("Adjusting text height for special characters");
      textHeight -= 8; // Adjust for special characters
    }
    const resvg = new Resvg(
      topCurve({
        width: this.parent!.width,
        height: this.parent!.height,
        radius: this.config.radius ?? 100,
        firstLetterIncrease,
        textHeight,
        text: this.text,
        fontSize,
        wordSpacing,
        letterSpacing,
        color,
      }),
      {
        fitTo: {
          mode: "width",
          value: this.parent!.width * 4,
        },
        font: {
          fontFiles, // Load custom fonts.
          loadSystemFonts: false, // It will be faster to disable loading system fonts.
          defaultFontFamily: fontName, // You can omit this.
        },
      }
    );

    const i = resvg.render();
    console.timeEnd("resvg");

    console.time("loadImage");
    const img = await loadImage(
      `data:image/png;base64,${i.asPng().toString("base64")}`
    );
    console.timeEnd("loadImage");

    ctx.drawImage(img, 0, 0, this.parent!.width, this.parent!.height);

    ctx.restore();
  }
}
