class GameState {
    constructor() {
        this.players = []; // { id, name, secret, resources, ... }
        this.board = { hexes: [], numberTokens: {} };
        this.buildings = { roads: [], settlements: [], cities: [] };
        this.phase = 'LOBBY'; // SETUP1, SETUP2, MAIN, DISCARD_ROBBER, MOVE_ROBBER
        this.turnIndex = 0;
        this.robberHex = null;
        this.actionLog = [];
    }

    addPlayer(name) { /* ... */ }
    
    rollDice(playerId) {
        const d1 = Math.floor(Math.random() * 6) + 1;
        const d2 = Math.floor(Math.random() * 6) + 1;
        const total = d1 + d2;
        
        if (total === 7) {
            this.phase = 'DISCARD_ROBBER';
            this.checkDiscardRequired();
        } else {
            this.distributeResources(total);
        }
        return [d1, d2];
    }

    distributeResources(number) {
        // Find hexes with this number (excluding robberHex)
        // Give resources to adjacent buildings (1 for Settlement, 2 for City)
    }

    // Methods for build, trade, dev cards, etc.
}