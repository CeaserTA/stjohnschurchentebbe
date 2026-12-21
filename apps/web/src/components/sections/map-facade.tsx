interface MapFacadeProps {
  embedUrl: string;
  churchName: string;
  address: string;
}

export function MapFacade({ embedUrl, churchName, address }: MapFacadeProps) {
  return (
    <div className="overflow-hidden rounded-md border border-border bg-surface">
      <iframe
        title={`Interactive map showing ${churchName}, ${address}`}
        src={embedUrl}
        width={800}
        height={340}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        className="block h-[260px] w-full border-0 sm:h-[320px]"
      />
    </div>
  );
}
