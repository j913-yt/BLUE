import { useState } from 'react';
import { Table, Tag, Input, Select, Space, Button } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { mockCustomers } from '../mock/customers';
import type { Customer } from '../types';

const { Search } = Input;

export default function AdminCustomers() {
  const [data, setData] = useState<Customer[]>(mockCustomers);

  const columns: ColumnsType<Customer> = [
    {
      title: '客户姓名',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '手机号',
      dataIndex: 'phone',
      key: 'phone',
    },
    {
      title: '孩子年龄',
      dataIndex: 'childAge',
      key: 'childAge',
    },
    {
      title: '意向课程',
      dataIndex: 'intendedCourse',
      key: 'intendedCourse',
    },
    {
      title: '新老生',
      dataIndex: 'isNew',
      key: 'isNew',
      render: (isNew: boolean) => (
        <Tag color={isNew ? 'green' : 'blue'}>{isNew ? '新生' : '老生'}</Tag>
      ),
    },
    {
      title: '跟进状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        let color = 'default';
        if (status === '未跟进') color = 'red';
        if (status === '跟进中') color = 'orange';
        if (status === '已到店') color = 'blue';
        if (status === '已成交') color = 'success';
        return <Tag color={color}>{status}</Tag>;
      },
    },
    {
      title: '所属顾问',
      dataIndex: 'consultant',
      key: 'consultant',
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
    },
    {
      title: '操作',
      key: 'action',
      render: () => (
        <Space size="middle">
          <a>记录</a>
          <a>编辑</a>
        </Space>
      ),
    },
  ];

  const handleSearch = (value: string) => {
    if (!value) {
      setData(mockCustomers);
      return;
    }
    const filtered = mockCustomers.filter(
      (c) => c.name.includes(value) || c.phone.includes(value)
    );
    setData(filtered);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold m-0">客户管理</h2>
        <Space>
          <Select defaultValue="" style={{ width: 120 }}>
            <Select.Option value="">全部课程</Select.Option>
            <Select.Option value="钢琴 1对1">钢琴 1对1</Select.Option>
            <Select.Option value="古筝 1对1">古筝 1对1</Select.Option>
            <Select.Option value="儿童合唱">儿童合唱</Select.Option>
          </Select>
          <Select defaultValue="" style={{ width: 120 }}>
            <Select.Option value="">全部状态</Select.Option>
            <Select.Option value="未跟进">未跟进</Select.Option>
            <Select.Option value="跟进中">跟进中</Select.Option>
            <Select.Option value="已到店">已到店</Select.Option>
            <Select.Option value="已成交">已成交</Select.Option>
          </Select>
          <Search 
            placeholder="搜索姓名或手机号" 
            onSearch={handleSearch} 
            style={{ width: 200 }} 
            allowClear
          />
          <Button type="primary">导出数据</Button>
        </Space>
      </div>
      <Table columns={columns} dataSource={data} rowKey="id" />
    </div>
  );
}
