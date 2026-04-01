import VideoPageTemplate from "@/components/VideoPageTemplate";

export default function VideoWave() {
  return (
    <VideoPageTemplate
      frameSequenceDir="/frames/data"
      frameCount={60}
      themeColor="#00ffff"
      titlePrefix="Data"
      titleSuffix="Wave"
    />
  );
}
