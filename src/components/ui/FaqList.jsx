import MaterialIcon from '../icons/MaterialIcon.jsx'

function FaqList({ items }) {
  return (
    <div className="flex flex-col gap-3">
      {items.map((faq, index) => (
        <details
          key={faq.question}
          className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-5 group"
          open={index === 0}
        >
          <summary className="font-title text-title-md text-light-on-surface cursor-pointer list-none flex items-center justify-between gap-4">
            <span>{faq.question}</span>
            <MaterialIcon
              name="expand_more"
              className="text-light-secondary shrink-0 group-open:rotate-180 transition-transform duration-state-change"
            />
          </summary>
          <p className="font-body text-body-md text-light-on-surface-variant mt-3 pt-3 border-t border-light-outline-variant">
            {faq.answer}
          </p>
        </details>
      ))}
    </div>
  )
}

export default FaqList
