import type { ComponentType } from "react";

import { createExamples } from "@/pages/docs/components/component-example.tsx";
import {
  ComponentPage,
  type ComponentProp,
  type ComponentSection,
} from "@/pages/docs/components/component-page.tsx";
import { m } from "@/paraglide/messages.js";

// Исходник каждого примера показывается на вкладке «Код»
const Example = createExamples(
  import.meta.glob<ComponentType>("./examples/*.tsx", { eager: true, import: "default" }),
  import.meta.glob<string>("./examples/*.tsx", { eager: true, query: "?raw", import: "default" }),
);

const USAGE = `import { FileUpload } from "@/components/ui/file-upload";

<FileUpload multiple onFilesChange={setFiles} />`;

const sections: ComponentSection[] = [
  {
    id: "limits",
    title: m.file_upload_limits_title,
    example: "file-upload-limits",
    text: m.file_upload_limits_text,
  },
  {
    id: "disabled",
    title: m.file_upload_disabled_title,
    example: "file-upload-disabled",
    text: m.file_upload_disabled_text,
  },
];

const props: ComponentProp[] = [
  { name: "files", type: `File[]`, text: m.prop_file_upload_files },
  {
    name: "onFilesChange",
    type: `(files: File[]) => void`,
    text: m.prop_file_upload_on_files_change,
  },
  { name: "multiple", type: `boolean`, value: `false`, text: m.prop_file_upload_multiple },
  { name: "accept", type: `string`, text: m.prop_file_upload_accept },
  { name: "maxSize", type: `number`, text: m.prop_file_upload_max_size },
  {
    name: "label",
    type: `ReactNode`,
    value: `"Drop files here or click to choose"`,
    text: m.prop_file_upload_label,
  },
  { name: "hint", type: `ReactNode`, text: m.prop_file_upload_hint },
  { name: "labels", type: `{ remove, tooBig, wrongType }`, text: m.prop_file_upload_labels },
  { name: "disabled", type: `boolean`, value: `false`, text: m.prop_disabled },
];

export function FileUploadPage() {
  return (
    <ComponentPage
      name="File Upload"
      description={m.file_upload_description()}
      element="input"

      note={m.file_upload_note()}
      usage={USAGE}
      example={Example}
      demo="file-upload-demo"

      sections={sections}
      props={props}
      prev={{ title: "Dropdown", to: "/docs/components/dropdown" }}
      next={{ title: "Hover Card", to: "/docs/components/hover-card" }}
    />
  );
}
