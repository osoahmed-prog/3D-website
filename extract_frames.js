const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const videosPrefix = "public/videos";
const framesPrefix = "public/frames";

const videos = [
  { file: "Data_trails_emerge_from_globe_delpmaspu_.mp4", name: "data" },
  { file: "Flow_delpmaspu_.mp4", name: "flow" },
  { file: "Tooth_with_cyan_energy_shield_delpmaspu_.mp4", name: "dental" },
  { file: "Wave_cleans_wheel_chrome_delpmaspu_.mp4", name: "auto" }
];

async function extract() {
  for (const v of videos) {
    const outDir = path.join(framesPrefix, v.name);
    if (!fs.existsSync(outDir)) {
      fs.mkdirSync(outDir, { recursive: true });
    }
    
    const inputPath = path.join(videosPrefix, v.file);
    console.log(`Extracting from ${v.name}...`);
    
    // Get duration
    const durStr = execSync(`ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "${inputPath}"`).toString().trim();
    const duration = parseFloat(durStr);
    console.log(`Duration: ${duration}s`);
    
    // We want 60 frames from 0 to duration
    for (let i = 1; i <= 60; i++) {
        // distribute from 0 to slightly less than duration
        const time = (duration / 60) * (i - 1);
        const outPath = path.join(outDir, `${i}.webp`);
        const cmd = `ffmpeg -y -ss ${time.toFixed(3)} -i "${inputPath}" -vframes 1 -q:v 60 -vf scale=1280:-1 "${outPath}"`;
        execSync(cmd, { stdio: "ignore" });
    }
    console.log(`Extracted 60 frames for ${v.name}.`);
  }
}

extract().catch(console.error);
