export default function LoadingAnimation() {
    return (
        <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#F5EFE3] dark:bg-[#14100A]">
            <span className="font-['Space_Grotesk'] text-5xl font-bold tracking-[-0.06em] text-[#1B1710] dark:text-[#F5EFE3] leading-none">
                kairo<span className="text-[#C2571B]">.</span>
            </span>
            <div className="mt-8 w-40 h-[2px] bg-[#1B1710]/15 dark:bg-[#F5EFE3]/15 relative overflow-hidden">
                <div className="absolute top-0 left-0 h-full w-16 bg-[#C2571B] animate-progress-loading"></div>
            </div>
            <p className="mt-4 text-[10px] font-semibold text-[#8A7B60] uppercase tracking-[0.2em]">Loading</p>
        </div>
    );
}
