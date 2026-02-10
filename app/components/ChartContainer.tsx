export default function ChartContainer({ title, children }: ChartContainerProps) {
    return (
        <div className="flex flex-col items-center bg-neutral-50 [box-shadow:0_2px_3px_0_gray] min-w-2xs max-w-4xl rounded-lg pb-2 min-h-24 mb-8">
            <p className="text-2xl my-4 self-start ml-6">{title}</p>
            {children}
        </div>
    );
}