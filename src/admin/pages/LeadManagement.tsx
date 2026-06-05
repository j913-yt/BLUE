import { useEffect, useState } from 'react';
import { Table, Button, Tag, message, Select, Popconfirm, Drawer, Descriptions } from 'antd';
import { DeleteOutlined, EyeOutlined } from '@ant-design/icons';
import { AdminAPI } from '../services';
import type { Lead } from '../types';

export default function LeadManagement() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [currentLead, setCurrentLead] = useState<Lead | null>(null);

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const data = await AdminAPI.getLeads();
      setLeads(data);
    } catch {
      message.error('获取线索列表失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchLeads();
  }, []);

  const handleStatusChange = async (id: string, newStatus: Lead['status']) => {
    try {
      await AdminAPI.updateLeadStatus(id, newStatus);
      message.success('状态更新成功 (Mock)');
      setLeads(prev => prev.map(l => l.id === id ? { ...l, status: newStatus } : l));
    } catch {
      message.error('状态更新失败');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await AdminAPI.deleteLead(id);
      message.success('删除成功 (Mock)');
      setLeads(prev => prev.filter(l => l.id !== id));
    } catch {
      message.error('删除失败');
    }
  };

  const showDetails = (lead: Lead) => {
    setCurrentLead(lead);
    setDrawerVisible(true);
  };

  const statusColors: Record<Lead['status'], string> = {
    new: 'blue',
    contacted: 'orange',
    converted: 'green',
    closed: 'default',
  };

  const statusLabels: Record<Lead['status'], string> = {
    new: '新线索',
    contacted: '已沟通',
    converted: '已转化',
    closed: '已关闭',
  };

  const columns = [
    {
      title: '客户姓名',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '联系电话',
      dataIndex: 'phone',
      key: 'phone',
    },
    {
      title: '来源',
      dataIndex: 'source',
      key: 'source',
      filters: [
        { text: '官网留言', value: '官网留言' },
        { text: '公众号推广', value: '公众号推广' },
        { text: '线下门店', value: '线下门店' },
        { text: '朋友推荐', value: '朋友推荐' },
      ],
      onFilter: (value: boolean | React.Key, record: Lead) => record.source === value,
    },
    {
      title: '状态',
      key: 'status',
      render: (_: unknown, record: Lead) => (
        <Select
          value={record.status}
          onChange={(val) => handleStatusChange(record.id, val)}
          style={{ width: 120 }}
          bordered={false}
          className={`bg-${statusColors[record.status]}-50 rounded`}
        >
          {Object.entries(statusLabels).map(([key, label]) => (
            <Select.Option key={key} value={key}>
              <Tag color={statusColors[key as Lead['status']]} className="mr-0 border-0">{label}</Tag>
            </Select.Option>
          ))}
        </Select>
      ),
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
      sorter: (a: Lead, b: Lead) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
    },
    {
      title: '操作',
      key: 'action',
      render: (_: unknown, record: Lead) => (
        <div className="flex gap-2">
          <Button type="link" size="small" icon={<EyeOutlined />} onClick={() => showDetails(record)}>
            详情
          </Button>
          <Popconfirm title="确定要删除这条线索吗？" onConfirm={() => handleDelete(record.id)}>
            <Button type="link" danger size="small" icon={<DeleteOutlined />}>
              删除
            </Button>
          </Popconfirm>
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-medium m-0">线索与表单管理</h3>
      </div>

      <Table 
        columns={columns} 
        dataSource={leads} 
        rowKey="id" 
        loading={loading}
        pagination={{ pageSize: 10 }}
      />

      <Drawer
        title="线索详情"
        placement="right"
        onClose={() => setDrawerVisible(false)}
        open={drawerVisible}
        width={400}
      >
        {currentLead && (
          <Descriptions column={1} bordered size="small">
            <Descriptions.Item label="客户姓名">{currentLead.name}</Descriptions.Item>
            <Descriptions.Item label="联系电话">{currentLead.phone}</Descriptions.Item>
            <Descriptions.Item label="来源渠道">{currentLead.source}</Descriptions.Item>
            <Descriptions.Item label="当前状态">
              <Tag color={statusColors[currentLead.status]}>
                {statusLabels[currentLead.status]}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label="提交时间">{currentLead.createdAt}</Descriptions.Item>
            <Descriptions.Item label="备注/留言">{currentLead.notes || '无'}</Descriptions.Item>
          </Descriptions>
        )}
      </Drawer>
    </div>
  );
}
