"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Download, UploadCloud, Users, Settings, BarChart4, Cpu } from "lucide-react"

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [enabledAlgorithms, setEnabledAlgorithms] = useState({
    backtracking: true,
    forwardchecking: true,
    mrv: true,
    bfs: true,
    dijkstra: true,
    astar: true,
  })

  // Toggle algorithm status
  const toggleAlgorithm = (algorithm) => {
    setEnabledAlgorithms((prev) => ({
      ...prev,
      [algorithm]: !prev[algorithm],
    }))
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-6 text-center">Admin Dashboard</h1>

      <Tabs defaultValue="dashboard" value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <div className="bg-white rounded-lg shadow-sm p-1">
          <TabsList className="grid grid-cols-3 w-full">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="users">User Statistics</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="dashboard" className="mt-0">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center">
                  <Cpu className="mr-2 h-5 w-5 text-slate-500" />
                  Algorithm Usage
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">6,432</div>
                <p className="text-sm text-slate-500 mt-1">Total algorithm executions</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center">
                  <Users className="mr-2 h-5 w-5 text-slate-500" />
                  Active Users
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">127</div>
                <p className="text-sm text-slate-500 mt-1">Last 7 days</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center">
                  <BarChart4 className="mr-2 h-5 w-5 text-slate-500" />
                  Success Rate
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">94.2%</div>
                <p className="text-sm text-slate-500 mt-1">Overall success rate</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <Card>
              <CardHeader>
                <CardTitle>Algorithm Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: "A* Search", time: 0.23, efficiency: "High", color: "bg-green-500" },
                    { name: "Dijkstra", time: 0.45, efficiency: "Medium", color: "bg-amber-500" },
                    { name: "BFS", time: 0.72, efficiency: "Medium", color: "bg-amber-500" },
                    { name: "MRV", time: 0.31, efficiency: "High", color: "bg-green-500" },
                    { name: "Forward Checking", time: 0.38, efficiency: "High", color: "bg-green-500" },
                    { name: "Backtracking", time: 0.45, efficiency: "Low", color: "bg-red-500" },
                  ].map((algo) => (
                    <div key={algo.name} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className={`w-3 h-3 rounded-full ${algo.color}`}></div>
                        <span>{algo.name}</span>
                      </div>
                      <div className="flex items-center space-x-4">
                        <span className="text-sm text-slate-500">{algo.time.toFixed(2)}s avg</span>
                        <Badge className={`${algo.color}`}>{algo.efficiency}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>System Resources</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between mb-1 text-sm">
                      <span>CPU Usage</span>
                      <span>42%</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: "42%" }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1 text-sm">
                      <span>Memory Usage</span>
                      <span>1.2 GB / 4 GB</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div className="bg-purple-500 h-2 rounded-full" style={{ width: "30%" }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1 text-sm">
                      <span>Disk Space</span>
                      <span>45.8 GB / 100 GB</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div className="bg-amber-500 h-2 rounded-full" style={{ width: "45.8%" }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1 text-sm">
                      <span>Server Response Time</span>
                      <span>126 ms</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: "12.6%" }}></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>System Logs</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px] overflow-y-auto bg-slate-50 p-4 rounded-md font-mono text-xs">
                    <p className="text-green-600">[2023-06-15 08:23:45] INFO: System started successfully</p>
                    <p className="text-slate-600">
                      [2023-06-15 08:45:32] INFO: User johndoe123 solved Sudoku using MRV algorithm
                    </p>
                    <p className="text-slate-600">
                      [2023-06-15 09:12:18] INFO: User alice456 solved 8-Puzzle using A* algorithm
                    </p>
                    <p className="text-amber-600">[2023-06-15 09:34:02] WARN: High memory usage detected (78%)</p>
                    <p className="text-slate-600">[2023-06-15 10:01:45] INFO: Memory usage returned to normal (42%)</p>
                    <p className="text-slate-600">
                      [2023-06-15 10:23:17] INFO: User bob789 attempted Sudoku using Backtracking
                    </p>
                    <p className="text-red-600">[2023-06-15 10:45:29] ERROR: Database connection timeout</p>
                    <p className="text-slate-600">[2023-06-15 10:46:03] INFO: Database connection reestablished</p>
                    <p className="text-slate-600">
                      [2023-06-15 11:12:42] INFO: User emma321 solved 8-Puzzle using BFS algorithm
                    </p>
                    <p className="text-slate-600">[2023-06-15 11:34:19] INFO: System backup completed successfully</p>
                    <p className="text-amber-600">[2023-06-15 12:05:51] WARN: CPU usage spike detected (92%)</p>
                    <p className="text-slate-600">[2023-06-15 12:15:23] INFO: CPU usage returned to normal (38%)</p>
                    <p className="text-slate-600">
                      [2023-06-15 12:45:07] INFO: User david567 solved Sudoku using Forward Checking
                    </p>
                  </div>

                  <div className="flex justify-between mt-4">
                    <Button variant="outline" size="sm">
                      <Download className="mr-2 h-4 w-4" />
                      Download Logs
                    </Button>

                    <Button variant="outline" size="sm">
                      Clear Logs
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full">
                  <UploadCloud className="mr-2 h-4 w-4" />
                  Export Analytics Data
                </Button>

                <Button variant="outline" className="w-full">
                  Reset Statistics
                </Button>

                <Button variant="outline" className="w-full">
                  System Backup
                </Button>

                <Button variant="destructive" className="w-full">
                  Reset System
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="users" className="mt-0">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>User Statistics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-medium mb-2">Most Active Users</h3>
                    <div className="space-y-2">
                      {["johndoe123", "alice456", "bob789", "emma321", "david567"].map((user, index) => (
                        <div key={user} className="flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-sm font-medium">
                              {user.charAt(0).toUpperCase()}
                            </div>
                            <span className="ml-2">{user}</span>
                          </div>
                          <div className="flex items-center">
                            <span className="text-sm text-slate-500 mr-2">{42 - index * 5} puzzles</span>
                            <Badge>Active</Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t">
                    <h3 className="text-sm font-medium mb-2">User Growth</h3>
                    <div className="h-36 bg-slate-100 rounded-md flex items-end justify-around p-4">
                      {["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((month, i) => {
                        const heights = [30, 45, 35, 60, 75, 90]
                        return (
                          <div key={month} className="flex flex-col items-center">
                            <div className="w-8 bg-blue-500 rounded-t" style={{ height: `${heights[i]}%` }}></div>
                            <span className="text-xs mt-1">{month}</span>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>User Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-medium mb-2">Top Performers</h3>
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b">
                          <th className="px-2 py-1 text-left font-medium text-slate-500">User</th>
                          <th className="px-2 py-1 text-left font-medium text-slate-500">Success Rate</th>
                          <th className="px-2 py-1 text-left font-medium text-slate-500">Avg. Time</th>
                          <th className="px-2 py-1 text-left font-medium text-slate-500">Puzzles</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { user: "alice456", success: 98, time: 0.31, puzzles: 37 },
                          { user: "david567", success: 95, time: 0.35, puzzles: 29 },
                          { user: "emma321", success: 93, time: 0.42, puzzles: 24 },
                          { user: "johndoe123", success: 90, time: 0.45, puzzles: 42 },
                          { user: "bob789", success: 87, time: 0.52, puzzles: 18 },
                        ].map((user) => (
                          <tr key={user.user} className="border-b">
                            <td className="px-2 py-1">{user.user}</td>
                            <td className="px-2 py-1">{user.success}%</td>
                            <td className="px-2 py-1">{user.time.toFixed(2)}s</td>
                            <td className="px-2 py-1">{user.puzzles}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="pt-4 border-t">
                    <h3 className="text-sm font-medium mb-2">Algorithm Preferences</h3>
                    <div className="space-y-2">
                      {[
                        { algo: "A* Search", percentage: 42 },
                        { algo: "MRV", percentage: 23 },
                        { algo: "Forward Checking", percentage: 18 },
                        { algo: "Dijkstra", percentage: 10 },
                        { algo: "BFS", percentage: 5 },
                        { algo: "Backtracking", percentage: 2 },
                      ].map((item) => (
                        <div key={item.algo}>
                          <div className="flex justify-between mb-1 text-xs">
                            <span>{item.algo}</span>
                            <span>{item.percentage}%</span>
                          </div>
                          <div className="w-full bg-slate-200 rounded-full h-1.5">
                            <div
                              className="bg-blue-500 h-1.5 rounded-full"
                              style={{ width: `${item.percentage}%` }}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="settings" className="mt-0">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Settings className="mr-2 h-5 w-5 text-slate-500" />
                    Algorithm Settings
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-sm font-medium mb-4">Enabled Algorithms</h3>
                      <div className="space-y-4">
                        {[
                          {
                            id: "backtracking",
                            name: "Backtracking",
                            description: "Standard backtracking algorithm for CSP",
                          },
                          {
                            id: "forwardchecking",
                            name: "Forward Checking",
                            description: "Backtracking with forward checking for domain reduction",
                          },
                          {
                            id: "mrv",
                            name: "MRV",
                            description: "Minimum Remaining Values heuristic for variable selection",
                          },
                          { id: "bfs", name: "BFS", description: "Breadth-First Search for finding shortest paths" },
                          { id: "dijkstra", name: "Dijkstra", description: "Dijkstra's algorithm for weighted graphs" },
                          {
                            id: "astar",
                            name: "A* Search",
                            description: "A* search with Manhattan distance heuristic",
                          },
                        ].map((algo) => (
                          <div key={algo.id} className="flex items-center justify-between">
                            <div>
                              <div className="font-medium">{algo.name}</div>
                              <div className="text-sm text-slate-500">{algo.description}</div>
                            </div>
                            <Switch
                              checked={enabledAlgorithms[algo.id]}
                              onCheckedChange={() => toggleAlgorithm(algo.id)}
                            />
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t">
                      <h3 className="text-sm font-medium mb-4">Performance Settings</h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">Debug Mode</div>
                            <div className="text-sm text-slate-500">Enable detailed logging for debugging</div>
                          </div>
                          <Switch defaultChecked={false} />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">Cache Results</div>
                            <div className="text-sm text-slate-500">Store solved puzzle states in cache</div>
                          </div>
                          <Switch defaultChecked={true} />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">Parallel Processing</div>
                            <div className="text-sm text-slate-500">Use multiple threads for solving</div>
                          </div>
                          <Switch defaultChecked={true} />
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>System Configuration</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="api-endpoint">API Endpoint</Label>
                    <Input id="api-endpoint" defaultValue="http://localhost:5000/api" className="mt-1" />
                  </div>

                  <div>
                    <Label htmlFor="max-threads">Max Threads</Label>
                    <Input id="max-threads" type="number" defaultValue={4} className="mt-1" />
                  </div>

                  <div>
                    <Label htmlFor="timeout">Algorithm Timeout (seconds)</Label>
                    <Input id="timeout" type="number" defaultValue={30} className="mt-1" />
                  </div>

                  <Button className="w-full mt-2">Save Configuration</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Export Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button variant="outline" className="w-full">
                    <Download className="mr-2 h-4 w-4" />
                    Export Configuration
                  </Button>

                  <Button variant="outline" className="w-full">
                    <UploadCloud className="mr-2 h-4 w-4" />
                    Import Configuration
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

// This component is used for the System Configuration section
function Input({ children, ...props }) {
  return (
    <input
      className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
      {...props}
    />
  )
}
