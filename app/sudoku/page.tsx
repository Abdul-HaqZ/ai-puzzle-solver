"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { AlertCircle, PlayCircle, RotateCcw } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

export default function SudokuPage() {
  const [grid, setGrid] = useState(
    Array(9)
      .fill()
      .map(() => Array(9).fill(0)),
  )
  const [selectedAlgorithm, setSelectedAlgorithm] = useState("backtracking")
  const [difficulty, setDifficulty] = useState("medium")
  const [isLoading, setIsLoading] = useState(false)
  const [isSolved, setIsSolved] = useState(false)
  const [metrics, setMetrics] = useState({ time: 0, steps: 0, success: false })
  const [animationSpeed, setAnimationSpeed] = useState(50)
  const [errorMessage, setErrorMessage] = useState("")
  const [showSolution, setShowSolution] = useState(false)
  const [solution, setSolution] = useState(null)
  const [selectedCell, setSelectedCell] = useState(null)

  // Function to generate a new puzzle based on difficulty
  const generatePuzzle = () => {
    setIsLoading(true)
    setIsSolved(false)
    setShowSolution(false)
    setErrorMessage("")

    // Simulating API call to backend
    setTimeout(() => {
      // Sample puzzles (would come from Python backend in real implementation)
      const puzzles = {
        easy: [
          [5, 3, 0, 0, 7, 0, 0, 0, 0],
          [6, 0, 0, 1, 9, 5, 0, 0, 0],
          [0, 9, 8, 0, 0, 0, 0, 6, 0],
          [8, 0, 0, 0, 6, 0, 0, 0, 3],
          [4, 0, 0, 8, 0, 3, 0, 0, 1],
          [7, 0, 0, 0, 2, 0, 0, 0, 6],
          [0, 6, 0, 0, 0, 0, 2, 8, 0],
          [0, 0, 0, 4, 1, 9, 0, 0, 5],
          [0, 0, 0, 0, 8, 0, 0, 7, 9],
        ],
        medium: [
          [0, 0, 0, 2, 6, 0, 7, 0, 1],
          [6, 8, 0, 0, 7, 0, 0, 9, 0],
          [1, 9, 0, 0, 0, 4, 5, 0, 0],
          [8, 2, 0, 1, 0, 0, 0, 4, 0],
          [0, 0, 4, 6, 0, 2, 9, 0, 0],
          [0, 5, 0, 0, 0, 3, 0, 2, 8],
          [0, 0, 9, 3, 0, 0, 0, 7, 4],
          [0, 4, 0, 0, 5, 0, 0, 3, 6],
          [7, 0, 3, 0, 1, 8, 0, 0, 0],
        ],
        hard: [
          [0, 0, 0, 6, 0, 0, 4, 0, 0],
          [7, 0, 0, 0, 0, 3, 6, 0, 0],
          [0, 0, 0, 0, 9, 1, 0, 8, 0],
          [0, 0, 0, 0, 0, 0, 0, 0, 0],
          [0, 5, 0, 1, 8, 0, 0, 0, 3],
          [0, 0, 0, 3, 0, 6, 0, 4, 5],
          [0, 4, 0, 2, 0, 0, 0, 6, 0],
          [9, 0, 3, 0, 0, 0, 0, 0, 0],
          [0, 2, 0, 0, 0, 0, 1, 0, 0],
        ],
      }

      setGrid(puzzles[difficulty])
      setIsLoading(false)
    }, 1000)
  }

  // Function to handle algorithm selection
  const handleAlgorithmChange = (value) => {
    setSelectedAlgorithm(value)
  }

  // Function to solve the puzzle
  const solvePuzzle = () => {
    if (!isValidPuzzle()) {
      setErrorMessage("Invalid puzzle configuration. Please check your inputs.")
      return
    }

    setIsLoading(true)
    setIsSolved(false)
    setShowSolution(false)
    setErrorMessage("")

    // Simulating API call to Python backend
    setTimeout(() => {
      // Sample solution (would come from Python backend)
      const solutionGrid = [
        [5, 3, 4, 6, 7, 8, 9, 1, 2],
        [6, 7, 2, 1, 9, 5, 3, 4, 8],
        [1, 9, 8, 3, 4, 2, 5, 6, 7],
        [8, 5, 9, 7, 6, 1, 4, 2, 3],
        [4, 2, 6, 8, 5, 3, 7, 9, 1],
        [7, 1, 3, 9, 2, 4, 8, 5, 6],
        [9, 6, 1, 5, 3, 7, 2, 8, 4],
        [2, 8, 7, 4, 1, 9, 6, 3, 5],
        [3, 4, 5, 2, 8, 6, 1, 7, 9],
      ]

      setSolution(solutionGrid)
      setShowSolution(true)
      setIsSolved(true)
      setMetrics({
        time: 0.45, // seconds
        steps: selectedAlgorithm === "backtracking" ? 143 : selectedAlgorithm === "forwardchecking" ? 87 : 64,
        success: true,
      })
      setIsLoading(false)
    }, 2000)
  }

  // Function to validate the puzzle
  const isValidPuzzle = () => {
    // Would include validation logic
    return true
  }

  // Function to handle cell input
  const handleCellInput = (row, col, value) => {
    const newGrid = [...grid]
    newGrid[row][col] = value === "" ? 0 : Number.parseInt(value, 10) || 0
    setGrid(newGrid)
  }

  // Function to clear the grid
  const clearGrid = () => {
    setGrid(
      Array(9)
        .fill()
        .map(() => Array(9).fill(0)),
    )
    setIsSolved(false)
    setShowSolution(false)
    setErrorMessage("")
  }

  // Load a puzzle when the component mounts
  useEffect(() => {
    generatePuzzle()
  }, [difficulty])

  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-6 text-center">Sudoku Solver</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Puzzle Grid</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-9 gap-0 max-w-md mx-auto">
                {(showSolution ? solution : grid).map((row, rowIndex) =>
                  row.map((cell, colIndex) => (
                    <div
                      key={`${rowIndex}-${colIndex}`}
                      className={`w-10 h-10 flex items-center justify-center border border-slate-300
                                ${rowIndex % 3 === 0 && "border-t-2 border-t-slate-600"} 
                                ${colIndex % 3 === 0 && "border-l-2 border-l-slate-600"}
                                ${rowIndex === 8 && "border-b-2 border-b-slate-600"}
                                ${colIndex === 8 && "border-r-2 border-r-slate-600"}
                                ${selectedCell?.row === rowIndex && selectedCell?.col === colIndex ? "bg-blue-100" : ""}
                                ${showSolution && grid[rowIndex][colIndex] === 0 ? "bg-green-50 text-green-600" : ""}
                                ${!showSolution && grid[rowIndex][colIndex] !== 0 ? "bg-slate-50 font-bold" : ""}
                                text-lg`}
                      onClick={() => !showSolution && setSelectedCell({ row: rowIndex, col: colIndex })}
                    >
                      {!showSolution ? (
                        <input
                          type="text"
                          value={cell || ""}
                          onChange={(e) => handleCellInput(rowIndex, colIndex, e.target.value)}
                          className="w-full h-full text-center bg-transparent focus:outline-none"
                          maxLength={1}
                        />
                      ) : (
                        cell
                      )}
                    </div>
                  )),
                )}
              </div>
            </CardContent>
          </Card>

          {errorMessage && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{errorMessage}</AlertDescription>
            </Alert>
          )}

          {isSolved && (
            <Card>
              <CardHeader>
                <CardTitle>Solution Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-sm text-slate-500">Time Taken</p>
                    <p className="text-xl font-semibold">{metrics.time.toFixed(2)}s</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Steps Explored</p>
                    <p className="text-xl font-semibold">{metrics.steps}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Status</p>
                    <Badge className="bg-green-500">{metrics.success ? "Solved" : "Failed"}</Badge>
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
                    <SelectItem value="backtracking">Backtracking</SelectItem>
                    <SelectItem value="forwardchecking">Forward Checking</SelectItem>
                    <SelectItem value="mrv">MRV (Minimum Remaining Values)</SelectItem>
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
                    <SelectItem value="easy">Easy</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="hard">Hard</SelectItem>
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
                <Button onClick={solvePuzzle} className="w-full" disabled={isLoading}>
                  <PlayCircle className="mr-2 h-4 w-4" />
                  {isLoading ? "Solving..." : "Solve Puzzle"}
                </Button>

                <Button onClick={generatePuzzle} variant="outline" className="w-full" disabled={isLoading}>
                  Generate New Puzzle
                </Button>

                <Button onClick={clearGrid} variant="outline" className="w-full" disabled={isLoading}>
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Clear Grid
                </Button>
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
                  {selectedAlgorithm === "backtracking" && (
                    <div>
                      <p>
                        Backtracking is a general algorithm for finding all (or some) solutions to computational
                        problems that incrementally builds candidates to the solutions and abandons a candidate
                        ("backtracks") as soon as it determines that the candidate cannot lead to a valid solution.
                      </p>
                      <ul className="list-disc list-inside mt-2">
                        <li>Simple to implement</li>
                        <li>Higher memory efficiency</li>
                        <li>Can be slower for complex puzzles</li>
                      </ul>
                    </div>
                  )}
                  {selectedAlgorithm === "forwardchecking" && (
                    <div>
                      <p>
                        Forward checking is a look-ahead technique used with backtracking. After a variable is assigned,
                        it checks the constraints between this variable and unassigned variables and removes values from
                        their domains that would violate constraints.
                      </p>
                      <ul className="list-disc list-inside mt-2">
                        <li>Prevents future conflicts early</li>
                        <li>Reduces backtracking significantly</li>
                        <li>More efficient for complex puzzles</li>
                      </ul>
                    </div>
                  )}
                  {selectedAlgorithm === "mrv" && (
                    <div>
                      <p>
                        Minimum Remaining Values (MRV) is a variable selection heuristic that chooses the variable with
                        the fewest valid values remaining in its domain. This leads to a smaller branching factor in the
                        search tree.
                      </p>
                      <ul className="list-disc list-inside mt-2">
                        <li>Smart variable selection</li>
                        <li>Greatly reduces search space</li>
                        <li>Usually the fastest for complex puzzles</li>
                      </ul>
                    </div>
                  )}
                </TabsContent>
                <TabsContent value="pseudocode" className="text-sm font-mono whitespace-pre-wrap">
                  {selectedAlgorithm === "backtracking" &&
                    `function backtrack(grid):
  if grid is complete:
    return grid
  
  find empty cell (row, col)
  for each digit from 1 to 9:
    if valid(grid, row, col, digit):
      grid[row][col] = digit
      result = backtrack(grid)
      if result is not failure:
        return result
      grid[row][col] = 0 // backtrack
  
  return failure`}
                  {selectedAlgorithm === "forwardchecking" &&
                    `function forwardCheck(grid, domains):
  if grid is complete:
    return grid
  
  find empty cell (row, col)
  for each digit in domains[row][col]:
    grid[row][col] = digit
    
    new_domains = copy(domains)
    if updateDomains(grid, new_domains, row, col):
      result = forwardCheck(grid, new_domains)
      if result is not failure:
        return result
    
    grid[row][col] = 0 // backtrack
  
  return failure`}
                  {selectedAlgorithm === "mrv" &&
                    `function solveMRV(grid, domains):
  if grid is complete:
    return grid
  
  // Find variable with minimum remaining values
  (row, col) = findMRVVariable(domains)
  
  for each digit in domains[row][col]:
    grid[row][col] = digit
    
    new_domains = copy(domains)
    if updateDomains(grid, new_domains, row, col):
      result = solveMRV(grid, new_domains)
      if result is not failure:
        return result
    
    grid[row][col] = 0 // backtrack
  
  return failure`}
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
