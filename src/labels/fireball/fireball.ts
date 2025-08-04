import path from "path";
import { Box } from "../../lib/Box";
import { createLabel } from "../../utils/register-label";
import { loadImage } from "canvas";
import { CanvasFont } from "../../lib/Font";

export default createLabel("fireball", {
  fields: {
    mainLabel: {
      type: "text",
      label: "Main Label",
      defaultValue: "Fireball",
      placeholder: "Enter main label text",
    },
    subLabel: {
      type: "text",
      label: "Sub Label",
      defaultValue: "Cinnamon Whiskey",
    },
    leftOfDragon: {
      type: "text",
      label: "Left of Dragon",
      defaultValue: "Red",
    },
    rightOfDragon: {
      type: "text",
      label: "Right of Dragon",
      defaultValue: "Hot",
    },
  },
  render: async ({ text }) => {
    const { mainLabel, subLabel, leftOfDragon, rightOfDragon } = text;
    const imagePath = path.resolve(
      __dirname,
      "../../assets/images/fireball.png"
    );
    console.log("Loading image from path:", imagePath);
    const image = await loadImage(imagePath);

    const BodegaSerif = new CanvasFont({
      name: "BodegaSerif",
      src: path.resolve(
        __dirname,
        "../../assets/fonts/BodegaSerif-Black-Regular.ttf"
      ),
    });

    // Placeholder for the fireball label rendering logic
    // This can be expanded with specific fields and rendering logic as needed
    const base = new Box({
      width: 750,
      height: 750 * 1.53,
      backgroundImage: image,
    });
    const labelBox = base.addBox({
      width: base.width,
      height: 210,
      vAlign: "top",
      align: "center",
      top: 110,
    });
    labelBox.addCurvedText(mainLabel.toUpperCase(), {
      fontSize: 140,
      color: "#000",
      radius: 380,
      fontWeight: "bold",
      font: BodegaSerif,
    });

    const centerTextBox = base.addBox({
      width: base.width,
      height: 100,
      top: -20,
      vAlign: "center",
      align: "center",
      background: "rgba(255, 0, 0, 0)",
    });
    const leftCenterTextBox = centerTextBox.addBox({
      width: 160,
      height: centerTextBox.height,
      vAlign: "center",
      align: "left",
      left: 80,
      background: "rgba(0, 255, 0, 0)",
    });
    leftCenterTextBox.addText(leftOfDragon, {
      font: BodegaSerif,
      fontSize: 30,
      color: "#CC252C",
      align: "center",
      vAlign: "center",
    });
    const rightCenterTextBox = centerTextBox.addBox({
      width: 160,
      height: centerTextBox.height,
      vAlign: "center",
      align: "right",
      right: 100,
      background: "rgba(0, 255, 0, 0)",
    });
    rightCenterTextBox.addText(rightOfDragon, {
      font: BodegaSerif,
      fontSize: 30,
      color: "#CC252C",
      align: "center",
      vAlign: "center",
    });
    const bottomBox = base.addBox({
      width: base.width,
      height: 100,
      vAlign: "bottom",
      align: "center",
      bottom: 80,
    });
    bottomBox.addText(subLabel.toUpperCase(), {
      fontSize: 50,
      color: "#000",
      vAlign: "top",
      align: "center",
      font: BodegaSerif,
      fontWeight: "bold",
    });

    return base; // Return an empty box for now
  },
});
