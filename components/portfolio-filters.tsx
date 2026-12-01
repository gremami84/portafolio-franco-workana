"use client";

import { useEffect, useRef, useState } from "react";
import { filterOptions, type FilterValue } from "@/lib/projects";

/**
 * The card grid itself is server-rendered. This small client island updates
 * the grid's data attribute so CSS filters it, keeping hydration minimal.
 */
export function PortfolioFilters() {
  const [filter, setFilter] = useState<FilterValue>("all");
  const tabsRef = useRef<HTMLDivElement>(null);

  const applyFilter = (next: FilterValue) => {
    setFilter(next);
    const grid = document.getElementById("proyectos-panel");
    if (grid) grid.dataset.activeFilter = next;
  };

  useEffect(() => {
    const handleFilter = (event: Event) => {
      const next = (event as CustomEvent<FilterValue>).detail;
      if (next === "all" || next === "saas" || next === "web") {
        applyFilter(next);
      }
    };

    window.addEventListener("portfolio:filter", handleFilter);
    return () => window.removeEventListener("portfolio:filter", handleFilter);
  }, []);

  const onFilterKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    currentIndex: number,
  ) => {
    let nextIndex = currentIndex;

    if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % filterOptions.length;
    else if (event.key === "ArrowLeft")
      nextIndex = (currentIndex - 1 + filterOptions.length) % filterOptions.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = filterOptions.length - 1;
    else return;

    event.preventDefault();
    const nextValue = filterOptions[nextIndex].value;
    applyFilter(nextValue);
    tabsRef.current
      ?.querySelector<HTMLButtonElement>(`[data-filter="${nextValue}"]`)
      ?.focus();
  };

  const activeOption = filterOptions.find((option) => option.value === filter);
  const activeCount = activeOption?.count ?? 0;

  return (
    <>
      <div className="filter-row">
        <div
          ref={tabsRef}
          className="filter-bar"
          role="tablist"
          aria-label="Filtrar proyectos por categoría"
        >
          {filterOptions.map((option, index) => (
            <button
              key={option.value}
              type="button"
              role="tab"
              id={`filtro-${option.value}`}
              data-filter={option.value}
              className="filter-tab"
              aria-selected={filter === option.value}
              aria-controls="proyectos-panel"
              tabIndex={filter === option.value ? 0 : -1}
              onClick={() => applyFilter(option.value)}
              onKeyDown={(event) => onFilterKeyDown(event, index)}
            >
              {option.label} ({option.count})
            </button>
          ))}
        </div>

        <span className="filter-total" aria-hidden="true">
          {String(activeCount).padStart(2, "0")} proyectos
        </span>
      </div>

      <p className="sr-only" role="status">
        {activeCount === 1 ? "Mostrando 1 proyecto." : `Mostrando ${activeCount} proyectos.`}
      </p>
    </>
  );
}
