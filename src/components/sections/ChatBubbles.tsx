export function ChatBubbles() {
  return (
    <div aria-hidden="true" className="hidden flex-col gap-4 md:flex">
      <div className="w-4/5 space-y-3 rounded-4xl rounded-bl-lg bg-bone/10 p-6">
        <div className="h-2.5 w-full rounded-full bg-bone/15" />
        <div className="h-2.5 w-2/3 rounded-full bg-bone/15" />
      </div>

      <div className="ml-auto w-3/5 rounded-4xl rounded-br-lg bg-sand p-6">
        <div className="h-2.5 w-4/5 rounded-full bg-ink/20" />
      </div>

      <div className="flex w-fit gap-1.5 rounded-full bg-bone/10 px-5 py-4">
        {[0, 1, 2].map((dot) => (
          <span key={dot} className="h-2 w-2 rounded-full bg-gold" />
        ))}
      </div>
    </div>
  );
}
