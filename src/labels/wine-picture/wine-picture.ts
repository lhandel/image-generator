import path from "path";
import { Box } from "../../lib/Box";
import { CanvasFont } from "../../lib/Font";
import { createLabel } from "../../utils/register-label";
import { loadImage } from "canvas";

export default createLabel("wine-picture", {
  fields: {
    imageUrl: {
      type: "imageUrl",
      label: "Bild",
      required: true,
    },

    mainLabel: {
      type: "text",
      label: "Main Label",
      defaultValue: "Thank you!",
      placeholder: "Enter main label text",
    },
    sublabel: {
      type: "text",
      label: "Sub Label",
      defaultValue: "We love you!",
      placeholder: "Enter sub label text",
    },
  },
  render: async ({ text }) => {
    const { imageUrl, mainLabel, sublabel } = text;
    const GreatVibesRegular = new CanvasFont({
      name: "Great Vibes",
      src: path.resolve(__dirname, "../../assets/fonts/GreatVibes-Regular.ttf"),
    });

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

    const op = 0;

    const base = new Box({
      width: 750,
      height: 750 * 1.5,
    });

    const margin = 40;

    const image = await loadImage(imageUrl);

    const imageBox = base.addBox({
      width: base.width - margin * 2,
      height: base.height - margin * 2 - 150,
      background: `rgba(0, 55, 255, ${op})`,
      backgroundImage: image,
      backgroundSize: "cover",
      align: "center",
      vAlign: "top",
      top: margin,
    });

    const footerBox = base.addBox({
      width: base.width - margin * 2,
      height: 110,
      background: `rgba(0, 55, 255, ${op})`,
      align: "center",
      vAlign: "bottom",
      bottom: margin,
    });

    footerBox.addText(mainLabel, {
      color: "rgba(40, 32, 19, 1)",
      fontSize: 55,
      vAlign: "top",
      align: "center",
      font: PlayfairDisplayItalic,
    });
    footerBox.addText(sublabel, {
      color: "rgb(71, 71, 71)",
      fontSize: 40,
      vAlign: "bottom",
      align: "center",
      font: PlayfairDisplayRegular,
    });
    return base;
  },
});
