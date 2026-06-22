export function getDropPosition(e: React.DragEvent<HTMLDivElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  const posX = e.clientX - rect.left;
  const posY = e.clientY - rect.top;
  return { posX, posY };
}
