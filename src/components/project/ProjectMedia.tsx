export type ProjectMediaProps = {
  src?: string;
  label: string;
  alt?: string;
  className?: string;
};

export default function ProjectMedia({
  src,
  label,
  alt,
  className,
}: ProjectMediaProps) {
  if (src) {
    if (
      src.toLowerCase().endsWith(".mp4") ||
      src.toLowerCase().endsWith(".webm") ||
      src.toLowerCase().endsWith(".mov")
    ) {
      return (
        <video
          src={src}
          controls
          className={className}
          aria-label={label}
          style={{ width: "100%", height: "auto" }}
        />
      );
    }

    return <img src={src} alt={alt ?? label} className={className} />;
  }

  return (
    <div
      className={`${className ?? ""} flex items-center justify-center bg-[#ffffff] text-[#475569]`}
      role="img"
      aria-label={label}
    >
      <div className="p-8 text-center">
        <div className="mb-2 text-sm uppercase tracking-[0.12em] text-[#2563eb]">
          Placeholder
        </div>
        <div className="font-display text-lg font-semibold">{label}</div>
      </div>
    </div>
  );
}
