// The Magical Dance Simulation System for the Forest of Algora
// --------------------------------------------------------------
// Console-based adventure for CopilotAdventures (JavaScript)
//
// Mystical Creatures: Lox and Faelis
// Each has a predefined 5-move dance sequence
// Magical effects are triggered by move combinations
//
// Author: GitHub Copilot
// --------------------------------------------------------------

const readline = require('readline');

// Define dance moves
const DANCE_MOVES = ['Twirl', 'Leap', 'Spin'];

// Define creatures and their dance sequences
const creatures = {
    Lox:    ['Twirl', 'Leap', 'Spin', 'Twirl', 'Leap'],
    Faelis: ['Spin', 'Twirl', 'Leap', 'Leap', 'Spin']
};

// Define magical effects for move combinations
const magicalEffects = {
    'Twirl+Twirl': '✨ Fireflies light up the forest! ✨',
    'Leap+Spin':   '💧 Gentle rain starts falling. 💧',
    'Spin+Leap':   '🌈 A rainbow appears in the sky! 🌈',
    'Leap+Leap':   '🍃 Leaves swirl in a magical breeze. 🍃',
    'Spin+Spin':   '🦋 Butterflies flutter everywhere! 🦋',
    'Twirl+Leap':  '🌿 Vines grow and bloom instantly. 🌿',
    'Leap+Twirl':  '🦉 An owl hoots a mystical tune. 🦉',
    'Twirl+Spin':  '🌟 Stars twinkle even in daylight. 🌟',
    'Spin+Twirl':  '🪶 Feathers rain softly from above. 🪶'
};

// Forest state tracker
let forestStates = [];

// Helper: Get magical effect for a move pair
function getMagicalEffect(move1, move2) {
    const key = `${move1}+${move2}`;
    return magicalEffects[key] || '🌫️ A mysterious mist rolls in... 🌫️';
}

// Helper: Print a beautiful console header
function printHeader() {
    console.clear();
    console.log('');
    console.log('🌲🌲🌲 The Magical Dance of Algora 🌲🌲🌲');
    console.log('----------------------------------------');
    console.log('Lox sequence:    ' + creatures.Lox.join('  '));
    console.log('Faelis sequence: ' + creatures.Faelis.join('  '));
    console.log('----------------------------------------\n');
}

// Main simulation function
function simulateDance() {
    printHeader();
    for (let i = 0; i < 5; i++) {
        const loxMove = creatures.Lox[i];
        const faelisMove = creatures.Faelis[i];
        let effect;
        try {
            if (!DANCE_MOVES.includes(loxMove) || !DANCE_MOVES.includes(faelisMove)) {
                throw new Error(`Invalid dance move at step ${i+1}`);
            }
            effect = getMagicalEffect(loxMove, faelisMove);
        } catch (err) {
            effect = `❗ Error: ${err.message}`;
        }
        forestStates.push({
            step: i+1,
            loxMove,
            faelisMove,
            effect
        });
        // Display state after each sequence
        console.log(`Step ${i+1}:`);
        console.log(`  Lox    : ${loxMove}`);
        console.log(`  Faelis : ${faelisMove}`);
        console.log(`  Effect : ${effect}\n`);
    }
    console.log('🌳 The magical dance is complete! 🌳\n');
    console.log('Final Forest States:');
    forestStates.forEach(state => {
        console.log(`Step ${state.step}: ${state.effect}`);
    });
    console.log('\nThank you for visiting the Forest of Algora!');
}

// Entry point
(function main() {
    try {
        simulateDance();
    } catch (err) {
        console.error('Unexpected error:', err.message);
    }
})();

// -------------------
// End of simulation
// -------------------
