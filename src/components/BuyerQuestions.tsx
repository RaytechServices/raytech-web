export function BuyerQuestions({
  items,
}: {
  items: readonly { question: string; answer: string }[];
}) {
  return (
    <section className="section">
      <div className="wrap service-copy">
        <h2>Questions buyers ask</h2>
        <dl className="buyer-questions">
          {items.map((item) => (
            <div key={item.question}>
              <dt>{item.question}</dt>
              <dd>{item.answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
