export default function Button({onClick, content, styles}: ButtonProps) {
    return(
        <button
            onClick={onClick}
            className={`px-3 py-1 [box-shadow:0_1px_2px_0_gray] rounded transition ${styles}`}
        >
            {content}
        </button>
    );
}