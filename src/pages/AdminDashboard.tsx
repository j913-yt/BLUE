import { Card, Col, Row, Statistic } from 'antd';
import { mockDashboardData } from '../mock/dashboard';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function AdminDashboard() {
  const data = mockDashboardData;

  return (
    <div>
      <h2 className="text-xl font-bold mb-6">数据概览</h2>
      
      <Row gutter={[16, 16]}>
        <Col span={6}>
          <Card bordered={false}>
            <Statistic title="今日访问量" value={data.visits} />
          </Card>
        </Col>
        <Col span={6}>
          <Card bordered={false}>
            <Statistic title="报名人数" value={data.registrations} valueStyle={{ color: '#cf1322' }} />
          </Card>
        </Col>
        <Col span={6}>
          <Card bordered={false}>
            <Statistic title="支付人数" value={data.payments} valueStyle={{ color: '#3f8600' }} />
          </Card>
        </Col>
        <Col span={6}>
          <Card bordered={false}>
            <Statistic title="成团率" value={data.teamCompletionRate} />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} className="mt-6">
        <Col span={12}>
          <Card title="活动转化漏斗" bordered={false}>
            <div style={{ width: '100%', height: 300 }}>
              <ResponsiveContainer>
                <BarChart
                  layout="vertical"
                  data={data.funnel}
                  margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="name" type="category" width={80} />
                  <Tooltip />
                  <Bar dataKey="value" fill="#1890ff" barSize={30} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </Col>
        <Col span={12}>
          <Card title="关键指标说明" bordered={false} style={{ height: '100%' }}>
            <ul className="list-disc pl-5 space-y-4 text-gray-600">
              <li><strong>访问转化率：</strong> {(data.registrations / data.visits * 100).toFixed(2)}%，处于行业中上水平。</li>
              <li><strong>支付转化率：</strong> {(data.payments / data.registrations * 100).toFixed(2)}%，报名后支付意愿较高。</li>
              <li><strong>成团情况：</strong> 已完成 {data.teamsCompleted} 个拼团，裂变效果显著，降低了单客获取成本。</li>
              <li><strong>到店核销率：</strong> {(data.storeCheckins / data.payments * 100).toFixed(2)}%，需加强课程顾问回访，促进到店。</li>
            </ul>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
