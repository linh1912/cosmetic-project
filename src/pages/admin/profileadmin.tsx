import React, { useEffect, useState } from "react";
import {
  Card,
  Avatar,
  Typography,
  Button,
  Divider,
  Form,
  Input,
  message,
  Upload,
} from "antd";
import {
  UserOutlined,
  MailOutlined,
  EditOutlined,
  LockOutlined,
  UploadOutlined,
} from "@ant-design/icons";

const { Title, Text } = Typography;

type ProfileForm = {
  fullName: string;
  email: string;
  password: string;
  avatar?: string; // base64 data URL
};

const STORAGE_KEY = "adminInfo";

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = reject;
    r.readAsDataURL(file);
  });
}

const ProfileAdmin: React.FC = () => {
  const [form] = Form.useForm<ProfileForm>();
  const [isEditing, setIsEditing] = useState(false);
  const [user, setUser] = useState<ProfileForm>({
    fullName: "Admin",
    email: "admin@gmail.com",
    password: "123456",
    avatar: "",
  });

  // Load dữ liệu từ localStorage (nếu có)
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed: ProfileForm = JSON.parse(saved);
      setUser(parsed);
      form.setFieldsValue(parsed);
    } else {
      form.setFieldsValue(user);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form]);

  const handleSave = (values: ProfileForm) => {
    const next = { ...user, ...values };
    setUser(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setIsEditing(false);
    // Báo cho AdminLayout/AdminHeader cập nhật avatar, tên, email
    window.dispatchEvent(new CustomEvent("adminInfoChanged"));
    message.success("Cập nhật thông tin thành công!");
  };

  const handleCancel = () => {
    form.setFieldsValue(user);
    setIsEditing(false);
  };

  return (
    // pt-6: chừa khoảng trống dưới header sticky để không bị che
    <div className="p-4 pt-6 flex justify-center items-start w-full">
      <Card
        bordered={false}
        style={{
          width: "100%",
          maxWidth: 720,
          background: "#fff",
          borderRadius: 16,
          boxShadow: "0 6px 16px rgba(0,0,0,0.06)",
        }}
      >
        {/* Header */}
        <div className="flex flex-col items-center mb-6">
          {user.avatar ? (
            <Avatar size={100} src={user.avatar} style={{ marginBottom: 12 }} />
          ) : (
            <Avatar
              size={100}
              icon={<UserOutlined />}
              style={{ backgroundColor: "#ffadd2", marginBottom: 12 }}
            />
          )}
          <Title level={3} style={{ marginBottom: 0 }}>
            {user.fullName}
          </Title>
          <Text type="secondary">{user.email}</Text>
        </div>

        <Divider />

        {/* Nút hành động để ngoài Form để luôn bấm được */}
        {isEditing ? (
          <div className="flex justify-end gap-3 mb-4">
            <Button onClick={handleCancel}>Hủy</Button>
            <Button type="primary" onClick={() => form.submit()}>
              Lưu thay đổi
            </Button>
          </div>
        ) : (
          <div className="flex justify-end mb-4">
            <Button
              icon={<EditOutlined />}
              type="primary"
              onClick={() => setIsEditing(true)}
            >
              Chỉnh sửa thông tin
            </Button>
          </div>
        )}

        {/* Form: không disable cả form; field tự readOnly/disabled theo isEditing */}
        <Form<ProfileForm>
          layout="vertical"
          form={form}
          initialValues={user}
          onFinish={handleSave}
        >
          <Form.Item
            name="fullName"
            label="Họ và tên"
            rules={[{ required: true, message: "Vui lòng nhập họ tên" }]}
          >
            <Input
              prefix={<UserOutlined />}
              placeholder="Nhập họ và tên"
              readOnly={!isEditing}
            />
          </Form.Item>

          <Form.Item
            name="email"
            label="Email"
            rules={[
              { required: true, message: "Vui lòng nhập email" },
              { type: "email", message: "Email không hợp lệ" },
            ]}
          >
            <Input
              prefix={<MailOutlined />}
              placeholder="admin@gmail.com"
              readOnly={!isEditing}
            />
          </Form.Item>

          <Form.Item
            name="password"
            label="Mật khẩu"
            rules={[{ required: true, message: "Vui lòng nhập mật khẩu" }]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="••••••"
              disabled={!isEditing}
            />
          </Form.Item>

          {/* Đổi ảnh đại diện */}
          <Form.Item label="Ảnh đại diện" name="avatar" valuePropName="file">
            <div className="flex items-center gap-3">
              {user.avatar ? (
                <Avatar size={56} src={user.avatar} />
              ) : (
                <Avatar size={56} icon={<UserOutlined />} />
              )}

              <Upload
                showUploadList={false}
                accept="image/*"
                disabled={!isEditing}
                beforeUpload={async (file) => {
                  if (!isEditing) return false;
                  try {
                    const base64 = await fileToBase64(file);
                    const next = { ...user, avatar: base64 };
                    setUser(next);
                    form.setFieldsValue({ ...form.getFieldsValue(), avatar: base64 });

                    // Nếu muốn hiển thị ngay trên header mà chưa bấm "Lưu thay đổi",
                    // có thể lưu tạm và phát sự kiện tại đây:
                    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
                    window.dispatchEvent(new CustomEvent("adminInfoChanged"));

                    message.success("Đã chọn ảnh đại diện mới");
                  } catch {
                    message.error("Không thể đọc file ảnh");
                  }
                  return false; // ngăn antd upload thật
                }}
              >
                <Button icon={<UploadOutlined />} disabled={!isEditing}>
                  Chọn ảnh…
                </Button>
              </Upload>

              {isEditing && user.avatar && (
                <Button
                  danger
                  onClick={() => {
                    const next = { ...user, avatar: "" };
                    setUser(next);
                    form.setFieldsValue({
                      ...form.getFieldsValue(),
                      avatar: "",
                    });
                    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
                    window.dispatchEvent(new CustomEvent("adminInfoChanged"));
                  }}
                >
                  Xóa ảnh
                </Button>
              )}
            </div>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default ProfileAdmin;
