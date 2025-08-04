import path from "path";
import { Box } from "../../lib/Box";
import { Label, LabelProps } from "../label.type";
import { loadImage, registerFont } from "canvas";
import { CanvasFont } from "../../lib/Font";
import { createLabel } from "../../utils/register-label";
import { CurvedText } from "../../lib/CurvedText";
import _ from "lodash";

export default createLabel("jack-daniels", {
  fields: {
    mainLabel: {
      type: "text",
      label: "Main Label",
      defaultValue: "Jack Daniels",
      placeholder: "Enter main label text",
    },
    subLabel: {
      type: "text",
      label: "Sub Label",
      defaultValue: "Tennessee",
      placeholder: "Enter sub label text",
    },
    subLabel2: {
      type: "text",
      label: "Sub Label",
      defaultValue: "Whiskey",
      placeholder: "Enter sub label text",
    },
    logoTextLine1: {
      type: "text",
      label: "Logo Text Top",
      defaultValue: "Old",
    },
    logoTextLine2: {
      type: "text",
      label: "Logo Text Middle",
      defaultValue: "No.7",
    },
    logoTextLine3: {
      type: "text",
      label: "Logo Text Bottom",
      defaultValue: "Brand",
    },
  },
  render: async ({ text }) => {
    const {
      mainLabel,
      subLabel,
      subLabel2,
      logoTextLine1,
      logoTextLine2,
      logoTextLine3,
    } = text;
    const imagePath = path.resolve(
      __dirname,
      "../../assets/images/jackdaniels.png"
    );
    console.log("Loading image from path:", imagePath);
    const image = await loadImage(imagePath);

    const JasperDaniels = new CanvasFont({
      name: "Jasper Daniels",
      src: path.resolve(__dirname, "../../assets/fonts/Jasper-Daniels.ttf"),
    });
    const LynchburgScript = new CanvasFont({
      name: "Lynchburg-Script",
      src: path.resolve(__dirname, "../../assets/fonts/Lynchburg-Script.ttf"),
    });
    const logamRegular = new CanvasFont({
      name: "Logam-Regular",
      src: path.resolve(__dirname, "../../assets/fonts/Logam-Regular.ttf"),
    });

    const base = new Box({
      height: 672,
      width: 715,
      background: "#000",
    });
    const canvasBG = base.addBox({
      width: base.width,
      height: base.height,
      top: 10,
      backgroundImage: image,
    });

    const topTextBox = canvasBG.addBox({
      width: base.width - 50,
      height: 140,
      top: 55,
      vAlign: "top",
      align: "center",
      background: "rgb(0, 255, 0, 0)",
    });

    const logoTextBox = canvasBG.addBox({
      height: 100,
      width: 200,
      top: 180,
      vAlign: "top",
      align: "center",
      background: "rgb(0, 255, 0, 0)",
    });
    logoTextBox.addText(logoTextLine1, {
      font: JasperDaniels,
      fontSize: 44,
      color: "#fff",
      vAlign: "top",
      align: "center",
    });
    logoTextBox.addText(logoTextLine2, {
      font: JasperDaniels,
      fontSize: 80,
      color: "#fff",
      vAlign: "center",
      align: "center",
    });
    logoTextBox.addText(logoTextLine3.toUpperCase(), {
      font: logamRegular,
      fontSize: 15,
      color: "#fff",
      vAlign: "bottom",
      align: "center",
    });

    topTextBox.addCurvedText(mainLabel.toUpperCase(), {
      fontSize: 95,
      font: JasperDaniels,
      letterSpacing: -10,
      firstLetterIncrease: 20,
      wordSpacing: -15,
      color: "#fff",
      radius: 550,
    });

    const centerBox = canvasBG.addBox({
      width: base.width - 50,
      height: 120,
      vAlign: "center",
      top: 60,
      align: "center",
      background: "rgba(255, 0, 0, 0)",
    });
    centerBox.addText(subLabel, {
      font: LynchburgScript,
      fontSize: 50,
      color: "#fff",
      vAlign: "top",
      align: "center",
    });

    centerBox.addText(subLabel2.toUpperCase(), {
      font: JasperDaniels,
      fontSize: 60,
      color: "#fff",
      vAlign: "bottom",
      align: "center",
    });

    const bottomBox = canvasBG.addBox({
      width: base.width - 50,
      height: 200,
      vAlign: "bottom",
      align: "center",
      background: "rgba(0, 0, 255, 0)",
    });
    return base;
  },
});
