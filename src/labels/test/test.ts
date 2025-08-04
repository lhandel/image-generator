import { loadImage, registerFont } from "canvas";
import { Box } from "../../lib/Box";
import { Label, LabelProps } from "../label.type";
import sharp from "sharp";
import { Resvg } from "@resvg/resvg-js";
import path from "path";
import { CanvasFont } from "../../lib/Font";
import { createLabel } from "../../utils/register-label";
export default createLabel("test", {
  fields: {},
  render: async ({ text }) => {
    const base = new Box({ width: 300, height: 600, background: "yellow" });
    const nameBox = base.addBox({
      width: 220,
      height: 50,
      align: "center",
      vAlign: "center",
      background: "rgba(34, 182, 78, 0.5)",
    });
    nameBox.addText("CenterCenter", {
      fontSize: 20,
      vAlign: "center",
      align: "center",
      font: "times new roman",
    });

    const topBox = base.addBox({
      width: 220,
      height: 38,
      align: "left",
      vAlign: "top",
      background: "rgba(255, 0, 0, 0.5)",
    });
    topBox.addText("TopRight", {
      fontSize: 20,
      vAlign: "top",
      align: "right",
      font: "times new roman",
    });

    // console.log("SVG Data URI:", svgDataUri);
    const zing = new CanvasFont({
      name: "zing",
      src: path.resolve(
        __dirname,
        "../../assets/fonts/zing.sans-rust-light-demo-base.ttf"
      ),
    });

    const vidaloka = new CanvasFont({
      name: "vidaloka",
      src: path.resolve(__dirname, "../../assets/fonts/Vidaloka-Regular.ttf"),
    });

    const curvedTextBox = base.addBox({
      width: 280,
      height: 50,
      top: -100,
      align: "center",
      vAlign: "center",
      // background: "rgba(170, 34, 182, 0.5)",
      // backgroundImage: img,
    });

    curvedTextBox.addCurvedText("Happy Birthday", {
      fontSize: 20,
      font: zing,
      radius: 120,
    });

    const bottomBox = base.addBox({
      width: 220,
      height: 38,
      align: "right",
      vAlign: "bottom",
      background: "rgba(121, 10, 121, 0.5)",
    });
    bottomBox.addText("BottomLeft", {
      fontSize: 20,
      vAlign: "bottom",
      align: "left",
      font: vidaloka,
    });

    return base;
  },
});
