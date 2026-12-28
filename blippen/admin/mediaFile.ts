// What a file in a theme is and how it is made ready for the blipp. Goes by the
// content like cafesys does, as the name can say anything.

type MediaType =
  | "image/png"
  | "image/jpeg"
  | "image/gif"
  | "image/webp"
  | "image/svg+xml"
  | "audio/wav"
  | "audio/ogg"
  | "audio/mp4"
  | "audio/mpeg";

// Twice the width of the iPad the blipp runs on, and more than any image in a
// theme is shown at. Smaller images keep their size, which themes depend on.
const MAX_SIDE = 2048;
const QUALITY = 0.9;
// The side of a drawing that does not say how large it is.
const DEFAULT_SIDE = 512;

const AUDIO_BRANDS = ["M4A ", "M4B ", "mp41", "mp42", "isom", "iso2", "dash"];

function detectType(bytes: Uint8Array): MediaType | null {
  // One character per byte
  const head = Array.from(bytes.subarray(0, 1024), (byte) =>
    String.fromCharCode(byte)
  ).join("");
  const riff = head.startsWith("RIFF") ? head.slice(8, 12) : "";
  if (head.startsWith("\x89PNG\r\n\x1a\n")) return "image/png";
  if (head.startsWith("\xff\xd8\xff")) return "image/jpeg";
  if (/^GIF8[79]a/.test(head)) return "image/gif";
  if (riff === "WEBP") return "image/webp";
  if (riff === "WAVE") return "audio/wav";
  if (head.startsWith("OggS")) return "audio/ogg";
  if (head.slice(4, 8) === "ftyp" && AUDIO_BRANDS.includes(head.slice(8, 12)))
    return "audio/mp4";
  if (
    head.startsWith("ID3") ||
    (bytes[0] === 0xff && (bytes[1] & 0xe6) === 0xe2)
  )
    return "audio/mpeg";
  if (/^(\xef\xbb\xbf)?\s*</.test(head) && /<svg/i.test(head))
    return "image/svg+xml";
  return null;
}

// Walks through the blocks of a GIF until it finds a second image.
function isMovingGif(bytes: Uint8Array): boolean {
  const colorTable = (flags: number) =>
    flags & 0x80 ? 3 * 2 ** ((flags & 7) + 1) : 0;
  let pos = 13 + colorTable(bytes[10]);
  let images = 0;
  while (pos < bytes.length) {
    if (bytes[pos] === 0x2c) {
      if (++images > 1) return true;
      pos += 11 + colorTable(bytes[pos + 9]);
    } else if (bytes[pos] === 0x21) pos += 2;
    else return false;
    // The data comes in pieces that start with their length, 0 for the end.
    while (bytes[pos]) pos += bytes[pos] + 1;
    pos++;
  }
  return false;
}

function isAnimated(type: MediaType | null, bytes: Uint8Array): boolean {
  if (type === "image/gif") return isMovingGif(bytes);
  // The animation flag of the extended WebP format
  return type === "image/webp" && bytes[15] === 0x58 && (bytes[20] & 2) !== 0;
}

async function loadImage(file: Blob): Promise<HTMLImageElement> {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    return image;
  } catch {
    throw new Error("Bilden är trasig eller av en typ som inte stöds.");
  } finally {
    URL.revokeObjectURL(url);
  }
}

async function toWebp(file: Blob, type: MediaType | null): Promise<Blob> {
  const image = await loadImage(file);
  const width = image.naturalWidth || DEFAULT_SIDE;
  const height = image.naturalHeight || DEFAULT_SIDE;
  const scale = Math.min(1, MAX_SIDE / Math.max(width, height));
  if (type === "image/webp" && scale === 1) return file;

  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(width * scale));
  canvas.height = Math.max(1, Math.round(height * scale));
  let converted: Blob | null = null;
  try {
    canvas
      .getContext("2d")
      ?.drawImage(image, 0, 0, canvas.width, canvas.height);
    converted = await new Promise((resolve) =>
      canvas.toBlob(resolve, "image/webp", QUALITY)
    );
  } catch {
    // Same as below: the browser refuses to read some drawings back.
  }
  if (!converted) throw new Error("Bilden gick inte att göra om till WebP.");
  // Safari cannot write WebP and answers with a PNG, which is no improvement
  // on something the blipp can show already.
  const isUsable = type === "image/png" || type === "image/jpeg";
  return converted.type !== "image/webp" && isUsable && scale === 1
    ? file.slice(0, file.size, type)
    : converted;
}

export type MediaFile = { blob: Blob; animated: boolean };

// Make a file ready for the blipp. Still images, drawings included, become
// WebP. Moving ones are left as they are. Throws an Error with a message for
// the user if the file cannot be used as what it should be.
export async function prepareMedia(
  file: Blob,
  kind: "image" | "sound"
): Promise<MediaFile> {
  const bytes = new Uint8Array(await file.arrayBuffer());
  const type = detectType(bytes);
  const typed = new Blob([bytes], { type: type ?? file.type });
  if (kind === "sound") {
    if (!type?.startsWith("audio/"))
      throw new Error("Ljudet måste vara mp3, m4a, wav eller ogg.");
    return { blob: typed, animated: false };
  }
  if (type?.startsWith("audio/")) throw new Error("Filen är ingen bild.");
  if (isAnimated(type, bytes)) {
    await loadImage(typed);
    return { blob: typed, animated: true };
  }
  return { blob: await toWebp(typed, type), animated: false };
}

// The same for a file somebody picked, which gets a name that fits.
export async function preparePicked(
  file: File,
  kind: "image" | "sound"
): Promise<File> {
  const { blob } = await prepareMedia(file, kind);
  const extension = { "image/webp": "webp", "image/png": "png" }[blob.type];
  const name = extension
    ? `${file.name.replace(/\.[^.]*$/, "")}.${extension}`
    : file.name;
  return new File([blob], name, {
    type: blob.type,
    lastModified: file.lastModified,
  });
}
