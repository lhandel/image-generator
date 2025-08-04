import * as functions from "@google-cloud/functions-framework";
import busboy from "busboy";
import path from "path";
import os from "os";
import fs from "fs";
import * as crypto from "crypto";
import { Storage } from "@google-cloud/storage";
import sharp from "sharp";

const storage = new Storage({ projectId: "bottle-stickers" });
const BUCKET_NAME = "bottlestickers-media";

// Helper: process and upload a file
async function processAndUploadFile(filePath: string): Promise<any> {
  console.time("reshape");
  const buffer = await sharp(filePath, { failOnError: false })
    .rotate()
    .resize({
      width: 1000,
      fit: "cover",
      position: "center",
      withoutEnlargement: true,
    })
    .jpeg({ quality: 90 })
    .toBuffer();
  console.timeEnd("reshape");

  const hash = crypto
    .createHash("md5")
    .update(buffer.toString())
    .digest("hex")
    .replace(/[^\\w\s]/gi, "");
  const time = Math.round(Date.now() / 1000);
  const newFilename = `${hash}_${time}.jpg`;

  console.time("upload");
  await storage.bucket(BUCKET_NAME).file(newFilename).save(buffer);
  console.timeEnd("upload");

  fs.unlinkSync(filePath);
  return {
    path: `https://storage.googleapis.com/${BUCKET_NAME}/${newFilename}`,
  };
}

functions.http("helloHttp", async (req, res) => {
  res.set("Access-Control-Allow-Origin", "*");

  if (req.method !== "POST") return res.status(405).end();

  const fileWrites: Promise<any>[] = [];
  const uploads: Record<string, string> = {};
  const tmpdir = os.tmpdir();
  const bb = busboy({ headers: req.headers });

  bb.on("field", (fieldname, val) => {
    console.log(`Processed field ${fieldname}: ${val}.`);
  });

  bb.on("file", (fieldname, file, { filename }) => {
    const filepath = path.join(tmpdir, filename);
    uploads[fieldname] = filepath;
    console.log(`Processed file ${filename}: ${filepath}`);
    const writeStream = fs.createWriteStream(filepath);
    file.pipe(writeStream);
    fileWrites.push(
      new Promise((resolve, reject) => {
        file.on("end", () => writeStream.end());
        writeStream.on("finish", resolve);
        writeStream.on("error", reject);
      })
    );
  });

  bb.on("close", async () => {
    console.log("done parsing stuff");
    console.time("writefiles");
    await Promise.all(fileWrites);
    const response: any[] = [];
    for (const name in uploads) {
      response.push(await processAndUploadFile(uploads[name]));
    }
    res.send({ success: true, response });
    console.timeEnd("writefiles");
  });

  bb.end(req.rawBody);
});
