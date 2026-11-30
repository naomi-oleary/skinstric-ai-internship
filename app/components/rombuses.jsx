export default function Rombuses({ height = "60vh" }) {
    return (
        <div style={{ height }} className="absolute left-1/2 top-1/2 z-0 aspect-square w-auto -translate-x-1/2 -translate-y-1/2 rotate-45 pointer-events-none">
            <span className="absolute inset-0 h-full w-full border-2 border-dotted border-[#A0A4AB] opacity-15" />
            <span className="absolute inset-0 h-full w-full border-2 border-dotted border-[#A0A4AB] scale-90 opacity-25" />
            <span className="absolute inset-0 h-full w-full border-2 border-dotted border-[#A0A4AB] scale-80 opacity-50" />
        </div>
    )
}