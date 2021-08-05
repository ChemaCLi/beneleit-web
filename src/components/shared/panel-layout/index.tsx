import { Layout, Menu } from 'antd';
import {
  DesktopOutlined,
  PieChartOutlined,
  UserOutlined,
  AppleOutlined
} from '@ant-design/icons';
import { useState } from 'react';
import { Link } from "react-router-dom";

const { Header, Content, Footer, Sider } = Layout;
const { SubMenu } = Menu;

export function PanelLayout(
  { children, breadcrumbs, selectedKeys }:
  { children: any, breadcrumbs?: any, selectedKeys: string[] }) {
  const [state, setState] = useState({
    collapsed: false
  });

  const onCollapse = (collapsed: boolean) => {
    setState({ collapsed });
  };

  const { collapsed } = state;
    return (
      <Layout style={{ minHeight: '100vh' }}>
        <Sider collapsible collapsed={collapsed} onCollapse={onCollapse}>
          <div className="logo" />
          <Menu
            defaultOpenKeys={selectedKeys}
            theme="dark"
            selectedKeys={selectedKeys}
            mode="inline">
            <Menu.Item key="exercises" icon={<PieChartOutlined />}>
              <Link to="/exercises">
                Ejercicios
              </Link>
            </Menu.Item>
            <Menu.Item key="plans" icon={<DesktopOutlined />}>
              <Link to="/plans">
                Planes
              </Link>
            </Menu.Item>
            <Menu.Item key="diets" icon={<AppleOutlined />}>
              <Link to="/diets">
                Dietas
              </Link>
            </Menu.Item>
            <SubMenu key="admin" icon={<UserOutlined />} title="Admin">
              <Menu.Item key="settings">
                <Link to="/settings">
                  Configuraciones
                </Link>
              </Menu.Item>
              <Menu.Item key="users">
                <Link to="/users">
                  Usuarios
                </Link>
              </Menu.Item>
            </SubMenu>
          </Menu>
        </Sider>
        <Layout className="site-layout">
          <Header
            className="site-layout-background"
            style={{ padding: 0 }} />
          <Content style={{ margin: '0 16px' }}>
            {breadcrumbs}
            <div
              className="site-layout-background"
              style={{ padding: 24, minHeight: 360 }}>
              {children}
            </div>
          </Content>
          <Footer style={{ textAlign: 'center' }}>
            Beneleit - Reto 120 © 2021
          </Footer>
        </Layout>
      </Layout>
    );
}
