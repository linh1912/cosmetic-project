// src/components/MegaMenu.tsx
import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";

export type MenuColumn = { title: string; items: string[] };

type Props = {
  label: string;              // TRANG ĐIỂM / DƯỠNG DA ...
  targetBase: string;         // "/user"
  columns: MenuColumn[];
  imageSrc?: string;
  closeDelayMs?: number;
  overlayTop?: number;        // px, cao bằng header
};

const slugify = (s: string) =>
  s.toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

const MegaMenu: React.FC<Props> = ({
  label,
  targetBase,
  columns,
  imageSrc,
  closeDelayMs = 200,
  overlayTop = 92,
}) => {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const mainSlug = slugify(label); // "TRANG ĐIỂM" -> "trang-diem" (bạn muốn không dấu: dùng "trangdiem" ở dưới)

  const openNow = () => { if (closeTimer.current) clearTimeout(closeTimer.current); setOpen(true); };
  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), closeDelayMs);
  };
  const close = () => setOpen(false);

  return (
    <div className="menu-item" onMouseEnter={openNow} onMouseLeave={scheduleClose}>
      {/* Nút chính: đưa thẳng về /user/<main> */}
      <Link className="menu-link" to={`${targetBase}/${mainSlug.replace(/-/g, "")}`} onClick={close}>
        {label}
      </Link>

      {open && (
        <div className="mega-overlay" style={{ top: overlayTop }} onMouseEnter={openNow} onMouseLeave={scheduleClose}>
          <div className="mega-overlay-bridge" />
          <div className="dropdown-inner">
            <div className="dropdown-content">
              {columns.map((col, idx) => (
                <div className="dropdown-col" key={idx}>
                  <h4>{col.title}</h4>
                  {col.items.map((name, i) => {
                    const sub = slugify(name);
                    return (
                      <Link
                        key={i}
                        to={`${targetBase}/${mainSlug.replace(/-/g, "")}/${sub}`}
                        onClick={close}
                      >
                        {name}
                      </Link>
                    );
                  })}
                </div>
              ))}
            </div>
            {imageSrc && (
              <div className="dropdown-image">
                <img src={imageSrc} alt={label} />
              </div>
            )}
          </div>
        </div>
      )}

      <style>{`
        .menu-item { position: relative; }
        .menu-link {
          background: transparent; border: 0; padding: 0; margin: 0; font: inherit;
          color: #000; cursor: pointer; white-space: nowrap; font-weight: 600; letter-spacing: .2px;
          text-decoration: none;
        }
        .menu-link:hover { color: #EB61A4; }
        .mega-overlay { position: fixed; left:0; right:0; width:100vw; background:#fff; box-shadow:0 12px 40px rgba(0,0,0,.15); border-radius:0 0 16px 16px; z-index:999; }
        .mega-overlay-bridge { position:absolute; top:1px; left:0; right:0; height:7px; }
        .dropdown-inner { width:100%; max-width:1650px; margin:0 auto; display:flex; justify-content:space-between; gap:80px; padding:15px 90px; }
        .dropdown-content { display:grid; grid-template-columns:repeat(3, minmax(220px,1fr)); gap:40px; flex:1; }
        .dropdown-col { display:flex; flex-direction:column; gap:8px; }
        .dropdown-col h4 { font-size:16.5px; font-weight:700; text-transform:uppercase; margin:0 0 6px; }
        .dropdown-col a { color:#222; text-decoration:none; font-size:14.5px; }
        .dropdown-col a:hover { color:#EB61A4; }
        .dropdown-image img { width:380px; border-radius:14px; box-shadow:0 10px 25px rgba(0,0,0,.1); }
      `}</style>
    </div>
  );
};

export default MegaMenu;
