export interface TextBlockProps {
  heading: string;
  text: string;
}

export function TextBlock({ heading, text }: TextBlockProps) {
  return (
    <section>
      <h2>{heading}</h2>
      <p style={{ whiteSpace: "pre-line" }}>{text}</p>
    </section>
  );
}
