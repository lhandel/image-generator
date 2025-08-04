import path from "path";
import { Box } from "../../lib/Box";
import { Label, LabelProps } from "../label.type";
import { loadImage, registerFont } from "canvas";
import { CanvasFont } from "../../lib/Font";
import { createLabel } from "../../utils/register-label";
import { CurvedText } from "../../lib/CurvedText";
import _ from "lodash";
export default createLabel("veuve-clicquot", {
  fields: {
    backgroundText: {
      type: "text",
      label: "Background Text",
      defaultValue: "gu Clicquot Ponsardin",
    },
    curvedText: {
      type: "text",
      label: "Curved Text",
      defaultValue: "Champagne",
    },
    mainLabel: {
      type: "text",
      label: "Main Label",
      defaultValue: "Veuve Clicquot",
      placeholder: "Enter main label text",
    },
    subLabel: {
      type: "text",
      label: "Sub Label",
      defaultValue: "Maison Fondee en 1772",
      placeholder: "Enter sub label text",
    },
    subLabel2: {
      type: "text",
      label: "Sub Label 2",
      defaultValue: "Brut",
      placeholder: "Enter sub label text",
    },
    subLabel3: {
      type: "text",
      label: "Sub Label 3",
      defaultValue: "Maison Fondee en 1772",
      placeholder: "Enter sub label text",
    },
    bottomRight: {
      type: "text",
      label: "Bottom right",
      defaultValue: "alc. 12% by volume",
      placeholder: "Enter sub label text",
    },
    bottomLeft: {
      type: "text",
      label: "Bottom left",
      defaultValue: "750 ml",
      placeholder: "Enter sub label text",
    },
  },
  render: async ({ text }) => {
    const {
      mainLabel = "Veuve Clicquot",
      curvedText = "Champagne",
      subLabel = "Maison Fondee en 1772",
      subLabel2 = "Brut",
      subLabel3 = "Á reims france",
      bottomRight = "alc. 12% by volume",
      bottomLeft = "750 ml",
      backgroundText = "gu Clicquot Ponsardin",
    } = text;
    const imagePath = path.resolve(
      __dirname,
      "../../assets/images/gulaankan.png"
    );
    console.log("Loading image from path:", imagePath);
    const image = await loadImage(imagePath);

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

    const logamRegular = new CanvasFont({
      name: "Logam-Regular",
      src: path.resolve(__dirname, "../../assets/fonts/Logam-Regular.ttf"),
    });

    registerFont(path.resolve(__dirname, "../../assets/fonts/liana.ttf"), {
      family: "liana",
    });

    registerFont(
      path.resolve(__dirname, "../../assets/fonts/BebasNeue-Regular.ttf"),
      {
        family: "BebasNeue",
      }
    );

    const base = new Box({
      width: 1000,
      height: 670,
      backgroundImage: image,
      background: "#F88800",
    });

    const topTextBox = base.addBox({
      width: base.width - 50,
      height: 180,
      top: 70,
      vAlign: "top",
      align: "center",
      // background: "rgb(0, 255, 0, 0.2)",
    });

    topTextBox.addCurvedText(curvedText.split("").join(" "), {
      fontSize: 38,
      font: zing,
      letterSpacing: 10,
      radius: 440,
    });

    const backgroundTextBox = base.addBox({
      width: base.width - 50,
      height: 300,
      top: 22,
      vAlign: "center",
      align: "center",
    });

    backgroundTextBox.addText(_.deburr(backgroundText), {
      color: "rgba(202, 38, 6, 0.5)",
      fontSize: 70,
      rotate: -18.3,
      vAlign: "center",
      align: "center",
      font: "liana",
    });

    const symbol = base.addBox({
      width: 80,
      height: 80,
      top: 160,
      vAlign: "top",
      align: "center",
    });
    symbol.addText("H/B", {
      color: "black",
      fontSize: 45,
      vAlign: "center",
      align: "center",
      font: vidaloka,
    });

    const mainLabelBox = base.addBox({
      width: base.width - 50,
      height: 125,
      top: 23,
      align: "center",
      vAlign: "center",
    });
    const labelSize = 90;
    mainLabelBox.addText(mainLabel, {
      color: "black",
      fontSize: labelSize,
      font: vidaloka,
      vAlign: "top",
      align: "center",
    });

    const sublabelSize = labelSize * 0.26;
    mainLabelBox.addText(subLabel, {
      color: "black",
      fontSize: labelSize * 0.24,
      font: logamRegular,
      vAlign: "bottom",
      fontWeight: "700",
      align: "center",
    });

    const footerBox = base.addBox({
      width: base.width - 50,
      height: 80,
      bottom: 120,
      vAlign: "bottom",
      align: "center",
    });

    footerBox.addText(subLabel2, {
      color: "black",
      fontSize: 0.48 * labelSize,
      font: "Vidaloka",
      vAlign: "top",
      align: "center",
    });
    footerBox.addText(subLabel3, {
      color: "black",
      fontSize: 0.26 * labelSize,
      font: "Logam-Regular",
      fontWeight: "700",
      vAlign: "bottom",
      align: "center",
    });

    const volumeBox = base.addBox({
      width: 300,
      height: 25,
      bottom: 70,
      left: 50,
      vAlign: "bottom",
      align: "left",
    });
    volumeBox.addText(bottomLeft, {
      font: "BebasNeue",
      fontSize: labelSize * 0.38,
      vAlign: "top",
    });

    const alcoholBox = base.addBox({
      width: 300,
      height: 25,
      bottom: 70,
      right: 50,
      vAlign: "bottom",
      align: "right",
    });
    alcoholBox.addText(bottomRight, {
      font: "BebasNeue",
      fontSize: labelSize * 0.38,
      vAlign: "top",
      align: "right",
    });

    return base;
  },
});
