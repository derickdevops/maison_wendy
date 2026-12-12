"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Plus, Search, X, Utensils } from "lucide-react";
import { categories, dishes, formatPrice, type Dish } from "@/data/restaurant";

export function RestaurantMenu() {
  const [category, setCategory] = useState<string>("All dishes");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Dish | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const visible = dishes.filter(
    (dish) =>
      (category === "All dishes" || dish.category === category) &&
      `${dish.name} ${dish.description}`
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
  );
  function showDish(dish: Dish) {
    setSelected(dish);
    dialog.current?.showModal();
  }
  return (
    <>
      <div className="menu-tools">
        <div className="menu-tabs" role="group" aria-label="Menu categories">
          {categories.map((value) => (
            <button
              key={value}
              className={category === value ? "selected" : ""}
              onClick={() => setCategory(value)}
              aria-pressed={category === value}
            >
              {value}
            </button>
          ))}
        </div>
        <label className="menu-search">
          <Search size={17} />
          <input
            type="search"
            placeholder="Find a dish"
            aria-label="Search dishes"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
      </div>
      <p className="sr-only" role="status">
        {visible.length} dishes found
      </p>
      <div className="menu-grid">
        {visible.map((dish) => (
          <article className="dish" key={dish.id}>
            <button
              className="dish-photo"
              onClick={() => showDish(dish)}
              aria-label={`View ${dish.name}`}
            >
              <Image
                src={dish.image}
                alt={dish.imageAlt}
                fill
                sizes="(max-width: 640px) 90vw, (max-width: 1000px) 44vw, 30vw"
              />
              {dish.label && <span className="dish-label">{dish.label}</span>}
              <span className="dish-plus" aria-hidden="true">
                <Plus size={20} />
              </span>
            </button>
            <div className="dish-title">
              <h3>
                <button onClick={() => showDish(dish)}>{dish.name}</button>
              </h3>
              <span>{formatPrice(dish.price)}</span>
            </div>
            <p>{dish.description}</p>
          </article>
        ))}
      </div>
      {visible.length === 0 && (
        <div className="empty-menu">
          <Utensils size={30} />
          <h3>Nothing on the table just yet.</h3>
          <p>Try another dish name or category.</p>
          <button
            className="button outline"
            onClick={() => {
              setSearch("");
              setCategory("All dishes");
            }}
          >
            Show the whole menu
          </button>
        </div>
      )}
      <p className="menu-footnote">
        A sample seasonal menu. Prices shown in FCFA.
      </p>
      <dialog
        ref={dialog}
        className="dish-dialog"
        aria-labelledby="dish-heading"
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}
      >
        {selected && (
          <>
            <div className="dialog-photo">
              <Image
                src={selected.image}
                alt={selected.imageAlt}
                fill
                sizes="(max-width: 640px) 90vw, 600px"
              />
              <button
                className="icon-button dialog-close"
                onClick={() => dialog.current?.close()}
                aria-label="Close dish details"
                title="Close dish details"
                autoFocus
              >
                <X size={21} />
              </button>
            </div>
            <div className="dialog-body">
              <p className="eyebrow">{selected.category}</p>
              <h2 id="dish-heading">{selected.name}</h2>
              <p>{selected.description}</p>
              <h3>On the plate</h3>
              <p>{selected.ingredients.join(", ")}</p>
              <div className="dialog-bottom">
                <strong>{formatPrice(selected.price)}</strong>
                <a
                  className="button"
                  href="#reserve"
                  onClick={() => dialog.current?.close()}
                >
                  Find your table
                </a>
              </div>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
