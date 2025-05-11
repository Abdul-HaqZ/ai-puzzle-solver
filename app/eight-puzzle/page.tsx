"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { PlayCircle, RotateCcw, ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from "lucide-react"

export default function EightPuzzlePage() {
  const [grid, setGrid] = useState([
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 0], // 0 represents the empty space
  ])
  const [currentStep, setCurrentStep] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [selectedAlgorithm, setSelectedAlgorithm] = useState("astar")
  const [difficulty, setDifficulty] = useState("medium")
  const [isLoading, setIsLoading] = useState(false)
  const [isSolved, setIsSolved] = useState(false)
  const [metrics, setMetrics] = useState({ steps: 0, time: 0, nodesExplored: 0 })
  const [animationSpeed, setAnimationSpeed] = useState(50)
  const [solutionPath, setSolutionPath] = useState([])

  // Empty tile position
  const [emptyTile, setEmptyTile] = useState({ row: 2, col: 2 })

  // Goal state
  const goalState = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 0],
  ]

  // Function to shuffle the puzzle
  const shufflePuzzle = () => {
    setIsLoading(true)
    setIsSolved(false)
    setSolutionPath([])

    // Simulating API call to backend
    setTimeout(() => {
      // Sample puzzles (would come from Python backend in real implementation)
      const puzzles = {
        easy: [
          [1, 2, 3],
          [4, 5, 6],
          [7, 0, 8],
        ],
        medium: [
          [1, 2, 3],
          [0, 4, 6],
          [7, 5, 8],
        ],
        hard: [
          [1, 3, 6],
          [5, 0, 2],
          [4, 7, 8],
        ],
      }

      const newGrid = puzzles[difficulty]
      setGrid(newGrid)

      // Find the empty tile
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
          if (newGrid[i][j] === 0) {
            setEmptyTile({ row: i, col: j })
            break
          }
        }
      }

      setIsLoading(false)
    }, 1000)
  }

  // Function to handle algorithm selection
  const handleAlgorithmChange = (value) => {
    setSelectedAlgorithm(value)
  }

  // Function to manually move a tile
  const moveTile = (row, col) => {
    // Check if this tile can be moved (adjacent to empty tile)
    if (
      (Math.abs(row - emptyTile.row) === 1 && col === emptyTile.col) ||
      (Math.abs(col - emptyTile.col) === 1 && row === emptyTile.row)
    ) {
      const newGrid = [...grid.map((row) => [...row])]
      newGrid[emptyTile.row][emptyTile.col] = newGrid[row][col]
      newGrid[row][col] = 0

      setGrid(newGrid)
      setEmptyTile({ row, col })
    }
  }

  // Function to check if the puzzle is solved
  const isPuzzleSolved = () => {
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        if (grid[i][j] !== goalState[i][j]) {
          return false
        }
      }
    }
    return true
  }

  // Function to solve the puzzle
  const solvePuzzle = () => {
    setIsLoading(true)
    setIsSolved(false)

    // Simulating API call to Python backend
    setTimeout(() => {
      // Sample solution path (would come from Python backend)
      // Each state represents the grid at each step
      const path = [
        // Initial state
        [
          [1, 3, 6],
          [5, 0, 2],
          [4, 7, 8],
        ],
        // Step 1: Move 5 up
        [
          [1, 3, 6],
          [0, 5, 2],
          [4, 7, 8],
        ],
        // Step 2: Move 1 right
        [
          [0, 1, 6],
          [3, 5, 2],
          [4, 7, 8],
        ],
        // And more steps...
        [
          [1, 2, 6],
          [3, 5, 0],
          [4, 7, 8],
        ],
        [
          [1, 2, 0],
          [3, 5, 6],
          [4, 7, 8],
        ],
        [
          [1, 2, 3],
          [0, 5, 6],
          [4, 7, 8],
        ],
        [
          [1, 2, 3],
          [4, 5, 6],
          [0, 7, 8],
        ],
        // Goal state
        [
          [1, 2, 3],
          [4, 5, 6],
          [7, 8, 0],
        ],
      ]

      setSolutionPath(path)
      setIsSolved(true)

      // Set metrics based on algorithm
      setMetrics({
        steps: path.length - 1,
        time: selectedAlgorithm === "bfs" ? 0.72 : selectedAlgorithm === "dijkstra" ? 0.45 : 0.23,
        nodesExplored: selectedAlgorithm === "bfs" ? 184 : selectedAlgorithm === "dijkstra" ? 117 : 42,
      })

      setIsLoading(false)
    }, 2000)
  }

  // Function to animate the solution
  const animateSolution = () => {
    if (!isSolved || solutionPath.length === 0) return

    setIsPlaying(true)
    setCurrentStep(0)

    const interval = setInterval(
      () => {
        setCurrentStep((prev) => {
          if (prev >= solutionPath.length - 1) {
            clearInterval(interval)
            setIsPlaying(false)
            return solutionPath.length - 1
          }
          return prev + 1
        })
      },
      1000 - animationSpeed * 9,
    )

    return () => clearInterval(interval)
  }

  // Update grid based on current step during animation
  useEffect(() => {
    if (isSolved && solutionPath.length > 0 && currentStep < solutionPath.length) {
      setGrid(solutionPath[currentStep])

      // Find empty tile position
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
          if (solutionPath[currentStep][i][j] === 0) {
            setEmptyTile({ row: i, col: j })
            break
          }
        }
      }
    }
  }, [currentStep, isSolved, solutionPath])

  // Check if puzzle is solved on grid change
  useEffect(() => {
    if (isPuzzleSolved() && !isSolved) {
      setIsSolved(true)
    }
  }, [grid])

  // Load a puzzle when the component mounts
  useEffect(() => {
    shufflePuzzle()
  }, [difficulty])

  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-6 text-center">8-Puzzle Solver</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex justify-between items-center">
                <span>Puzzle Grid</span>
                {isSolved && <Badge className="bg-green-500">Solved!</Badge>}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-2 max-w-xs mx-auto">
                {grid.map((row, rowIndex) =>
                  row.map((cell, colIndex) => (
                    <div
                      key={`${rowIndex}-${colIndex}`}
                      onClick={() => !isLoading && !isPlaying && moveTile(rowIndex, colIndex)}
                      className={`w-20 h-20 flex items-center justify-center rounded-lg border-2 
                                ${
                                  cell === 0
                                    ? "border-dashed border-slate-300 bg-slate-100"
                                    : "border-slate-400 bg-white shadow-sm cursor-pointer hover:bg-slate-50 transition-colors"
                                }
                                ${
                                  isSolved &&
                                  solutionPath.length > 0 &&
                                  currentStep > 0 &&
                                  solutionPath[currentStep - 1][rowIndex][colIndex] !== cell
                                    ? "animate-pulse bg-blue-50"
                                    : ""
                                }`}
                    >
                      {cell !== 0 && <span className="text-2xl font-bold text-slate-700">{cell}</span>}
                    </div>
                  )),
                )}
              </div>

              {solutionPath.length > 0 && (
                <div className="mt-6 text-center">
                  <div className="flex justify-center items-center space-x-4 mb-2">
                    <Button onClick={animateSolution} disabled={isPlaying} size="sm">
                      <PlayCircle className="mr-2 h-4 w-4" />
                      Animate Solution
                    </Button>
                  </div>

                  <div className="flex justify-center items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={currentStep === 0 || isPlaying}
                      onClick={() => setCurrentStep(0)}
                    >
                      First
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={currentStep === 0 || isPlaying}
                      onClick={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
                    >
                      Prev
                    </Button>
                    <span className="text-sm px-2">
                      Step {currentStep + 1} of {solutionPath.length}
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={currentStep === solutionPath.length - 1 || isPlaying}
                      onClick={() => setCurrentStep((prev) => Math.min(solutionPath.length - 1, prev + 1))}
                    >
                      Next
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={currentStep === solutionPath.length - 1 || isPlaying}
                      onClick={() => setCurrentStep(solutionPath.length - 1)}
                    >
                      Last
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {isSolved && (
            <Card>
              <CardHeader>
                <CardTitle>Solution Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-sm text-slate-500">Steps Required</p>
                    <p className="text-xl font-semibold">{metrics.steps}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Time Taken</p>
                    <p className="text-xl font-semibold">{metrics.time.toFixed(2)}s</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Nodes Explored</p>
                    <p className="text-xl font-semibold">{metrics.nodesExplored}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Algorithm Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-1 block">Algorithm</label>
                <Select value={selectedAlgorithm} onValueChange={handleAlgorithmChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Algorithm" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="bfs">Breadth-First Search (BFS)</SelectItem>
                    <SelectItem value="dijkstra">Dijkstra's Algorithm</SelectItem>
                    <SelectItem value="astar">A* Search (Manhattan Distance)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-1 block">Difficulty</label>
                <Select value={difficulty} onValueChange={setDifficulty} disabled={isLoading}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Difficulty" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="easy">Easy (Few Steps)</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="hard">Hard (Many Steps)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-1 block">Animation Speed</label>
                <div className="flex items-center space-x-2">
                  <span className="text-xs">Slow</span>
                  <Slider
                    value={[animationSpeed]}
                    min={1}
                    max={100}
                    step={1}
                    onValueChange={(value) => setAnimationSpeed(value[0])}
                    className="flex-1"
                  />
                  <span className="text-xs">Fast</span>
                </div>
              </div>

              <div className="pt-4 space-y-2">
                <Button onClick={solvePuzzle} className="w-full" disabled={isLoading || isPlaying}>
                  <PlayCircle className="mr-2 h-4 w-4" />
                  {isLoading ? "Solving..." : "Solve Puzzle"}
                </Button>

                <Button onClick={shufflePuzzle} variant="outline" className="w-full" disabled={isLoading || isPlaying}>
                  Generate New Puzzle
                </Button>

                <Button
                  onClick={() => setGrid(goalState)}
                  variant="outline"
                  className="w-full"
                  disabled={isLoading || isPlaying}
                >
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Reset to Goal State
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-2 mt-4">
                <div className="col-start-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => {
                      if (emptyTile.row > 0) moveTile(emptyTile.row - 1, emptyTile.col)
                    }}
                    disabled={emptyTile.row === 0 || isLoading || isPlaying}
                  >
                    <ArrowUp className="h-4 w-4" />
                  </Button>
                </div>
                <div className="col-start-1 row-start-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => {
                      if (emptyTile.col > 0) moveTile(emptyTile.row, emptyTile.col - 1)
                    }}
                    disabled={emptyTile.col === 0 || isLoading || isPlaying}
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </Button>
                </div>
                <div className="col-start-3 row-start-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => {
                      if (emptyTile.col < 2) moveTile(emptyTile.row, emptyTile.col + 1)
                    }}
                    disabled={emptyTile.col === 2 || isLoading || isPlaying}
                  >
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
                <div className="col-start-2 row-start-3">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => {
                      if (emptyTile.row < 2) moveTile(emptyTile.row + 1, emptyTile.col)
                    }}
                    disabled={emptyTile.row === 2 || isLoading || isPlaying}
                  >
                    <ArrowDown className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Algorithm Details</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="description">
                <TabsList className="grid grid-cols-2">
                  <TabsTrigger value="description">Description</TabsTrigger>
                  <TabsTrigger value="pseudocode">Pseudocode</TabsTrigger>
                </TabsList>
                <TabsContent value="description" className="text-sm">
                  {selectedAlgorithm === "bfs" && (
                    <div>
                      <p>
                        Breadth-First Search (BFS) is an algorithm for traversing or searching tree or graph data
                        structures. It starts at the root node and explores all of the neighbor nodes at the present
                        depth prior to moving on to nodes at the next depth level.
                      </p>
                      <ul className="list-disc list-inside mt-2">
                        <li>Guarantees optimal solution</li>
                        <li>High memory usage</li>
                        <li>Uniform exploration in all directions</li>
                      </ul>
                    </div>
                  )}
                  {selectedAlgorithm === "dijkstra" && (
                    <div>
                      <p>
                        Dijkstra's algorithm is an algorithm for finding the shortest paths between nodes in a graph.
                        For the 8-puzzle, each state is a node and each possible move is an edge with uniform cost.
                      </p>
                      <ul className="list-disc list-inside mt-2">
                        <li>Guarantees optimal solution</li>
                        <li>More efficient than BFS for weighted graphs</li>
                        <li>For 8-puzzle with uniform costs, behaves similar to BFS</li>
                      </ul>
                    </div>
                  )}
                  {selectedAlgorithm === "astar" && (
                    <div>
                      <p>
                        A* Search is an informed search algorithm that uses a heuristic function to guide its search.
                        For the 8-puzzle, the Manhattan distance heuristic estimates how far each tile is from its goal
                        position.
                      </p>
                      <ul className="list-disc list-inside mt-2">
                        <li>Guarantees optimal solution with admissible heuristic</li>
                        <li>Significantly more efficient than BFS and Dijkstra</li>
                        <li>Manhattan distance is an effective heuristic for 8-puzzle</li>
                      </ul>
                    </div>
                  )}
                </TabsContent>
                <TabsContent value="pseudocode" className="text-sm font-mono whitespace-pre-wrap">
                  {selectedAlgorithm === "bfs" &&
                    `function BFS(start_state):
  queue = [start_state]
  visited = {start_state}
  parent = {}
  
  while queue is not empty:
    state = queue.dequeue()
    
    if state is goal_state:
      return reconstruct_path(parent, state)
    
    for each possible_move in [UP, DOWN, LEFT, RIGHT]:
      new_state = apply_move(state, possible_move)
      
      if new_state not in visited:
        queue.enqueue(new_state)
        visited.add(new_state)
        parent[new_state] = state
  
  return failure`}
                  {selectedAlgorithm === "dijkstra" &&
                    `function Dijkstra(start_state):
  priority_queue = [(0, start_state)]
  visited = {}
  parent = {}
  cost_so_far = {start_state: 0}
  
  while priority_queue is not empty:
    current_cost, state = priority_queue.pop()
    
    if state is goal_state:
      return reconstruct_path(parent, state)
    
    for each possible_move in [UP, DOWN, LEFT, RIGHT]:
      new_state = apply_move(state, possible_move)
      new_cost = cost_so_far[state] + 1
      
      if new_state not in cost_so_far or new_cost < cost_so_far[new_state]:
        cost_so_far[new_state] = new_cost
        priority = new_cost
        priority_queue.push((priority, new_state))
        parent[new_state] = state
  
  return failure`}
                  {selectedAlgorithm === "astar" &&
                    `function A_Star(start_state):
  priority_queue = [(manhattan_distance(start_state), 0, start_state)]
  visited = {}
  parent = {}
  cost_so_far = {start_state: 0}
  
  while priority_queue is not empty:
    _, current_cost, state = priority_queue.pop()
    
    if state is goal_state:
      return reconstruct_path(parent, state)
    
    for each possible_move in [UP, DOWN, LEFT, RIGHT]:
      new_state = apply_move(state, possible_move)
      new_cost = cost_so_far[state] + 1
      
      if new_state not in cost_so_far or new_cost < cost_so_far[new_state]:
        cost_so_far[new_state] = new_cost
        priority = new_cost + manhattan_distance(new_state)
        priority_queue.push((priority, new_cost, new_state))
        parent[new_state] = state
  
  return failure
  
function manhattan_distance(state):
  distance = 0
  for each tile in state:
    if tile != 0:  # Skip empty tile
      current_row, current_col = find_position(state, tile)
      goal_row, goal_col = find_position(goal_state, tile)
      distance += abs(current_row - goal_row) + abs(current_col - goal_col)
  return distance`}
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
