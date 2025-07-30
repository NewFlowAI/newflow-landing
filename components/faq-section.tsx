import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function FAQSection() {
  const faqs = [
    {
      question: "How does NewFlowAI work?",
      answer:
        "NewFlowAI analyzes your work contributions, code commits, project involvement, and achievements to automatically generate comprehensive performance review content tailored to your role and company's review format.",
    },
    {
      question: "Is my data secure?",
      answer:
        "Yes, we take data security seriously. All of your data is processed client-side and is not stored in any database. We never store, share, or retain your personal data or performance information.",
    },
    {
      question: "When will NewFlowAI be available?",
      answer:
        "We're currently developing the product and we're looking for first beta testers or users. Join our waitlist to be among the first to try NewFlowAI.",
    },
    {
      question: "What makes this different from writing reviews myself?",
      answer:
        "Engineers are saving hours of work per performance review cycle by having us write up all of your reviews: Your contributions, your commitments, and everything that you've done for the team.",
    },
  ]

  return (
    <section id="faq" className="py-24 px-4 bg-neutral-950">
      <div className="max-w-3xl mx-auto">
        <h3 className="text-3xl md:text-4xl font-bold text-center mb-12">Frequently Asked Questions</h3>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-neutral-900 border border-neutral-800 rounded-lg px-6"
            >
              <AccordionTrigger className="text-left text-white hover:text-neutral-300">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-neutral-400 pb-6">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
