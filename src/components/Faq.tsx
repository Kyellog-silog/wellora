const FAQ_ITEMS: { q: string; a: React.ReactNode }[] = [
  {
    q: 'What is Wellora?',
    a: "A personalized meal plan built just for you. The Wellora diet plan includes 3, 4, or 5 tasty meals a day, takes your food exclusions and lifestyle into account, and includes the right calorie intake to reach your goal. With Wellora, you're in good hands!",
  },
  {
    q: "I can't (or don't like) eating tomatoes — will you exclude them from my diet?",
    a: "If there's something you can't or don't want to eat and didn't add it to the quiz, contact our Customer Service — we'll add it and that food won't appear in your plan.",
  },
  {
    q: "I don't eat meat, can you make a plan for me?",
    a: 'Of course! When filling out the quiz, just add meat to your exclusions and your plan won’t contain meat. If you didn’t exclude it when you took the quiz, contact Customer Service and we’ll remove it completely.',
  },
  {
    q: 'I want to change the info I gave in the quiz. What do I do?',
    a: 'No problem — just contact our Customer Service and tell us what you’d like to change. We’ll help you out!',
  },
  {
    q: 'Where and when will I get my plan?',
    a: 'Since every plan is personalized, we’ll send it within 1-2 business days of your order, to the email address you provided at checkout.',
  },
  {
    q: "I haven't received my plan, what should I do?",
    a: (
      <>
        <p className="mb-2">
          Plans are sent by email to the address you provided. To download it, just click the green
          &quot;Download my plan&quot; button in the email.
        </p>
        <p className="mb-2">If you don&rsquo;t see the email or can&rsquo;t download it:</p>
        <ol className="mb-2 list-inside list-decimal text-left">
          <li>Check that it didn&rsquo;t end up in your Spam, Promotions, or Other folder.</li>
          <li>Check your device settings aren&rsquo;t blocking attachment downloads.</li>
          <li>Check the inbox you expected to receive it in, especially if you have more than one email account.</li>
        </ol>
        <p>If you&rsquo;re still stuck, reach out via the contact form on our website.</p>
      </>
    ),
  },
  {
    q: 'What does the subscription include?',
    a: 'The subscription is the key to keeping up your progress! You don’t need to worry about deadlines or payments — everything happens automatically. With a new plan delivered every month straight to your inbox, you can track your progress and enjoy all the benefits of a healthy lifestyle.',
  },
  {
    q: 'Do you offer one-time payment plans?',
    a: 'Our diet plans are subscription-only, for 2-week, monthly, or 2-month periods. At the end of each period we automatically charge the same amount to your payment method and email you the plan for the next period — this lets us guarantee uninterrupted use and a fixed price regardless of future increases. You can cancel anytime, with a little advance notice.',
  },
  {
    q: 'How can I pay?',
    a: 'To keep things simple, we only accept card payments. This lets us guarantee your subscription continues smoothly and your personalized plans are delivered on schedule — it’s also a fast, secure way to complete your purchase.',
  },
  {
    q: 'How do I cancel my subscription?',
    a: 'You can cancel anytime — just email us and let us know. No complicated forms, just tell us. Remember to do it at least 2 business days before your next billing date.',
  },
  {
    q: "What happens if I don't get the results I expected from Wellora?",
    a: 'Your plan comes with a 30-day money-back guarantee. If you don’t see satisfying results within your first month on Wellora, we’ll refund 100% of the cost — no questions asked, no complicated process.',
  },
  {
    q: 'Do you issue VAT invoices?',
    a: 'Of course. Just email us your company’s billing details.',
  },
];

export function Faq() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-3">
      {FAQ_ITEMS.map((item) => (
        <details key={item.q} className="text-center">
          <summary className="mx-auto w-fit cursor-pointer list-none rounded border border-brand px-4 py-2 text-sm font-normal text-brand marker:content-none">
            {item.q}
          </summary>
          <div className="mt-3 rounded border border-brand/10 bg-white p-4 text-left text-sm text-muted shadow-sm">
            {item.a}
          </div>
        </details>
      ))}
    </div>
  );
}
