/** Starts on the same line as the name in the navigation. Capped so text stays readable. */
export default function InnerLayout({ children }) {
  return (
    <div className="max-w-[1440px] px-[calc(var(--spacing-gutter)+var(--spacing-inset))] pb-32 pt-12">
      {children}
    </div>
  );
}
