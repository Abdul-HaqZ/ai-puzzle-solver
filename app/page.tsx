"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ChevronRight, Grid3X3, Puzzle, BookOpen, History, Settings } from "lucide-react"
import { useState } from "react"

export default function Home() {
  const [username, setUsername] = useState("")

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4">
      <div className="max-w-5xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">AI Puzzle Solver Suite</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Interactive solving and learning of 8-Puzzle and Sudoku using CSP and Search Algorithms
          </p>

          <div className="max-w-xs mx-auto mt-8">
            <Label htmlFor="username" className="sr-only">
              Username
            </Label>
            <Input
              id="username"
              placeholder="Enter your name (optional)"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="mb-4"
            />
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <FeatureCard
            icon={<Grid3X3 className="h-10 w-10 text-teal-500" />}
            title="Sudoku Solver"
            description="Solve Sudoku puzzles using CSP techniques like Backtracking, Forward Checking, and MRV."
            href="/sudoku"
          />

          <FeatureCard
            icon={<Puzzle className="h-10 w-10 text-indigo-500" />}
            title="8-Puzzle Solver"
            description="Solve the 8-Puzzle sliding game using BFS, Dijkstra, and A* search algorithms."
            href="/eight-puzzle"
          />

          <FeatureCard
            icon={<BookOpen className="h-10 w-10 text-amber-500" />}
            title="Learn Algorithms"
            description="Understand how CSP and Search algorithms work through interactive visualizations."
            href="/learn"
          />

          <FeatureCard
            icon={<History className="h-10 w-10 text-rose-500" />}
            title="User History"
            description="View your solving history, statistics, and performance metrics."
            href="/history"
          />

          <FeatureCard
            icon={<Settings className="h-10 w-10 text-slate-500" />}
            title="Admin / Developer"
            description="Access advanced settings, export logs, and view aggregate statistics."
            href="/admin"
          />
        </div>

        <div className="bg-white rounded-lg p-6 shadow-md">
          <h2 className="text-xl font-semibold mb-4 text-slate-800">🧠 Core AI Concepts</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead>
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-medium text-slate-700 bg-slate-50">Concept</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-slate-700 bg-slate-50">Application</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="px-4 py-3 text-sm text-slate-700">CSP (Constraint Satisfaction Problems)</td>
                  <td className="px-4 py-3 text-sm text-slate-700">
                    Solving Sudoku puzzles with techniques like Backtracking, Forward Checking, and MRV
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-sm text-slate-700">Search Algorithms</td>
                  <td className="px-4 py-3 text-sm text-slate-700">
                    Solving the 8-Puzzle using BFS, Dijkstra, and A* search
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-sm text-slate-700">Heuristics</td>
                  <td className="px-4 py-3 text-sm text-slate-700">Manhattan Distance heuristic for A*</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-sm text-slate-700">Visualization & Education</td>
                  <td className="px-4 py-3 text-sm text-slate-700">
                    Animation of algorithm steps and explanation of concepts
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-sm text-slate-700">Modular Design</td>
                  <td className="px-4 py-3 text-sm text-slate-700">
                    Clean, structured code for each algorithm and puzzle
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  )
}

function FeatureCard({ icon, title, description, href }) {
  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-2">
        <div className="mb-2">{icon}</div>
        <CardTitle className="text-xl">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardFooter className="pt-2">
        <Link href={href} className="w-full">
          <Button className="w-full group">
            Go to {title}
            <ChevronRight className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  )
}
