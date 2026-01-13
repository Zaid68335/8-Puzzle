from random import shuffle
from flask import Flask, request, jsonify

app = Flask(__name__)

def print_puzzle(state):
    for i in range(0,9,3):
        print(state[i:i+3])

def isGoal(state):
    return state == [1, 2, 3, 4, 5, 6, 7, 8, 0]

def get_possible_moves(state):
    zero_index = state.index(0)
    moves = []
    if zero_index > 2:
        moves.append("up")
    if zero_index < 6:
        moves.append("down")
    if zero_index % 3 != 0:
        moves.append("left")
    if zero_index % 3 != 2:
        moves.append("right")
    return moves    

def make_move(state, move):
    empty_index = state.index(0)
    new_state = state.copy()
    if move == "up" and empty_index > 2:
        new_state[empty_index], new_state[empty_index - 3] = new_state[empty_index - 3], new_state[empty_index]
    elif move == "down" and empty_index < 6:
        new_state[empty_index], new_state[empty_index + 3] = new_state[empty_index + 3], new_state[empty_index]
    elif move == "left" and empty_index % 3 != 0:
        new_state[empty_index], new_state[empty_index - 1] = new_state[empty_index - 1], new_state[empty_index]
    elif move == "right" and empty_index % 3 != 2:
        new_state[empty_index], new_state[empty_index + 1] = new_state[empty_index + 1], new_state[empty_index]
    return new_state if state != new_state else None

def play_game():
    initial_state = [1, 2, 3, 4, 5, 6, 7, 8, 0]
    shuffle(initial_state)
    print("Welcome to the 8-Puzzle Game!")
    print("Try to arrange the numbers in order from 1 to 8 with the empty space (0) at the end.")
    print("Goal State:")
    print_puzzle([1, 2, 3, 4, 5, 6, 7, 8, 0])
    print("Initial Puzzle State:")
    print_puzzle(initial_state)   
    
    while not isGoal(initial_state):
        moves = get_possible_moves(initial_state)
        print("Possible moves:", moves)
        move = input("Enter your move (up, down, left, right): ").lower()
        if move in moves:
            new_state = make_move(initial_state, move)
            
            initial_state = new_state
            print("Current Puzzle State:")
            print_puzzle(initial_state)
        else:
            print("Invalid move. Try again.")
            print("Do you want to quit? (yes/no)")
            quit_game = input().lower()
            if quit_game == "yes":
                print("Thanks for playing!")
                break

@app.route("/move", methods=["POST"])
def move():
    data = request.json
    state = data.get("state")
    move = data.get("move")
    if state is None or move is None:
        return jsonify({"error": "Invalid input"}), 400
    possible_moves = get_possible_moves(state)
    if move not in possible_moves:
        return jsonify({"error": "Invalid move"}), 400
    new_state = make_move(state, move)
    return jsonify({"new_state": new_state})
        

if __name__ == "__main__":
    play_game()
