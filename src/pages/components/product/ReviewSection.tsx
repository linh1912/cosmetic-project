import React, { useMemo, useRef, useState } from "react";
import { Rate, Typography, Input, Button, Divider } from "antd";

const { Title, Text, Paragraph } = Typography;
const { TextArea } = Input;

type Review = {
  id: string;
  user: string;
  stars: 1 | 2 | 3 | 4 | 5;
  content: string;
  createdAt: string; // "YYYY-MM-DD HH:mm"
  shopReply?: {
    shopName: string;
    text: string;
    repliedAt: string; // "YYYY-MM-DD HH:mm"
  };
};

export default function ReviewSection({ productId }: { productId: string }) {
  /** ===== Mock dữ liệu – thay bằng API sau ===== */
  const initial: Review[] = useMemo(
    () => [
      {
        id: "r1",
        user: "muopmeo616",
        stars: 5,
        content:
          "Son Oke, như hình mẫu. Màu lên cũng xinh. Hình ảnh chỉ mang tính chất nhận xu.",
        createdAt: "2025-10-29 16:55",
        shopReply: {
          shopName: "Beauty Box Vietnam",
          repliedAt: "2025-10-30 04:18",
          text:
            "Cảm ơn bạn đã đánh giá sản phẩm của AMUSE 5 sao! Chúng tôi rất vui vì bạn đã có trải nghiệm tốt với sản phẩm. Ý kiến của bạn chính là động lực giúp AMUSE tiếp tục cố gắng và phục vụ khách hàng, đem đến những trải nghiệm tốt hơn nữa.",
        },
      },
      {
        id: "r2",
        user: "dongan2717",
        stars: 5,
        content:
          "Chất son đẹp ương không bị bám cốc nhưng màu chưa thích lắm lần sau sẽ chọn lại.",
        createdAt: "2025-10-20 14:26",
        shopReply: {
          shopName: "Beauty Box Vietnam",
          repliedAt: "2025-10-21 04:18",
          text:
            "Cảm ơn bạn đã đánh giá sản phẩm của AMUSE 5 sao! Chúng tôi rất vui vì bạn đã có trải nghiệm tốt với sản phẩm. Ý kiến của bạn chính là động lực giúp AMUSE tiếp tục cố gắng và phục vụ khách hàng.",
        },
      },
      {
        id: "r3",
        user: "phamvanloc1332",
        stars: 4,
        content: "Tông màu hợp da, mùi nhẹ. Giao nhanh.",
        createdAt: "2025-10-18 10:02",
      },
    ],
    [productId]
  );

  const [reviews, setReviews] = useState<Review[]>(initial);

  /** ===== Tính điểm trung bình & phân bố ===== */
  const total = reviews.length;
  const avg =
    total === 0
      ? 0
      : Math.round(
          (reviews.reduce((s, r) => s + r.stars, 0) / total) * 10
        ) / 10;

  const distribution = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => r.stars === star).length,
  }));
  const maxCount = Math.max(1, ...distribution.map((d) => d.count));

  /** ===== Form viết đánh giá ===== */
  const formRef = useRef<HTMLDivElement | null>(null);
  const [newStars, setNewStars] = useState<number>(5);
  const [newContent, setNewContent] = useState<string>("");

  const goToForm = () => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  const submit = () => {
    if (!newContent.trim()) return;
    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, "0");
    const createdAt = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(
      now.getDate()
    )} ${pad(now.getHours())}:${pad(now.getMinutes())}`;

    setReviews((prev) => [
      {
        id: String(Math.random()),
        user: "Bạn",
        stars: Math.min(5, Math.max(1, Math.round(newStars as number))) as 1|2|3|4|5,
        content: newContent.trim(),
        createdAt,
      },
      ...prev,
    ]);
    setNewContent("");
  };

  return (
    <section className="rv-wrap">
      <div className="rv-grid">
        {/* ===== Trái: tổng quan & phân bố ===== */}
        <div className="rv-left">
          <div className="rv-head">
            <Title level={3} className="rv-title">
              {total} đánh giá
            </Title>
            <button className="rv-write" onClick={goToForm}>
              VIẾT ĐÁNH GIÁ
            </button>
          </div>

          <div className="rv-avg">
            <Rate allowHalf disabled defaultValue={avg} />
            <Text className="rv-avg-text">{avg} / 5</Text>
          </div>

          <div className="rv-bars">
            {distribution.map((d) => (
              <div className="rv-bar" key={d.star}>
                <div className="rv-bar-label">{d.star}</div>
                <div className="rv-bar-track">
                  <div
                    className="rv-bar-fill"
                    style={{ width: `${(d.count / maxCount) * 100}%` }}
                  />
                </div>
                <div className="rv-bar-count">({d.count})</div>
              </div>
            ))}
          </div>
        </div>

        {/* ===== Phải: danh sách đánh giá ===== */}
        <div className="rv-right">
          {reviews.map((r, idx) => (
            <div key={r.id} className="rv-item">
              <div className="rv-item-head">
                <div className="rv-user">{r.user}</div>
                <div className="rv-meta">
                  <Rate disabled defaultValue={r.stars} />
                  <span className="rv-date">{r.createdAt}</span>
                </div>
              </div>

              <p className="rv-content">{r.content}</p>

              {r.shopReply && (
                <div className="rv-reply">
                  <div className="rv-reply-head">
                    <span className="rv-shop">{r.shopReply.shopName}</span>
                    <span className="rv-reply-date">{r.shopReply.repliedAt}</span>
                  </div>
                  <Paragraph
                    className="rv-reply-text"
                    ellipsis={{ rows: 2, expandable: true, symbol: "Xem thêm" }}
                  >
                    {r.shopReply.text}
                  </Paragraph>
                </div>
              )}

              {idx < reviews.length - 1 && <Divider className="rv-divider" />}
            </div>
          ))}

          {/* ===== Form viết đánh giá ===== */}
          <div ref={formRef} className="rv-form">
            <Title level={4} style={{ margin: 0 }}>
              Viết đánh giá
            </Title>
            <div className="rv-form-row">
              <Text strong>Chấm sao:</Text>
              <Rate value={newStars} onChange={(v) => setNewStars(v)} />
            </div>
            <TextArea
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              placeholder="Chia sẻ cảm nhận của bạn…"
              rows={3}
              maxLength={800}
            />
            <div style={{ textAlign: "right" }}>
              <Button type="primary" onClick={submit}>
                Gửi đánh giá
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* ===== Styles – bám sát layout ảnh mẫu, KHÔNG hover effect ===== */}
      <style>{`
  :root{
    --ink:#111; --muted:#757575; --brand:#D02A82; --border:#E9E9E9;
    --sp-xs:10px; --sp-sm:14px; --sp-md:18px; --sp-lg:24px; --sp-xl:32px;
    --fz-h3:22px; --fz-body:16px; --fz-small:13px;
    --radius:14px;
  }
  .rv-wrap{ margin: var(--sp-xl) auto 0; max-width: 1200px; color: var(--ink); font-size: var(--fz-body); }
  .rv-grid{ display:grid; grid-template-columns: 360px 1fr; gap: var(--sp-xl); }
  @media (max-width: 991px){ .rv-grid{ grid-template-columns: 1fr; gap: var(--sp-lg); } }

  /* Left: header + average + bars */
  .rv-title{ margin:0 0 var(--sp-xs); font-weight:800; font-size: var(--fz-h3); }
  .rv-head{ display:flex; justify-content:space-between; align-items:center; margin-bottom: var(--sp-xs); }
  .rv-write{
    background:none; border:none; padding:0; cursor:pointer; font-weight:800;
    text-transform:uppercase; letter-spacing:.4px; text-decoration:underline;
  }
  .rv-avg{ display:flex; align-items:center; gap: var(--sp-xs); margin: 0 0 var(--sp-sm); }
  .rv-avg-text{ font-weight:700; }
  .rv-bars{ display:grid; gap: var(--sp-xs); }
  .rv-bar{ display:grid; grid-template-columns: 16px 1fr auto; gap: var(--sp-xs); align-items:center; }
  .rv-bar-label{ font-weight:600; }
  .rv-bar-track{ height:8px; background:#EAEAEA; border-radius:999px; overflow:hidden; }
  .rv-bar-fill{ height:8px; background:#111; border-radius:999px; width:0; }
  .rv-bar-count{ color:var(--muted); font-size: var(--fz-small); }

  /* Right: list */
  .rv-item + .rv-item{ margin-top: var(--sp-lg); }
  .rv-item-head{ display:flex; justify-content:space-between; align-items:center; gap: var(--sp-xs); margin-bottom: var(--sp-xs); }
  .rv-user{ font-weight:700; }
  .rv-meta{ display:flex; align-items:center; gap: var(--sp-sm); }
  .rv-date{ color:var(--muted); font-size: var(--fz-small); }
  .rv-content{ margin: 0 0 var(--sp-xs); line-height: 1.7; }

  .rv-reply{ margin-top: var(--sp-xs); padding-left: var(--sp-md); border-left: 3px solid #F0F0F0; }
  .rv-reply-head{ display:flex; align-items:center; gap: var(--sp-sm); margin-bottom: var(--sp-xxs); }
  .rv-shop{ color:#c2155b; font-weight:800; }
  .rv-reply-date{ color:var(--muted); font-size: var(--fz-small); }

  .rv-divider{ margin: var(--sp-md) 0; }

  /* Form */
  .rv-form{
    margin-top: var(--sp-lg); border:1px solid #FFE3F2; border-radius: var(--radius);
    padding: var(--sp-md); background:#fff; display:grid; gap: var(--sp-sm);
  }
  .rv-form-row{ display:flex; align-items:center; gap: var(--sp-sm); }
`}</style>

    </section>
  );
}
