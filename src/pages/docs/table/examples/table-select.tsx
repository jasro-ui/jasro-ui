import { Checkbox } from "@jasro/checkbox.tsx";
import { Table } from "@jasro/table.tsx";
import { useState } from "react";

const files = ["photo.jpg", "invoice.pdf", "notes.txt"];

export default function TableSelect() {
  const [selected, setSelected] = useState(["invoice.pdf"]);
  const toggle = (file: string) =>
    setSelected(
      selected.includes(file) ? selected.filter((name) => name !== file) : [...selected, file],
    );

  return (
    <Table className="max-w-sm">
      <thead>
        <tr>
          <th className="w-10">
            <Checkbox
              aria-label="Select all"
              checked={selected.length === files.length}
              onChange={() => setSelected(selected.length === files.length ? [] : files)}
            />
          </th>
          <th>File</th>
        </tr>
      </thead>
      <tbody>
        {files.map((file) => (
          <tr key={file} aria-selected={selected.includes(file)}>
            <td>
              <Checkbox
                aria-label={file}
                checked={selected.includes(file)}
                onChange={() => toggle(file)}
              />
            </td>
            <td>{file}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
