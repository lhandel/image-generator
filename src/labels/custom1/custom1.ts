import { loadImage, registerFont } from "canvas";
import { Box } from "../../lib/Box";
import path from "path";
import { createLabel } from "../../utils/register-label";

export default createLabel("custom1", {
  fields: {
    logoUrl: {
      type: "imageUrl",
      label: "Logo URL",
      placeholder: "Enter logo URL",
    },
    subtitle: {
      type: "text",
      label: "Subtitle",
      defaultValue: "Sparkling Assets Inside",
    },
    subtitle2: {
      type: "text",
      label: "Subtitle 2",
      defaultValue: "est 2023",
    },
    footerText: {
      type: "text",
      label: "Footer text",
      defaultValue: "Fermented in code. Bottled with vision.",
    },
  },
  render: async ({ text }) => {
    const {
      subtitle = "Sparkling Assets Inside",
      footerText = "Fermented in code. Bottled with vision.",
      subtitle2 = "est 2023",
      logoUrl = "https://example.com/logo.png",
    } = text;
    const base = new Box({ width: 715, height: 500, background: "white" });
    const logoPath = "../../assets/images/camboza.png";

    const CopperplatePath = path.resolve(
      __dirname,
      "../../assets/fonts/Copperplate.ttf"
    );
    registerFont(CopperplatePath, {
      family: "Copperplate",
    });

    const image = await loadImage(logoUrl);

    const labelbox = base.addBox({
      width: base.width * 0.8,
      height: 170,
      top: -60,
      align: "center",
      vAlign: "center",
    });
    labelbox.addBox({
      width: labelbox.width,
      height: 120,
      backgroundImage: image,
      background: '#fff'
    });
    labelbox.addText(subtitle, {
      color: "rgba(40, 32, 19, 1)",
      fontSize: 35,
      vAlign: "bottom",
      align: "center",
      fontWeight: "500",
      font: "Copperplate",
    });

    const ageBox = base.addBox({
      width: base.width * 0.8,
      height: 50,
      align: "center",
      vAlign: "bottom",
      bottom: 150,
    });
    ageBox.addText(subtitle2, {
      color: "black",
      align: "center",
      vAlign: "center",
    });

    const footerBox = base.addBox({
      width: base.width,
      height: 70,
      vAlign: "bottom",
      background: "rgb(25, 25, 25)",
    });
    footerBox.addText(footerText, {
      color: "rgb(250, 237, 199)",
      align: "center",
      vAlign: "center",
      fontSize: 20,
      fontWeight: "500",
    });
    return base;
  },
});
