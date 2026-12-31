import fs from "fs";
import path from "path";

// Renders public/videos/<name>.mp4, or nothing if the file has not been added
// yet. The check runs at build time, so a new file needs a new deploy.
export function DemoVideo({ name, label }: { name: string; label: string }) {
  const src = `/videos/${name}.mp4`;
  if (!fs.existsSync(path.join(process.cwd(), "public", src))) return null;

  return (
    <video
      className="w-full my-8 rounded-lg border border-border"
      src={src}
      controls
      playsInline
      preload="metadata"
      aria-label={label}
    >
      Your browser does not support the video tag.
    </video>
  );
}
