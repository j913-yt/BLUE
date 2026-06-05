import { useState } from 'react';
import { Layout, Menu, theme, Button } from 'antd';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  DashboardOutlined,
  ReadOutlined,
  TeamOutlined,
  SafetyCertificateOutlined,
  SettingOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  HomeOutlined
} from '@ant-design/icons';

const { Header, Content, Sider } = Layout;

export function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  const menuItems = [
    {
      key: '/admin',
      icon: <DashboardOutlined />,
      label: '数据概览',
    },
    {
      key: '/admin/content',
      icon: <ReadOutlined />,
      label: '内容管理',
    },
    {
      key: '/admin/leads',
      icon: <TeamOutlined />,
      label: '线索与表单',
    },
    {
      key: '/admin/users',
      icon: <SafetyCertificateOutlined />,
      label: '权限管理',
    },
    {
      key: '/admin/settings',
      icon: <SettingOutlined />,
      label: '系统设置',
    },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider 
        trigger={null} 
        collapsible 
        collapsed={collapsed}
        breakpoint="lg"
        onBreakpoint={(broken) => {
          setCollapsed(broken);
        }}
        theme="dark"
      >
        <div className="h-16 flex items-center justify-center m-4 text-white font-bold text-lg bg-white/10 rounded-md truncate transition-all duration-300">
          {collapsed ? '后台' : '布噜琴行管理后台'}
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={({ key }) => navigate(key)}
        />
      </Sider>
      
      <Layout>
        <Header style={{ padding: 0, background: colorBgContainer }} className="flex items-center justify-between px-4 shadow-sm z-10">
          <div className="flex items-center">
            <Button
              type="text"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed(!collapsed)}
              style={{
                fontSize: '16px',
                width: 64,
                height: 64,
              }}
            />
            <h2 className="text-lg font-semibold m-0 ml-2">
              {menuItems.find(item => item.key === location.pathname)?.label || '管理后台'}
            </h2>
          </div>
          <div className="flex items-center gap-4 pr-6">
            <Button 
              type="link" 
              icon={<HomeOutlined />} 
              onClick={() => navigate('/')}
            >
              返回官网
            </Button>
            <div className="text-sm text-gray-500">
              admin
            </div>
          </div>
        </Header>
        
        <Content style={{ margin: '24px 16px', display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              padding: 24,
              minHeight: 280,
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
              flex: 1,
            }}
          >
            <Outlet />
          </div>
        </Content>
      </Layout>
    </Layout>
  );
}
