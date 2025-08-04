import path from "path";
import { Box } from "../../lib/Box";
import { Label, LabelProps } from "../label.type";
import { loadImage, registerFont } from "canvas";
import { CanvasFont } from "../../lib/Font";
import { createLabel } from "../../utils/register-label";
import { CurvedText } from "../../lib/CurvedText";
import _ from "lodash";

export default createLabel("jameson", {
  fields: {
    mainLabel: {
      type: "text",
      label: "Main Label",
      defaultValue: "Jameson",
      placeholder: "Enter main label text",
    },
    leftText: {
      type: "text",
      label: "Left Text",
      defaultValue: "Left",
      placeholder: "Enter left text",
    },
    rightText: {
      type: "text",
      label: "Right Text",
      defaultValue: "Right",
      placeholder: "Enter right text",
    },
    subLabel: {
      type: "text",
      label: "Sub Label",
      defaultValue: "Triple Distilled",
      placeholder: "Enter sub label text",
    },
    bottomLabel: {
      type: "text",
      label: "Bottom label",
      defaultValue: "Irish Whiskey",
      placeholder: "Enter bottom label text",
    },
    description: {
      type: "text",
      label: "Description Text",
      defaultValue: "Smooth Irish whiskey made the John",
      placeholder: "Enter description text",
    },
  },
  render: async ({ text }) => {
    const {
      mainLabel,
      leftText,
      rightText,
      subLabel,
      bottomLabel,
      description,
    } = text;
    const imagePath = path.resolve(
      __dirname,
      "../../assets/images/jameson.png"
    );
    console.log("Loading image from path:", imagePath);
    const image = await loadImage(imagePath);

    const ITCStone = new CanvasFont({
      name: "ITCStone",
      src: path.resolve(
        __dirname,
        "../../assets/fonts/ITC-Stone-Serif-Bold.ttf"
      ),
    });

    const base = new Box({
      height: 672,
      width: 715,
      backgroundImage: image,
      //   background: "#F88800",
    });

    const topTextBox = base.addBox({
      width: base.width - 50,
      height: 140,
      top: 70,
      vAlign: "top",
      align: "center",
      background: "rgb(0, 255, 0, 0)",
    });

    topTextBox.addCurvedText(mainLabel.toUpperCase(), {
      fontSize: 78,
      font: ITCStone,
      letterSpacing: 10,
      color: "#023B1A",
      radius: 550,
    });

    const centerBox = base.addBox({
      width: base.width - 50,
      height: 45,
      top: -38,
      vAlign: "center",
      align: "center",
      background: "rgba(255, 0, 0, 0)",
    });
    const leftBox = centerBox.addBox({
      width: 120,
      height: 45,
      vAlign: "center",
      align: "center",
      left: -155,
      background: "rgba(0, 255, 0, 0)",
    });
    leftBox.addText(leftText.toUpperCase(), {
      fontSize: 20,
      vAlign: "center",
      align: "center",
      color: "#023B1A",
      fontWeight: "bold",
      font: "Arial",
    });
    const rightBox = centerBox.addBox({
      width: 120,
      height: 45,
      vAlign: "center",
      align: "center",
      right: -155,
      background: "rgba(0, 255, 0, 0)",
    });
    rightBox.addText(rightText.toUpperCase(), {
      fontSize: 20,
      color: "#023B1A",
      vAlign: "center",
      align: "center",
      fontWeight: "bold",
      font: "Arial",
    });
    const bottomBox = base.addBox({
      width: base.width - 50,
      height: 155,
      bottom: 85,
      vAlign: "bottom",
      align: "center",
      background: "rgba(0, 0, 255, 0)",
    });
    bottomBox.addText(subLabel.toUpperCase(), {
      fontSize: 40,
      color: "#023B1A",
      vAlign: "top",
      align: "center",
      fontWeight: "bold",
      font: "Arial",
    });

    bottomBox.addText(description.toUpperCase(), {
      fontSize: 20,
      color: "#023B1A",
      vAlign: "center",
      align: "center",
      fontWeight: "bold",
      font: "Arial",
    });

    bottomBox.addText(bottomLabel.toUpperCase(), {
      fontSize: 40,
      color: "#023B1A",
      vAlign: "bottom",
      align: "center",
      fontWeight: "bold",
      font: "Arial",
    });
    return base;
  },
});
