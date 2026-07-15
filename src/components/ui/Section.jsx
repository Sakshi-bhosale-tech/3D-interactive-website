export default function Section({
  children,
}) {
  return (
    <section
      className="
      min-h-screen
      w-full
      flex
      items-center
      justify-center
      px-8
      "
    >
      {children}
    </section>
  );
}