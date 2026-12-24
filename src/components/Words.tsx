/** Heading text whose words rise in one after another on page load. */
export default function Words({ text, delay = 0 }: { text: string; delay?: number }) {
    return (
        <>
            {text.split(" ").map((word, i) => (
                <span key={i}>
                    {i > 0 && " "}
                    <span className="word">
                        <span style={{ animationDelay: `${delay + i * 0.07}s` }}>{word}</span>
                    </span>
                </span>
            ))}
        </>
    );
}
