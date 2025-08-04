import { Box } from "../lib/Box";

export type LabelProps = {
  text: Record<string, string>;
};

export type Label = Promise<Box>;
