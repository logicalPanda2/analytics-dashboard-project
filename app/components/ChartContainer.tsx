export default function ChartContainer({ title, styles, children }: ChartContainerProps) {
    return (
        <div className={`flex flex-col items-center bg-neutral-50 min-w-2xs max-w-4xl rounded-lg pb-2 min-h-24 mb-8 ${styles}`}>
            <p className="text-2xl my-4 self-start ml-6">{title}</p>
            {children}
        </div>
    );
}