import path from "path";
import { Box } from "../../lib/Box";
import { createLabel } from "../../utils/register-label";
import { loadImage } from "canvas";
import { CanvasFont } from "../../lib/Font";

export default createLabel("jagermeister", {
  fields: {
    mainLabel: {
      type: "text",
      label: "Main Label",
      defaultValue: "Jägermeister",
      placeholder: "Enter main label text",
    },
    number: {
      type: "text",
      label: "Number",
      defaultValue: "56",
      placeholder: "Enter number",
    },
    leftOfNumber: {
      type: "text",
      label: "Left of Number",
      defaultValue: "Specially",
    },
    rightOfNumber: {
      type: "text",
      label: "Right of Number",
      defaultValue: "Bottled",
    },
    footerText: {
      type: "text",
      label: "Footer Text",
      defaultValue: "Established 1993",
      placeholder: "Enter footer text",
    },
  },
  render: async ({ text }) => {
    const { mainLabel, number, leftOfNumber, rightOfNumber, footerText } = text;
    const imagePath = path.resolve(__dirname, "../../assets/images/jager.png");
    console.log("Loading image from path:", imagePath);
    const image = await loadImage(imagePath);

    const Postdam = new CanvasFont({
      name: "Postdam",
      src: path.resolve(__dirname, "../../assets/fonts/Potsdam.ttf"),
    });

    const Oswald = new CanvasFont({
      name: "Oswald",
      src: path.resolve(__dirname, "../../assets/fonts/Oswald-Regular.ttf"),
    });
    // Jägermeister label rendering logic goes here
    // This is a placeholder as the original code does not provide details
    const base = new Box({
      width: 750,
      height: 750 * 2.17,
      backgroundImage: image,
      //   background: "green",
    }); // Return an empty box for now
    const labelBox = base.addBox({
      width: base.width - 40,
      height: 140,
      top: -45,
      align: "center",
      vAlign: "center",
      background: "rgba(0, 255, 0, 0)",
    });
    labelBox.addText(mainLabel, {
      fontSize: 100,
      color: "#000",
      vAlign: "center",
      align: "center",
      font: Postdam,
      fontWeight: "normal",
    });

    const numberBox = base.addBox({
      width: base.width - 40,
      height: 150,
      top: 170,
      align: "center",
      vAlign: "center",
      background: "rgba(0, 255, 0, 0)",
    });
    numberBox.addText(number, {
      fontSize: 110,
      color: "#F04D32",
      vAlign: "center",
      align: "center",
      font: Oswald,
      fontWeight: "normal",
    });

    const leftNumberTextBox = numberBox.addBox({
      width: 200,
      height: 100,
      left: 100,
      top: 5,
      background: "rgba(255, 0, 0, 0)",
      vAlign: "center",
      align: "left",
    });
    leftNumberTextBox.addText(leftOfNumber.toUpperCase(), {
      fontSize: 38,
      color: "#000",
      vAlign: "center",
      align: "center",
      font: Oswald,
      fontWeight: "normal",
    });

    const rightNumberTextBox = numberBox.addBox({
      width: 200,
      height: 100,
      right: 100,
      top: 5,
      background: "rgba(255, 0, 0, 0)",
      vAlign: "center",
      align: "right",
    });
    rightNumberTextBox.addText(rightOfNumber.toUpperCase(), {
      fontSize: 38,
      color: "#000",
      vAlign: "center",
      align: "center",
      font: Oswald,
      fontWeight: "normal",
    });

    const footer = base.addBox({
      width: base.width - 180,
      height: 70,
      bottom: 20,
      align: "center",
      vAlign: "bottom",
      background: "rgba(0, 255, 0, 0)",
    });
    footer.addText(footerText.toUpperCase(), {
      fontSize: 33,
      color: "#000",
      vAlign: "center",
      align: "center",
      font: Oswald,
      fontWeight: "normal",
    });
    return base;
  },
});
