import React, { useEffect, useState } from 'react';
import { Table, Button, Space, Tag, Modal, Form, Input, Select, message, Popconfirm } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { AdminAPI } from '../services';
import type { Course } from '../types';

export default function ContentManagement() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();
  const [editingId, setEditingId] = useState<string | null>(null);

  const fetchCourses = async () => {
    setLoading(true);
    try {
      const data = await AdminAPI.getCourses();
      setCourses(data);
    } catch {
      message.error('获取课程列表失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchCourses();
  }, []);

  const handleDelete = async (id: string) => {
    try {
      await AdminAPI.deleteCourse(id);
      message.success('删除成功 (Mock)');
      setCourses(prev => prev.filter(c => c.id !== id));
    } catch {
      message.error('删除失败');
    }
  };

  const showModal = (record?: Course) => {
    if (record) {
      setEditingId(record.id);
      form.setFieldsValue(record);
    } else {
      setEditingId(null);
      form.resetFields();
    }
    setIsModalOpen(true);
  };

  const handleOk = () => {
    form.validateFields().then(values => {
      // Mock save
      if (editingId) {
        setCourses(prev => prev.map(c => c.id === editingId ? { ...c, ...values } : c));
        message.success('更新成功 (Mock)');
      } else {
        const newCourse: Course = {
          ...values,
          id: `c_${Date.now()}`,
          createdAt: new Date().toISOString().split('T')[0],
        };
        setCourses([newCourse, ...courses]);
        message.success('新增成功 (Mock)');
      }
      setIsModalOpen(false);
    });
  };

  const columns = [
    {
      title: '课程名称',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '分类',
      dataIndex: 'category',
      key: 'category',
      filters: [
        { text: '钢琴', value: '钢琴' },
        { text: '吉他', value: '吉他' },
        { text: '尤克里里', value: '尤克里里' },
        { text: '古筝', value: '古筝' },
      ],
      onFilter: (value: boolean | React.Key, record: Course) => record.category === value,
    },
    {
      title: '价格 (元)',
      dataIndex: 'price',
      key: 'price',
      render: (price: number) => `¥${price}`,
      sorter: (a: Course, b: Course) => a.price - b.price,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={status === 'active' ? 'success' : 'default'}>
          {status === 'active' ? '已上架' : '已下架'}
        </Tag>
      ),
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
    },
    {
      title: '操作',
      key: 'action',
      render: (_: unknown, record: Course) => (
        <Space size="middle">
          <Button type="link" icon={<EditOutlined />} onClick={() => showModal(record)}>
            编辑
          </Button>
          <Popconfirm title="确定要删除这个课程吗？" onConfirm={() => handleDelete(record.id)}>
            <Button type="link" danger icon={<DeleteOutlined />}>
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
        <h3 className="text-lg font-medium m-0">课程管理</h3>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => showModal()}>
          新增课程
        </Button>
      </div>

      <Table 
        columns={columns} 
        dataSource={courses} 
        rowKey="id" 
        loading={loading}
        pagination={{ pageSize: 10 }}
      />

      <Modal 
        title={editingId ? "编辑课程" : "新增课程"} 
        open={isModalOpen} 
        onOk={handleOk} 
        onCancel={() => setIsModalOpen(false)}
        destroyOnClose
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="课程名称" rules={[{ required: true, message: '请输入课程名称' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="category" label="分类" rules={[{ required: true, message: '请选择分类' }]}>
            <Select>
              <Select.Option value="钢琴">钢琴</Select.Option>
              <Select.Option value="吉他">吉他</Select.Option>
              <Select.Option value="尤克里里">尤克里里</Select.Option>
              <Select.Option value="古筝">古筝</Select.Option>
              <Select.Option value="声乐">声乐</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="price" label="价格 (元)" rules={[{ required: true, message: '请输入价格' }]}>
            <Input type="number" />
          </Form.Item>
          <Form.Item name="status" label="状态" initialValue="active">
            <Select>
              <Select.Option value="active">上架</Select.Option>
              <Select.Option value="inactive">下架</Select.Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
