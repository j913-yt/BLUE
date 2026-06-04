import { useEffect } from 'react';
import { Form, Input, InputNumber, Button, Switch, Card, DatePicker, message } from 'antd';
import dayjs from 'dayjs';
import { mockActivityConfig } from '../mock/activity';
import type { ActivityConfig } from '../types';

export default function AdminActivityConfig() {
  const [form] = Form.useForm();

  useEffect(() => {
    // 尝试从 localStorage 加载配置
    const savedConfig = localStorage.getItem('activity_config');
    let initialValues = mockActivityConfig as any;
    
    if (savedConfig) {
      try {
        initialValues = JSON.parse(savedConfig);
      } catch (e) {
        console.error(e);
      }
    }

    // 处理时间格式为 dayjs 对象
    form.setFieldsValue({
      ...initialValues,
      timeRange: [dayjs(initialValues.startTime), dayjs(initialValues.endTime)],
    });
  }, [form]);

  const onFinish = (values: any) => {
    const configToSave: ActivityConfig = {
      ...mockActivityConfig, // 保留一些未配置的默认项如 courses
      name: values.name,
      price: values.price,
      originalPrice: values.originalPrice,
      startTime: values.timeRange[0].toISOString(),
      endTime: values.timeRange[1].toISOString(),
      isPublished: values.isPublished,
    };
    
    localStorage.setItem('activity_config', JSON.stringify(configToSave));
    message.success('活动配置保存成功！请前往 /activity 页面查看效果');
  };

  return (
    <div>
      <h2 className="text-lg font-bold mb-4">活动配置</h2>
      <Card bordered={false} style={{ maxWidth: 800 }}>
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
        >
          <Form.Item
            name="name"
            label="活动名称"
            rules={[{ required: true, message: '请输入活动名称' }]}
          >
            <Input placeholder="例如：298 元组队抢购，最高 10 节课" />
          </Form.Item>

          <div className="flex gap-4">
            <Form.Item
              name="price"
              label="活动价格 (元)"
              rules={[{ required: true }]}
              className="flex-1"
            >
              <InputNumber style={{ width: '100%' }} min={0} />
            </Form.Item>
            <Form.Item
              name="originalPrice"
              label="原价 (元)"
              rules={[{ required: true }]}
              className="flex-1"
            >
              <InputNumber style={{ width: '100%' }} min={0} />
            </Form.Item>
          </div>

          <Form.Item
            name="timeRange"
            label="活动时间"
            rules={[{ required: true }]}
          >
            <DatePicker.RangePicker showTime style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            name="isPublished"
            label="是否上架"
            valuePropName="checked"
          >
            <Switch checkedChildren="上架" unCheckedChildren="下架" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" size="large">
              保存配置
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}
