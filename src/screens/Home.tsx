import { View, Text, StatusBar, FlatList, Pressable, TouchableOpacity } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useColorScheme } from 'nativewind';
import Button from '../components/Button';

export default function Home() {
    const { colorScheme } = useColorScheme();
    const [board, setBoard] = React.useState<string[]>(Array(9).fill(""));
    const winningCombinations = React.useMemo(() => [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ], []);
    const [currentPlayer, setCurrentPlayer] = React.useState("X");
    const [winner, setWinner] = React.useState<string | null>(null);

    const handleCellPress = (index: number) => {
        if (board[index] === "") {
            const newBoard = [...board];
            newBoard[index] = currentPlayer;
            setBoard(newBoard);
            setCurrentPlayer(currentPlayer === "X" ? "O" : "X");
        }
    }
    const resetGame = () => {
        setBoard(Array(9).fill(""));
        setCurrentPlayer("X");
        setWinner(null);
    }

    const checkWinner = React.useCallback(() => {
        for (let combination of winningCombinations) {
            const [a, b, c] = combination;
            if (board[a] && board[a] === board[b] && board[a] === board[c]) {
                return board[a];
            }
        }
        return null;
    }, [board, winningCombinations]);
    const checkDraw = React.useCallback(() => {
        return board.every(cell => cell !== "");
    }, [board]);

    React.useEffect(() => {
        const winnerPlayer = checkWinner();
        if (winnerPlayer) {
            setWinner(winnerPlayer);
        } else if (checkDraw()) {
            setWinner("Draw");
        }
    }, [board, checkWinner, checkDraw]);
    return (
        <View className="bg-slate-300 dark:bg-gray-900 h-full w-full">
            <StatusBar barStyle={colorScheme === 'dark' ? 'light-content' : 'dark-content'} />
            <SafeAreaView className="flex-1 items-center justify-center">
                <Text className="text-5xl font-bold text-black dark:text-white mb-4">Tic Tac Toe</Text>
                <Text className="text-lg text-gray-700 dark:text-gray-300 mb-4">Player 1: X | Player 2: O</Text>
                <Text className="text-lg text-gray-700 dark:text-gray-300 mb-4">Current Turn: {currentPlayer}</Text>
                <View className="size-96 aspect-square bg-slate-200 dark:bg-gray-800 rounded-lg flex p-6 items-center justify-center">
                    {winner === null ? <FlatList
                        data={board}
                        numColumns={3}
                        renderItem={({ item, index }) => (
                            <Pressable key={index} className="size-28 border border-gray-500 flex items-center justify-center" onPress={() => handleCellPress(index)}>
                                <Button children={item}/>
                            </Pressable>
                        )}
                    /> : <Text className="text-4xl font-bold text-green-500 text-center">{winner === "Draw" ? "It's a Draw!" : `Player ${winner} Wins!`}</Text>}
                </View>
                <TouchableOpacity className="mt-6 px-4 py-2 bg-blue-500 rounded" onPress={resetGame}>
                    <Text className="text-white text-lg">Reset Game</Text>
                </TouchableOpacity>
            </SafeAreaView>
        </View>
    )
}