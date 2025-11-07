import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";

type MenuColumn = {
  title: string;
  items: string[];
};

const slugify = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

type MegaMenuProps = {
  label: string;           // TRANG ĐIỂM / DƯỠNG DA ...
  columns: MenuColumn[];
  imageSrc?: string;
};

const MegaMenu: React.FC<MegaMenuProps> = ({ label, columns, imageSrc }) => {
  const [open, setOpen] = useState(false);
  const timer = useRef<number | null>(null);

  const openMenu = () => {
    if (timer.current) window.clearTimeout(timer.current);
    setOpen(true);
  };
  const scheduleClose = () => {
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(false), 120);
  };
  const closeNow = () => {
    if (timer.current) window.clearTimeout(timer.current);
    setOpen(false);
  };

  const parentSlug = slugify(label);
  const hasImage = Boolean(imageSrc);

  return (
    <div
      className="mm-item"
      onMouseEnter={openMenu}
      onMouseLeave={scheduleClose}
    >
      {/* CHA: /user/categories/:parentId */}
      <Link
        to={`/user/categories/${parentSlug}`}
        className="mm-link"
        onClick={closeNow}
      >
        {label}
      </Link>

      {open && (
        <div
          className="mm-overlay"
          onMouseEnter={openMenu}
          onMouseLeave={scheduleClose}
        >
          <div className="mm-drop">
            <div className={`mm-grid ${hasImage ? "mm-has-image" : ""}`}>
              {columns.map((col) => {
                const childSlug = slugify(col.title);
                return (
                  <div className="mm-col" key={col.title}>
                    {/* CON: /user/collection/:childId */}
                    <Link
                      to={`/user/collection/${childSlug}`}
                      className="mm-col-title"
                      onClick={closeNow}
                    >
                      {col.title}
                    </Link>

                    {/* CHÁU: /user/subcategory/:subId */}
                    <div className="mm-grand">
                      {col.items.map((item) => {
                        const subSlug = slugify(item);
                        return (
                          <Link
                            key={item}
                            to={`/user/subcategory/${subSlug}`}
                            className="mm-grand-link"
                            onClick={closeNow}
                          >
                            {item}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                );
              })}

              {hasImage && (
                <div className="mm-col mm-image-col">
                  <img
                    src={imageSrc}
                    alt={label}
                    className="mm-image"
                    loading="lazy"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <style>{`
        .mm-item {
          /* KHÔNG position: relative ở đây nữa */
          height: 64px;
          display: flex;
          align-items: center;
        }

        .mm-link {
          padding: 0 6px;
          color: #000;
          font-size: 16px;
          font-weight: 600;
          text-decoration: none;
          letter-spacing: .3px;
          display: inline-flex;
          align-items: center;
          height: 64px;
          transition: color .18s ease;
        }
        .mm-link:hover { color: #EB61A4; }

        /* Dính sát đáy header: absolute + top:100% của .main-header */
        .mm-overlay {
          position: absolute;
          left: 0;
          right: 0;
          top: 100%;
          background: #fff;
          box-shadow: 0 10px 28px rgba(0,0,0,.10);
          border-radius: 0 0 16px 16px;
          z-index: 900;
          animation: mmDown .14s ease-out;
        }
        @keyframes mmDown {
          from { opacity: 0; transform: translateY(-3px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .mm-drop {
          max-width: 1400px;
          margin: 0 auto;
          padding: 6px 48px 12px;   /* gọn hơn */
        }

        .mm-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(200px, 1fr));
          gap: 16px 40px;
        }
        .mm-grid.mm-has-image {
          grid-template-columns: repeat(3, minmax(180px, 1fr)) 240px;
        }

        .mm-col {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .mm-col-title {
          font-weight: 700;
          font-size: 15px;
          text-transform: uppercase;
          color: #222;
          margin-bottom: 2px;
          text-decoration: none;
          transition: color .18s ease;
        }
        .mm-col-title:hover { color: #EB61A4; }

        .mm-grand {
          display: flex;
          flex-direction: column;
          gap: 6px;
          padding-left: 2px;
        }
        .mm-grand-link {
          font-size: 16px;
          color: #444;
          text-decoration: none;
          line-height: 1.55;
          transition: color .18s ease;
        }
        .mm-grand-link:hover { color: #EB61A4; }

        .mm-image-col {
          align-items: center;
          justify-content: center;
        }
        .mm-image {
          width: 100%;
          max-width: 230px;
          border-radius: 12px;
          object-fit: cover;
          box-shadow: 0 6px 20px rgba(0,0,0,.16);
        }

        @media (max-width: 1024px) {
          .mm-drop { padding: 6px 28px 12px; }
          .mm-grid,
          .mm-grid.mm-has-image {
            grid-template-columns: repeat(2, minmax(180px, 1fr));
          }
        }
        @media (max-width: 768px) {
          .mm-overlay { left: 0; right: 0; }
          .mm-drop { padding: 6px 16px 12px; }
          .mm-grid,
          .mm-grid.mm-has-image {
            grid-template-columns: 1fr;
          }
          .mm-image {
            max-width: 200px;
            margin: 6px auto 0;
          }
        }
      `}</style>
    </div>
  );
};

export default MegaMenu;
