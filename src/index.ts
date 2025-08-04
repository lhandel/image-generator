import { createCanvas } from "canvas";
import { createApp } from "./utils/app";
import express, { Request, Response } from "express";
import { parsedQsToRecord } from "./utils/qr-parser";
import { Label, LabelProps } from "./labels/label.type";
import { RenderEngine } from "./lib/RenderEngine";
import { isExpression } from "typescript";
import path from "path";
import { labelLibrary } from "./labels";
const port = process.env.PORT || 4000;

const app = createApp();

app.get("/test", async (req, res, next) => {
  return res.json({ status: "ok" });
});

app.get("/list", async (req, res, next) => {
  const data = labelLibrary.list();
  return res.json(data);
});

app.get("/list/:label", async (req, res, next) => {
  const label = req.params.label as string;
  const data = labelLibrary.get(label);
  if (!data) {
    return res.status(404).json({ error: `Label ${label} not found` });
  }
  return res.json(data);
});

app.use(
  "/demo",
  express.static(path.join(__dirname, "./page"), {
    index: "index.html",
  })
);

app.use(express.static(path.join(__dirname, "./page")));

app.get("/preview/:label/:customize", async (req, res, next) => {
  try {
    const label = req.params.label as string;
    const customize = req.params.customize as string;
    const labelToRender = labelLibrary.get(label);
    if (!labelToRender) throw new Error(`Label ${label} not found`);

    const defaultValues = Object.fromEntries(
      Object.entries(labelToRender.fields)
        .filter(([_, field]) => field.defaultValue !== undefined)
        .map(([key, field]) => [key, field.defaultValue || ""])
    );
    const q = JSON.parse(atob(customize)) as Record<string, string>;

    const renderer = new RenderEngine({
      quality: "low",
    });

    const stream = (
      await renderer.render(
        await labelToRender.render({
          text: { ...defaultValues, ...q },
        })
      )
    ).createPNGStream();

    res.setHeader("Content-Type", "image/png");

    stream.pipe(res);
  } catch (error) {
    next(error);
  }
});

app.get("/preview-hq/:label/:customize", async (req, res, next) => {
  try {
    const label = req.params.label as string;
    const customize = req.params.customize as string;
    const labelToRender = labelLibrary.get(label);
    if (!labelToRender) throw new Error(`Label ${label} not found`);

    const defaultValues = Object.fromEntries(
      Object.entries(labelToRender.fields)
        .filter(([_, field]) => field.defaultValue !== undefined)
        .map(([key, field]) => [key, field.defaultValue || ""])
    );
    const q = JSON.parse(atob(customize)) as Record<string, string>;

    const renderer = new RenderEngine({
      quality: "medium",
    });

    const stream = (
      await renderer.render(
        await labelToRender.render({
          text: { ...defaultValues, ...q },
        })
      )
    ).createPNGStream();

    res.setHeader("Content-Type", "image/png");

    stream.pipe(res);
  } catch (error) {
    next(error);
  }
});

app.get("/preview/:label", async (req, res, next) => {
  try {
    const label = req.params.label as string;
    const labelToRender = labelLibrary.get(label);
    if (!labelToRender) throw new Error(`Label ${label} not found`);

    const defaultValues = Object.fromEntries(
      Object.entries(labelToRender.fields)
        .filter(([_, field]) => field.defaultValue !== undefined)
        .map(([key, field]) => [key, field.defaultValue || ""])
    );
    const q = parsedQsToRecord(req.query);

    const renderer = new RenderEngine({
      quality: "medium",
    });

    const stream = (
      await renderer.render(
        await labelToRender.render({
          text: { ...defaultValues, ...q },
        })
      )
    ).createPNGStream();

    res.setHeader("Content-Type", "image/png");

    stream.pipe(res);
  } catch (error) {
    next(error);
  }
});
app.use((err: unknown, req: Request, res: Response, _n: any) => {
  if (err instanceof Error) {
    console.error(`Error: ${err.message}. url: ${req.url}`);
    return res.status(500).send(err.message);
  }
  return res.status(500).send("Something went wrong");
});

app.listen(port, () => {
  console.log(`⚡️[server]: Server is running at http://localhost:${port}`);
  console.log(`🕐 Server time: ${new Date()}`);
});
