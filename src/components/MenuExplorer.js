'use client';
import { useId, useMemo, useState } from 'react';
import { RitualPanel, durationOf } from './RitualRing';

/**
 * The printed treatment menu as an interface: category bars open like a menu sheet,
 * choosing a ritual redraws the enso ring (pinned beside the sheet on desktop, inline on phones).
 */
export default function MenuExplorer({ menu, branch, fallbackImage }) {
  const first = menu.categories[0];
  const [open, setOpen] = useState(first.id);
  const [selected, setSelected] = useState(first.items[0].id);
  const uid = useId();
  const all = useMemo(() => menu.categories.flatMap((c) => c.items), [menu]);
  const item = all.find((i) => i.id === selected) || all[0];

  const toggle = (id) => setOpen((o) => (o === id ? null : id));
  const choose = (cat, it) => {
    setSelected(it.id);
    setOpen(cat.id);
  };

  return (
    <div className="menu">
      <aside className="menu__panel">
        <RitualPanel item={item} branch={branch} fallbackImage={fallbackImage} />
      </aside>
      <div className="menu__sheet sheet">
        <p className="menu__note small soft">{menu.intro} {menu.note}</p>
        {menu.categories.map((cat) => {
          const isOpen = open === cat.id;
          return (
            <div key={cat.id} className={`menu__cat${isOpen ? ' is-open' : ''}`}>
              <h3 className="menu__cat-h">
                <button type="button" className="menu__bar" aria-expanded={isOpen} aria-controls={`${uid}-${cat.id}`} onClick={() => toggle(cat.id)}>
                  <span>{cat.name}</span>
                  <span className="menu__count num">{cat.items.length}</span>
                  <span className="menu__plus" aria-hidden="true" />
                </button>
              </h3>
              <div id={`${uid}-${cat.id}`} className="menu__rows" role="region" aria-label={cat.name} inert={!isOpen ? true : undefined}>
                <div className="menu__rows-inner">
                  {cat.items.map((it) => {
                    const on = it.id === item.id;
                    return (
                      <div key={it.id} className={`menu__item${on ? ' is-on' : ''}`}>
                        <button type="button" className="menu__row" aria-pressed={on} onClick={() => choose(cat, it)}>
                          <span className="menu__name">{it.name}</span>
                          <span className="menu__dur num">{durationOf(it)}</span>
                          <span className="menu__price num">{it.price}</span>
                          {it.steps.length ? <span className="menu__inc small">{it.steps.map((s) => (s.min ? `${s.label} ${s.min} mins` : s.label)).join(', ')}</span> : null}
                        </button>
                        {on ? (
                          <div className="menu__inline">
                            <RitualPanel item={it} branch={branch} fallbackImage={fallbackImage} sizes="92vw" />
                          </div>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
