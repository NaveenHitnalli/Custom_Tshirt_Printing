import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Users, ShoppingBag, DollarSign, TrendingUp } from 'lucide-react'

const AdminDashboard = () => {
  const stats = [
    { title: 'Total Orders', value: '1,234', icon: ShoppingBag, change: '+12%' },
    { title: 'Revenue', value: '₹5,67,890', icon: DollarSign, change: '+8%' },
    { title: 'Customers', value: '890', icon: Users, change: '+15%' },
    { title: 'Growth', value: '23%', icon: TrendingUp, change: '+5%' }
  ]

  const recentOrders = [
    { id: '#1001', customer: 'Arjun Patel', total: '₹1,299', status: 'Shipped' },
    { id: '#1002', customer: 'Priya Sharma', total: '₹2,199', status: 'Processing' },
    { id: '#1003', customer: 'Rahul Kumar', total: '₹899', status: 'Delivered' }
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-xs text-green-600">{stat.change} from last month</p>
                  </div>
                  <stat.icon className="h-8 w-8 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentOrders.map((order, index) => (
                <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">{order.id}</p>
                    <p className="text-sm text-muted-foreground">{order.customer}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{order.total}</p>
                    <Badge variant={order.status === 'Delivered' ? 'default' : 'secondary'}>
                      {order.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default AdminDashboard


