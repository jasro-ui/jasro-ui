import { FileUpload } from "@jasro/file-upload.tsx";

export default function FileUploadDisabled() {
  return <FileUpload label="Uploads are closed" disabled className="max-w-sm" />;
}
