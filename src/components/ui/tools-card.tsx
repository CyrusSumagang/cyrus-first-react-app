type CardProps = {
  title: string;
  progress: string; // e.g. "50%"
  imgSrc?: string;
  imgAlt?: string;
};

export function ProcessCard({ title, progress, imgSrc, imgAlt }: CardProps) {
  return (
    <div className="group border border-black p-6 bg-black shadow-md transition-colors duration-200 ease-in-out hover:bg-white">
      {imgSrc && (
        <img
          src={imgSrc}
          alt={imgAlt ?? title}
          className="w-auto h-25 object-cover items-center mx-auto block py-2"
        />
      )}
      <h1 className="text-xl font-semibold py-3 text-center text-white transition-colors duration-200 ease-in-out group-hover:text-black">
        {title}
      </h1>

      <div className="flex items-center justify-between mb-1 py-1">
        <span className="text-xs font-bold text-green-500">{progress}</span>
      </div>

      <div className="w-full h-2 rounded-full bg-gray-800 overflow-hidden border border-green-500/40">
        <div
          className="h-full rounded-full bg-green-500 transition-[width] duration-500 ease-out"
          style={{ width: progress }}
        />
      </div>
    </div>
  );
}