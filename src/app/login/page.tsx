'use client';
import React from 'react';
import { Form, Input, Button, Card, Typography, Checkbox } from 'antd';
import { LockOutlined, UserOutlined } from '@ant-design/icons';
import Image from 'next/image';

const { Title, Text } = Typography;

const LoginPage: React.FC = () => {
  const onFinish = (values: any) => {
    console.log('Success:', values);
  };

  return (
    <div className="login-container">
      <div className="left-section">
        <div className="logo-area">
          <Title level={2} style={{ color: 'white' }}>Welcome Back!</Title>
          <Text style={{ color: '#f0f0f0' }}>Sign in to your account</Text>
        </div>
      </div>
      <div className="right-section">
        <Card style={{minWidth:"500px"}} className="login-card">
          <Title level={3}>Login</Title>
          <Form
            name="login"
            initialValues={{ remember: true }}
            onFinish={onFinish}
            layout="vertical"
          >
            <Form.Item
              name="username"
              label="Username"
              rules={[{ required: true, message: 'Please input your username!' }]}
            >
              <Input prefix={<UserOutlined />} placeholder="Enter your username" />
            </Form.Item>

            <Form.Item
              name="password"
              label="Password"
              rules={[{ required: true, message: 'Please input your password!' }]}
            >
              <Input.Password prefix={<LockOutlined />} placeholder="Enter your password" />
            </Form.Item>

            <Form.Item name="remember" valuePropName="checked">
              <Checkbox>Remember me</Checkbox>
            </Form.Item>

            <Form.Item>
              <Button type="primary" htmlType="submit" block>
                Log in
              </Button>
            </Form.Item>

            <div style={{ textAlign: 'center' }}>
              <Text type="secondary">Dont have an account? <a href="#">Register</a></Text>
            </div>
          </Form>
        </Card>
      </div>
      <style jsx>{`
        .login-container {
          display: flex;
          height: 100vh;
        }

        .left-section {
          flex: 1;
          background: linear-gradient(to bottom right, #1677ff, #004080);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
        }

        .logo-area {
          text-align: center;
        }

        .right-section {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: #f5f7fa;
        }

        .login-card {
          width: 100%;
          max-width: 400px;
          padding: 2rem;
          border-radius: 16px;
          box-shadow: 0 4px 24px rgba(0, 0, 0, 0.1);
        }

        @media (max-width: 768px) {
          .login-container {
            flex-direction: column;
          }

          .left-section {
            height: 200px;
          }
        }
      `}</style>
    </div>
  );
};

export default LoginPage;
