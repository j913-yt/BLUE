import { useEffect, useState } from 'react';
import { Table, Button, Tag, message, Space, Popconfirm, Avatar } from 'antd';
import { UserOutlined, EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { AdminAPI } from '../services';
import type { AdminUser } from '../types';

export default function UserManagement() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const data = await AdminAPI.getAdminUsers();
      setUsers(data);
    } catch {
      message.error('获取用户列表失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchUsers();
  }, []);

  const handleStatusToggle = async (user: AdminUser) => {
    const newStatus = user.status === 'active' ? 'disabled' : 'active';
    try {
      await AdminAPI.updateUserStatus(user.id, newStatus);
      message.success(`用户已${newStatus === 'active' ? '启用' : '停用'} (Mock)`);
      setUsers(prev => prev.map(u => u.id === user.id ? { ...u, status: newStatus } : u));
    } catch {
      message.error('状态更新失败');
    }
  };

  const roleLabels: Record<AdminUser['role'], { label: string; color: string }> = {
    superadmin: { label: '超级管理员', color: 'purple' },
    editor: { label: '编辑人员', color: 'blue' },
    viewer: { label: '只读访客', color: 'default' },
  };

  const columns = [
    {
      title: '用户',
      key: 'user',
      render: (_: unknown, record: AdminUser) => (
        <div className="flex items-center gap-3">
          <Avatar icon={<UserOutlined />} className={record.status === 'disabled' ? 'opacity-50' : ''} />
          <span className={record.status === 'disabled' ? 'text-gray-400 line-through' : 'font-medium'}>
            {record.username}
          </span>
        </div>
      ),
    },
    {
      title: '角色',
      dataIndex: 'role',
      key: 'role',
      render: (role: AdminUser['role']) => (
        <Tag color={roleLabels[role].color}>{roleLabels[role].label}</Tag>
      ),
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={status === 'active' ? 'success' : 'error'}>
          {status === 'active' ? '正常' : '已停用'}
        </Tag>
      ),
    },
    {
      title: '最后登录',
      dataIndex: 'lastLogin',
      key: 'lastLogin',
    },
    {
      title: '操作',
      key: 'action',
      render: (_: unknown, record: AdminUser) => (
        <Space size="middle">
          <Button type="link" icon={<EditOutlined />} onClick={() => message.info('Mock: 打开编辑用户弹窗')}>
            编辑
          </Button>
          <Popconfirm
            title={`确定要${record.status === 'active' ? '停用' : '启用'}此用户吗？`}
            onConfirm={() => handleStatusToggle(record)}
          >
            <Button type="link" danger={record.status === 'active'}>
              {record.status === 'active' ? '停用' : '启用'}
            </Button>
          </Popconfirm>
          <Popconfirm title="确定要删除此用户吗？此操作不可逆。" onConfirm={() => message.success('Mock: 用户已删除')}>
            <Button type="link" danger icon={<DeleteOutlined />} disabled={record.role === 'superadmin'}>
              删除
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-medium m-0">系统权限管理</h3>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => message.info('Mock: 打开新增用户弹窗')}>
          添加用户
        </Button>
      </div>

      <Table 
        columns={columns} 
        dataSource={users} 
        rowKey="id" 
        loading={loading}
        pagination={false}
      />
    </div>
  );
}
