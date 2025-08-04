import { Box } from "../lib/Box";

type BaseField = {
  type: string;
  label: string;
  placeholder?: string;
  required?: boolean;
  maxLength?: number;
  minLength?: number;
  defaultValue?: string;
  description?: string;
};
type TextField = BaseField & {
  type: "text";
};
type OptionField = BaseField & {
  type: "option";
  options: { value: string; label: string }[];
};

type ImageUrlField = BaseField & {
  type: "imageUrl";
};

type Field = OptionField | TextField | ImageUrlField;
type F = Record<string, Field>;
type TextFrom<T extends F> = { [K in keyof T]: string };

export type RegisterLabelArgs<T extends F> = {
  fields: T;
  render: (p: { text: TextFrom<T> }) => Promise<Box>;
};

export function createLabel<T extends F>(
  name: string,
  args: RegisterLabelArgs<T>
) {
  return {
    name,
    ...args,
  };
}

export class LabelLibrary {
  private labels: Record<string, RegisterLabelArgs<F>> = {};

  register({ name, ...args }: RegisterLabelArgs<any> & { name: string }) {
    this.labels[name] = args;
  }

  get(name: string): RegisterLabelArgs<F> | undefined {
    return this.labels[name];
  }

  list() {
    return Object.entries(this.labels).map(([labelName, label]) => ({
      labelName,
      fields: Object.entries(label.fields).map(([fieldName, field]) => ({
        name: fieldName,
        ...field,
      })),
    }));
  }
  getLabel(labelName: string): RegisterLabelArgs<F> | undefined {
    return this.labels[labelName];
  }
}

const registerLabel = (t: RegisterLabelArgs<F>) => {};

export default registerLabel({
  fields: {
    primary: {
      type: "text",
      label: "Primary Text",
      placeholder: "Enter primary text",
    },
    secondary: {
      type: "text",
      label: "Secondary Text",
      placeholder: "Enter secondary text",
    },
  },
  render: async ({ text }) => {
    const base = new Box({
      width: 1000,
      height: 670,
      background: "#F88800",
    });
    const name = text.primary;
    const n = text.test;
    return base;
  },
});
