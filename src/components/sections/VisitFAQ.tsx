import { Plus } from "lucide-react";

const faqs = [
  {
    question: "Do I need a reservation?",
    answer:
      "Walk-ins are always welcome. We recommend making a reservation for weekends and larger groups.",
  },
  {
    question: "Do you have vegetarian options?",
    answer:
      "Yes! Our menu includes a variety of vegetarian coffee, brunch and bakery options. Look for the vegetarian indicators on our menu.",
  },
  {
    question: "Can I work from the cafe?",
    answer:
      "Absolutely. You're welcome to bring a book or laptop and enjoy a quiet moment with your favourite coffee.",
  },
  {
    question: "Can I celebrate a special occasion?",
    answer:
      "Of course. Mention your occasion in the special requests field when making a reservation enquiry.",
  },
  {
    question: "Does submitting the form confirm my booking?",
    answer:
      "This website is a fictional cafe demonstration. The reservation form does not send information or create an actual booking.",
  },
];

export default function VisitFAQ() {
  return (
    <section className="bg-sand/40 px-6 py-24 md:py-32">
      <div className="mx-auto max-w-3xl">

        <div className="mb-12 text-center">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.25em] text-muted">
            Good to know
          </p>

          <h2 className="text-4xl md:text-5xl">
            A few little questions.
          </h2>
        </div>

        <div className="border-t border-sand">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group border-b border-sand"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-6 [&::-webkit-details-marker]:hidden">

                <span className="font-heading text-xl">
                  {faq.question}
                </span>

                <Plus
                  size={20}
                  strokeWidth={1.5}
                  className="shrink-0 text-sage transition-transform group-open:rotate-45"
                />
              </summary>

              <p className="pb-6 pr-8 text-sm leading-loose text-muted">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}