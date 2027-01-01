import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarLayout,
  SidebarMenu,
  SidebarTrigger,
  useSidebar,
} from "@jasro/sidebar.tsx";
import { FileIcon, FolderIcon } from "lucide-react";
import { useEffect, useState } from "react";

import { loadFiles, type SourceFile, withAlias } from "@/pages/blocks/load-blocks.ts";
import { CodeBlock } from "@/pages/docs/components/docs-content.tsx";
import { m } from "@/paraglide/messages.js";

/** Код блока из нескольких файлов: слева их дерево, справа выбранный файл. */
export function BlockCode({ id, code }: { id: string; code: string }) {
  const [files, setFiles] = useState<SourceFile[]>([{ path: `${id}.tsx`, code }]);
  const [selected, setSelected] = useState(files[0]!.path);
  const current = files.find(({ path }) => path === selected) ?? files[0]!;

  // Части блока загружаются, только когда открыли код: страница без них легче
  useEffect(() => {
    let isStale = false;
    loadFiles(id, code).then(
      (loaded) => !isStale && setFiles(loaded),
      () => {
        // Нет сети: остаётся код самого блока
      },
    );
    return () => {
      isStale = true;
    };
  }, [id, code]);

  return (
    <SidebarLayout contained className="min-h-0">
      <Sidebar label={m.block_files()}>
        <FileTree files={files} current={current.path} onSelect={setSelected} />
      </Sidebar>
      <div className="min-w-0 flex-1">
        <div className="flex h-10 items-center gap-2 border-b px-4 font-mono text-xs text-muted">
          {/* На узком экране дерево файлов открывается этой кнопкой */}
          <SidebarTrigger
            size="sm"
            aria-label={m.block_files()}
            className="-ml-2 @lg/sidebar:hidden"
          />
          <span className="truncate">components/ui/blocks/{current.path}</span>
        </div>
        {/* С новым файлом прокрутка начинается сверху */}
        <CodeBlock key={current.path} className="h-112 rounded-none! border-0!">
          {withAlias(current).trim()}
        </CodeBlock>
      </div>
    </SidebarLayout>
  );
}

/** Части блока лежат в папке с его именем. */
function FileTree({
  files,
  current,
  onSelect,
}: {
  files: SourceFile[];
  current: string;
  onSelect: (path: string) => void;
}) {
  const { closePanel } = useSidebar();
  const folders = new Set(files.flatMap(({ path }) => (path.includes("/") ? folderOf(path) : [])));

  const item = (path: string) => (
    <SidebarItem
      key={path}
      icon={<FileIcon />}
      current={path === current}
      onClick={() => {
        onSelect(path);
        closePanel();
      }}
    >
      {path.split("/").at(-1)}
    </SidebarItem>
  );

  return (
    // Дерево не растягивает карточку: длинное прокручивается
    <SidebarContent className="max-h-116">
      <SidebarGroup title="components/ui/blocks">
        {files.filter(({ path }) => !path.includes("/")).map(({ path }) => item(path))}
        {[...folders].map((folder) => (
          <SidebarMenu key={folder} title={folder} icon={<FolderIcon />} defaultOpen>
            {files
              .filter(({ path }) => path.startsWith(`${folder}/`))
              .map(({ path }) => item(path))}
          </SidebarMenu>
        ))}
      </SidebarGroup>
    </SidebarContent>
  );
}

const folderOf = (path: string) => path.split("/")[0]!;
