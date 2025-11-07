import React, { useState } from "react";
import "../../../styles/About.css";

type Specs = Record<string, string>;

interface ProductAboutProps {
  title: string;
  subtitle?: string;
  body?: string;
  specs?: Specs;
  longDescription?: string;
}

const ProductAbout: React.FC<ProductAboutProps> = ({
  title,
  subtitle,
  body,
  specs,
  longDescription,
}) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="pa-wrap">
      <h2 className="pa-title">{title}</h2>
      {subtitle && <div className="pa-sub">{subtitle}</div>}

      {/* ===== PREVIEW GIỚNG HÌNH 1 ===== */}
      <div className="pa-preview">
        <div className="pa-preview-img" />
        <button
          type="button"
          className="pa-preview-btn"
          onClick={() => setExpanded((v) => !v)}
        >
          {expanded ? "THU GỌN NỘI DUNG" : "XEM THÊM NỘI DUNG"}
        </button>
      </div>

      {/* ===== NỘI DUNG CHI TIẾT – CHỈ HIỆN KHI expanded ===== */}
      {expanded && (
        <>
          {body && <p className="pa-body">{body}</p>}

          {specs && (
            <div className="pa-specs">
              {Object.entries(specs).map(([k, v]) => (
                <div key={k} className="pa-spec">
                  <div className="k">{k}</div>
                  <div className="v">{v}</div>
                </div>
              ))}
            </div>
          )}

          {longDescription && (
            <div className="pa-desc">
              {longDescription.split("\n").map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
};

export default ProductAbout;
