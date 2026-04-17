import type { SeparatorRow } from "@calcom/features/data-table/lib/separator";
import { render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { SeparatorRowRenderer } from "./SeparatorRowRenderer";

describe("SeparatorRowRenderer", () => {
  let errorSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    errorSpy = vi.spyOn(console, "error").mockImplementation(() => undefined);
  });

  afterEach(() => {
    errorSpy.mockRestore();
  });

  it("renders a <td> with the requested colSpan inside a <tr> without DOM nesting warnings", () => {
    const separator: SeparatorRow = { type: "separator", label: "Group A" };

    const { container } = render(
      <table>
        <tbody>
          <tr>
            <SeparatorRowRenderer separator={separator} colSpan={3} />
          </tr>
        </tbody>
      </table>
    );

    const cell = container.querySelector("td");
    expect(cell).not.toBeNull();
    expect(cell?.textContent).toBe("Group A");
    expect(cell?.getAttribute("colspan")).toBe("3");
    expect(cell?.parentElement?.tagName).toBe("TR");
    expect(container.querySelector("tr > div")).toBeNull();

    const nestingWarnings = errorSpy.mock.calls.filter((args) =>
      args.some((arg) => typeof arg === "string" && arg.includes("validateDOMNesting"))
    );
    expect(nestingWarnings).toEqual([]);
  });

  it("applies the separator and caller classNames alongside the base styles", () => {
    const separator: SeparatorRow = {
      type: "separator",
      label: "Group B",
      className: "separator-from-data",
    };

    const { container } = render(
      <table>
        <tbody>
          <tr>
            <SeparatorRowRenderer separator={separator} colSpan={2} className="from-caller" />
          </tr>
        </tbody>
      </table>
    );

    const cell = container.querySelector("td");
    expect(cell?.className).toContain("bg-cal-muted");
    expect(cell?.className).toContain("separator-from-data");
    expect(cell?.className).toContain("from-caller");
  });
});
