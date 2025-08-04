import path from "path";
import { Box } from "../../lib/Box";
import { Label, LabelProps } from "../label.type";
import { loadImage, registerFont } from "canvas";
import { createLabel } from "../../utils/register-label";
const LIGHT_GOLD_COLOR = "rgb(200, 169, 101)";

const GOLD_COLOR = "rgb(144, 116, 57)";

export default createLabel("cremant", {
  fields: {
    mainLabel: {
      type: "text",
      label: "Main Label",
      defaultValue: "Crémant de Labacka",
    },
    subLabel: {
      type: "text",
      label: "Subtitle",
      defaultValue: "Sparkling from the heart of Värmland",
    },
    type: {
      type: "text",
      label: "Type",
      defaultValue: "2023 Vintage",
    },
    footerOverline: {
      type: "text",
      label: "Footer Overline",
      defaultValue: "Grattis på födelsedagen",
    },
    footerLabel: {
      type: "text",
      label: "Footer Label",
      defaultValue: "Förnamn Efternamn",
    },
  },
  render: async ({ text }) => {
    const {
      mainLabel = "Crémant de Labacka",
      subLabel = "Sparkling from the heart of Värmland",
      type = "2023 Vintage",
      footerOverline = "Grattis på födelsedagen!",
      footerLabel = "Förnamn Efternamn",
    } = text;

    const imagePath = path.resolve(
      __dirname,
      "../../assets/images/labacka.png"
    );
    console.log("Loading image from path:", imagePath);
    const image = await loadImage(imagePath);

    registerFont(
      path.resolve(__dirname, "../../assets/fonts/Logam-Regular.ttf"),
      {
        family: "Logam-Regular",
      }
    );

    const ZainRegularPath = path.resolve(
      __dirname,
      "../../assets/fonts/Zain-Regular.ttf"
    );

    const base = new Box({
      width: 1000,
      height: 500,
      backgroundImage: image,

      // background: "rgb(254, 254, 247)",
    });

    const baseOverlay = base.addBox({
      width: base.width,
      height: base.height,
      background: "rgb(255, 255, 255, 0.2)",
    });

    const CopperplatePath = path.resolve(
      __dirname,
      "../../assets/fonts/Copperplate.ttf"
    );
    registerFont(CopperplatePath, {
      family: "Copperplate",
    });

    registerFont(ZainRegularPath, {
      family: "ZainRegular",
    });

    const borderBox = baseOverlay.addBox({
      width: base.width - 50,
      height: base.height - 50,
      align: "center",
      vAlign: "center",
      borderColor: LIGHT_GOLD_COLOR,
      borderWidth: 5,
    });
    const textBox = borderBox.addBox({
      width: base.width * 0.8,
      height: 270,
      vAlign: "center",
      align: "center",
      top: 30,
    });
    const labelbox = textBox.addBox({
      width: base.width * 0.8,
      height: 105,
      align: "center",
      vAlign: "top",
    });

    labelbox.addText(mainLabel.toUpperCase(), {
      color: "rgba(40, 32, 19, 1)",
      fontSize: 62,
      vAlign: "top",
      align: "center",
      fontWeight: "400",
      font: "Times New Roman",
    });

    labelbox.addText(subLabel.toUpperCase(), {
      fontSize: 25,
      vAlign: "bottom",
      color: GOLD_COLOR,
      align: "center",
      font: "Logam-Regular",
    });

    const centerLabelbox = textBox.addBox({
      width: base.width * 0.8,
      height: 50,
      top: 20,
      align: "center",
      vAlign: "center",
    });

    centerLabelbox.addText(type.toUpperCase(), {
      fontSize: 30,
      color: "rgb(143, 1, 1)",
      align: "center",
      vAlign: "center",
      font: "Copperplate",
    });

    const footerLabelbox = textBox.addBox({
      width: base.width * 0.8,
      height: 60,
      align: "center",
      vAlign: "bottom",
    });
    footerLabelbox.addText(footerOverline.toUpperCase(), {
      fontSize: 15,
      align: "center",
      vAlign: "top",
      font: "Logam-Regular",
      color: GOLD_COLOR,
    });
    footerLabelbox.addText(footerLabel.toUpperCase(), {
      fontSize: 34,
      align: "center",
      vAlign: "bottom",
      font: "Times New Roman",
      fontWeight: "500",
      color: "black",
    });
    return base;
  },
});
