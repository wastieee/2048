import Game from './classes/game.js';
import Tile from './classes/tile.js';

const game = new Game();
let tileList = [];

function render(grid, styleMap) {
    const gameTiles = document.querySelector('.gameTiles');

    document.querySelector('#currentScoreValue').textContent = game.score;
    document.querySelector('#maxScoreValue').textContent = game.bestScore;

    if (tileList.length === 0) {
        gameTiles.innerHTML = '';
    }

    for (let y = 0; y < grid.length; y++) {
        for (let x = 0; x < grid.length; x++) {
            const cell = grid[y][x];
            if (!cell) continue;

            const existing = tileList.find((t) => t.id === cell.id);

            if (!existing) {
                const tileEl = document.createElement('div');
                tileEl.classList.add('tile', `tile-${cell.value}`, 'tile-new');
                tileEl.textContent = cell.value;
                tileEl.setAttribute('style', styleMap[`${x}-${y}`]);

                tileList.push({ dom: tileEl, id: cell.id });
                gameTiles.appendChild(tileEl);

                if (cell.isMerged) {
                    setTimeout(() => tileEl.classList.remove('tile-merged'), 300);
                }

                setTimeout(() => {
                    requestAnimationFrame(() => tileEl.classList.remove('tile-new'));
                }, 250);

                continue;
            }

            existing.dom.className = `tile tile-${cell.value}`;
            existing.dom.setAttribute('style', styleMap[`${cell.x}-${cell.y}`]);

            requestAnimationFrame(() => {
                existing.dom.setAttribute('style', styleMap[`${x}-${y}`]);
            });

            if (cell.merged) {
                existing.dom.classList.add('tile-merged');
                setTimeout(() => {
                    requestAnimationFrame(() => existing.dom.classList.remove('tile-merged'));
                }, 250);
                cell.merged = false;
            }
        }
    }

    const flattened = grid.flat();
    const toRemove = tileList.filter((tile) =>
        flattened.every((c) => c?.id !== tile.id)
    );

    toRemove.forEach((tile) => gameTiles.removeChild(tile.dom));

    tileList = tileList.filter((tile) =>
        flattened.some((c) => c?.id === tile.id)
    );

    flattened.forEach((t) => {
        if (t) t.merged = false;
    });

    console.log(grid, tileList);
}

export default function start() {
    const newGameBtn = document.querySelector('.newGameBtn');

    newGameBtn.addEventListener('click', () => {
        game.newGame();
        tileList = [];
        render(game.tiles, game.styleTable);

        document.querySelector('#currentScoreValue').textContent = game.score;
        document.querySelector('#maxScoreValue').textContent = game.bestScore;
    });

    document.addEventListener('keydown', (e) => {
        switch (e.code) {
            case 'ArrowLeft':
                game.moveLeft();
                break;
            case 'ArrowRight':
                game.moveRight();
                break;
            case 'ArrowUp':
                game.moveUp();
                break;
            case 'ArrowDown':
                game.moveDown();
                break;
            default:
                return;
        }
        render(game.tiles, game.styleTable);
    });

    game.newGame();
    render(game.tiles, game.styleTable);
}

export { render };