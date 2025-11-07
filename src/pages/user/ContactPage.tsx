import React from "react";

const ContactPage: React.FC = () => {
  return (
    <section className="contact-page">
<style>{`
  .contact-page {
    margin-top: 100px;
    background-color: #fafafa;
    padding-bottom: 50px;
    font-family: "Poppins", sans-serif;
    font-size: 16px; /* tăng cơ bản cho toàn bộ text */
  }
  .contact-container {
    max-width: 1100px;
    margin: 0 auto;
    padding: 50px 20px;
    text-align: center;
  }
  .contact-title {
    font-size: 2.5rem; /* tăng từ 2rem lên 2.5rem */
    font-weight: 700;
    margin-bottom: 10px;
    color: #db1e9cff;
  }
  .contact-subtitle {
    font-size: 1.2rem; /* tăng từ mặc định lên 1.2rem */
    color: #666666ff;
    margin-bottom: 50px;
  }
  .contact-content {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 40px;
  }
  .contact-form,
  .contact-info {
    flex: 1;
    min-width: 300px;
    background: #fff;
    border-radius: 16px;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
    padding: 30px;
    font-size: 1rem; /* tăng text trong box */
  }
  .contact-form h3,
  .contact-info h3 {
    margin-bottom: 20px;
    color: #333;
    font-size: 1.5rem; /* tăng heading trong box */
  }
  .contact-form input,
  .contact-form textarea {
    width: 100%;
    margin-bottom: 15px;
    padding: 12px;
    border: 1px solid #ddd;
    border-radius: 10px;
    font-size: 1rem; /* tăng text nhập liệu */
    outline: none;
    transition: 0.3s;
  }
  .contact-form button {
    background: #f4b5c5;
    border: none;
    color: white;
    font-weight: 600;
    padding: 12px 25px;
    border-radius: 10px;
    cursor: pointer;
    transition: 0.3s;
    font-size: 1rem; /* tăng text button */
  }
  .contact-form button:hover {
    background: #e99cae;
  }
  .map-section {
    margin-top: 50px;
    width: 100%;
    height: 450px;
    overflow: hidden;
    border-top: 5px solid #f4b5c5;
  }
  .map-section iframe {
    width: 100%;
    height: 100%;
    border: none;
    filter: brightness(0.95);
    transition: filter 0.3s;
  }
  .map-section:hover iframe {
    filter: brightness(1);
  }
`}</style>

      <div className="contact-container">
        <h2 className="contact-title">Liên Hệ Với Chúng Tôi</h2>
        <p className="contact-subtitle">
          Chúng tôi luôn sẵn sàng lắng nghe mọi ý kiến và phản hồi từ bạn.
        </p>

        <div className="contact-content">
          <div className="contact-form">
            <h3>Gửi Tin Nhắn</h3>
            <form>
              <input type="text" placeholder="Họ và tên" required />
              <input type="email" placeholder="Email" required />
              <textarea placeholder="Nội dung..." rows={5} required></textarea>
              <button type="submit">Gửi Ngay</button>
            </form>
          </div>

          <div className="contact-info">
            <h3>Thông Tin Liên Hệ</h3>
            <p>📍 Đại học Điện lực - 235 Hoàng Quốc Việt, Cầu Giấy, Hà Nội</p>
            <p>📞 0123 456 789</p>
            <p>📧 support@mypham.vn</p>
          </div>
        </div>
      </div>

      <div className="map-section">
        <a
          href="https://www.google.com/maps/place/Trường+Đại+học+Điện+lực/@21.0463276,105.7830368,17z"
          target="_blank"
          rel="noopener noreferrer"
          className="map-link"
        >
          <iframe
            title="Bản đồ Đại học Điện lực"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3723.801636186516!2d105.780848775031!3d21.046327587346665!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135ab335930a2fb%3A0x3f59b0672d1891c1!2zVHLGsOG7nW5nIMSQ4buZaSBo4buNYyDEkGnhu4duIGzhu6lj!5e0!3m2!1svi!2s!4v1698240985119!5m2!1svi!2s"
            loading="lazy"
          ></iframe>
        </a>
      </div>
    </section>
  );
};

export default ContactPage;
