// Text that rolls up to a copy of itself on hover (see .roll in index.css).
export default function Roll({ children, className = '' }) {
  return (
    <span className={`roll ${className}`}>
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  );
}
