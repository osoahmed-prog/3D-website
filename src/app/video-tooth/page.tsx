import VideoPageTemplate from "@/components/VideoPageTemplate";

export default function VideoTooth() {
  return (
    <VideoPageTemplate
      frameSequenceDir="/frames/dental"
      frameCount={60}
      themeColor="#82ff00"
      titlePrefix="Dental"
      titleSuffix="Precision"
    />
  );
}
