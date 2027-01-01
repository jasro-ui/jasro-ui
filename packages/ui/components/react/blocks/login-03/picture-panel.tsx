import { Heading, Text } from "../../typography";

export function PicturePanel({ image }: { image: string }) {
  return (
    <div className="@container relative hidden overflow-hidden rounded-(--jasro-radius-xl) bg-surface @3xl:block">
      <img src={image} alt="" className="absolute inset-0 size-full object-cover" />
      <div aria-hidden="true" className="absolute inset-x-0 top-[16%] select-none">
        <p className="text-center text-[30cqw] leading-none font-bold tracking-tighter text-white">
          Hello
        </p>
        {/* A piece of glass: it blurs the part of the word behind it. */}
        <div className="absolute top-[45%] left-1/2 size-[42cqw] -translate-x-1/4 rounded-full border border-white/40 bg-linear-to-br from-white/45 via-white/5 to-white/25 shadow-2xl backdrop-blur-lg" />
      </div>
      <div className="absolute inset-x-0 bottom-0 grid gap-2 bg-linear-to-t from-black/60 to-transparent p-8 pt-24">
        <Heading level={2} className="text-white">
          All your work in one place
        </Heading>
        <Text size="sm" className="max-w-sm text-white/85">
          Tasks, files and messages of the team are here. Start from where you stopped.
        </Text>
      </div>
    </div>
  );
}
