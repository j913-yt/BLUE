import { Layout, Menu, theme } from 'antd';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  DashboardOutlined,
  UserOutlined,
  ShoppingCartOutlined,
  SettingOutlined,
  CheckSquareOutlined,
} from '@ant-design/icons';

const { Header, Content, Footer, Sider } = Layout;

export function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  const menuItems = [
    {
      key: '/admin',
      icon: <DashboardOutlined />,
      label: '数据看板',
    },
    {
      key: '/admin/customers',
      icon: <UserOutlined />,
      label: '客户管理',
    },
    {
      key: '/admin/orders',
      icon: <ShoppingCartOutlined />,
      label: '订单管理',
    },
    {
      key: '/admin/activity',
      icon: <SettingOutlined />,
      label: '活动配置',
    },
    {
      key: '/admin/reviews',
      icon: <CheckSquareOutlined />,
      label: '审核管理',
    },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider breakpoint="lg" collapsedWidth="0">
        <div className="h-16 flex items-center justify-center m-4 text-white font-bold text-lg bg-white/20 rounded-md">
          琴行拓客系统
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
        <Header style={{ padding: 0, background: colorBgContainer }} className="flex items-center px-6">
          <h2 className="text-xl font-semibold m-0">管理后台</h2>
        </Header>
        <Content style={{ margin: '24px 16px 0' }}>
          <div
            style={{
              padding: 24,
              minHeight: 360,
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
            }}
          >
            <Outlet />
          </div>
        </Content>
        <Footer style={{ textAlign: 'center' }}>
          琴行拓客系统 Demo ©{new Date().getFullYear()}
        </Footer>
      </Layout>
    </Layout>
  );
}
