"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { PlayCircle, PauseCircle, SkipForward, SkipBack } from "lucide-react"
import { Slider } from "@/components/ui/slider"

export default function LearnPage() {
  const [activeTab, setActiveTab] = useState("bfs")
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [speed, setSpeed] = useState(50)

  // Sample animation states for each algorithm
  const animations = {
    bfs: {
      steps: 10,
      description: [
        "BFS starts by exploring the root node (initial state)",
        "All possible moves from the initial state are added to the queue",
        "BFS explores states in order of discovery (FIFO)",
        "BFS explores all states at depth 1 before moving to depth 2",
        "BFS guarantees finding the shortest path",
        "Queue has expanded to include all states at depth 2",
        "BFS continues exploring nodes in FIFO order",
        "Memory usage increases as queue grows",
        "BFS found a path to the goal state",
        "Path is reconstructed by following parent pointers",
      ],
    },
    dijkstra: {
      steps: 8,
      description: [
        "Dijkstra's algorithm starts with the initial state",
        "All possible moves are added to the priority queue with cost 1",
        "States are explored in order of their total cost from start",
        "States with lower total cost are explored first",
        "When a state is revisited with a lower cost, the path is updated",
        "Dijkstra's guarantees finding the optimal path",
        "Priority queue ensures states are explored in cost order",
        "Optimal path is reconstructed by following parent pointers",
      ],
    },
    astar: {
      steps: 7,
      description: [
        "A* starts with the initial state, using Manhattan distance as a heuristic",
        "States are added to the priority queue with f(n) = g(n) + h(n)",
        "g(n) is the cost from start, h(n) is the Manhattan distance to goal",
        "A* explores states in order of their f(n) value",
        "A* is more efficient than BFS or Dijkstra's for 8-puzzle",
        "A* with admissible heuristic guarantees optimal path",
        "Optimal path is reconstructed by following parent pointers",
      ],
    },
    csp: {
      steps: 6,
      description: [
        "CSP starts by identifying variables, domains, and constraints",
        "For Sudoku, each cell is a variable with domain 1-9",
        "Constraints: no duplicates in rows, columns, or 3x3 boxes",
        "Backtracking assigns values to variables one at a time",
        "Forward checking reduces domains of unassigned variables",
        "MRV selects variables with the smallest remaining domain",
      ],
    },
  }

  // Function to handle play/pause
  const togglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false)
    } else {
      setIsPlaying(true)

      // Simulate animation steps
      const interval = setInterval(
        () => {
          setCurrentStep((prev) => {
            if (prev >= animations[activeTab].steps - 1) {
              clearInterval(interval)
              setIsPlaying(false)
              return animations[activeTab].steps - 1
            }
            return prev + 1
          })
        },
        2000 - speed * 15,
      )

      return () => clearInterval(interval)
    }
  }

  // Reset animation
  const resetAnimation = () => {
    setIsPlaying(false)
    setCurrentStep(0)
  }

  // Step forward
  const stepForward = () => {
    if (currentStep < animations[activeTab].steps - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  // Step backward
  const stepBackward = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-6 text-center">Learn AI Algorithms</h1>

      <Tabs
        value={activeTab}
        onValueChange={(value) => {
          setActiveTab(value)
          resetAnimation()
        }}
        className="space-y-6"
      >
        <div className="bg-white rounded-lg shadow-sm p-1">
          <TabsList className="grid grid-cols-2 md:grid-cols-4 w-full">
            <TabsTrigger value="bfs">BFS</TabsTrigger>
            <TabsTrigger value="dijkstra">Dijkstra</TabsTrigger>
            <TabsTrigger value="astar">A* Search</TabsTrigger>
            <TabsTrigger value="csp">CSP</TabsTrigger>
          </TabsList>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <Card className="h-full">
              <CardHeader>
                <CardTitle>Algorithm Visualization</CardTitle>
                <CardDescription>
                  Step {currentStep + 1} of {animations[activeTab].steps}
                </CardDescription>
              </CardHeader>
              <CardContent className="min-h-[400px] flex flex-col">
                <div className="flex-1 bg-slate-100 rounded-lg p-4 mb-4 relative overflow-hidden">
                  {/* Algorithm visualization area */}
                  <div className="absolute inset-0 p-4 flex items-center justify-center">
                    {activeTab === "bfs" && (
                      <div className="w-full h-full relative">
                        {/* Simple BFS animation - nodes expanding in layers */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div
                            className={`transition-all duration-500 ${currentStep >= 1 ? "opacity-100" : "opacity-0"}`}
                          >
                            <div className="w-20 h-20 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
                              Start
                            </div>
                          </div>
                        </div>

                        <div className="absolute inset-0 flex items-center justify-center">
                          {currentStep >= 2 && (
                            <div className="flex space-x-20 transition-all duration-500">
                              {Array.from({ length: 4 }).map((_, i) => (
                                <div
                                  key={i}
                                  className={`w-16 h-16 rounded-full bg-green-400 flex items-center justify-center 
                                            text-white font-bold transition-all duration-300
                                            ${currentStep >= i + 2 ? "opacity-100 scale-100" : "opacity-0 scale-0"}`}
                                  style={{
                                    transitionDelay: `${i * 100}ms`,
                                  }}
                                >
                                  D1-{i}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="absolute inset-x-0 bottom-0 flex items-center justify-center space-y-6">
                          {currentStep >= 6 && (
                            <div className="flex space-x-10 transition-all duration-500">
                              {Array.from({ length: 6 }).map((_, i) => (
                                <div
                                  key={i}
                                  className={`w-12 h-12 rounded-full bg-amber-400 flex items-center justify-center 
                                            text-white font-bold transition-all duration-300
                                            ${currentStep >= i + 6 ? "opacity-100 scale-100" : "opacity-0 scale-0"}`}
                                  style={{
                                    transitionDelay: `${i * 100}ms`,
                                  }}
                                >
                                  D2-{i}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        {currentStep >= 9 && (
                          <div className="absolute bottom-4 right-4 w-16 h-16 rounded-full bg-red-500 flex items-center justify-center text-white font-bold animate-pulse">
                            Goal
                          </div>
                        )}
                      </div>
                    )}

                    {activeTab === "dijkstra" && (
                      <div className="w-full h-full relative">
                        {/* Simple Dijkstra animation - weighted graph with shortest path */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <svg viewBox="0 0 400 300" width="100%" height="100%">
                            {/* Grid */}
                            <g fill="none" stroke="#ddd" strokeWidth="1">
                              {Array.from({ length: 20 }).map((_, i) => (
                                <line key={`v-${i}`} x1={i * 20} y1="0" x2={i * 20} y2="300" />
                              ))}
                              {Array.from({ length: 15 }).map((_, i) => (
                                <line key={`h-${i}`} x1="0" y1={i * 20} x2="400" y2={i * 20} />
                              ))}
                            </g>

                            {/* Nodes */}
                            <circle cx="100" cy="150" r="20" fill="#3b82f6" />
                            <text x="100" y="155" textAnchor="middle" fill="white" fontSize="12">
                              Start
                            </text>

                            <circle cx="300" cy="150" r="20" fill="#ef4444" />
                            <text x="300" y="155" textAnchor="middle" fill="white" fontSize="12">
                              Goal
                            </text>

                            {/* Edges with weights */}
                            <line x1="120" y1="150" x2="180" y2="100" stroke="#666" strokeWidth="2" />
                            <text x="150" y="120" textAnchor="middle" fill="#666" fontSize="12">
                              1
                            </text>

                            <line x1="120" y1="150" x2="180" y2="200" stroke="#666" strokeWidth="2" />
                            <text x="150" y="180" textAnchor="middle" fill="#666" fontSize="12">
                              4
                            </text>

                            <line x1="200" y1="100" x2="280" y2="150" stroke="#666" strokeWidth="2" />
                            <text x="240" y="120" textAnchor="middle" fill="#666" fontSize="12">
                              2
                            </text>

                            <line x1="200" y1="200" x2="280" y2="150" stroke="#666" strokeWidth="2" />
                            <text x="240" y="180" textAnchor="middle" fill="#666" fontSize="12">
                              3
                            </text>

                            {/* Path highlighting based on step */}
                            {currentStep >= 3 && (
                              <line
                                x1="120"
                                y1="150"
                                x2="180"
                                y2="100"
                                stroke="#22c55e"
                                strokeWidth="3"
                                strokeDasharray="5,3"
                              />
                            )}
                            {currentStep >= 5 && (
                              <line
                                x1="200"
                                y1="100"
                                x2="280"
                                y2="150"
                                stroke="#22c55e"
                                strokeWidth="3"
                                strokeDasharray="5,3"
                              />
                            )}

                            {/* Intermediary nodes */}
                            <circle
                              cx="200"
                              cy="100"
                              r="15"
                              fill={currentStep >= 3 ? "#22c55e" : "#94a3b8"}
                              opacity={currentStep >= 2 ? "1" : "0.3"}
                            />
                            <text x="200" y="105" textAnchor="middle" fill="white" fontSize="12">
                              A
                            </text>

                            <circle
                              cx="200"
                              cy="200"
                              r="15"
                              fill={currentStep >= 4 ? "#f59e0b" : "#94a3b8"}
                              opacity={currentStep >= 2 ? "1" : "0.3"}
                            />
                            <text x="200" y="205" textAnchor="middle" fill="white" fontSize="12">
                              B
                            </text>
                          </svg>
                        </div>
                      </div>
                    )}

                    {activeTab === "astar" && (
                      <div className="w-full h-full relative">
                        {/* A* animation showing Manhattan distance heuristic */}
                        <div className="grid grid-cols-3 gap-1 max-w-xs mx-auto mt-8">
                          {Array.from({ length: 9 }).map((_, i) => {
                            const row = Math.floor(i / 3)
                            const col = i % 3

                            // Current position of the tile in the puzzle
                            const currentPos = {
                              1: { row: 0, col: 0 },
                              2: { row: 0, col: 1 },
                              3: { row: 1, col: 1 },
                              4: { row: 1, col: 0 },
                              5: { row: 2, col: 0 },
                              6: { row: 2, col: 1 },
                              7: { row: 2, col: 2 },
                              8: { row: 1, col: 2 },
                              0: { row: 0, col: 2 },
                            }

                            // Goal position of the tile
                            const goalPos = {
                              1: { row: 0, col: 0 },
                              2: { row: 0, col: 1 },
                              3: { row: 0, col: 2 },
                              4: { row: 1, col: 0 },
                              5: { row: 1, col: 1 },
                              6: { row: 1, col: 2 },
                              7: { row: 2, col: 0 },
                              8: { row: 2, col: 1 },
                              0: { row: 2, col: 2 },
                            }

                            // Get tile value at this position
                            const tileValues = [1, 2, 0, 4, 3, 8, 5, 6, 7]
                            const value = tileValues[i]

                            // Calculate Manhattan distance for this tile
                            const manhattan =
                              value === 0 ? 0 : Math.abs(row - goalPos[value].row) + Math.abs(col - goalPos[value].col)

                            // Highlight based on current step (for animation)
                            let highlight = false
                            if (currentStep === 1 && value === 1) highlight = true
                            if (currentStep === 2 && value === 3) highlight = true
                            if (currentStep === 3 && value === 8) highlight = true
                            if (currentStep === 4 && value === 7) highlight = true

                            return (
                              <div
                                key={i}
                                className={`w-16 h-16 flex items-center justify-center border-2 
                                          ${
                                            value === 0
                                              ? "border-dashed border-slate-300 bg-slate-100"
                                              : "border-slate-400 bg-white"
                                          }
                                          ${highlight ? "bg-amber-100 border-amber-400" : ""}
                                          ${currentStep >= 5 && manhattan > 0 ? "bg-blue-50" : ""}`}
                              >
                                {value !== 0 && (
                                  <div className="relative">
                                    <span className="text-xl font-bold text-slate-700">{value}</span>
                                    {currentStep >= 3 && (
                                      <span className="absolute -top-2 -right-2 text-xs bg-blue-500 text-white rounded-full w-4 h-4 flex items-center justify-center">
                                        {manhattan}
                                      </span>
                                    )}
                                  </div>
                                )}
                              </div>
                            )
                          })}
                        </div>

                        {currentStep >= 5 && (
                          <div className="mt-6 text-center">
                            <div className="inline-block bg-white px-3 py-1 rounded-full shadow-sm">
                              <span className="font-medium">Total f(n) = g(n) + h(n) = 3 + 6 = 9</span>
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {activeTab === "csp" && (
                      <div className="w-full h-full relative">
                        {/* CSP animation showing constraint propagation */}
                        <div className="grid grid-cols-9 gap-0 max-w-md mx-auto">
                          {Array.from({ length: 81 }).map((_, i) => {
                            const row = Math.floor(i / 9)
                            const col = i % 9

                            // Highlight cells based on current step
                            let highlight = false
                            let value = null

                            if (currentStep >= 1 && row === 0 && col === 0) {
                              value = 5
                              highlight = currentStep === 1
                            }

                            if (currentStep >= 2) {
                              // Show constraints propagation
                              if (row === 0 || col === 0 || (Math.floor(row / 3) === 0 && Math.floor(col / 3) === 0)) {
                                highlight = currentStep === 2
                              }
                            }

                            if (currentStep >= 3 && row === 0 && col === 1) {
                              value = 3
                              highlight = currentStep === 3
                            }

                            if (currentStep >= 4) {
                              // Show forward checking reducing domains
                              const domains = currentStep === 4 ? ["4", "7", "9"] : ["9"]
                              if (row === 0 && col === 2) {
                                return (
                                  <div
                                    key={`${row}-${col}`}
                                    className={`w-8 h-8 flex items-center justify-center border border-slate-300 
                                              ${row % 3 === 0 && "border-t-2 border-t-slate-600"} 
                                              ${col % 3 === 0 && "border-l-2 border-l-slate-600"}
                                              ${row === 8 && "border-b-2 border-b-slate-600"}
                                              ${col === 8 && "border-r-2 border-r-slate-600"}
                                              ${currentStep === 4 ? "bg-amber-50" : "bg-green-50"}`}
                                  >
                                    <div className="text-xs">
                                      {domains.map((d, idx) => (
                                        <span key={idx} className="mx-px">
                                          {d}
                                        </span>
                                      ))}
                                    </div>
                                  </div>
                                )
                              }
                            }

                            if (currentStep >= 5 && row === 0 && col === 2) {
                              value = 4
                              highlight = currentStep === 5
                            }

                            return (
                              <div
                                key={`${row}-${col}`}
                                className={`w-8 h-8 flex items-center justify-center border border-slate-300 
                                          ${row % 3 === 0 && "border-t-2 border-t-slate-600"} 
                                          ${col % 3 === 0 && "border-l-2 border-l-slate-600"}
                                          ${row === 8 && "border-b-2 border-b-slate-600"}
                                          ${col === 8 && "border-r-2 border-r-slate-600"}
                                          ${highlight ? "bg-amber-100" : value ? "bg-slate-50" : ""}`}
                              >
                                {value && <span className="text-sm font-bold">{value}</span>}
                              </div>
                            )
                          })}
                        </div>

                        {currentStep >= 6 && (
                          <div className="mt-6 text-center">
                            <div className="inline-block bg-white px-3 py-1 rounded-full shadow-sm">
                              <span className="font-medium">MRV selects cell with fewest remaining values</span>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                <div className="bg-slate-50 rounded-lg p-4">
                  <p className="text-slate-700 mb-4">{animations[activeTab].description[currentStep]}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Button variant="outline" size="icon" onClick={resetAnimation}>
                        <SkipBack className="h-4 w-4" />
                      </Button>

                      <Button variant="outline" size="icon" onClick={stepBackward} disabled={currentStep === 0}>
                        <SkipBack className="h-4 w-4" />
                      </Button>

                      <Button variant="outline" size="icon" onClick={togglePlay}>
                        {isPlaying ? <PauseCircle className="h-4 w-4" /> : <PlayCircle className="h-4 w-4" />}
                      </Button>

                      <Button
                        variant="outline"
                        size="icon"
                        onClick={stepForward}
                        disabled={currentStep === animations[activeTab].steps - 1}
                      >
                        <SkipForward className="h-4 w-4" />
                      </Button>
                    </div>

                    <div className="flex items-center space-x-2 w-32">
                      <span className="text-xs text-slate-500">Speed</span>
                      <Slider
                        value={[speed]}
                        min={1}
                        max={100}
                        step={1}
                        onValueChange={(value) => setSpeed(value[0])}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="h-full">
            <CardHeader>
              <CardTitle>Algorithm Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold mb-2">
                  {activeTab === "bfs" && "Breadth-First Search (BFS)"}
                  {activeTab === "dijkstra" && "Dijkstra's Algorithm"}
                  {activeTab === "astar" && "A* Search"}
                  {activeTab === "csp" && "Constraint Satisfaction Problem (CSP)"}
                </h3>

                <div className="text-sm text-slate-600 space-y-2">
                  {activeTab === "bfs" && (
                    <>
                      <p>
                        BFS is a graph traversal algorithm that explores all neighbors at the present depth before
                        moving to nodes at the next depth level.
                      </p>

                      <h4 className="font-medium text-slate-700 mt-4">Key Features:</h4>
                      <ul className="list-disc list-inside">
                        <li>Uses a queue data structure (FIFO)</li>
                        <li>Guarantees the shortest path in unweighted graphs</li>
                        <li>Time Complexity: O(V + E) where V is vertices, E is edges</li>
                        <li>Space Complexity: O(V)</li>
                      </ul>

                      <h4 className="font-medium text-slate-700 mt-4">Applications:</h4>
                      <ul className="list-disc list-inside">
                        <li>Shortest path finding in unweighted graphs</li>
                        <li>Connected components in graphs</li>
                        <li>Level-order traversal of a tree</li>
                        <li>Finding all nodes within a connected component</li>
                      </ul>
                    </>
                  )}

                  {activeTab === "dijkstra" && (
                    <>
                      <p>
                        Dijkstra's algorithm finds the shortest paths between nodes in a graph with non-negative edge
                        weights.
                      </p>

                      <h4 className="font-medium text-slate-700 mt-4">Key Features:</h4>
                      <ul className="list-disc list-inside">
                        <li>Uses a priority queue for efficient node selection</li>
                        <li>Guarantees the shortest path in weighted graphs with positive weights</li>
                        <li>Time Complexity: O((V + E) log V) with priority queue</li>
                        <li>Space Complexity: O(V)</li>
                      </ul>

                      <h4 className="font-medium text-slate-700 mt-4">Applications:</h4>
                      <ul className="list-disc list-inside">
                        <li>GPS navigation systems</li>
                        <li>Network routing protocols</li>
                        <li>Finding the shortest path in weighted graphs</li>
                        <li>Solving the 8-puzzle with uniform costs</li>
                      </ul>
                    </>
                  )}

                  {activeTab === "astar" && (
                    <>
                      <p>
                        A* is an informed search algorithm that uses heuristics to guide its search. It combines
                        Dijkstra's algorithm with a heuristic estimate.
                      </p>

                      <h4 className="font-medium text-slate-700 mt-4">Key Features:</h4>
                      <ul className="list-disc list-inside">
                        <li>Uses f(n) = g(n) + h(n) to evaluate nodes</li>
                        <li>g(n) = cost from start, h(n) = heuristic estimate to goal</li>
                        <li>Guarantees optimality with admissible and consistent heuristics</li>
                        <li>Time and Space Complexity: O(b^d) where b is branching factor, d is solution depth</li>
                      </ul>

                      <h4 className="font-medium text-slate-700 mt-4">Common Heuristics:</h4>
                      <ul className="list-disc list-inside">
                        <li>Manhattan Distance: sum of horizontal and vertical distances</li>
                        <li>Euclidean Distance: straight-line distance between points</li>
                        <li>Hamming Distance: number of misplaced tiles (for 8-puzzle)</li>
                      </ul>
                    </>
                  )}

                  {activeTab === "csp" && (
                    <>
                      <p>
                        Constraint Satisfaction Problems (CSP) represent a state with a set of variables, domains, and
                        constraints.
                      </p>

                      <h4 className="font-medium text-slate-700 mt-4">Key Techniques:</h4>
                      <ul className="list-disc list-inside">
                        <li>Backtracking: Systematic assignment and un-assignment of variables</li>
                        <li>Forward Checking: Reduce domains of unassigned variables</li>
                        <li>Minimum Remaining Values (MRV): Select variable with fewest legal values</li>
                        <li>Constraint Propagation: Ensuring consistency among variables</li>
                      </ul>

                      <h4 className="font-medium text-slate-700 mt-4">Applications:</h4>
                      <ul className="list-disc list-inside">
                        <li>Sudoku puzzles</li>
                        <li>Map coloring problems</li>
                        <li>Scheduling and resource allocation</li>
                        <li>Configuration and design problems</li>
                      </ul>
                    </>
                  )}
                </div>
              </div>

              <div className="pt-4">
                <h4 className="font-medium text-slate-700 mb-2">Comparison with Other Algorithms:</h4>
                <table className="min-w-full text-xs">
                  <thead className="bg-slate-100">
                    <tr>
                      <th className="px-2 py-1 text-left">Criteria</th>
                      <th className="px-2 py-1 text-left">BFS</th>
                      <th className="px-2 py-1 text-left">Dijkstra</th>
                      <th className="px-2 py-1 text-left">A*</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr>
                      <td className="px-2 py-1">Optimality</td>
                      <td className="px-2 py-1">Yes (unweighted)</td>
                      <td className="px-2 py-1">Yes</td>
                      <td className="px-2 py-1">Yes (admissible h)</td>
                    </tr>
                    <tr>
                      <td className="px-2 py-1">Efficiency</td>
                      <td className="px-2 py-1">Low</td>
                      <td className="px-2 py-1">Medium</td>
                      <td className="px-2 py-1">High</td>
                    </tr>
                    <tr>
                      <td className="px-2 py-1">Memory</td>
                      <td className="px-2 py-1">High</td>
                      <td className="px-2 py-1">Medium</td>
                      <td className="px-2 py-1">Medium</td>
                    </tr>
                    <tr>
                      <td className="px-2 py-1">Uses Heuristic</td>
                      <td className="px-2 py-1">No</td>
                      <td className="px-2 py-1">No</td>
                      <td className="px-2 py-1">Yes</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>

        <TabsContent value="bfs" className="mt-0">
          {/* BFS content rendered in the UI above */}
        </TabsContent>

        <TabsContent value="dijkstra" className="mt-0">
          {/* Dijkstra content rendered in the UI above */}
        </TabsContent>

        <TabsContent value="astar" className="mt-0">
          {/* A* content rendered in the UI above */}
        </TabsContent>

        <TabsContent value="csp" className="mt-0">
          {/* CSP content rendered in the UI above */}
        </TabsContent>
      </Tabs>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Algorithm Comparison</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center">
              {/* Placeholder for algorithm comparison chart */}
              <div className="w-full h-full bg-slate-100 rounded-lg flex items-center justify-center">
                <svg viewBox="0 0 400 200" width="100%" height="100%">
                  <text x="200" y="20" textAnchor="middle" fontSize="14" fontWeight="bold">
                    Performance Comparison
                  </text>

                  {/* X axis */}
                  <line x1="50" y1="160" x2="350" y2="160" stroke="#666" strokeWidth="1" />
                  <text x="200" y="180" textAnchor="middle" fontSize="12">
                    Problem Complexity
                  </text>

                  {/* Y axis */}
                  <line x1="50" y1="40" x2="50" y2="160" stroke="#666" strokeWidth="1" />
                  <text x="30" y="100" textAnchor="middle" fontSize="12" transform="rotate(-90 30,100)">
                    Time (ms)
                  </text>

                  {/* BFS line */}
                  <path d="M50,150 Q125,130 200,70 T350,20" stroke="#3b82f6" strokeWidth="2" fill="none" />
                  <circle cx="125" cy="120" r="3" fill="#3b82f6" />
                  <text x="125" y="115" textAnchor="middle" fontSize="8">
                    BFS
                  </text>

                  {/* Dijkstra line */}
                  <path d="M50,145 Q125,125 200,90 T350,40" stroke="#f59e0b" strokeWidth="2" fill="none" />
                  <circle cx="200" cy="90" r="3" fill="#f59e0b" />
                  <text x="200" y="85" textAnchor="middle" fontSize="8">
                    Dijkstra
                  </text>

                  {/* A* line */}
                  <path d="M50,140 Q125,120 200,110 T350,90" stroke="#22c55e" strokeWidth="2" fill="none" />
                  <circle cx="275" cy="95" r="3" fill="#22c55e" />
                  <text x="275" y="90" textAnchor="middle" fontSize="8">
                    A*
                  </text>
                </svg>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Memory Usage Comparison</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center">
              {/* Placeholder for memory usage chart */}
              <div className="w-full h-full bg-slate-100 rounded-lg flex flex-col items-center justify-center p-4">
                <div className="w-full flex items-end justify-around h-48 space-x-4">
                  <div className="flex flex-col items-center">
                    <div className="w-24 bg-blue-400 rounded-t" style={{ height: "160px" }}></div>
                    <div className="mt-2">BFS</div>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-24 bg-amber-400 rounded-t" style={{ height: "120px" }}></div>
                    <div className="mt-2">Dijkstra</div>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-24 bg-green-400 rounded-t" style={{ height: "80px" }}></div>
                    <div className="mt-2">A*</div>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-24 bg-purple-400 rounded-t" style={{ height: "100px" }}></div>
                    <div className="mt-2">CSP</div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
