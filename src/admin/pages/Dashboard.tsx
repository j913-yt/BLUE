import { useEffect, useState } from 'react';
import { Card, Col, Row, Statistic, Spin, Alert } from 'antd';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { AdminAPI } from '../services';
import type { DashboardStats } from '../types';

export default function Dashboard() {
  const [data, setData] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const stats = await AdminAPI.getDashboardStats();
        setData(stats);
      } catch (error) {
        console.error('Failed to fetch dashboard stats', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return <div className="flex justify-center items-center h-64"><Spin size="large" /></div>;
  }

  if (!data) {
    return <Alert message="数据加载失败" type="error" showIcon />;
  }

  return (
    <div>
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} className="shadow-sm">
            <Statistic title="总访问量" value={data.visits} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} className="shadow-sm">
            <Statistic title="提交报名" value={data.registrations} valueStyle={{ color: '#1677ff' }} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} className="shadow-sm">
            <Statistic title="完成支付" value={data.payments} valueStyle={{ color: '#52c41a' }} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} className="shadow-sm">
            <Statistic title="总收入 (元)" value={data.revenue} prefix="¥" valueStyle={{ color: '#cf1322' }} />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} className="mt-6">
        <Col xs={24} lg={16}>
          <Card title="业务转化漏斗" bordered={false} className="shadow-sm h-full">
            <div style={{ width: '100%', height: 350 }}>
              <ResponsiveContainer>
                <BarChart
                  layout="vertical"
                  data={data.funnel}
                  margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
                  <XAxis type="number" />
                  <YAxis dataKey="name" type="category" width={80} axisLine={false} tickLine={false} />
                  <Tooltip cursor={{fill: 'transparent'}} />
                  <Bar dataKey="value" fill="#1677ff" barSize={32} radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="今日核心指标说明" bordered={false} className="shadow-sm h-full">
            <div className="space-y-6 text-gray-600 mt-2">
              <div>
                <h4 className="font-semibold text-gray-800 mb-1">访问转化率</h4>
                <p>{((data.registrations / data.visits) * 100).toFixed(2)}% - 处于行业中上水平，说明官网对目标客户有较好吸引力。</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-1">支付转化率</h4>
                <p>{((data.payments / data.registrations) * 100).toFixed(2)}% - 报名后支付意愿较高，客单价稳定。</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-1">建议</h4>
                <p>建议继续跟进未支付的 {data.registrations - data.payments} 个潜在线索，通过电话回访提高最终转化。</p>
              </div>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
