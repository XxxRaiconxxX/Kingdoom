import { describe, expect, it } from "vitest";
import { mergeMagicRowsWithStatic } from "./grimoireContent";

describe("mergeMagicRowsWithStatic", () => {
  it("merges case-variant category_id rows into a single canonical category", () => {
    const categories = mergeMagicRowsWithStatic([
      {
        id: "texto-38-txt",
        category_id: "elemental",
        category_title: "Elemental",
        title: "Magia de Plasma y Energia Pura",
        description: "Desc",
        levels: {},
        sort_order: 0,
      },
      {
        id: "elemental-tejido-de-resonancia-vegetal",
        category_id: "Elemental",
        category_title: "Elemental",
        title: "Tejido de Resonancia Vegetal",
        description: "Desc",
        levels: {},
        sort_order: 0,
      },
      {
        id: "elemental-magia-de-resonancia-hidrica-sendero-de-undine",
        category_id: "Elemental",
        category_title: "Elemental",
        title: "Magia de Resonancia Hidrica: Sendero de Undīne",
        description: "Desc",
        levels: {},
        sort_order: 0,
      },
    ]);

    const elementalCategories = categories.filter(
      (c) => c.title.toLowerCase() === "elemental" || c.id.toLowerCase() === "elemental"
    );
    expect(elementalCategories).toHaveLength(1);
    expect(elementalCategories[0].id).toBe("elemental");
    expect(
      elementalCategories[0].styles.some(
        (s) => s.id === "elemental-magia-de-resonancia-hidrica-sendero-de-undine"
      )
    ).toBe(true);
  });
});
