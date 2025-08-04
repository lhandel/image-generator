import { loadImage } from "canvas";
import { Box } from "../../lib/Box";
import path from "path";

export const getLabel = async () => {
  const image = await loadImage(path.resolve(__dirname, "../../assets/images/Famous.png"));
  const base = new Box({ width: 310, height: 565, backgroundImage: image });
  const nameBox = base.addBox({
    width: 220,
    height: 38,
    left: 15,
    top: 140,
    align: "center",
    background: "rgba(255, 0, 0, 0.5)",
  });
  nameBox.addText("Ludwig", {
    color: "white",
    vAlign: "top",
    fontSize: 50,
  });
  return base;
};
