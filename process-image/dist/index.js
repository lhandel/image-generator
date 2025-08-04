"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const functions = __importStar(require("@google-cloud/functions-framework"));
const busboy_1 = __importDefault(require("busboy"));
const path_1 = __importDefault(require("path"));
const os_1 = __importDefault(require("os"));
const fs_1 = __importDefault(require("fs"));
const crypto = __importStar(require("crypto"));
const storage_1 = require("@google-cloud/storage");
const sharp_1 = __importDefault(require("sharp"));
const storage = new storage_1.Storage({ projectId: "bottle-stickers" });
const BUCKET_NAME = "bottlestickers-media";
// Helper: process and upload a file
function processAndUploadFile(filePath) {
    return __awaiter(this, void 0, void 0, function* () {
        console.time("reshape");
        const buffer = yield (0, sharp_1.default)(filePath, { failOnError: false })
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
        yield storage.bucket(BUCKET_NAME).file(newFilename).save(buffer);
        console.timeEnd("upload");
        fs_1.default.unlinkSync(filePath);
        return {
            path: `https://storage.googleapis.com/${BUCKET_NAME}/${newFilename}`,
        };
    });
}
functions.http("helloHttp", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    res.set("Access-Control-Allow-Origin", "*");
    if (req.method !== "POST")
        return res.status(405).end();
    const fileWrites = [];
    const uploads = {};
    const tmpdir = os_1.default.tmpdir();
    const bb = (0, busboy_1.default)({ headers: req.headers });
    bb.on("field", (fieldname, val) => {
        console.log(`Processed field ${fieldname}: ${val}.`);
    });
    bb.on("file", (fieldname, file, { filename }) => {
        const filepath = path_1.default.join(tmpdir, filename);
        uploads[fieldname] = filepath;
        console.log(`Processed file ${filename}: ${filepath}`);
        const writeStream = fs_1.default.createWriteStream(filepath);
        file.pipe(writeStream);
        fileWrites.push(new Promise((resolve, reject) => {
            file.on("end", () => writeStream.end());
            writeStream.on("finish", resolve);
            writeStream.on("error", reject);
        }));
    });
    bb.on("close", () => __awaiter(void 0, void 0, void 0, function* () {
        console.log("done parsing stuff");
        console.time("writefiles");
        yield Promise.all(fileWrites);
        const response = [];
        for (const name in uploads) {
            response.push(yield processAndUploadFile(uploads[name]));
        }
        res.send({ success: true, response });
        console.timeEnd("writefiles");
    }));
    bb.end(req.rawBody);
}));
