import { useEffect, useState } from 'react';
import { Form, Input, Button, Card, message, Skeleton, Divider } from 'antd';
import { SaveOutlined } from '@ant-design/icons';
import { AdminAPI } from '../services';
import type { SiteSettings } from '../types';

export default function SystemSettings() {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const data = await AdminAPI.getSiteSettings();
        form.setFieldsValue(data);
      } catch {
        message.error('加载系统设置失败');
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, [form]);

  const onFinish = async (values: Partial<SiteSettings>) => {
    setSaving(true);
    try {
      await AdminAPI.updateSiteSettings(values);
      message.success('系统设置已保存 (Mock)');
    } catch {
      message.error('保存失败');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-3xl">
      <div className="mb-4">
        <h3 className="text-lg font-medium m-0">系统设置</h3>
        <p className="text-gray-500 text-sm mt-1">管理官网的基础信息、联系方式与 SEO 配置</p>
      </div>

      <Card bordered={false} className="shadow-sm">
        {loading ? (
          <Skeleton active paragraph={{ rows: 6 }} />
        ) : (
          <Form
            form={form}
            layout="vertical"
            onFinish={onFinish}
            initialValues={{}}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
              <Form.Item
                name="siteName"
                label="琴行名称 (Site Name)"
                rules={[{ required: true, message: '请输入琴行名称' }]}
              >
                <Input placeholder="例如：布噜琴行 Blue Music" />
              </Form.Item>

              <Form.Item
                name="contactPhone"
                label="联系电话"
                rules={[{ required: true, message: '请输入联系电话' }]}
              >
                <Input placeholder="用于官网展示和联系客服" />
              </Form.Item>
            </div>

            <Form.Item
              name="address"
              label="门店地址"
              rules={[{ required: true, message: '请输入门店地址' }]}
            >
              <Input placeholder="输入详细的门店地址" />
            </Form.Item>

            <Divider dashed className="my-6" />
            <h4 className="text-md font-medium mb-4 text-gray-700">搜索引擎优化 (SEO)</h4>

            <Form.Item
              name="seoDescription"
              label="网站描述 (Description)"
            >
              <Input.TextArea 
                rows={3} 
                placeholder="建议包含琴行主营业务、核心课程等关键词，利于搜索引擎收录" 
                maxLength={200}
                showCount
              />
            </Form.Item>

            <Form.Item className="mt-8 mb-0 text-right">
              <Button type="primary" htmlType="submit" icon={<SaveOutlined />} loading={saving} size="large">
                保存设置
              </Button>
            </Form.Item>
          </Form>
        )}
      </Card>
    </div>
  );
}
