import { useState } from 'react';
import { Table, Tag, Input, Select, Space } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { mockOrders } from '@blue/shared';
import type { Order } from '@blue/shared';

const { Search } = Input;

export default function AdminOrders() {
  const [data, setData] = useState<Order[]>(mockOrders);

  const columns: ColumnsType<Order> = [
    {
      title: '订单号',
      dataIndex: 'id',
      key: 'id',
    },
    {
      title: '客户姓名',
      dataIndex: 'customerName',
      key: 'customerName',
    },
    {
      title: '套餐名称',
      dataIndex: 'packageName',
      key: 'packageName',
    },
    {
      title: '金额',
      dataIndex: 'amount',
      key: 'amount',
      render: (amount: number) => `¥${amount}`,
    },
    {
      title: '支付状态',
      dataIndex: 'paymentStatus',
      key: 'paymentStatus',
      render: (status: string) => (
        <Tag color={status === '已支付' ? 'success' : 'default'}>{status}</Tag>
      ),
    },
    {
      title: '拼团状态',
      dataIndex: 'teamStatus',
      key: 'teamStatus',
      render: (status: string) => {
        let color = 'default';
        if (status === '已成团') color = 'success';
        if (status === '待成团') color = 'orange';
        return <Tag color={color}>{status}</Tag>;
      },
    },
    {
      title: '课时权益',
      dataIndex: 'rights',
      key: 'rights',
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
    },
  ];

  const handleSearch = (value: string) => {
    if (!value) {
      setData(mockOrders);
      return;
    }
    const filtered = mockOrders.filter(
      (o) => o.id.includes(value) || o.customerName.includes(value)
    );
    setData(filtered);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold m-0">订单管理</h2>
        <Space>
          <Select defaultValue="" style={{ width: 120 }}>
            <Select.Option value="">拼团状态</Select.Option>
            <Select.Option value="未拼团">未拼团</Select.Option>
            <Select.Option value="待成团">待成团</Select.Option>
            <Select.Option value="已成团">已成团</Select.Option>
          </Select>
          <Search 
            placeholder="搜索订单号或姓名" 
            onSearch={handleSearch} 
            style={{ width: 200 }} 
            allowClear
          />
        </Space>
      </div>
      <Table columns={columns} dataSource={data} rowKey="id" />
    </div>
  );
}
