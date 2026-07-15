export default function ScrollIndicator() {
  return (
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center">
      <p className="text-gray-400 text-sm tracking-[4px] mb-2">
        SCROLL
      </p>

      <div className="w-6 h-10 border border-white rounded-full flex justify-center">
        <div className="w-1 h-3 bg-cyan-400 rounded-full mt-2 animate-bounce"></div>
      </div>
    </div>
  );
}