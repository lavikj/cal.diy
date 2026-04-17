import type { SeparatorRow } from "@calcom/features/data-table/lib/separator";
import classNames from "@calcom/ui/classNames";

/**
 * Renders a data-table separator row as a <td colSpan={colSpan}>. The parent
 * <tr> is laid out with `display: flex`, so a single table cell spanning all
 * columns preserves the full-width look while keeping the markup valid (a
 * <div> child of <tr> triggers React's validateDOMNesting warning).
 */
export function SeparatorRowRenderer({
  separator,
  className,
  colSpan,
}: {
  separator: SeparatorRow;
  className?: string;
  colSpan: number;
}) {
  return (
    <td
      colSpan={colSpan}
      className={classNames(
        "bg-cal-muted text-emphasis w-full px-3 py-2 font-semibold",
        separator.className,
        className
      )}>
      {separator.label}
    </td>
  );
}
