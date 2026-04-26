interface YoutubeEmbedProps {
  src: string | null;
}

export function YoutubeEmbed({ src }: YoutubeEmbedProps) {
  if (!src) {
    return (
      <section className="paper-panel rounded-[1.7rem] border border-border p-6">
        <h2 className="text-4xl leading-none tracking-tight">Video</h2>
        <p className="mt-2 text-sm text-muted-foreground">No tutorial video is available for this recipe.</p>
      </section>
    );
  }

  return (
    <section className="paper-panel rounded-[1.7rem] border border-border p-6">
      <h2 className="mb-4 text-4xl leading-none tracking-tight">Video Tutorial</h2>
      <div className="overflow-hidden rounded-[1.2rem] border border-border bg-black">
        <iframe
          src={src}
          title="Meal tutorial"
          className="aspect-video w-full"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </section>
  );
}
