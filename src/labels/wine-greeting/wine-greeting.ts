import path from "path";
import { Box } from "../../lib/Box";
import { CanvasFont } from "../../lib/Font";
import { createLabel } from "../../utils/register-label";
import { loadImage } from "canvas";

export default createLabel("wine-greeting", {
  fields: {
    line1: {
      type: "text",
      label: "Number 1",
      defaultValue: "Thank you for",
      placeholder: "Thank you for",
      required: true,
    },
    line2: {
      type: "text",
      label: "Number 2",
      defaultValue: "",
      placeholder: "Enter second number",
    },
    mainLabel: {
      type: "text",
      label: "Main Label",
      defaultValue: "DAD",
      placeholder: "Enter main label text",
    },
    symbol: {
      type: "option",
      label: "Symbol",
      options: [
        { value: "red-heart", label: "Rött Hjärta" },
        { value: "blue-heart", label: "Blått Hjärta" },
        { value: "plant", label: "Växt" },
      ],
      defaultValue: "red-heart",
      placeholder: "Pick a symbol",
    },
  },
  render: async ({ text }) => {
    const { line1, line2, mainLabel, symbol } = text;
    const SpecialElite = new CanvasFont({
      name: "Special Elite",
      src: path.resolve(
        __dirname,
        "../../assets/fonts/SpecialElite-Regular.ttf"
      ),
    });

    const PlaypenSansHebrewRegular = new CanvasFont({
      name: "PlaypenSansHebrew-Regular",
      src: path.resolve(
        __dirname,
        "../../assets/fonts/PlaypenSansHebrew-Regular.ttf"
      ),
    });

    const base = new Box({
      width: 750,
      height: 750 * 1.5,
      background: "#fff",
    });

    const op = 0;

    const textBox = base.addBox({
      width: base.width * 0.7,
      height: base.height * 0.5,
      background: `rgba(0, 55, 255, ${op}`,
      vAlign: "center",
      align: "center",
    });

    const topBox = textBox.addBox({
      width: base.width * 0.7,
      height: 100,
      background: `rgba(0, 255, 255, ${op}`,
      vAlign: "top",
      align: "center",
    });

    const hasSecondLine = line2 && line2.length > 0;

    topBox.addText(line1, {
      color: "rgba(40, 32, 19, 1)",
      fontSize: 40,
      vAlign: hasSecondLine ? "top" : "center",
      align: "center",
      font: SpecialElite,
    });
    if (hasSecondLine) {
      topBox.addText(line2, {
        color: "rgba(40, 32, 19, 1)",
        fontSize: 40,
        vAlign: "bottom",
        align: "center",
        font: SpecialElite,
      });
    }

    const middleBox = textBox.addBox({
      width: base.width * 0.7,
      height: 280,
      background: `rgba(0, 255, 255, ${op}`,
      vAlign: "center",
      align: "center",
    });
    const size =
      mainLabel.length < 4
        ? 250
        : mainLabel.length < 5
        ? 220
        : mainLabel.length < 6
        ? 190
        : mainLabel.length < 7
        ? 160
        : 120;
    middleBox.addText(mainLabel, {
      color: "rgba(40, 32, 19, 1)",
      fontSize: size,
      vAlign: "center",
      align: "center",
      font: SpecialElite,
    });

    const bottomBox = textBox.addBox({
      width: base.width * 0.7,
      height: 80,
      background: `rgba(0, 255, 255, ${op}`,
      vAlign: "bottom",
      align: "center",
      top: 0,
    });

    const selectedSymbol = symbol || "red-heart";
    const imagePath = path.resolve(
      __dirname,
      `../../assets/images/${selectedSymbol}.png`
    );
    console.log("Loading image from path:", imagePath);
    const image = await loadImage(imagePath);

    bottomBox.addBox({
      width: 100,
      height: 100,
      backgroundImage: image,
      align: "center",
      vAlign: "center",
    });
    return base;
  },
});
