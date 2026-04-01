import VideoPageTemplate from "@/components/VideoPageTemplate";

export default function VideoFlow() {
  return (
    <VideoPageTemplate
      frameSequenceDir="/frames/flow"
      frameCount={60}
      themeColor="#ff00ff"
      titlePrefix="Creative"
      titleSuffix="Flow"
    />
  );
}
