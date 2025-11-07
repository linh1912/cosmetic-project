import React from 'react';
import { Collapse, Input, Button, Select } from 'antd';
import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa';
import visaCard from '../assets/img/footer/visa-card.png';
import masterCard from '../assets/img/footer/master-card.png';
import discoverCard from '../assets/img/footer/discover-card.png';
import paypal from '../assets/img/footer/paypal.png';

const { Panel } = Collapse;

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white pt-12 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">

          {/* Cột 1: KHÁM PHÁ */}
          <div>
            <Collapse
              ghost
              expandIconPosition="end"
              className="lg:hidden"
              expandIcon={({ isActive }) => <span className="text-white text-lg">{isActive ? '−' : '+'}</span>}
            >
              <Panel header={<span className="text-white text-lg font-bold">KHÁM PHÁ</span>} key="1">
                <ul className="list-none space-y-2">
                  <li><a href="#" className="text-white hover:text-gray-400">Haute Couture</a></li>
                  <li><a href="#" className="text-white hover:text-gray-400">Thời trang</a></li>
                  <li><a href="#" className="text-white hover:text-gray-400">Áo</a></li>
                  <li><a href="#" className="text-white hover:text-gray-400">Quần</a></li>
                  <li><a href="#" className="text-white hover:text-gray-400">Demo</a></li>
                  <li><a href="#" className="text-white hover:text-gray-400">Bán chạy</a></li>
                </ul>
              </Panel>
            </Collapse>
            <div className="hidden lg:block">
              <h6 className="text-white text-lg font-bold mb-4">KHÁM PHÁ</h6>
              <ul className="list-none space-y-2">
                <li><a href="#" className="text-white hover:text-gray-400">Haute Couture</a></li>
                <li><a href="#" className="text-white hover:text-gray-400">Thời trang</a></li>
                <li><a href="#" className="text-white hover:text-gray-400">Áo</a></li>
                <li><a href="#" className="text-white hover:text-gray-400">Quần</a></li>
                <li><a href="#" className="text-white hover:text-gray-400">Demo</a></li>
                <li><a href="#" className="text-white hover:text-gray-400">Bán chạy</a></li>
              </ul>
            </div>
          </div>

          {/* Cột 2: CHĂM SÓC KHÁCH HÀNG */}
          <div>
            <Collapse
              ghost
              expandIconPosition="end"
              className="lg:hidden"
              expandIcon={({ isActive }) => <span className="text-white text-lg">{isActive ? '−' : '+'}</span>}
            >
              <Panel header={<span className="text-white text-lg font-bold">CHĂM SÓC KHÁCH HÀNG</span>} key="2">
                <ul className="list-none space-y-2">
                  <li><a href="#" className="text-white hover:text-gray-400">Hỗ trợ khách hàng</a></li>
                  <li><a href="#" className="text-white hover:text-gray-400">Câu hỏi thường gặp</a></li>
                  <li><a href="#" className="text-white hover:text-gray-400">Liên hệ</a></li>
                  <li><a href="#" className="text-white hover:text-gray-400">Đổi trả & Hoàn tiền</a></li>
                  <li><a href="#" className="text-white hover:text-gray-400">Vận chuyển & Thanh toán</a></li>
                  <li><a href="#" className="text-white hover:text-gray-400">Tìm cửa hàng</a></li>
                  <li><a href="#" className="text-white hover:text-gray-400">Theo dõi đơn hàng</a></li>
                </ul>
              </Panel>
            </Collapse>
            <div className="hidden lg:block">
              <h6 className="text-white text-lg font-bold mb-4">CHĂM SÓC KHÁCH HÀNG</h6>
              <ul className="list-none space-y-2">
                <li><a href="#" className="text-white hover:text-gray-400">Hỗ trợ khách hàng</a></li>
                <li><a href="#" className="text-white hover:text-gray-400">Câu hỏi thường gặp</a></li>
                <li><a href="#" className="text-white hover:text-gray-400">Liên hệ</a></li>
                <li><a href="#" className="text-white hover:text-gray-400">Đổi trả & Hoàn tiền</a></li>
                <li><a href="#" className="text-white hover:text-gray-400">Vận chuyển & Thanh toán</a></li>
                <li><a href="#" className="text-white hover:text-gray-400">Tìm cửa hàng</a></li>
                <li><a href="#" className="text-white hover:text-gray-400">Theo dõi đơn hàng</a></li>
              </ul>
            </div>
          </div>

          {/* Cột 3: HỖ TRỢ */}
          <div>
            <Collapse
              ghost
              expandIconPosition="end"
              className="lg:hidden"
              expandIcon={({ isActive }) => <span className="text-white text-lg">{isActive ? '−' : '+'}</span>}
            >
              <Panel header={<span className="text-white text-lg font-bold">HỖ TRỢ</span>} key="3">
                <ul className="list-none space-y-2">
                  <li><a href="#" className="text-white hover:text-gray-400">Liên hệ</a></li>
                  <li><a href="#" className="text-white hover:text-gray-400">Giao hàng</a></li>
                  <li><a href="#" className="text-white hover:text-gray-400">Vận chuyển & Trả hàng</a></li>
                  <li><a href="#" className="text-white hover:text-gray-400">Tài khoản của tôi</a></li>
                </ul>
              </Panel>
            </Collapse>
            <div className="hidden lg:block">
              <h6 className="text-white text-lg font-bold mb-4">HỖ TRỢ</h6>
              <ul className="list-none space-y-2">
                <li><a href="#" className="text-white hover:text-gray-400">Liên hệ</a></li>
                <li><a href="#" className="text-white hover:text-gray-400">Giao hàng</a></li>
                <li><a href="#" className="text-white hover:text-gray-400">Vận chuyển & Trả hàng</a></li>
                <li><a href="#" className="text-white hover:text-gray-400">Tài khoản của tôi</a></li>
              </ul>
            </div>
          </div>

          {/* Cột 4: LIÊN HỆ */}
          <div>
            <Collapse
              ghost
              expandIconPosition="end"
              className="lg:hidden"
              expandIcon={({ isActive }) => <span className="text-white text-lg">{isActive ? '−' : '+'}</span>}
            >
              <Panel header={<span className="text-white text-lg font-bold">LIÊN HỆ</span>} key="4">
                <div className="flex justify-start gap-4 mt-2 text-white">
                  <FaFacebookF size={20} className="text-white hover:text-gray-400" />
                  <FaInstagram size={20} className="text-white hover:text-gray-400" />
                  <FaTwitter size={20} className="text-white hover:text-gray-400" />
                </div>
              </Panel>
            </Collapse>
            <div className="hidden lg:block">
              <h6 className="text-white text-lg font-bold mb-4">LIÊN HỆ</h6>
              <div className="flex justify-start gap-4 text-white">
                <FaFacebookF size={20} className="text-white hover:text-gray-400" />
                <FaInstagram size={20} className="text-white hover:text-gray-400" />
                <FaTwitter size={20} className="text-white hover:text-gray-400" />
              </div>
            </div>
          </div>

          {/* Cột 5: ĐĂNG KÝ EMAIL */}
          <div>
            <Collapse
              ghost
              expandIconPosition="end"
              className="lg:hidden"
              expandIcon={({ isActive }) => <span className="text-white text-lg">{isActive ? '−' : '+'}</span>}
            >
              <Panel header={<span className="text-white text-lg font-bold">Đăng ký Email & Giảm 10%</span>} key="5">
                <div className="text-white mb-2">Nhận tin tức, bộ sưu tập và ưu đãi độc quyền</div>
                <form className="flex items-center gap-2">
                  <Input placeholder="Nhập email của bạn" type="email" className="flex-1" />
                  <Button type="primary" htmlType="submit" className="bg-white text-black border-none flex items-center gap-1 hover:bg-gray-300">
                    ĐĂNG KÝ
                  </Button>
                </form>
              </Panel>
            </Collapse>
            <div className="hidden lg:block">
              <h6 className="text-white text-lg font-bold mb-4">Đăng ký Email & Giảm 10%</h6>
              <div className="text-white mb-2">Nhận tin tức, bộ sưu tập và ưu đãi độc quyền</div>
              <form className="flex items-center gap-2">
                <Input placeholder="Nhập email của bạn" type="email" className="flex-1" />
                <Button type="primary" htmlType="submit" className="bg-white text-black border-none flex items-center gap-1 hover:bg-gray-300">
                  ĐĂNG KÝ
                </Button>
              </form>
            </div>
          </div>

        </div>

        {/* Phần dưới footer */}
        <div className="mt-6 pt-4 border-t border-gray-700">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center md:text-left">
            {/* Ngôn ngữ và tiền tệ */}
            <div className="flex justify-center md:justify-start gap-4">
              <Select defaultValue="Tiếng Việt" className="w-32">
                <Select.Option value="Tiếng Việt">Tiếng Việt</Select.Option>
                <Select.Option value="English">English</Select.Option>
              </Select>
              <Select defaultValue="VNĐ" className="w-32">
                <Select.Option value="VNĐ">VNĐ</Select.Option>
                <Select.Option value="USD">USD</Select.Option>
              </Select>
            </div>

            {/* Bản quyền */}
            <div className="text-white">© 2025 WooMen</div>

            {/* Phương thức thanh toán */}
            <div className="flex justify-center md:justify-end gap-2">
              <a href="#"><img src={visaCard} alt="Visa" className="h-8" /></a>
              <a href="#"><img src={masterCard} alt="MasterCard" className="h-8" /></a>
              <a href="#"><img src={discoverCard} alt="Discover" className="h-8" /></a>
              <a href="#"><img src={paypal} alt="PayPal" className="h-8" /></a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
