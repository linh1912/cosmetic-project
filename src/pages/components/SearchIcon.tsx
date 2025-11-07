// src/components/Header/SearchIcon.tsx
import React, { useState } from 'react';
import { Button, Modal, Input } from 'antd';
import { SearchOutlined } from '@ant-design/icons';

const SearchIcon: React.FC = () => {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <Button
        type="text"
        icon={<SearchOutlined className="text-white text-lg" />}
        onClick={() => setVisible(true)}
        className="hover:text-pink-400"
      />
      
      <Modal 
        open={visible} 
        onCancel={() => setVisible(false)} 
        footer={null} 
        centered 
        title="🔍 Tìm kiếm sản phẩm"
      >
        <Input.Search
          placeholder="Nhập tên sản phẩm..."
          enterButton="Tìm kiếm"
          size="large"
          onSearch={(value) => {
            console.log('Tìm:', value);
            setVisible(false);
          }}
        />
      </Modal>
    </>
  );
};

export default SearchIcon;