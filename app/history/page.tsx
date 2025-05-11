"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { CalendarIcon, Filter, Grid3X3, Puzzle, Clock, Brain, LayoutGrid, BarChart } from "lucide-react"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"

// Sample history data
const historyData = [
  {
    id: 1,
    puzzle: "sudoku",
    algorithm: "backtracking",
    difficulty: "medium",
    steps: 143,
    time: 0.45,
    nodesExplored: 168,
    success: true,
    date: new Date(2023, 5, 12, 14, 30),
  },
  {
    id: 2,
    puzzle: "8puzzle",
    algorithm: "astar",
    difficulty: "hard",
    steps: 23,
    time: 0.23,
    nodesExplored: 42,
    success: true,
    date: new Date(2023, 5, 12, 15, 45),
  },
  {
    id: 3,
    puzzle: "sudoku",
    algorithm: "forwardchecking",
    difficulty: "hard",
    steps: 87,
    time: 0.38,
    nodesExplored: 92,
    success: true,
    date: new Date(2023, 5, 13, 9, 15),
  },
  {
    id: 4,
    puzzle: "8puzzle",
    algorithm: "bfs",
    difficulty: "medium",
    steps: 16,
    time: 0.72,
    nodesExplored: 184,
    success: false,
    date: new Date(2023, 5, 14, 10, 30),
  },
  {
    id: 5,
    puzzle: "sudoku",
    algorithm: "mrv",
    difficulty: "hard",
    steps: 64,
    time: 0.31,
    nodesExplored: 79,
    success: true,
    date: new Date(2023, 5, 14, 16, 20),
  },
  {
    id: 6,
    puzzle: "8puzzle",
    algorithm: "dijkstra",
    difficulty: "easy",
    steps: 10,
    time: 0.15,
    nodesExplored: 32,
    success: true,
    date: new Date(2023, 5, 15, 11, 45),
  },
]

export default function HistoryPage() {
  const [filter, setFilter] = useState("all")
  const [dateFilter, setDateFilter] = useState(null)
  const [searchTerm, setSearchTerm] = useState("")

  // Filter history data based on current filters
  const filteredHistory = historyData.filter((item) => {
    // Filter by puzzle type
    if (filter !== "all" && item.puzzle !== filter) return false

    // Filter by date if selected
    if (dateFilter) {
      const itemDate = new Date(item.date)
      const filterDate = new Date(dateFilter)

      if (
        itemDate.getDate() !== filterDate.getDate() ||
        itemDate.getMonth() !== filterDate.getMonth() ||
        itemDate.getFullYear() !== filterDate.getFullYear()
      ) {
        return false
      }
    }

    // Filter by search term (algorithm or difficulty)
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase()
      return item.algorithm.toLowerCase().includes(searchLower) || item.difficulty.toLowerCase().includes(searchLower)
    }

    return true
  })

  // Calculate totals and averages for stats
  const stats = {
    totalSolved: filteredHistory.filter((item) => item.success).length,
    averageTime:
      filteredHistory.length > 0
        ? filteredHistory.reduce((sum, item) => sum + item.time, 0) / filteredHistory.length
        : 0,
    averageSteps:
      filteredHistory.length > 0
        ? Math.round(filteredHistory.reduce((sum, item) => sum + item.steps, 0) / filteredHistory.length)
        : 0,
    sudokuCount: filteredHistory.filter((item) => item.puzzle === "sudoku").length,
    eightPuzzleCount: filteredHistory.filter((item) => item.puzzle === "8puzzle").length,
    successRate:
      filteredHistory.length > 0
        ? Math.round((filteredHistory.filter((item) => item.success).length / filteredHistory.length) * 100)
        : 0,
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-6 text-center">Your Puzzle History</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center">
              <LayoutGrid className="mr-2 h-5 w-5 text-slate-500" />
              Total Puzzles Solved
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.totalSolved}</div>
            <p className="text-sm text-slate-500 mt-1">Success Rate: {stats.successRate}%</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center">
              <Clock className="mr-2 h-5 w-5 text-slate-500" />
              Average Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.averageTime.toFixed(2)}s</div>
            <p className="text-sm text-slate-500 mt-1">Per puzzle solution</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center">
              <Brain className="mr-2 h-5 w-5 text-slate-500" />
              Average Steps
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.averageSteps}</div>
            <p className="text-sm text-slate-500 mt-1">Steps per solution</p>
          </CardContent>
        </Card>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
        <div className="flex flex-wrap gap-4 items-center justify-between">
          <div className="flex flex-wrap gap-4 items-center">
            <Tabs defaultValue="all" value={filter} onValueChange={setFilter}>
              <TabsList>
                <TabsTrigger value="all">All Puzzles</TabsTrigger>
                <TabsTrigger value="sudoku">Sudoku</TabsTrigger>
                <TabsTrigger value="8puzzle">8-Puzzle</TabsTrigger>
              </TabsList>
            </Tabs>

            <Popover>
              <PopoverTrigger asChild>
                <button className="flex items-center gap-2 px-3 py-2 text-sm border rounded-md hover:bg-slate-50">
                  <CalendarIcon className="h-4 w-4" />
                  {dateFilter ? format(dateFilter, "PPP") : "Filter by date"}
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar mode="single" selected={dateFilter} onSelect={setDateFilter} initialFocus />
              </PopoverContent>
            </Popover>

            {dateFilter && (
              <button className="text-sm text-slate-500 hover:text-slate-700" onClick={() => setDateFilter(null)}>
                Clear date filter
              </button>
            )}
          </div>

          <div className="relative">
            <Filter className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
            <Input
              placeholder="Search by algorithm or difficulty"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 w-[300px]"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Puzzle Solving History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="px-4 py-2 text-left text-sm font-medium text-slate-500">Puzzle</th>
                      <th className="px-4 py-2 text-left text-sm font-medium text-slate-500">Algorithm</th>
                      <th className="px-4 py-2 text-left text-sm font-medium text-slate-500">Difficulty</th>
                      <th className="px-4 py-2 text-left text-sm font-medium text-slate-500">Time (s)</th>
                      <th className="px-4 py-2 text-left text-sm font-medium text-slate-500">Steps</th>
                      <th className="px-4 py-2 text-left text-sm font-medium text-slate-500">Status</th>
                      <th className="px-4 py-2 text-left text-sm font-medium text-slate-500">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredHistory.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="px-4 py-8 text-center text-slate-500">
                          No puzzle history matching your filters
                        </td>
                      </tr>
                    ) : (
                      filteredHistory.map((item) => (
                        <tr key={item.id} className="border-b hover:bg-slate-50">
                          <td className="px-4 py-3">
                            <div className="flex items-center">
                              {item.puzzle === "sudoku" ? (
                                <Grid3X3 className="mr-2 h-4 w-4 text-teal-500" />
                              ) : (
                                <Puzzle className="mr-2 h-4 w-4 text-indigo-500" />
                              )}
                              <span className="capitalize">{item.puzzle === "8puzzle" ? "8-Puzzle" : item.puzzle}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3 capitalize">{item.algorithm}</td>
                          <td className="px-4 py-3 capitalize">{item.difficulty}</td>
                          <td className="px-4 py-3">{item.time.toFixed(2)}</td>
                          <td className="px-4 py-3">{item.steps}</td>
                          <td className="px-4 py-3">
                            <Badge className={item.success ? "bg-green-500" : "bg-red-500"}>
                              {item.success ? "Solved" : "Failed"}
                            </Badge>
                          </td>
                          <td className="px-4 py-3">{format(item.date, "MMM d, yyyy h:mm a")}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart className="mr-2 h-5 w-5 text-slate-500" />
                Puzzle Distribution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-1 text-sm">
                    <span>Sudoku</span>
                    <span>
                      {stats.sudokuCount} (
                      {stats.sudokuCount > 0 ? Math.round((stats.sudokuCount / filteredHistory.length) * 100) : 0}%)
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className="bg-teal-500 h-2 rounded-full"
                      style={{
                        width: `${stats.sudokuCount > 0 ? Math.round((stats.sudokuCount / filteredHistory.length) * 100) : 0}%`,
                      }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-1 text-sm">
                    <span>8-Puzzle</span>
                    <span>
                      {stats.eightPuzzleCount} (
                      {stats.eightPuzzleCount > 0
                        ? Math.round((stats.eightPuzzleCount / filteredHistory.length) * 100)
                        : 0}
                      %)
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className="bg-indigo-500 h-2 rounded-full"
                      style={{
                        width: `${stats.eightPuzzleCount > 0 ? Math.round((stats.eightPuzzleCount / filteredHistory.length) * 100) : 0}%`,
                      }}
                    ></div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t">
                <h4 className="text-sm font-medium mb-3">Algorithm Usage</h4>

                <div className="space-y-2">
                  {["backtracking", "forwardchecking", "mrv", "bfs", "dijkstra", "astar"].map((algo) => {
                    const count = filteredHistory.filter((item) => item.algorithm === algo).length
                    const percentage =
                      filteredHistory.length > 0 ? Math.round((count / filteredHistory.length) * 100) : 0

                    return (
                      <div key={algo}>
                        <div className="flex justify-between mb-1 text-xs">
                          <span className="capitalize">{algo}</span>
                          <span>
                            {count} ({percentage}%)
                          </span>
                        </div>
                        <div className="w-full bg-slate-200 rounded-full h-1.5">
                          <div
                            className={`h-1.5 rounded-full ${
                              ["backtracking", "forwardchecking", "mrv"].includes(algo)
                                ? "bg-teal-400"
                                : "bg-indigo-400"
                            }`}
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Performance Insights</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 text-sm">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <h4 className="font-medium mb-1">Best Performing Algorithm</h4>
                  <p className="text-slate-600">
                    {(() => {
                      if (filteredHistory.length === 0) return "No data available"

                      // Find algorithm with lowest average time
                      const algos = [...new Set(filteredHistory.map((item) => item.algorithm))]
                      let bestAlgo = ""
                      let bestTime = Number.POSITIVE_INFINITY

                      algos.forEach((algo) => {
                        const items = filteredHistory.filter((item) => item.algorithm === algo)
                        const avgTime = items.reduce((sum, item) => sum + item.time, 0) / items.length

                        if (avgTime < bestTime) {
                          bestTime = avgTime
                          bestAlgo = algo
                        }
                      })

                      return `${bestAlgo.charAt(0).toUpperCase() + bestAlgo.slice(1)} (avg ${bestTime.toFixed(2)}s)`
                    })()}
                  </p>
                </div>

                <div className="p-3 bg-green-50 rounded-lg">
                  <h4 className="font-medium mb-1">Most Efficient Solution</h4>
                  <p className="text-slate-600">
                    {filteredHistory.length === 0
                      ? "No data available"
                      : `${
                          filteredHistory.reduce(
                            (best, item) => (item.success && item.steps < best.steps ? item : best),
                            { steps: Number.POSITIVE_INFINITY },
                          ).steps
                        } steps`}
                  </p>
                </div>

                <div className="p-3 bg-amber-50 rounded-lg">
                  <h4 className="font-medium mb-1">Learning Opportunity</h4>
                  <p className="text-slate-600">
                    Try using A* with Manhattan Distance for complex 8-puzzle problems to improve solution efficiency.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
