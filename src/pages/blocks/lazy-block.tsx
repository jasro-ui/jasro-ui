import { type ComponentType, lazy, useState } from "react";

/**
 * Компонент, который загружается отдельным файлом. Если вызвать preload заранее, он появится сразу,
 * без пустого места.
 */
export function lazyBlock<File, Name extends keyof File>(load: () => Promise<File>, name: Name) {
  type Props = File[Name] extends ComponentType<infer P> ? P & object : never;

  const loadBlock = async () => (await load())[name] as ComponentType<Props>;
  let ready: ComponentType<Props> | undefined;
  // lazy меняет тип компонента, а пропсы у него остаются те же
  const Lazy = lazy(async () => ({
    default: await loadBlock(),
  })) as unknown as ComponentType<Props>;

  function Block(props: Props) {
    // Выбор делаем один раз: смена компонента на ходу сбросила бы его состояние
    const [Component] = useState(() => ready ?? Lazy);
    return <Component {...props} />;
  }

  Block.preload = async () => {
    ready = await loadBlock();
  };

  return Block;
}
