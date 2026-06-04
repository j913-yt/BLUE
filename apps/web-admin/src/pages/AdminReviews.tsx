import { useState } from 'react';
import { Table, Tag, Button, Modal, Space, Typography, message, Input } from 'antd';
import { mockAdminTeams } from '@blue/shared';
import type { Team, TeamStatus } from '@blue/shared';

const { Text } = Typography;
const { TextArea } = Input;

const statusMap: Record<TeamStatus, { color: string; text: string }> = {
  forming: { color: 'default', text: '拼团中' },
  pending_payment: { color: 'warning', text: '待付款' },
  pending_review: { color: 'processing', text: '待审核' },
  approved: { color: 'success', text: '已通过' },
  rejected: { color: 'error', text: '已驳回' },
};

export default function AdminReviews() {
  const [data, setData] = useState<Team[]>(mockAdminTeams);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentTeamId, setCurrentTeamId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState('');

  const handleApprove = (id: string) => {
    setData(prev => prev.map(team => 
      team.id === id 
        ? { 
            ...team, 
            status: 'approved', 
            reviewer: '当前管理员', 
            reviewTime: new Date().toLocaleString() 
          } 
        : team
    ));
    message.success('审核已通过');
  };

  const handleRejectClick = (id: string) => {
    setCurrentTeamId(id);
    setRejectReason('');
    setIsModalOpen(true);
  };

  const handleRejectConfirm = () => {
    if (!rejectReason.trim()) {
      message.error('请输入驳回原因');
      return;
    }
    
    setData(prev => prev.map(team => 
      team.id === currentTeamId 
        ? { 
            ...team, 
            status: 'rejected', 
            reviewer: '当前管理员', 
            reviewTime: new Date().toLocaleString(),
            rejectReason 
          } 
        : team
    ));
    message.success('审核已驳回');
    setIsModalOpen(false);
  };

  const columns = [
    {
      title: '拼团 ID',
      dataIndex: 'id',
      key: 'id',
      width: 120,
    },
    {
      title: '人数进度',
      key: 'progress',
      width: 120,
      render: (_: unknown, record: Team) => (
        <Text>{record.current} / {record.target}</Text>
      ),
    },
    {
      title: '状态',
      key: 'status',
      dataIndex: 'status',
      width: 150,
      render: (status: TeamStatus) => (
        <Tag color={statusMap[status].color}>{statusMap[status].text}</Tag>
      ),
    },
    {
      title: '审核信息',
      key: 'reviewInfo',
      render: (_: unknown, record: Team) => (
        <div className="text-xs text-gray-500">
          {record.reviewer && <div>审核人: {record.reviewer}</div>}
          {record.reviewTime && <div>时间: {record.reviewTime}</div>}
          {record.rejectReason && <div className="text-red-500 mt-1">原因: {record.rejectReason}</div>}
        </div>
      ),
    },
    {
      title: '操作',
      key: 'action',
      width: 200,
      render: (_: unknown, record: Team) => (
        <Space size="middle">
          <Button 
            type="primary" 
            size="small" 
            disabled={record.status !== 'pending_review'}
            onClick={() => handleApprove(record.id)}
          >
            通过
          </Button>
          <Button 
            danger 
            size="small" 
            disabled={record.status !== 'pending_review'}
            onClick={() => handleRejectClick(record.id)}
          >
            驳回
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div className="mb-4">
        <h2 className="text-lg font-semibold">拼团审核管理</h2>
        <p className="text-gray-500 text-sm mt-1">审核所有成员已付款的拼团申请</p>
      </div>

      <Table 
        columns={columns} 
        dataSource={data} 
        rowKey="id"
        pagination={{ pageSize: 10 }}
      />

      <Modal
        title="驳回拼团申请"
        open={isModalOpen}
        onOk={handleRejectConfirm}
        onCancel={() => setIsModalOpen(false)}
        okText="确认驳回"
        cancelText="取消"
        okButtonProps={{ danger: true }}
      >
        <div className="pt-4">
          <div className="mb-2">请填写驳回原因（必填）：</div>
          <TextArea
            rows={4}
            value={rejectReason}
            onChange={(e) => setRejectReason(e.target.value)}
            placeholder="例如：拼团成员存在违规操作..."
          />
        </div>
      </Modal>
    </div>
  );
}
