from flask import Flask, request, jsonify
from flask_cors import CORS
import time
import json
import heapq
import copy
from collections import deque

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# ----- Sudoku Solver Algorithms -----

def is_valid_sudoku(grid, row, col, num):
    # Check if 'num' is not in the same row
    for x in range(9):
        if grid[row][x] == num:
            return False

    # Check if 'num' is not in the same column
    for x in range(9):
        if grid[x][col] == num:
            return False

    # Check if 'num' is not in the same 3x3 box
    start_row, start_col = 3 * (row // 3), 3 * (col // 3)
    for i in range(3):
        for j in range(3):
            if grid[i + start_row][j + start_col] == num:
                return False

    return True

def find_empty(grid):
    for i in range(9):
        for j in range(9):
            if grid[i][j] == 0:
                return (i, j)
    return None

def backtracking_solver(grid):
    steps = 0
    start_time = time.time()
    
    def solve(grid):
        nonlocal steps
        steps += 1
        
        find = find_empty(grid)
        if not find:
            return True
        
        row, col = find
        
        for num in range(1, 10):
            if is_valid_sudoku(grid, row, col, num):
                grid[row][col] = num
                
                if solve(grid):
                    return True
                
                # Backtrack
                grid[row][col] = 0
        
        return False
    
    # Make a copy of the grid to avoid modifying the original
    solution = copy.deepcopy(grid)
    success = solve(solution)
    
    return {
        "solution": solution if success else None,
        "steps": steps,
        "time": time.time() - start_time,
        "success": success
    }

def forward_checking_solver(grid):
    steps = 0
    start_time = time.time()
    
    # Initialize domains for each cell
    domains = {}
    for i in range(9):
        for j in range(9):
            if grid[i][j] == 0:
                domains[(i, j)] = list(range(1, 10))
            else:
                domains[(i, j)] = [grid[i][j]]
    
    # Update domains based on initial grid
    for i in range(9):
        for j in range(9):
            if grid[i][j] != 0:
                value = grid[i][j]
                # Remove this value from domains of cells in same row, column, and box
                for x in range(9):
                    if (i, x) in domains and value in domains[(i, x)] and x != j:
                        domains[(i, x)].remove(value)
                for x in range(9):
                    if (x, j) in domains and value in domains[(x, j)] and x != i:
                        domains[(x, j)].remove(value)
                box_i, box_j = 3 * (i // 3), 3 * (j // 3)
                for x in range(box_i, box_i + 3):
                    for y in range(box_j, box_j + 3):
                        if (x, y) in domains and value in domains[(x, y)] and (x != i or y != j):
                            domains[(x, y)].remove(value)
    
    def update_domains(domains, row, col, value):
        new_domains = copy.deepcopy(domains)
        for i in range(9):
            if (row, i) in new_domains and value in new_domains[(row, i)] and i != col:
                new_domains[(row, i)].remove(value)
        for i in range(9):
            if (i, col) in new_domains and value in new_domains[(i, col)] and i != row:
                new_domains[(i, col)].remove(value)
        box_row, box_col = 3 * (row // 3), 3 * (col // 3)
        for i in range(box_row, box_row + 3):
            for j in range(box_col, box_col + 3):
                if (i, j) in new_domains and value in new_domains[(i, j)] and (i != row or j != col):
                    new_domains[(i, j)].remove(value)
        
        # Check if any domain is empty
        for domain in new_domains.values():
            if not domain:
                return None
        
        return new_domains
    
    def solve(grid, domains):
        nonlocal steps
        steps += 1
        
        # Find an empty cell
        empty = find_empty(grid)
        if not empty:
            return True, grid
        
        row, col = empty
        
        # Try each value in the domain
        for value in domains[(row, col)]:
            if is_valid_sudoku(grid, row, col, value):
                grid[row][col] = value
                
                # Update domains
                new_domains = update_domains(domains, row, col, value)
                if new_domains:
                    success, result = solve(grid, new_domains)
                    if success:
                        return True, result
                
                # Backtrack
                grid[row][col] = 0
        
        return False, grid
    
    # Make a copy of the grid to avoid modifying the original
    solution = copy.deepcopy(grid)
    success, solution = solve(solution, domains)
    
    return {
        "solution": solution if success else None,
        "steps": steps,
        "time": time.time() - start_time,
        "success": success
    }

def mrv_solver(grid):
    steps = 0
    start_time = time.time()
    
    # Initialize domains for each cell
    domains = {}
    for i in range(9):
        for j in range(9):
            if grid[i][j] == 0:
                domains[(i, j)] = list(range(1, 10))
            else:
                domains[(i, j)] = [grid[i][j]]
    
    # Update domains based on initial grid
    for i in range(9):
        for j in range(9):
            if grid[i][j] != 0:
                value = grid[i][j]
                # Remove this value from domains of cells in same row, column, and box
                for x in range(9):
                    if (i, x) in domains and value in domains[(i, x)] and x != j:
                        domains[(i, x)].remove(value)
                for x in range(9):
                    if (x, j) in domains and value in domains[(x, j)] and x != i:
                        domains[(x, j)].remove(value)
                box_i, box_j = 3 * (i // 3), 3 * (j // 3)
                for x in range(box_i, box_i + 3):
                    for y in range(box_j, box_j + 3):
                        if (x, y) in domains and value in domains[(x, y)] and (x != i or y != j):
                            domains[(x, y)].remove(value)
    
    def update_domains(domains, row, col, value):
        new_domains = copy.deepcopy(domains)
        for i in range(9):
            if (row, i) in new_domains and value in new_domains[(row, i)] and i != col:
                new_domains[(row, i)].remove(value)
        for i in range(9):
            if (i, col) in new_domains and value in new_domains[(i, col)] and i != row:
                new_domains[(i, col)].remove(value)
        box_row, box_col = 3 * (row // 3), 3 * (col // 3)
        for i in range(box_row, box_row + 3):
            for j in range(box_col, box_col + 3):
                if (i, j) in new_domains and value in new_domains[(i, j)] and (i != row or j != col):
                    new_domains[(i, j)].remove(value)
        
        # Check if any domain is empty
        for domain in new_domains.values():
            if not domain:
                return None
        
        return new_domains
    
    def find_mrv_variable(grid, domains):
        min_remaining = float('inf')
        mrv_var = None
        
        for i in range(9):
            for j in range(9):
                if grid[i][j] == 0:
                    domain_size = len(domains[(i, j)])
                    if domain_size < min_remaining:
                        min_remaining = domain_size
                        mrv_var = (i, j)
        
        return mrv_var
    
    def solve(grid, domains):
        nonlocal steps
        steps += 1
        
        # Check if grid is complete
        empty = find_empty(grid)
        if not empty:
            return True, grid
        
        # Find variable with minimum remaining values
        var = find_mrv_variable(grid, domains)
        if not var:
            return False, grid
        
        row, col = var
        
        # Try each value in the domain
        for value in domains[(row, col)]:
            if is_valid_sudoku(grid, row, col, value):
                grid[row][col] = value
                
                # Update domains
                new_domains = update_domains(domains, row, col, value)
                if new_domains:
                    success, result = solve(grid, new_domains)
                    if success:
                        return True, result
                
                # Backtrack
                grid[row][col] = 0
        
        return False, grid
    
    # Make a copy of the grid to avoid modifying the original
    solution = copy.deepcopy(grid)
    success, solution = solve(solution, domains)
    
    return {
        "solution": solution if success else None,
        "steps": steps,
        "time": time.time() - start_time,
        "success": success
    }

# ----- 8-Puzzle Solver Algorithms -----

def get_blank_position(puzzle):
    for i in range(3):
        for j in range(3):
            if puzzle[i][j] == 0:
                return i, j

def get_neighbors(puzzle):
    neighbors = []
    blank_i, blank_j = get_blank_position(puzzle)
    
    # Possible moves: up, down, left, right
    for di, dj in [(0, 1), (1, 0), (0, -1), (-1, 0)]:
        new_i, new_j = blank_i + di, blank_j + dj
        
        if 0 <= new_i < 3 and 0 <= new_j < 3:
            new_puzzle = [row[:] for row in puzzle]
            new_puzzle[blank_i][blank_j] = new_puzzle[new_i][new_j]
            new_puzzle[new_i][new_j] = 0
            neighbors.append(new_puzzle)
    
    return neighbors

def puzzle_to_tuple(puzzle):
    return tuple(tuple(row) for row in puzzle)

def manhattan_distance(puzzle, goal):
    distance = 0
    for i in range(3):
        for j in range(3):
            if puzzle[i][j] != 0:
                # Find position of this value in goal
                for gi in range(3):
                    for gj in range(3):
                        if goal[gi][gj] == puzzle[i][j]:
                            distance += abs(i - gi) + abs(j - gj)
                            break
    return distance

def bfs_solver(puzzle, goal=[[1, 2, 3], [4, 5, 6], [7, 8, 0]]):
    start_time = time.time()
    nodes_explored = 0
    
    queue = deque([(puzzle, [])])  # (state, path)
    visited = set([puzzle_to_tuple(puzzle)])
    
    while queue:
        current, path = queue.popleft()
        nodes_explored += 1
        
        if current == goal:
            return {
                "path": [puzzle] + path + [goal],
                "steps": len(path) + 1,
                "time": time.time() - start_time,
                "nodes_explored": nodes_explored,
                "success": True
            }
        
        for neighbor in get_neighbors(current):
            neighbor_tuple = puzzle_to_tuple(neighbor)
            if neighbor_tuple not in visited:
                visited.add(neighbor_tuple)
                queue.append((neighbor, path + [neighbor]))
    
    return {
        "path": None,
        "steps": 0,
        "time": time.time() - start_time,
        "nodes_explored": nodes_explored,
        "success": False
    }

def dijkstra_solver(puzzle, goal=[[1, 2, 3], [4, 5, 6], [7, 8, 0]]):
    start_time = time.time()
    nodes_explored = 0
    
    pq = [(0, puzzle_to_tuple(puzzle), puzzle, [])]  # (cost, state_tuple, state, path)
    visited = {puzzle_to_tuple(puzzle): 0}  # state: cost
    
    goal_tuple = puzzle_to_tuple(goal)
    
    while pq:
        cost, _, current, path = heapq.heappop(pq)
        nodes_explored += 1
        
        if puzzle_to_tuple(current) == goal_tuple:
            return {
                "path": [puzzle] + path + [goal],
                "steps": len(path) + 1,
                "time": time.time() - start_time,
                "nodes_explored": nodes_explored,
                "success": True
            }
        
        for neighbor in get_neighbors(current):
            neighbor_tuple = puzzle_to_tuple(neighbor)
            new_cost = cost + 1
            
            if neighbor_tuple not in visited or new_cost < visited[neighbor_tuple]:
                visited[neighbor_tuple] = new_cost
                heapq.heappush(pq, (new_cost, neighbor_tuple, neighbor, path + [neighbor]))
    
    return {
        "path": None,
        "steps": 0,
        "time": time.time() - start_time,
        "nodes_explored": nodes_explored,
        "success": False
    }

def astar_solver(puzzle, goal=[[1, 2, 3], [4, 5, 6], [7, 8, 0]]):
    start_time = time.time()
    nodes_explored = 0
    
    pq = [(manhattan_distance(puzzle, goal), 0, puzzle_to_tuple(puzzle), puzzle, [])]  # (f, g, state_tuple, state, path)
    visited = {puzzle_to_tuple(puzzle): 0}  # state: g cost
    
    goal_tuple = puzzle_to_tuple(goal)
    
    while pq:
        _, g_cost, _, current, path = heapq.heappop(pq)
        nodes_explored += 1
        
        current_tuple = puzzle_to_tuple(current)
        if current_tuple == goal_tuple:
            return {
                "path": [puzzle] + path + [goal],
                "steps": len(path) + 1,
                "time": time.time() - start_time,
                "nodes_explored": nodes_explored,
                "success": True
            }
        
        for neighbor in get_neighbors(current):
            neighbor_tuple = puzzle_to_tuple(neighbor)
            new_g = g_cost + 1
            
            if neighbor_tuple not in visited or new_g < visited[neighbor_tuple]:
                visited[neighbor_tuple] = new_g
                f = new_g + manhattan_distance(neighbor, goal)
                heapq.heappush(pq, (f, new_g, neighbor_tuple, neighbor, path + [neighbor]))
    
    return {
        "path": None,
        "steps": 0,
        "time": time.time() - start_time,
        "nodes_explored": nodes_explored,
        "success": False
    }

# ----- API Endpoints -----

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({"status": "ok", "message": "Service is running"})

@app.route('/api/sudoku/solve', methods=['POST'])
def solve_sudoku():
    data = request.json
    grid = data.get('grid')
    algorithm = data.get('algorithm', 'backtracking')
    
    if not grid or not isinstance(grid, list) or len(grid) != 9:
        return jsonify({"error": "Invalid grid format"}), 400
    
    try:
        if algorithm == 'backtracking':
            result = backtracking_solver(grid)
        elif algorithm == 'forwardchecking':
            result = forward_checking_solver(grid)
        elif algorithm == 'mrv':
            result = mrv_solver(grid)
        else:
            return jsonify({"error": "Unsupported algorithm"}), 400
        
        return jsonify(result)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/8puzzle/solve', methods=['POST'])
def solve_8puzzle():
    data = request.json
    puzzle = data.get('puzzle')
    algorithm = data.get('algorithm', 'astar')
    
    if not puzzle or not isinstance(puzzle, list) or len(puzzle) != 3:
        return jsonify({"error": "Invalid puzzle format"}), 400
    
    try:
        if algorithm == 'bfs':
            result = bfs_solver(puzzle)
        elif algorithm == 'dijkstra':
            result = dijkstra_solver(puzzle)
        elif algorithm == 'astar':
            result = astar_solver(puzzle)
        else:
            return jsonify({"error": "Unsupported algorithm"}), 400
        
        return jsonify(result)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/puzzles/generate', methods=['POST'])
def generate_puzzle():
    data = request.json
    puzzle_type = data.get('type', 'sudoku')
    difficulty = data.get('difficulty', 'medium')
    
    # For demo purposes, return pre-defined puzzles
    if puzzle_type == 'sudoku':
        puzzles = {
            'easy': [
                [5,3,0,0,7,0,0,0,0],
                [6,0,0,1,9,5,0,0,0],
                [0,9,8,0,0,0,0,6,0],
                [8,0,0,0,6,0,0,0,3],
                [4,0,0,8,0,3,0,0,1],
                [7,0,0,0,2,0,0,0,6],
                [0,6,0,0,0,0,2,8,0],
                [0,0,0,4,1,9,0,0,5],
                [0,0,0,0,8,0,0,7,9]
            ],
            'medium': [
                [0,0,0,2,6,0,7,0,1],
                [6,8,0,0,7,0,0,9,0],
                [1,9,0,0,0,4,5,0,0],
                [8,2,0,1,0,0,0,4,0],
                [0,0,4,6,0,2,9,0,0],
                [0,5,0,0,0,3,0,2,8],
                [0,0,9,3,0,0,0,7,4],
                [0,4,0,0,5,0,0,3,6],
                [7,0,3,0,1,8,0,0,0]
            ],
            'hard': [
                [0,0,0,6,0,0,4,0,0],
                [7,0,0,0,0,3,6,0,0],
                [0,0,0,0,9,1,0,8,0],
                [0,0,0,0,0,0,0,0,0],
                [0,5,0,1,8,0,0,0,3],
                [0,0,0,3,0,6,0,4,5],
                [0,4,0,2,0,0,0,6,0],
                [9,0,3,0,0,0,0,0,0],
                [0,2,0,0,0,0,1,0,0]
            ]
        }
        return jsonify({"puzzle": puzzles.get(difficulty, puzzles['medium'])})
    elif puzzle_type == '8puzzle':
        puzzles = {
            'easy': [
                [1, 2, 3],
                [4, 5, 6],
                [7, 0, 8]
            ],
            'medium': [
                [1, 2, 3],
                [0, 4, 6],
                [7, 5, 8]
            ],
            'hard': [
                [1, 3, 6],
                [5, 0, 2],
                [4, 7, 8]
            ]
        }
        return jsonify({"puzzle": puzzles.get(difficulty, puzzles['medium'])})
    else:
        return jsonify({"error": "Unsupported puzzle type"}), 400

if __name__ == '__main__':
    app.run(debug=True, port=5000)
