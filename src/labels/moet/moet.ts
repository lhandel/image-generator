import { loadImage, registerFont } from "canvas";
import { Box } from "../../lib/Box";
import path from "path";
import { Label, LabelProps } from "../label.type";
import { createLabel } from "../../utils/register-label";

/*
  width: 9cm
  height: 6.4cm
*/
const GOLD_COLOR = "rgba(184, 155, 92, 1)";
export default createLabel("moet", {
  fields: {
    mainLabel: {
      type: "text",
      label: "Main Label",
      defaultValue: "Moët & Chandon",
      placeholder: "Enter main label text",
    },
    subLabel: {
      type: "text",
      label: "Sub Label",
      defaultValue: "BRUT IMPÉRIAL",
      placeholder: "Enter sub label text",
    },
    footer: {
      type: "text",
      label: "Footer",
      placeholder: "Enter footer text",
    },
    crown1: {
      type: "text",
      label: "Crown 1",
      placeholder: "Enter crown 1 text",
    },
    crown2: {
      type: "text",
      label: "Crown 2",
      placeholder: "Enter crown 2 text",
    },
  },
  render: async ({ text }) => {
    const image = await loadImage(
      path.resolve(__dirname, "../../assets/images/moet-with-text.png")
    );

    const CopperplatePath = path.resolve(
      __dirname,
      "../../assets/fonts/Copperplate.ttf"
    );
    registerFont(CopperplatePath, {
      family: "Copperplate",
    });

    const {
      mainLabel = "mainLabel",
      subLabel = "subLabel",
      footer = "footer",
      crown1 = "crown1",
      crown2 = "crown2",
    } = text;
    const base = new Box({
      width: 715,
      height: 715 * (6.4 / 9),
      backgroundImage: image,
    });

    const crownBox = base.addBox({
      width: base.width - 180,
      height: 50,
      align: "center",
      top: 140,
    });

    const leftBox = crownBox.addBox({
      width: (crownBox.width - 110) / 2,
      height: crownBox.height,
      background: "rgba(255, 255, 255, 1)",
    });
    leftBox.addText(crown1, {
      align: "right",
      vAlign: "center",
      color: GOLD_COLOR,
      fontWeight: "600",
    });

    const rightBox = crownBox.addBox({
      width: (crownBox.width - 100) / 2,
      height: crownBox.height,
      align: "right",
      background: "rgba(255, 255, 255, 1)",
    });

    rightBox.addText(crown2, {
      align: "left",
      vAlign: "center",
      color: GOLD_COLOR,
      fontWeight: "600",
    });

    const nameBox = base.addBox({
      width: base.width - 60,
      height: 105,
      top: 212,
      align: "center",
      background: "rgba(255, 255, 255, 1)",
    });
    nameBox.addText(mainLabel.toUpperCase(), {
      color: "rgba(40, 32, 19, 1)",
      fontSize: 55,
      vAlign: "top",
      align: "center",
      fontWeight: "700",
      font: "Times New Roman",
    });
    nameBox.addText(subLabel.toUpperCase(), {
      color: "rgba(40, 32, 19, 1)",
      fontSize: 35,
      vAlign: "bottom",
      align: "center",
      fontWeight: "500",
      font: "Copperplate",
    });

    const footerBox = base.addBox({
      width: base.width,
      height: 70,
      vAlign: "bottom",
      background: "rgba(40, 32, 19, 1)",
    });
    footerBox.addText(footer, {
      color: "rgb(250, 237, 199)",
      align: "center",
      vAlign: "center",
      fontSize: 20,
      fontWeight: "500",
    });
    return base;
  },
});
