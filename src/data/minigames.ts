export const minigames = [
	{
		id: 'color-guess',
		title: 'Color Guess',
		description: 'Which hex code matches this color?',
		path: `${import.meta.env.BASE_URL}minigames/color-guess/`,
	},
	{
		id: 'memory-match',
		title: 'Memory Match',
		description: 'Flip cards to find matching pairs.',
		path: `${import.meta.env.BASE_URL}minigames/memory-match/`,
	},
	{
		id: 'tic-tac-toe',
		title: 'Tic-Tac-Toe',
		description: 'Play noughts and crosses against the computer.',
		path: `${import.meta.env.BASE_URL}minigames/tic-tac-toe/`,
	},
	{
		id: 'hangman',
		title: 'Hangman',
		description: 'Guess the word before the hangman is complete.',
		path: `${import.meta.env.BASE_URL}minigames/hangman/`,
	},
];
