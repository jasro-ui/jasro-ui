import { FileUpload } from "@jasro/file-upload.tsx";

export default function FileUploadLimits() {
  return (
    <FileUpload
      label="Your photo"
      hint="PNG or JPG, up to 2 MB"
      accept="image/png,image/jpeg"
      maxSize={2_000_000}
      className="max-w-sm"
    />
  );
}
