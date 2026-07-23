import { VideoDialog } from "@/components/media";

type ShowreelDialogProps = {
  youtubeId: string;
  thumbnailTitle: string;
  playLabel: string;
  dialogTitle: string;
};

export function ShowreelDialog({
  youtubeId,
  playLabel,
  dialogTitle,
}: ShowreelDialogProps) {
  return (
    <VideoDialog
      playLabel={playLabel}
      sizes="(max-width: 768px) 100vw, 82vw"
      title={dialogTitle}
      variant="showreel"
      youtubeId={youtubeId}
    />
  );
}
