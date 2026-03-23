import { domToBlob } from "modern-screenshot";
import { save } from "@tauri-apps/plugin-dialog";
import { writeFile } from "@tauri-apps/plugin-fs";

export function useScreenshot() {
  const takeScreenshot = async (element: HTMLElement = document.body) => {
    try {
      const blob = await domToBlob(element, {
        scale: window.devicePixelRatio,
        filter: (node) => !(node instanceof HTMLElement && node.tagName === "NOSCRIPT"),
      });

      if (!blob) throw new Error("Failed to capture screenshot");

      const arrayBuffer = await blob.arrayBuffer();
      const uint8Array = new Uint8Array(arrayBuffer);

      const filePath = await save({
        defaultPath: `screenshot-${Date.now()}.png`,
        filters: [{ name: "PNG Image", extensions: ["png"] }],
      });

      if (!filePath) return;

      await writeFile(filePath, uint8Array);

      console.log("Screenshot saved:", filePath);
    } catch (err) {
      console.error("Screenshot failed:", err);
    }
  };

  return { takeScreenshot };
}