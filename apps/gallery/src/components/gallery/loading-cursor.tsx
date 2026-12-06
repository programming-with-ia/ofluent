export function LoadingCursor() {
  return (
    <>
      <style>{"html, html * { cursor: progress !important; }"}</style>
      <output className="sr-only">Loading component</output>
    </>
  );
}
