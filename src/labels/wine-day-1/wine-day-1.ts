import path from "path";
import { Box } from "../../lib/Box";
import { CanvasFont } from "../../lib/Font";
import { createLabel } from "../../utils/register-label";

export default createLabel("wine-day-1", {
  fields: {
    number1: {
      type: "text",
      label: "Number 1",
      defaultValue: "16",
      placeholder: "Enter first number",
      maxLength: 4,
    },
    number2: {
      type: "text",
      label: "Number 2",
      defaultValue: "12",
      placeholder: "Enter second number",
      maxLength: 4,
    },
    number3: {
      type: "text",
      label: "Number 3",
      defaultValue: "24",
      placeholder: "Enter third number",
      maxLength: 4,
    },
    mainLabel: {
      type: "text",
      label: "Main Label",
      defaultValue: "Wine Day Celebration",
      placeholder: "Enter main label text",
    },
    greeting: {
      type: "text",
      label: "Greeting",
      defaultValue: "Cheers to good times!",
      placeholder: "Enter greeting text",
    },
  },
  render: async ({ text }) => {
    const {number1, number2, number3, mainLabel, greeting} = text;
    const PlayfairDisplayItalic = new CanvasFont({
      name: "Playfair Display Italic",
      src: path.resolve(
        __dirname,
        "../../assets/fonts/PlayfairDisplay-Italic.ttf"
      ),
    });

    const PlayfairDisplayRegular = new CanvasFont({
      name: "Playfair Display Regular",
      src: path.resolve(
        __dirname,
        "../../assets/fonts/PlayfairDisplay-Regular.ttf"
      ),
    });

    const base = new Box({
      width: 750,
      height: 750 * 1.5,
      background: "#fff",
    });
    const numberFontSize = 300;
    const numberBox = base.addBox({
      width: base.width * 0.6,
      height:  base.height - (40 * 3 + 180),
      align: "right",
      top: -80,
      vAlign: "center",
      right: 40,
      background: "rgba(0, 255, 0, 0)",
    });

    const topBox = numberBox.addBox({
      width: numberBox.width,
      height: numberBox.height / 3,
      background: "rgba(255, 255, 255, 0)",
      vAlign: "top",
    });
    const middleBox = numberBox.addBox({
      width: numberBox.width,
      height: numberBox.height / 3,
      background: "rgba(0, 255, 255, 0)",
      vAlign: "center",
    });
    const bottomBox = numberBox.addBox({
      width: numberBox.width,
      height: numberBox.height / 3,
      background: "rgba(0, 0, 255, 0)",
      vAlign: "bottom",
    });

    topBox.addText(number1, {
      color: "rgba(40, 32, 19, 1)",
      fontSize: numberFontSize,
      vAlign: "center",
      align: "right",
      font: "Times New Roman",
    });
    middleBox.addText(number2, {
      color: "rgba(40, 32, 19, 1)",
      fontSize: numberFontSize,
      vAlign: "center",
      align: "right",
      font: "Times New Roman",
    });
    bottomBox.addText(number3, {
      color: "rgba(40, 32, 19, 1)",
      fontSize: numberFontSize,
      vAlign: "center",
      align: "right",
      font: "Times New Roman",
    });

    const footerBox = base.addBox({
      width: base.width - 80,
      height: 100,
      background: "rgba(255, 255, 255, 0)",
      vAlign: "bottom",
      align: "left",
      bottom: 60,
      left: 40,
    });
    footerBox.addText(mainLabel.toUpperCase(), {
      color: "rgba(40, 32, 19, 1)",
      fontSize: 55,
      vAlign: "top",
      align: "left",
      font: PlayfairDisplayRegular,
    });
    footerBox.addText(greeting, {
      color: "rgb(71, 71, 71)",
      fontSize: 40,
      vAlign: "bottom",
      align: "left",
      font: PlayfairDisplayItalic,
    });
    return base;
  },
});
