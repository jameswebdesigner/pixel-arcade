
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

 // SCROLLING CAMERA
let cameraX = 0;
// LEVEL 15 - VERTICAL VOLCANIC ESCAPE
// LEVEL 16 - GLOB TERRITORY
let globs = [];
let globHoles = [];

const GLOB_SIZE = 80;
const GLOB_HEIGHT = 65;
const GLOB_SPEED = 2.5;
const GLOB_DETECTION_RANGE = 180;
let cameraY = 0;
let worldHeight = 450;

let risingLavaY = 0;
let lavaCountdownStart = null;

let LAVA_COUNTDOWN = 15000;
let level15Attempts = 0;
const LAVA_RISE_SPEED = 1.5;
let worldWidth = 800;

// Our player
const player = {
    x: 60,
    y: 300,
    width: 32,
    height: 32,
    speed: 4,
    velocityY: 0,
    jumping: false
};
// Which direction Captain Pixel is facing
let facingRight = true;
// Is the game paused?
let gamePaused = false;
// WORLD 2 ROCKET LANDING ANIMATION!
// CAPTAIN PIXEL EXITS THE ROCKET!
let captainExitingRocket = false;
let captainExitStart = 0;
// WORLD 3 - GEM CURRENCY
let gems = 0;
let gemTollPaid = false;
// WORLD 2 - FROZEN PORTAL!
let portalIceMelted = false;
let portalFireBlasting = false;
let portalFireStart = 0;

// FINAL FIRE ORB POWER-UP ANIMATION!
let firePowerMaxedStart = 0;
let firePowerMaxedShown = false;

let rocketLandingPlaying = false;
let rocketLandingStart = 0;
let worldEndingPlaying = false;
let worldEndingStart = 0;
// WORLD 1 VICTORY MUSIC!
const worldVictoryMusic = new Audio("audio/world1-victory.mp3");
worldVictoryMusic.volume = 0.6;
worldVictoryMusic.loop = false;

// COSMIC COSTUME SHOP
let shopOpen = false;
let goldenCostume = false;
let goldenPurchased = false;
let shopCoins = 0;

// BORP - LEVEL 6 BOSS
let borp = {
    x: 550,
    y: 310,
    width: 90,
    height: 100,
    health: 4,
defeated: false,
speed: 1,
deathStarted: 0,
dying: false,
lastHit: 0,
flashTimer: 0

};
// Cosmic Costume Shop mouse controls
canvas.addEventListener("click", (event) => {
    // Full Reset button in the Pause Menu
if (gamePaused && !shopOpen) {
   
    const rect = canvas.getBoundingClientRect();
    const mouseX = (event.clientX - rect.left) * canvas.width / rect.width;
    const mouseY = (event.clientY - rect.top) * canvas.height / rect.height;

    if (
        mouseX >= canvas.width / 2 - 90 &&
        mouseX <= canvas.width / 2 + 90 &&
        mouseY >= canvas.height / 2 + 115 &&
        mouseY <= canvas.height / 2 + 155
    ) {
       fullResetGame();
        return;
    }
}
    if (!gamePaused || !shopOpen) return;

    const rect = canvas.getBoundingClientRect();
    const mouseX = (event.clientX - rect.left) * canvas.width / rect.width;
    const mouseY = (event.clientY - rect.top) * canvas.height / rect.height;
    // Classic Astronaut EQUIP button
if (
    mouseX >= 125 &&
    mouseX <= 235 &&
    mouseY >= 265 &&
    mouseY <= 295
) {
    goldenCostume = false;
saveGameProgress();
return; 
}
    // Golden Astronaut button
    if (
       mouseX >= 365 &&
mouseX <= 475 &&
mouseY >= 265 &&
mouseY <= 295
    ) {
        if (goldenPurchased) {
    goldenCostume = !goldenCostume;
    saveGameProgress();
} else if (shopCoins >= 25) {
    shopCoins -= 25;
    goldenPurchased = true;
    
    goldenCostume = true;
    saveGameProgress();
}
    }
});
// DIMENSIONAL PORTAL OPENING ANIMATION
let portalOpeningStart = null;
let portalTraveling = false;
let portalTravelStart = null;

// OPENING STORY CUTSCENE
let cutscenePlaying = true;
let cutsceneStart = performance.now();

 // PRESS S TO SKIP THE OPENING CUTSCENE
 document.addEventListener("keydown", function(event) {
     if (event.code === "KeyS" && cutscenePlaying) {
        endCutscene();
     }
 });

    // SECRET DEVELOPER MODE
    let developerMode = false;
    let developerBackup = null;
    let secretInput = "";
    const secretCode = "GALAXY";

    document.addEventListener("keydown", function(event) {
        if (event.repeat) return;

        const key = event.key.toUpperCase();

        // Listen for the secret word PIXEL
        if (/^[A-Z]$/.test(key)) {
            secretInput = (secretInput + key).slice(-secretCode.length);

            if (secretInput === secretCode) {
                if (!developerMode) {

    // Save real progress before testing
    saveGameProgress();

    developerBackup = {
        progress: JSON.parse(JSON.stringify(gameProgress)),
        shopCoins: shopCoins,
        gems: gems,
        goldenPurchased: goldenPurchased,
        goldenCostume: goldenCostume,
        level: currentLevel
    };

    developerMode = true;
    shopCoins += 1000;

} else {

    // Exit testing without saving
    location.reload();
    return;
}
                secretInput = "";

                if (developerMode) {
    document.dispatchEvent(
        new KeyboardEvent("keydown", { key: "L" })
    );
}
            }
        }

        // Developer level shortcuts
        // SECRET DEVELOPER ENEMY SUMMONING!
if (developerMode && !event.repeat) {
    const summonKeys = {
        c: "Corp",
        z: "Zorp",
        b: "Borp",
        s: "Slip"
    };

    const enemyName = summonKeys[key.toLowerCase()];

    if (enemyName) {
        summonEnemy(enemyName);
    }
}
        // SECRET LEVEL SKIP!
        if (developerMode && key === "L") {
    const input = prompt("DEVELOPER MODE\nEnter level number (1-17):");

    if (input === null) return;

    const level = Number(input);

    if (!Number.isInteger(level) || level < 1 || level > 17) {
        alert("Invalid level number!");
        return;
    }

            if (level === 1) loadLevel1();
            if (level === 2) loadLevel2();
            if (level === 3) loadLevel3();
            if (level === 4) loadLevel4();
            if (level === 5) loadLevel5();
            if (level === 6) loadLevel6();
            if (level === 7) loadLevel7();
            if (level === 8) loadLevel8();
            if (level === 9) loadLevel9();
            if (level === 10) loadLevel10();
            if (level === 11) loadLevel11();
            if (level === 12) loadLevel12();
            if (level === 13) loadLevel13();
            if (level === 14) loadLevel14();
            if (level === 15) loadLevel15();
            if (level === 16) loadLevel16();
            if (level === 17) loadMoon();
            // Resume gameplay after skipping
            gamePaused = false;
            gameWon = false;

            // Clear old rocket sparks
            rocketParticles = [];

            console.log("Developer jumped to Level " + level);
        }

    });

// Captain Pixel's rocket particles
let rocketParticles = [];
// Gravity pulls the player downward
const gravity = 0.5;
const jumpPower = -11;

 // COINS TO COLLECT
let coins = [
    { x: 215, y: 290, collected: false },
    { x: 425, y: 210, collected: false },
    { x: 635, y: 140, collected: false },
    { x: 613, y: 360, collected: false }
];

let score = 0;

// Platforms to jump on
let platforms = [
    { x: 0, y: 410, width: 800, height: 40 },
    { x: 170, y: 330, width: 130, height: 20 },
    { x: 380, y: 250, width: 130, height: 20 },
    { x: 590, y: 180, width: 130, height: 20 }
];

 // DANGEROUS SPIKES!
let spikes = [
    { x: 110, y: 390, width: 30, height: 20 },
    { x: 320, y: 390, width: 30, height: 20 },
    { x: 520, y: 370, width: 60, height: 40 },
    { x: 660, y: 370, width: 60, height: 40 }
];

 // FINISH FLAG
const finishFlag = {
    x: 750,
    y: 340,
    width: 20,
    height: 70
};

let gameWon = false;
// Which level is the player on?
let currentLevel = 1;

 // OUR FIRST ENEMY!
const alien = {
    x: 550,
    y: 380,
    width: 30,
    height: 30,
    speed: 2
};

 // CORP - THE LEVEL 4 ENEMY

const corp = {
    x: 550,
    y: 378,
    width: 32,
    height: 32,
    speed: 1.8,
    defeated: false
};


// Remember which keys are pressed
const keys = {};
// MOBILE TOUCH CONTROLS - LEFT AND RIGHT!
function setupMoveButton(buttonId, keyCode) {
    const button = document.getElementById(buttonId);
    if (!button) return;

    button.addEventListener("pointerdown", (event) => {
        event.preventDefault();
        button.setPointerCapture(event.pointerId);
        keys[keyCode] = true;
    });

    function releaseButton(event) {
        event.preventDefault();
        keys[keyCode] = false;
    }

    button.addEventListener("pointerup", releaseButton);
    button.addEventListener("pointercancel", releaseButton);
    button.addEventListener("lostpointercapture", () => {
        keys[keyCode] = false;
    });
}

setupMoveButton("moveLeft", "ArrowLeft");
setupMoveButton("moveRight", "ArrowRight");
// MOBILE TOUCH CONTROLS - JUMP!
const jumpButton = document.getElementById("jumpButton");

if (jumpButton) {
    jumpButton.addEventListener("pointerdown", (event) => {
        event.preventDefault();
        keys["Space"] = true;
    });

    function stopJump(event) {
        event.preventDefault();
        keys["Space"] = false;
    }

    jumpButton.addEventListener("pointerup", stopJump);
    jumpButton.addEventListener("pointercancel", stopJump);
    jumpButton.addEventListener("pointerleave", stopJump);
}
// MOBILE TOUCH CONTROLS - FIRE!
const fireButton = document.getElementById("fireButton");

if (fireButton) {
    fireButton.addEventListener("pointerdown", (event) => {
        event.preventDefault();

        // Use the same F key as the keyboard!
        document.dispatchEvent(
            new KeyboardEvent("keydown", {
                code: "KeyF",
                key: "f",
                bubbles: true
            })
        );
    });
}
document.addEventListener("keydown", (event) => {
    if (["ArrowLeft", "ArrowRight", "Space"].includes(event.code)) {
        event.preventDefault();
    }

    if (event.code === "KeyP" && !event.repeat) {
        gamePaused = !gamePaused;
    }

    if (event.code === "KeyC" && !event.repeat && gamePaused) {
        shopOpen = !shopOpen;
    }

    keys[event.code] = true;
});

document.addEventListener("keyup", (event) => {
    keys[event.code] = false;
});

// Update the player's position
// WORLD 2 - SLIDING PENGUIN ENEMIES
let slips = [];

function spawnSlip(x, floorY) {
    slips.push({
        x: x,
        y: floorY - 24,
        width: 44,
        height: 24,
        speed: 3,
        direction: 1
    });
}
function drawSlips() {

    function drawSlip(slip) {
        // CREATURE RESEARCH DISCOVERY
const slipDiscoveryDistance = Math.hypot(
    player.x - slip.x,
    player.y - slip.y
);

if (slipDiscoveryDistance < 180 && !developerMode) {
    discoverCreature("slip");
}
        ctx.save();

        ctx.translate(
            slip.x + slip.width / 2 - cameraX,
            slip.y + slip.height / 2
        );

        ctx.scale(slip.direction, 1);
// Ice particles behind the penguin
for (let i = 0; i < 8; i++) {
    const drift = (performance.now() / 20 + i * 7) % 45;

    ctx.globalAlpha = 1 - drift / 45;
    ctx.fillStyle = "#b8f5ff";

    ctx.beginPath();
    ctx.arc(
        -22 - drift,
        10 - drift * 0.2 + Math.sin(i * 4) * 3,
        2.5,
        0,
        Math.PI * 2
    );
    ctx.fill();
}

ctx.globalAlpha = 1;
        // Black penguin body
        ctx.fillStyle = "#18202b";
        ctx.beginPath();
        ctx.ellipse(0, 0, 20, 11, 0, 0, Math.PI * 2);
        ctx.fill();

        // White belly
        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.ellipse(0, 5, 16, 6, 0, 0, Math.PI * 2);
        ctx.fill();

        // Head
        ctx.fillStyle = "#18202b";
        ctx.beginPath();
        ctx.arc(13, -6, 10, 0, Math.PI * 2);
        ctx.fill();

        // Eye
        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.arc(17, -8, 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "black";
        ctx.beginPath();
        ctx.arc(18, -8, 2, 0, Math.PI * 2);
        ctx.fill();

        // Orange beak
        ctx.fillStyle = "#ffaa00";
        ctx.beginPath();
        ctx.moveTo(21, -5);
        ctx.lineTo(28, -2);
        ctx.lineTo(21, 1);
        ctx.fill();

        // Flipper
        ctx.fillStyle = "#354252";
        ctx.beginPath();
        ctx.ellipse(-5, 0, 10, 4, -0.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }
    // Draw original penguins only in World 2
if (currentLevel >= 7) {
    for (const slip of slips) {
        drawSlip(slip);
    }
}

// Draw developer-summoned penguins
for (const enemy of summonedEnemies) {
    if (enemy.name.toLowerCase() === "slip") {
        drawSlip(enemy);

        if (!enemy.active) {
            const seconds = Math.max(1, Math.ceil(
                (3000 - (performance.now() - enemy.spawnTime)) / 1000
            ));

            ctx.fillStyle = "#FF3333";
            ctx.font = "bold 30px Arial";
            ctx.textAlign = "center";
            ctx.fillText(
                seconds,
                enemy.x + enemy.width / 2 - cameraX,
                enemy.y - 25
            );
            ctx.textAlign = "left";
        }
    }
}

}
function updateSlips() {
    if (currentLevel < 7 || portalTraveling) return;

    for (const slip of slips) {
        const nextX = slip.x + slip.speed * slip.direction;

        const frontX = slip.direction === 1
            ? nextX + slip.width
            : nextX;

        const floorAhead = platforms.some(platform =>
            frontX >= platform.x &&
            frontX <= platform.x + platform.width &&
            Math.abs(platform.y - (slip.y + slip.height)) < 5
        );

        if (!floorAhead) {
            slip.direction *= -1;
        } else {
            slip.x = nextX;
        }

        // Damage Captain Pixel!
        if (
            player.x < slip.x + slip.width &&
            player.x + player.width > slip.x &&
            player.y < slip.y + slip.height &&
            player.y + player.height > slip.y
        ) {
            resetPlayer();
            return;
        }
    }
}
// DEVELOPER ENEMY SUMMONING SYSTEM
let summonedEnemies = [];

function summonEnemy(name) {
    summonedEnemies.push({
        name: name,
        x: player.x,
        y: player.y,
        width: name.toLowerCase() === "zorp" ? alien.width :
       name.toLowerCase() === "corp" ? corp.width :
       name.toLowerCase() === "borp" ? borp.width :
       name.toLowerCase() === "slip" ? 44 : 35,

height: name.toLowerCase() === "zorp" ? alien.height :
        name.toLowerCase() === "corp" ? corp.height :
        name.toLowerCase() === "borp" ? borp.height :
        name.toLowerCase() === "slip" ? 24 : 35,

speed: name.toLowerCase() === "zorp" ? alien.speed :
       name.toLowerCase() === "corp" ? corp.speed :
       name.toLowerCase() === "borp" ? (borp.speed ?? 3) : 3,

direction: 1,

// END OF HWS
health: 4,
flashTimer: 0,
dying: false,

        spawnTime: performance.now(),
        active: false,
        velocityY: 0
    });
}
function update() {
    // GALACTIC EXPLORER - PLANET TRACKING
if (!developerMode) {
    if (currentLevel >= 1 && currentLevel <= 6) {
        visitPlanet("scrapYard");
    } else if (currentLevel >= 7 && currentLevel <= 12) {
        visitPlanet("icePlanet");
    } else if (currentLevel >= 13 && currentLevel <= 14) {
        visitPlanet("lavaPlanet");
    } else if (currentLevel === 17) {
        visitPlanet("moon");
    }
}
    // Automatically save newly unlocked levels
    if (!developerMode && currentLevel !== 17) {
        if (currentLevel > gameProgress.highestLevel) {
            let world = 1;

            if (currentLevel >= 13) {
                world = 3;
            } else if (currentLevel >= 7) {
                world = 2;
            }

            unlockLevel(currentLevel, world);
        }
    }
// SAVE CURRENT LEVEL AUTOMATICALLY
if (!developerMode &&
    gameProgress.savedLevel !== currentLevel) {

    saveGameProgress();
}
    if (gameWon) return;

    if (currentLevel >= 13 && currentLevel <= 14) {
        updateLavaPools();
        updateMagmaSlugs();
    }

if (currentLevel === 13) {
    if (!gameProgress.tabletUnlocked &&
    player.x + player.width > buriedTablet.x + 45) {

    player.x =
        buriedTablet.x + 45 - player.width;
}
}
    if (arenaInvincibility > 0) {
    arenaInvincibility--;
}
    // LEVEL 12 AVALANCHE SEQUENCE
if (currentLevel === 12) {
    updateAvalanche();
updateSpaceRay();
updateArenaEnemies();
updateIceGiant();
if (arenaRestartPending) {
    arenaRestartPending = false;
    restartArenaCheckpoint();
    return;
}
    if (avalancheStage === "avalanche") {
        return;
    }
}
// UPDATE ICE WOLVES
if ((currentLevel === 10 ||
    (currentLevel === 12 && avalancheStage === "ravine")) &&
    !portalTraveling &&
    !portalFireBlasting) {
    updateIceWolves();
}
    // LEVEL 9 - FALLING ICICLE ATTACKS
if ((currentLevel === 9 || currentLevel === 11) &&
    !portalTraveling && !portalFireBlasting){
    updateIcicles();
}

    // UPDATE SUMMONED ENEMIES
for (const enemy of summonedEnemies) {

    // Wait 3 seconds before attacking
    if (performance.now() - enemy.spawnTime < 3000) {
        continue;
    }

    enemy.active = true;
    // Reduce the red flash timer
if (enemy.flashTimer > 0) {
    enemy.flashTimer--;
}
    // Enemy gravity
const oldBottom = enemy.y + enemy.height;

enemy.velocityY += 0.5;
enemy.y += enemy.velocityY;

// Land on platforms
for (const platform of platforms) {
    if (
        enemy.x + enemy.width > platform.x &&
        enemy.x < platform.x + platform.width &&
        oldBottom <= platform.y &&
        enemy.y + enemy.height >= platform.y &&
        enemy.velocityY >= 0
    ) {
        enemy.y = platform.y - enemy.height;
        enemy.velocityY = 0;
    }
}

    // Chase Captain Pixel
    if (enemy.x < player.x) {
    enemy.x += enemy.speed;
    enemy.direction = 1;
}
else if (enemy.x > player.x) {
    enemy.x -= enemy.speed;
    enemy.direction = -1;
}
    // STOMP SUMMONED BORP
if (
    enemy.name.toLowerCase() === "borp" &&
    enemy.active &&
    player.velocityY > 0 &&
    player.x + player.width > enemy.x &&
    player.x < enemy.x + enemy.width &&
    player.y + player.height >= enemy.y &&
    player.y + player.height <= enemy.y + 20
) {
    enemy.health--;
    enemy.flashTimer = 15;
    player.y = enemy.y - player.height;
    player.velocityY = -12;

    if (enemy.health <= 0) {
        summonedEnemies.splice(
            summonedEnemies.indexOf(enemy), 1
        );
    }

    continue;
}
    // STOMP SUMMONED CORP
if (
    enemy.name.toLowerCase() === "corp" &&
    enemy.active &&
    player.velocityY > 0 &&
    player.x + player.width > enemy.x &&
    player.x < enemy.x + enemy.width &&
    player.y + player.height >= enemy.y &&
    player.y + player.height <= enemy.y + 15
) {
    summonedEnemies.splice(
        summonedEnemies.indexOf(enemy), 1
    );

    // Bounce Captain Pixel upward
    player.velocityY = -8;
    break;
}
    // Summoned enemy damage
if (
    enemy.active &&
    player.x < enemy.x + enemy.width &&
    player.x + player.width > enemy.x &&
    player.y < enemy.y + enemy.height &&
    player.y + player.height > enemy.y
) {
    summonedEnemies = [];
    resetPlayer();
    break;
}
}
    updateSlips();
    updateGlobs();
    const previousX = player.x;
    if (keys["ArrowRight"] && !portalTraveling) {
        player.x += player.speed;
        facingRight = true;
    }

    if (keys["ArrowLeft"] && !portalTraveling) {
        player.x -= player.speed;
        facingRight = false;
    }
// SOLID PORTAL ICE COLLISION
if (currentLevel >= 7 && currentLevel < 13 && !portalIceMelted) {

    const iceLeft = finishFlag.x - 45;
    const iceRight = finishFlag.x + 55;
    const iceTop = finishFlag.y - 40;
    const iceBottom = finishFlag.y + 80;

    if (
        player.x + player.width > iceLeft &&
        player.x < iceRight &&
        player.y + player.height > iceTop &&
        player.y < iceBottom
    ) {
        player.x = previousX;
    }
}
    if (keys["Space"] && !player.jumping && !portalTraveling) {
       player.velocityY = (currentLevel === 17 && !insideResearchCenter)
    ? jumpPower * 0.5
    : jumpPower;
        player.jumping = true;
    }

    const previousBottom = player.y + player.height;

   player.velocityY += (currentLevel === 17 && !insideResearchCenter)
    ? gravity / 6
    : gravity;
    player.y += player.velocityY;
// VERTICAL ICE COLLISION
if (currentLevel >= 7 && currentLevel < 13 && !portalIceMelted) {

    const iceLeft = finishFlag.x - 45;
    const iceRight = finishFlag.x + 55;
    const iceTop = finishFlag.y - 40;
    const iceBottom = finishFlag.y + 80;

    if (
        player.x + player.width > iceLeft &&
        player.x < iceRight
    ) {

        // Land on top of the ice
        if (
            previousBottom <= iceTop &&
            player.y + player.height >= iceTop &&
            player.velocityY >= 0
        ) {
            player.y = iceTop - player.height;
            player.velocityY = 0;
            player.jumping = false;
        }

        // Hit the ice from underneath
        else if (
            previousBottom - player.height >= iceBottom &&
            player.y <= iceBottom &&
            player.velocityY < 0
        ) {
            player.y = iceBottom;
            player.velocityY = 0;
        }
    }
}
// MAGMA SLUG RIDING COLLISION
if (currentLevel === 14) {
    for (const slug of magmaSlugs) {
        if (!slug.alive) continue;

        const size = slug.shotsLeft / 5;
        const slugTop = slug.y - 35 * size;
        const slugLeft = slug.x - 30 * size;
        const slugRight = slug.x + 30 * size;

        if (
            player.x + player.width > slugLeft &&
            player.x < slugRight &&
            previousBottom <= slugTop + 2 &&
            player.y + player.height >= slugTop &&
            player.velocityY >= 0
        ) {
            player.y = slugTop - player.height;
            player.velocityY = 0;
            player.jumping = false;

            // Carry Captain Pixel along!
            player.x += slug.speed * slug.direction;
            unlockAchievement("magmaExpressAchievement");
        }
    }
}
    // Check if player lands on a platform
    for (const platform of platforms) {
        const playerBottom = player.y + player.height;

        if (
            player.x + player.width > platform.x &&
            player.x < platform.x + platform.width &&
            previousBottom <= platform.y &&
            playerBottom >= platform.y &&
            player.velocityY >= 0
        ) {
            player.y = platform.y - player.height;
            player.velocityY = 0;
            player.jumping = false;
        }
        
// Check if the player touches a coin
for (const coin of coins) {
if (coin.collected || coin.hidden) continue;

    const closestX = Math.max(
        player.x,
        Math.min(coin.x, player.x + player.width)
    );

    const closestY = Math.max(
        player.y,
        Math.min(coin.y, player.y + player.height)
    );

    const distanceX = coin.x - closestX;
    const distanceY = coin.y - closestY;

    if (distanceX ** 2 + distanceY ** 2 < 15 ** 2) {
        coin.collected = true;

if (currentLevel >= 13) {
    gems += 1;
    if (!developerMode) {
    saveGameProgress();
}
} else {
    score += 1;
    shopCoins += 1;
    if (!developerMode) {
    saveGameProgress();
}
}
    }
}

    }

    // Keep player inside the screen horizontally
    
 // Keep the player inside the WORLD, not just the screen
player.x = Math.max(
    0,
    Math.min(worldWidth - player.width, player.x)
);

// Make the camera follow on scrolling levels
if (currentLevel === 15) {
    cameraX = 0;

    const elapsed = performance.now() - lavaCountdownStart;

    const progress = Math.max(
        0,
        Math.min(1, (elapsed - LAVA_COUNTDOWN) / 22000)
    );

    cameraY = (worldHeight - canvas.height) *
        (1 - Math.pow(progress, 1.5));
        // Lava follows the bottom of the scrolling screen
// LAVA SURGE!
const surge = Math.max(
    0,
    Math.min(1, (elapsed - LAVA_COUNTDOWN) / 600)
);

risingLavaY = cameraY + canvas.height
    - 30
    - surge * 70;
// Prevent Captain Pixel from climbing offscreen
if (player.y < cameraY + 10) {
    player.y = cameraY + 10;
    player.velocityY = Math.max(0, player.velocityY);
}

// Restart if Captain Pixel touches lava
if (elapsed >= LAVA_COUNTDOWN &&
    player.y + player.height >= risingLavaY) {

    loadLevel15();
    return;
}
} else if (currentLevel === 5 || currentLevel >= 7) {
    cameraX = Math.max(
        0,
        Math.min(
            worldWidth - canvas.width,
            player.x - canvas.width / 2
        )
    );
} else {
    cameraX = 0;
}


    // Restart if player falls off the screen
    if (currentLevel === 15 && player.y > worldHeight) {
    loadLevel15();
    return;
}

if (currentLevel !== 15 && player.y > canvas.height) {
        player.x = 60;
        player.y = 300;
        player.velocityY = 0;
        player.jumping = true;
    }
    
// CHECK IF PLAYER TOUCHES A SPIKE
for (const spike of spikes) {

    const spikeHitbox = {
        x: spike.x + 7,
        y: spike.y + 7,
        width: spike.width - 14,
        height: spike.height - 7
    };

    if (
        player.x < spikeHitbox.x + spikeHitbox.width &&
        player.x + player.width > spikeHitbox.x &&
        player.y < spikeHitbox.y + spikeHitbox.height &&
        player.y + player.height > spikeHitbox.y
    ) {
        resetPlayer();
        break;
    }
}

 // CORP COLLISION
if (currentLevel === 4 &&
    !corp.defeated &&
    !gameProgress.capturedCreatures.includes("corp")) {

    // CORP CHASES THE PLAYER!
    if (corp.x < player.x) {
        corp.x += corp.speed;
    } else if (corp.x > player.x) {
        corp.x -= corp.speed;
    }

    const touchingCorp =
        player.x < corp.x + corp.width &&
        player.x + player.width > corp.x &&
        player.y < corp.y + corp.height &&
        player.y + player.height > corp.y;

    if (touchingCorp) {

        // Did the player land on CORP's head?
        const landedOnHead =
            player.velocityY >= 0 &&
            previousBottom <= corp.y + 12;

        if (landedOnHead) {

            // CORP is defeated!
            corp.defeated = true;

            // Bounce the player upward
            player.velocityY = -14;
            player.jumping = true;

            
    // Drop the secret coin where Corp was defeated!
    coins[0].x = corp.x + corp.width / 2 - 10;
    coins[0].y = corp.y - 25;

    // Reveal the coin
    coins[0].hidden = false;


        } else {

            // Touching CORP from the side is dangerous!
            resetPlayer();
        }
    }
}

 // Check if EVERY coin has been collected
const allCoinsCollected = coins.every(
    coin => coin.collected
);

// CHECK IF PLAYER REACHES THE FINISH FLAG

if (
    (currentLevel >= 13 ? gemTollPaid : allCoinsCollected) &&
    player.x < finishFlag.x + finishFlag.width &&
    player.x + player.width > finishFlag.x &&
    player.y < finishFlag.y + finishFlag.height &&
    player.y + player.height > finishFlag.y
) {
 
    // Start Captain Pixel's portal journey!
if (!portalTraveling) {
    portalTraveling = true;
    portalTravelStart = performance.now();
    if (currentLevel < 13) {
    score += 10;
    shopCoins += 10;
    if (!developerMode) {
    saveGameProgress();
}
}
}

    

// Wait 1.2 seconds before changing levels
if (performance.now() - portalTravelStart >= 1200) {
if (currentLevel === 1) {
    loadLevel2();
} else if (currentLevel === 2) {
    loadLevel3();
} else if (currentLevel === 3) {
    loadLevel4();
} else if (currentLevel === 4) {
    loadLevel5();
} else if (currentLevel === 5) {
    loadLevel6();
} else if (currentLevel === 6) {
    // WORLD 1 COMPLETE - SCRAP YARD!
    if (!developerMode) {
    completeWorld(1);
    unlockLevel(7, 2);
}

    worldEndingPlaying = true;
    worldEndingStart = performance.now();
    // STOP SCRAP YARD MUSIC FOR THE VICTORY!
document.getElementById("backgroundMusic").pause();
    // PLAY WORLD 1 VICTORY MUSIC!
worldVictoryMusic.currentTime = 0;
worldVictoryMusic.play().catch(error => {
    console.log("Victory music could not play:", error);
});
    gameWon = true;
}
else if (currentLevel === 7) {
    loadLevel8();
}
else if (currentLevel === 8) {
    loadLevel9();
}
else if (currentLevel === 9) {
    loadLevel10();
}
else if (currentLevel === 10) {
    loadLevel11();
}
else if (currentLevel === 11) {
    loadLevel12();
}
else if (currentLevel === 13) {
    loadLevel14();
}
else if (currentLevel === 14) {
    loadLevel15();
}
else if (currentLevel === 15) {
    loadLevel16();
}
else if (currentLevel === 16) {
    if (!developerMode) {
        completeWorld(3);
    }

    loadMoon();
}

} // End portal travel timer
    } // End portal travel timer

 // End portal collision check


// BORP - LEVEL 6 BOSS CHASE
if (currentLevel === 6 && !borp.defeated) {
    if (borp.x > player.x + player.width) {
        borp.x -= borp.speed;
    } else if (borp.x + borp.width < player.x) {
        borp.x += borp.speed;
    }
}
// BORP - HEAD STOMP DETECTION
if (currentLevel === 6 && !borp.defeated) {
    if (borp.flashTimer > 0) {
    borp.flashTimer--;
}
    const playerBottom = player.y + player.height;

    const touchingBorp =
        player.x + player.width > borp.x &&
        player.x < borp.x + borp.width &&
        playerBottom >= borp.y &&
        playerBottom <= borp.y + 20;

    if (
        touchingBorp &&
        player.velocityY > 0 &&
        performance.now() - borp.lastHit > 1000
    ) {
        borp.health -= 1;
        borp.flashTimer = 15;
        borp.lastHit = performance.now();

        // Bounce Captain Pixel upward!
        player.velocityY = -12;

      if (borp.health <= 0 && !borp.dying) {
    // START BORP'S DEATH ANIMATION!
    borp.dying = true;
    borp.deathStarted = performance.now();
}
}
    }
// FINISH BORP'S DEATH ANIMATION
if (currentLevel === 6 && borp.dying &&
    performance.now() - borp.deathStarted >= 1500) {

    borp.defeated = true;
    borp.dying = false;
    coins[0].hidden = false;
}
// BORP DAMAGES CAPTAIN PIXEL!
if (currentLevel === 6 && !borp.defeated && !borp.dying) {
    const touchingBody =
        player.x + player.width > borp.x &&
        player.x < borp.x + borp.width &&
        player.y + player.height > borp.y + 20 &&
        player.y < borp.y + borp.height;

    if (touchingBody) {
        resetPlayer();
    }
}
 // ALIEN CHASE BEHAVIOR
if (currentLevel === 3 &&
    !gameWon &&
    !portalTraveling &&
    !gameProgress.capturedCreatures.includes("zorp")) {

    // Move toward the player
    if (alien.x < player.x) {
        alien.x += alien.speed;
    } else if (alien.x > player.x) {
        alien.x -= alien.speed;
    }

    // Check if the alien catches the player
    if (
        player.x < alien.x + alien.width &&
        player.x + player.width > alien.x &&
        player.y < alien.y + alien.height &&
        player.y + player.height > alien.y
    ) {
        resetPlayer();

        // Reset alien so the player has time to escape
        alien.x = 550;
    }
}

}

// Draw everything

function updateRocketParticles() {

    // Create sparks while Captain Pixel is jumping
    if (player.jumping) {
        for (let i = 0; i < 2; i++) {
            rocketParticles.push({
                x: player.x + 10 + Math.random() * 12,
                y: player.y + player.height,
                vx: (Math.random() - 0.5) * 2,
                vy: 1 + Math.random() * 2,
                life: 25,
                size: 0.5 + Math.random() * 1
            });
        }
    }

    // Move and fade existing sparks
    for (let i = rocketParticles.length - 1; i >= 0; i--) {
        const p = rocketParticles[i];

        p.x += p.vx;
        p.y += p.vy;
        p.life--;

        if (p.life <= 0) {
            rocketParticles.splice(i, 1);
        }
    }
}

function draw() {
    if (currentLevel === 15) {
    drawLevel15();

    ctx.save();
    ctx.translate(0, -cameraY);

    drawCaptainPixel();

    ctx.restore();
    return;
}
if (currentLevel === DEV_DUCK_MOON_LEVEL &&
    insideDevDuckLab) {
    drawDevDuckLab();

    ctx.save();
    ctx.translate(-cameraX, 0);
    drawCaptainPixel();
    ctx.restore();

    return;
}
    // SPACE ADVENTURE - STAR BACKGROUND
    ctx.fillStyle = "#071329";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw distant stars
    for (let i = 0; i < 65; i++) {
        const starX = (i * 137 + 29) % canvas.width;
        const starY = (i * 79 + 17) % canvas.height;

        ctx.fillStyle = i % 4 === 0
            ? "#42d6ff"
            : "#ffffff";

        const starSize = i % 5 === 0 ? 3 : 2;

        ctx.fillRect(starX, starY, starSize, starSize);
    }

    // DIMENSIONAL RIPS IN THE GAME BACKGROUND
    const spaceRips = [
        { x: 110, y: 130, size: 28 },
        { x: 350, y: 190, size: 22 },
        { x: 690, y: 105, size: 35 },
        { x: 220, y: 315, size: 25 },
        { x: 560, y: 330, size: 30 }
    ];

    for (let i = 0; i < spaceRips.length; i++) {
        const rip = spaceRips[i];

        // Make the cracks slowly flicker
        const flicker =
            0.7 + Math.sin(Date.now() / 400 + i * 2) * 0.3;

        ctx.save();
        ctx.globalAlpha = flicker;
        ctx.strokeStyle = "#b56aff";
        ctx.lineWidth = 2;
        ctx.shadowColor = "#a66bff";
        ctx.shadowBlur = 15;

        // Draw a jagged crack
        ctx.beginPath();
        ctx.moveTo(rip.x, rip.y);
        ctx.lineTo(rip.x + 6, rip.y + rip.size * 0.3);
        ctx.lineTo(rip.x - 4, rip.y + rip.size * 0.6);
        ctx.lineTo(rip.x + 8, rip.y + rip.size * 0.8);
        ctx.lineTo(rip.x + 2, rip.y + rip.size);
        ctx.stroke();

        // Bright glowing center
        ctx.strokeStyle = "#e8c7ff";
        ctx.lineWidth = 1;
        ctx.shadowBlur = 0;
        ctx.stroke();

        ctx.restore();
    }

    // GIANT ALIEN PLANET
    // Moves slowly when the camera scrolls
    const planetX = 620 - cameraX * 0.2;
    const planetY = 115;
    const planetRadius = 65;

    // Purple glow around the planet
    const glow = ctx.createRadialGradient(
        planetX, planetY, 35,
        planetX, planetY, 105
    );

    glow.addColorStop(
    0,
    currentLevel >= 7
        ? "rgba(255, 100, 0, 0.85)"
        : "rgba(155, 92, 255, 0.5)"
);
    glow.addColorStop(1, "rgba(155, 92, 255, 0)");

    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(planetX, planetY, 105, 0, Math.PI * 2);
    ctx.fill();

    // Planet surface
    // VOLCANIC PLANET ILLUMINATED BY LAVA!
ctx.fillStyle = currentLevel >= 7
    ? "#69302B"
    : "#8454d6";
    ctx.beginPath();
    ctx.arc(planetX, planetY, planetRadius, 0, Math.PI * 2);
    ctx.fill();
// WORLD 2 - GLOWING VOLCANIC LAVA!
if (currentLevel >= 7) {
    ctx.save();

    // Keep the lava inside the planet!
    ctx.beginPath();
    ctx.arc(planetX, planetY, planetRadius, 0, Math.PI * 2);
    ctx.clip();

    // Glowing lava river
    ctx.strokeStyle = "#FF5500";
    ctx.lineWidth = 8;
    ctx.shadowColor = "#FF3300";
    ctx.shadowBlur = 15;

    ctx.beginPath();
    ctx.moveTo(planetX - 50, planetY - 45);
    ctx.lineTo(planetX - 25, planetY - 20);
    ctx.lineTo(planetX - 35, planetY + 10);
    ctx.lineTo(planetX + 5, planetY + 25);
    ctx.lineTo(planetX + 30, planetY + 55);
    ctx.stroke();

    ctx.restore();
}
    // Planet highlight
    ctx.fillStyle = currentLevel >= 7
    ? "rgba(255, 170, 50, 0.55)"
    : "rgba(210, 175, 255, 0.3)";   
    ctx.beginPath();
    ctx.arc(planetX - 18, planetY - 20, 25, 0, Math.PI * 2);
    ctx.fill();

    // Small planet craters
    ctx.fillStyle = "rgba(55, 30, 110, 0.35)";

    ctx.beginPath();
    ctx.arc(planetX + 25, planetY + 15, 12, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(planetX - 20, planetY + 30, 8, 0, Math.PI * 2);
    ctx.fill();
    // WORLD 3 - VOLCANIC WASTELAND
if (currentLevel >= 13 && currentLevel <= 16) {
    // Fiery atmosphere
    const lavaSky = ctx.createLinearGradient(
        0, 0, 0, canvas.height
    );

    lavaSky.addColorStop(0, "#180b19");
    lavaSky.addColorStop(0.5, "#70251b");
    lavaSky.addColorStop(1, "#e86b20");

    ctx.fillStyle = lavaSky;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Distant volcanoes
    for (let i = 0; i < 20; i++) {
        const x = i * 380 - cameraX * 0.15;
        const peak = 100 + (i % 3) * 55;

        ctx.fillStyle = "#391c24";

        ctx.beginPath();
        ctx.moveTo(x - 200, 410);
        ctx.lineTo(x - 30, peak);
        ctx.lineTo(x + 30, peak);
        ctx.lineTo(x + 220, 410);
        ctx.closePath();
        ctx.fill();

        // Glowing lava flowing down volcanoes
        ctx.strokeStyle = "#ff581c";
        ctx.lineWidth = 7;

        ctx.beginPath();
        ctx.moveTo(x, peak);
        ctx.lineTo(x + 20, peak + 60);
        ctx.lineTo(x + 10, peak + 110);
        ctx.lineTo(x + 65, peak + 190);
        ctx.stroke();
    }

    // Foreground mountains
    ctx.fillStyle = "#281820";

    for (let i = 0; i < 25; i++) {
        const x = i * 260 - cameraX * 0.35;

        ctx.beginPath();
        ctx.moveTo(x - 150, 410);
        ctx.lineTo(x, 230 + (i % 3) * 30);
        ctx.lineTo(x + 160, 410);
        ctx.closePath();
        ctx.fill();
    }

    // Floating hot embers
    for (let i = 0; i < 65; i++) {
        const x = (
            i * 137 + performance.now() * 0.025
        ) % canvas.width;

        const y = canvas.height - (
            i * 79 + performance.now() * 0.045
        ) % canvas.height;

        ctx.fillStyle = i % 2 === 0 ?
            "#ff9933" : "#ffdd66";

        ctx.fillRect(x, y, 3, 3);
    }
}
// WORLD 2 - DISTANT FROZEN MOUNTAINS!
else if (currentLevel === 12 && avalancheStage === "arena") {
    ctx.save();

    // Underground arena background
    const arena = ctx.createLinearGradient(0, 0, 0, 450);

    arena.addColorStop(0, "#050e1c");
    arena.addColorStop(0.5, "#173a55");
    arena.addColorStop(1, "#386980");

    ctx.fillStyle = arena;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Giant frozen pillars
    for (let x = 60; x < canvas.width; x += 160) {
        ctx.fillStyle = "#254c65";
        ctx.fillRect(x, 0, 65, 410);

        ctx.fillStyle = "#497e99";
        ctx.fillRect(x, 0, 12, 410);
    }

    // Jagged ice ceiling
    for (let x = 0; x < canvas.width; x += 45) {
        ctx.fillStyle = "#80bed8";

        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + 22, 40 + Math.abs(Math.sin(x)) * 65);
        ctx.lineTo(x + 45, 0);
        ctx.closePath();
        ctx.fill();
    }

    // Frozen arena walls
    ctx.fillStyle = "#639db9";
    ctx.fillRect(0, 0, 20, 410);
    ctx.fillRect(canvas.width - 20, 0, 20, 410);

    ctx.fillStyle = "#b4eaff";
    ctx.fillRect(15, 0, 5, 410);
    ctx.fillRect(canvas.width - 20, 0, 5, 410);

    ctx.restore();

} else if (currentLevel === 12) {
    ctx.save();

    // Frozen sky
    const sky = ctx.createLinearGradient(0, 0, 0, 450);
    sky.addColorStop(0, "#456c89");
    sky.addColorStop(1, "#b9e0f2");

    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Massive frozen ravine walls
    for (let layer = 0; layer < 3; layer++) {
        const shift = cameraX * (0.2 + layer * 0.25);

        ctx.fillStyle = [
            "#94b9d0",
            "#537d99",
            "#294b65"
        ][layer];

        ctx.beginPath();
        ctx.moveTo(0, 450);

        for (let x = 0; x <= canvas.width + 50; x += 50) {
            const y = 50 + layer * 60 +
                Math.sin((x + shift) / 65) * 65;

            ctx.lineTo(x, y);
        }

        ctx.lineTo(canvas.width + 50, 450);
        ctx.closePath();
        ctx.fill();
    }

    // Cracks in the ice walls
    ctx.strokeStyle = "#17394f";
    ctx.lineWidth = 3;

    for (let i = 0; i < 25; i++) {
        const x = i * 150 - cameraX * 0.7;

        ctx.beginPath();
        ctx.moveTo(x, 150);
        ctx.lineTo(x + 25, 210);
        ctx.lineTo(x - 10, 270);
        ctx.lineTo(x + 15, 390);
        ctx.stroke();
    }

    // Blowing snow
    ctx.fillStyle = "rgba(255,255,255,0.8)";

    for (let i = 0; i < 90; i++) {
        const x = (i * 137 + performance.now() * 0.12)
            % canvas.width;
        const y = (i * 79 + performance.now() * 0.05)
            % canvas.height;

        ctx.fillRect(x, y, 4, 2);
    }

    ctx.restore();

} else if (currentLevel === 11) {
    ctx.save();

    // Deep underground cave
    const cave = ctx.createLinearGradient(
        0, 0, 0, canvas.height
    );

    cave.addColorStop(0, "#08121e");
    cave.addColorStop(0.5, "#294657");
    cave.addColorStop(1, "#101e2b");

    ctx.fillStyle = cave;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Jagged cave walls
    for (let layer = 0; layer < 3; layer++) {
        const shift = cameraX * (0.2 + layer * 0.2);

        ctx.fillStyle = [
            "#243b4b",
            "#192c3b",
            "#10202d"
        ][layer];

        ctx.beginPath();
        ctx.moveTo(0, 0);

        for (let x = 0; x <= canvas.width + 40; x += 40) {
            const y = 65 + layer * 25 +
                Math.sin((x + shift) / 55) * 35;

            ctx.lineTo(x, y);
        }

        ctx.lineTo(canvas.width, 0);
        ctx.closePath();
        ctx.fill();
    }

    // Hanging ice formations
    for (let i = 0; i < 45; i++) {
        const x = i * 125 - cameraX * 0.8;
        const length = 40 + Math.abs(Math.sin(i * 8)) * 90;

        ctx.fillStyle = "#497f99";
        ctx.beginPath();
        ctx.moveTo(x - 20, 80);
        ctx.lineTo(x + 20, 80);
        ctx.lineTo(x, 80 + length);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#8fc9df";
        ctx.beginPath();
        ctx.moveTo(x - 15, 80);
        ctx.lineTo(x - 4, 80);
        ctx.lineTo(x, 80 + length);
        ctx.fill();
    }

    // Glowing ice crystals
    for (let i = 0; i < 35; i++) {
        const x = i * 170 - cameraX * 0.6;
        const y = 390;

        ctx.fillStyle = "#397b96";

        ctx.beginPath();
        ctx.moveTo(x - 20, y);
        ctx.lineTo(x - 12, y - 65);
        ctx.lineTo(x + 5, y - 85);
        ctx.lineTo(x + 20, y - 45);
        ctx.lineTo(x + 15, y);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#75cbe5";
        ctx.beginPath();
        ctx.moveTo(x - 12, y - 65);
        ctx.lineTo(x + 5, y - 85);
        ctx.lineTo(x + 5, y);
        ctx.lineTo(x - 20, y);
        ctx.fill();
    }

    ctx.restore();

} else if (currentLevel === 10) {
    ctx.save();

    // Dark winter sky
    const sky = ctx.createLinearGradient(0, 0, 0, canvas.height);
    sky.addColorStop(0, "#030b18");
    sky.addColorStop(1, "#29485c");

    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Three layers of snowy pine trees
    for (let layer = 0; layer < 3; layer++) {
        const shift = cameraX * (0.2 + layer * 0.2);
        const spacing = 110;

        for (let i = -2; i < canvas.width / spacing + 2; i++) {
            const x = i * spacing - shift % spacing;
            const seed = i + Math.floor(shift / spacing);
            const height = 180 + layer * 65 +
                Math.abs(Math.sin(seed * 7)) * 80;

            const bottom = 420;
            const top = bottom - height;

            // Tree trunk
            ctx.fillStyle = "#18232e";
            ctx.fillRect(x - 8, top, 16, height);

            // Pine branches
            for (let b = 0; b < 4; b++) {
                const y = top + b * height / 5;
                const width = 25 + b * 15;

                ctx.fillStyle = [
                    "#29495b",
                    "#183544",
                    "#091f2b"
                ][layer];

                ctx.beginPath();
                ctx.moveTo(x, y);
                ctx.lineTo(x - width, y + height / 3);
                ctx.lineTo(x + width, y + height / 3);
                ctx.closePath();
                ctx.fill();

                // Snow resting on branches
                ctx.fillStyle = [
                    "#66889c",
                    "#8aafc4",
                    "#c2dce8"
                ][layer];

                ctx.beginPath();
                ctx.moveTo(x, y);
                ctx.lineTo(x - width * 0.65, y + height / 4);
                ctx.lineTo(x, y + height / 6);
                ctx.lineTo(x + width * 0.65, y + height / 4);
                ctx.closePath();
                ctx.fill();
            }
        }
    }

    // Mysterious glowing eyes
    for (let i = 0; i < 15; i++) {
        const x = i * 310 + 180 - cameraX * 0.8;
        const y = 345 + Math.sin(i * 8) * 25;

        if (Math.sin(performance.now() / 900 + i) > -0.7) {
            ctx.shadowColor = "#00eeff";
            ctx.shadowBlur = 12;
            ctx.fillStyle = "#66ffff";

            ctx.fillRect(x - 8, y, 6, 4);
            ctx.fillRect(x + 8, y, 6, 4);
        }
    }

    ctx.shadowBlur = 0;

    // Falling snow
    for (let i = 0; i < 65; i++) {
        const x = (i * 137 + performance.now() * 0.015)
            % canvas.width;
        const y = (i * 79 + performance.now() * 0.04)
            % canvas.height;

        ctx.fillStyle = "rgba(230, 250, 255, 0.7)";
        ctx.fillRect(x, y, 2, 2);
    }

    ctx.restore();

} else if (currentLevel === 9) {
    ctx.save();

    // Deep frozen canyon
    const iceSky = ctx.createLinearGradient(0, 0, 0, canvas.height);
    iceSky.addColorStop(0, "#071b35");
    iceSky.addColorStop(0.5, "#164c70");
    iceSky.addColorStop(1, "#67c9e8");

    ctx.fillStyle = iceSky;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Massive layered ice cliffs
    for (let layer = 0; layer < 3; layer++) {
        const shift = cameraX * (0.2 + layer * 0.15);
        const colors = ["#194361", "#28678c", "#398bad"];

        for (let i = -1; i < canvas.width / 180 + 2; i++) {
            const x = i * 180 - shift % 180;
            const peak = 40 + layer * 55 +
                Math.abs(Math.sin(i * 7 + Math.floor(shift / 180) * 7)) * 90;

            ctx.fillStyle = colors[layer];
            ctx.beginPath();
            ctx.moveTo(x, 450);
            ctx.lineTo(x + 15, peak + 80);
            ctx.lineTo(x + 45, peak);
            ctx.lineTo(x + 95, peak + 20);
            ctx.lineTo(x + 130, peak + 110);
            ctx.lineTo(x + 180, 450);
            ctx.closePath();
            ctx.fill();

            // Bright frozen cliff edges
            ctx.fillStyle = "#85d9ed";
            ctx.beginPath();
            ctx.moveTo(x + 45, peak);
            ctx.lineTo(x + 95, peak + 20);
            ctx.lineTo(x + 65, peak + 180);
            ctx.closePath();
            ctx.fill();

            // Deep cracks
            ctx.strokeStyle = "#10354e";
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(x + 45, peak + 40);
            ctx.lineTo(x + 30, peak + 110);
            ctx.lineTo(x + 65, peak + 160);
            ctx.lineTo(x + 40, peak + 250);
            ctx.stroke();
        }
    }

    // Giant background icicles
    for (let i = 0; i < canvas.width / 65 + 2; i++) {
        const x = i * 65 - (cameraX * 0.4) % 65;
        const length = 35 + Math.abs(Math.sin(i * 4)) * 100;

        ctx.fillStyle = "#9ce8ff";
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + 40, 0);
        ctx.lineTo(x + 18, length);
        ctx.closePath();
        ctx.fill();
    }

    ctx.restore();

} else if (currentLevel >= 7) {
    ctx.save();

    // Mountains move slowly as Captain Pixel explores
    const mountainShift = cameraX * 0.45;

    for (let i = -1; i < 6; i++) {
        const x = i * 240 - mountainShift;
        const peakY = 170 + (i % 3) * 35;

        // Dark blue mountain
        ctx.fillStyle = "#294D78";
        ctx.beginPath();
        ctx.moveTo(x, 410);
        ctx.lineTo(x + 120, peakY);
        ctx.lineTo(x + 240, 410);
        ctx.closePath();
        ctx.fill();

        // Snow-covered peak
        ctx.fillStyle = "#D8F8FF";
        ctx.beginPath();
        ctx.moveTo(x + 120, peakY);
        ctx.lineTo(x + 85, peakY + 70);
        ctx.lineTo(x + 110, peakY + 55);
        ctx.lineTo(x + 130, peakY + 70);
        ctx.lineTo(x + 155, peakY + 70);
        ctx.closePath();
        ctx.fill();
    }

    ctx.restore();
}
// RESEARCH MOON BACKGROUND
if (currentLevel === 17) {
    ctx.save();

    // Dark lunar sky
    ctx.fillStyle = "#050b18";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Stars
    for (let i = 0; i < 100; i++) {
        const x = (i * 137 + 29) % canvas.width;
        const y = (i * 79 + 17) % 350;

        ctx.fillStyle = i % 4 === 0
            ? "#66ddff" : "#ffffff";

        ctx.fillRect(x, y, 2, 2);
    }

    // Distant Lava Planet
   const px = canvas.width - 150 - cameraX * 0.025;
    const py = 110;

    ctx.shadowColor = "#ff5500";
    ctx.shadowBlur = 35;
    ctx.fillStyle = "#963b20";

    ctx.beginPath();
    ctx.arc(px, py, 65, 0, Math.PI * 2);
    ctx.fill();

    ctx.shadowBlur = 0;

    // Glowing planetary cracks
    ctx.strokeStyle = "#ff7722";
    ctx.lineWidth = 4;

    ctx.beginPath();
    ctx.moveTo(px - 35, py - 45);
    ctx.lineTo(px - 10, py - 15);
    ctx.lineTo(px - 25, py + 15);
    ctx.lineTo(px + 5, py + 55);
    ctx.stroke();

    // Lunar mountains with fixed parallax
for (let layer = 0; layer < 2; layer++) {
    ctx.fillStyle = layer === 0
        ? "#252e40" : "#414b5e";

    const speed = layer === 0 ? 0.15 : 0.4;
    const offset = cameraX * speed;

    const startX = Math.floor(offset / 90) * 90 - 90;

    ctx.beginPath();
    ctx.moveTo(startX - offset, 410);

    for (
        let x = startX;
        x < offset + canvas.width + 180;
        x += 90
    ) {
        const peak = 310 +
            Math.sin(x * 0.025 + layer * 3) * 55;

        ctx.lineTo(x - offset, peak + layer * 35);
    }

    ctx.lineTo(offset + canvas.width + 180 - offset, 410);
    ctx.closePath();
    ctx.fill();
}

    // Lunar surface
    ctx.fillStyle = "#737d8c";
    ctx.fillRect(0, 410, canvas.width, 40);

    ctx.restore();
}
drawResearchInterior();
 // Move the game world opposite the camera

ctx.save();
ctx.translate(-cameraX, 0);
drawLavaPools();
drawLavaFireballs();
drawBuriedTablet();
drawResearchBases();
drawMoonResearchCenter();
drawAstronauts();
drawMagmaSlugs();
drawAbsorptionEffects();
    // GLOWING SPACE PLATFORMS!
    for (const platform of platforms) {
        // WORLD 3 - VOLCANIC ROCK PLATFORMS
if (currentLevel === 17) {
    ctx.fillStyle = "#737d8c";
    ctx.fillRect(
        platform.x,
        platform.y,
        platform.width,
        platform.height
    );

    ctx.fillStyle = "#aab4c4";
    ctx.fillRect(
        platform.x,
        platform.y,
        platform.width,
        4
    );

    continue;
}

if (currentLevel >= 13) {
    ctx.save();

    // Dark volcanic rock
    ctx.fillStyle = "#29232a";
    ctx.fillRect(
        platform.x,
        platform.y,
        platform.width,
        platform.height
    );

    // Rough rocky surface
    ctx.fillStyle = "#514039";
    ctx.fillRect(
        platform.x,
        platform.y,
        platform.width,
        6
    );

    // Glowing magma cracks
    ctx.strokeStyle = "#ff5511";
    ctx.shadowColor = "#ff6600";
    ctx.shadowBlur = 8;
    ctx.lineWidth = 2;

    for (
        let x = platform.x + 15;
        x + 20 < platform.x + platform.width;
        x += 65
    ) {
        ctx.beginPath();
        ctx.moveTo(x, platform.y + 6);
        ctx.lineTo(x + 12, platform.y + 14);
        ctx.lineTo(x + 5, platform.y + 23);
        ctx.lineTo(x + 20, platform.y + 32);
        ctx.stroke();
    }

    ctx.restore();
    continue;
}
        ctx.save();

        // Electric blue glow
        ctx.shadowColor = "#42d6ff";
        ctx.shadowBlur = 12;

        // Dark metallic platform
       // WORLD 2 GETS FROZEN ICE PLATFORMS!
ctx.fillStyle = currentLevel >= 7
    ? "#69DFFF"
    : "#182b49";
        ctx.fillRect(
            platform.x,
            platform.y,
            platform.width,
            platform.height
        );
        // WORLD 2 - ICE CRYSTALS GROWING FROM THE GROUND!
if (currentLevel >= 7 && platform.y >= 400) {
    ctx.save();

    for (let i = 0; i < platform.width; i += 85) {
        const x = platform.x + i + 40;
        const y = platform.y;

        ctx.fillStyle = "#B8F5FF";
        ctx.beginPath();
        ctx.moveTo(x - 12, y);
        ctx.lineTo(x - 5, y - 12);
        ctx.lineTo(x, y - 25);
        ctx.lineTo(x + 6, y - 10);
        ctx.lineTo(x + 14, y);
        ctx.closePath();
        ctx.fill();

        // Crystal shine
        ctx.strokeStyle = "#FFFFFF";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x, y - 22);
        ctx.lineTo(x, y - 5);
        ctx.stroke();
    }

    ctx.restore();
}
        // WORLD 2 - JAGGED ICICLES UNDER PLATFORMS!
if (currentLevel >= 7 && platform.y < 400) {
    ctx.fillStyle = "#A8F4FF";

    for (let i = 0; i < platform.width; i += 25) {
        const spikeX = platform.x + i;
        const spikeY = platform.y + platform.height;
        const spikeLength = 15 + (i % 3) * 12;

        ctx.beginPath();
        ctx.moveTo(spikeX, spikeY);
        ctx.lineTo(
            Math.min(spikeX + 25, platform.x + platform.width),
            spikeY
        );
        ctx.lineTo(spikeX + 12, spikeY + spikeLength);
        ctx.closePath();
        ctx.fill();
    }
}
// WORLD 2 - FROSTY ICE SURFACE!
if (currentLevel >= 7) {
    ctx.save();

    // Bright frozen top
    ctx.fillStyle = "#E5FFFF";
    ctx.fillRect(
        platform.x,
        platform.y,
        platform.width,
        5
    );

    // Soft icy glow
    ctx.shadowColor = "#8AF5FF";
    ctx.shadowBlur = 15;
    ctx.fillStyle = "#B8F8FF";
    ctx.fillRect(
        platform.x,
        platform.y,
        platform.width,
        3
    );

    ctx.restore();
}
        // Bright neon top edge
        ctx.fillStyle = "#42d6ff";
        ctx.fillRect(
            platform.x,
            platform.y,
            platform.width,
            4
        );

        // Small futuristic lights
        ctx.shadowBlur = 0;
        ctx.fillStyle = "#65eaff";

        for (
            let x = platform.x + 12;
            x < platform.x + platform.width - 5;
            x += 28
        ) {
            ctx.fillRect(
                x,
                platform.y + platform.height - 5,
                10,
                3
            );
        }

        ctx.restore();
    }



   
    // DRAW CAPTAIN PIXEL'S ROCKET TRAIL
    for (const p of rocketParticles) {
        ctx.globalAlpha = p.life / 25;

        // Outer blue glow
        ctx.fillStyle = "#2254ff";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size + 0.5, 0, Math.PI * 2);
        ctx.fill();

        // Bright cyan center
        ctx.fillStyle = "#42d6ff";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
    }

    // Restore normal transparency
    ctx.globalAlpha = 1;
function drawCaptainPixel(preview = false, costume = goldenCostume) {
    // CAPTAIN PIXEL - ASTRONAUT!
    
ctx.save();

// PORTAL TRAVEL ANIMATION
const travelProgress = portalTraveling
    ? Math.min((performance.now() - portalTravelStart) / 1200, 1)
    : 0;
    // SPIN AND SHRINK INTO THE PORTAL!

if (portalTraveling) {
    const centerX = player.x + player.width / 2;
    const centerY = player.y + player.height / 2;

    // Find the center of the dimensional portal
    const targetX = finishFlag.x + 5;
    const targetY = finishFlag.y + 35;

    // Pull Captain Pixel toward the portal
    const pullX = (targetX - centerX) * travelProgress;
    const pullY = (targetY - centerY) * travelProgress;

    ctx.translate(pullX, pullY);

    // Spin and shrink!
    ctx.translate(centerX, centerY);
    ctx.rotate(travelProgress * Math.PI * 4);

    const shrink = Math.max(0.01, 1 - travelProgress);
    ctx.scale(shrink, shrink);

    ctx.translate(-centerX, -centerY);
}
// MOVE CAPTAIN PIXEL OUT OF THE ROCKET!
if (captainExitingRocket && currentLevel === 7 && !preview) {
    const exitTime = performance.now() - captainExitStart;
    const progress = Math.min(exitTime / 1500, 1);

    const exitX = 60 + progress * 65;
    const exitY = 350 + progress * 20;

    ctx.translate(exitX - player.x, exitY - player.y);
}
if (preview || facingRight) {
ctx.translate(
 preview ? (costume ? 450 : 210) : player.x,
    preview ? 230 : player.y
);
    ctx.scale(player.width / 32, player.height / 32);
} else {
    ctx.translate(player.x + player.width, player.y);
    ctx.scale(-player.width / 32, player.height / 32);
}

    // CAPTAIN PIXEL'S SPACE WADDLE!
    const captainWalking =
        !player.jumping &&
        (keys["ArrowLeft"] || keys["ArrowRight"]);

    if (captainWalking) {
        
// CAPTAIN PIXEL'S NEW WALKING SINE WAVES!
const walkTime = Date.now() / 1000;

// Gentle side-to-side rotation
const captainWobble =
    Math.sin(walkTime * 7) * 0.10;

// Faster squish with a phase offset
const captainSquish =
    Math.sin(walkTime * 14 + Math.PI / 2) * 0.12;


        // Keep his feet planted while he wobbles
        ctx.translate(16, 32);

        // Rock side to side
        ctx.rotate(captainWobble);

        // Squish and stretch
        ctx.scale(
            1 - captainSquish * 0.5,
            1 + captainSquish
        );

        ctx.translate(-16, -32);
    }
// CAPTAIN PIXEL'S IDLE BREATHING ANIMATION
if (!captainWalking && !player.jumping) {
    const idleTime = Date.now() / 1000;

    // Slow, gentle breathing
    const idleBreath = Math.sin(idleTime * 2) * 0.1;
    // Gentle side-to-side idle rotation
const idleTurn = Math.sin(idleTime * 1.3 + Math.PI / 3) * 0.05;

    // Stretch slightly taller, then relax
    ctx.translate(16, 32);
    ctx.rotate(idleTurn);
    ctx.scale(
        1 - idleBreath * 0.4,
        1 + idleBreath
    );
    ctx.translate(-16, -32);
}
    
    // DUAL ROCKET BOOSTERS!
    if (player.jumping) {
        const flameLength = 9 + Math.random() * 7;

        // Left booster flame
        ctx.fillStyle = "#2254ff";
        ctx.beginPath();
        ctx.moveTo(8, 27);
        ctx.lineTo(11, 27 + flameLength);
        ctx.lineTo(14, 27);
        ctx.fill();

        // Right booster flame
        ctx.beginPath();
        ctx.moveTo(19, 27);
        ctx.lineTo(22, 27 + flameLength);
        ctx.lineTo(25, 27);
        ctx.fill();

        // Bright cyan flame centers
        ctx.fillStyle = "#42d6ff";
        ctx.beginPath();
        ctx.moveTo(10, 27);
        ctx.lineTo(11, 27 + flameLength * 0.65);
        ctx.lineTo(12, 27);
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(21, 27);
        ctx.lineTo(22, 27 + flameLength * 0.65);
        ctx.lineTo(23, 27);
        ctx.fill();
    }


    // Backpack
    ctx.fillStyle = "#7b8da8";
    ctx.fillRect(1, 13, 30, 16);

    // Space suit
    ctx.fillStyle = costume ? "#FFD700" : "#e8edf7";
    ctx.fillRect(6, 13, 20, 14);

    // Arms
    ctx.fillStyle = costume ? "#DAA520" : "#c2d2e5";
    ctx.fillRect(2, 15, 5, 12);
    ctx.fillRect(25, 15, 5, 12);

    
    // WALKING ANIMATION!
    // Check whether the player is moving on the ground
    const walking =
        !player.jumping &&
        (keys["ArrowLeft"] || keys["ArrowRight"]);

    // Make the legs swing back and forth
    const step = walking
        ? Math.sin(Date.now() / 90) * 4
        : 0;

    // Animated boots
    ctx.fillStyle = costume ? "#B8860B" : "#8096b5";
    ctx.fillRect(7 + step, 27, 8, 5);
    ctx.fillRect(17 - step, 27, 8, 5);

    // Helmet
    ctx.fillStyle = costume ? "#FFD700" : "#f1f5ff";
    ctx.beginPath();
    ctx.arc(16, 12, 12, 0, Math.PI * 2);
    ctx.fill();

    
    // SIDE-PROFILE HELMET VISOR
    // The visor points toward the astronaut's front
    ctx.fillStyle = "#153e70";
    ctx.beginPath();
    ctx.roundRect(14, 7, 15, 12, 5);
    ctx.fill();

    // Bright cyan visor reflection
    ctx.fillStyle = "#42d6ff";
    ctx.fillRect(20, 9, 6, 3);

    // Small helmet detail on the back
    ctx.fillStyle = "#8096b5";
    ctx.fillRect(3, 10, 5, 7);


    // Suit control panel
    ctx.fillStyle = costume ? "#B8860B" : "#42d6ff";
    ctx.fillRect(13, 18, 6, 5);

    ctx.restore();
} // End drawCaptainPixel
    // Draw Captain Pixel normally
if (!portalTraveling && !rocketLandingPlaying && !captainExitingRocket) {
    drawCaptainPixel();
}

// CAPTAIN PIXEL CLIMBS OUT OF THE ROCKET!
if (captainExitingRocket && currentLevel === 7) {
    const exitTime = performance.now() - captainExitStart;
    const progress = Math.min(exitTime / 1500, 1);

    ctx.save();

    // Start at the rocket door, then move right and down
    const exitX = 60 + progress * 65;
    const exitY = 350 + progress * 20;

    drawCaptainPixel();

    ctx.restore();
}
// KEEP THE ROCKET PARKED IN WORLD 2!
if (currentLevel === 7 && !rocketLandingPlaying) {
    drawParkedRocket();
}
// Draw coins
for (const coin of coins) {
if (coin.collected || coin.hidden) continue;// WORLD 3 - RED VOLCANIC GEMS
if (currentLevel >= 13) {
    ctx.save();
    ctx.translate(coin.x, coin.y);

    // Red glow
    ctx.shadowColor = "#ff2244";
    ctx.shadowBlur = 15;

    // Gem shape
    ctx.fillStyle = "#dc163b";
    ctx.beginPath();
    ctx.moveTo(-9, -12);
    ctx.lineTo(9, -12);
    ctx.lineTo(16, -3);
    ctx.lineTo(0, 16);
    ctx.lineTo(-16, -3);
    ctx.closePath();
    ctx.fill();

    // Gem outline
    ctx.strokeStyle = "#ff9ba6";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.shadowBlur = 0;

    // Bright upper facet
    ctx.fillStyle = "#ff9ba6";
    ctx.beginPath();
    ctx.moveTo(-9, -12);
    ctx.lineTo(9, -12);
    ctx.lineTo(5, -3);
    ctx.lineTo(-5, -3);
    ctx.closePath();
    ctx.fill();

    // Dark right facet
    ctx.fillStyle = "#a90b29";
    ctx.beginPath();
    ctx.moveTo(5, -3);
    ctx.lineTo(16, -3);
    ctx.lineTo(0, 16);
    ctx.closePath();
    ctx.fill();

    // Sparkling highlight
    ctx.fillStyle = "#ffffff";
    ctx.globalAlpha =
        0.5 + Math.sin(performance.now() / 200) * 0.5;

    ctx.fillRect(-8, -9, 7, 2);

    ctx.restore();
    continue;
}
// FIRE ORB GLOW FOR WORLD 2!
if (currentLevel >= 7) {
    ctx.shadowColor = "#FF4500";
    ctx.shadowBlur = 20;
}
    ctx.beginPath();
    ctx.arc(coin.x, coin.y, 15, 0, Math.PI * 2);
    ctx.fillStyle = currentLevel >= 7 ? "#FF6600" : "#ffdd00";
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.stroke();
    // ANIMATED FIRE ORB FLAME!
if (currentLevel >= 7) {
    const flicker = Math.sin(performance.now() / 120 + coin.x) * 4;

    ctx.fillStyle = "#FF3300";
    ctx.beginPath();
    ctx.moveTo(coin.x - 10, coin.y - 5);
    ctx.quadraticCurveTo(
        coin.x - 5,
        coin.y - 25 - flicker,
        coin.x + 2,
        coin.y - 12
    );
    ctx.quadraticCurveTo(
        coin.x + 14,
        coin.y - 30 + flicker,
        coin.x + 10,
        coin.y - 5
    );
    ctx.closePath();
    ctx.fill();
}
    // RESET GLOW SO OTHER OBJECTS DON'T GLOW!
ctx.shadowBlur = 0;
}
// LEVEL 6 - GIANT GREEN BORP!
function drawBorp(borp) {
    ctx.save();
    if (borp.dying) {
    // BORP'S DRAMATIC DEATH SHAKE!
const deathTime = performance.now() - borp.deathStarted;
const shake = Math.sin(deathTime / 30) * 10;

ctx.translate(shake, 0);
// BORP'S SPIN OF DOOM!
const spin = (deathTime / 1500) * Math.PI * 4;

ctx.translate(
    borp.x + borp.width / 2,
    borp.y + borp.height / 2
);

ctx.rotate(spin);
// BORP SHRINKS INTO NOTHING!
const shrink = Math.max(0.01, 1 - deathTime / 1500);
ctx.scale(shrink, shrink);
ctx.translate(
    -(borp.x + borp.width / 2),
    -(borp.y + borp.height / 2)
);
} else {
    // BORP'S HAPPY BEAN DANCE!
// BORP'S NEW SINE WAVE BEAN DANCE!
const danceTime = Date.now() / 1000;

// Gentle rotation from side to side
const borpWobble = Math.sin(danceTime * 3) * 0.12;

// Smooth rhythmic squishing
const borpSquish = Math.sin(danceTime * 3 + Math.PI / 2) * 0.15;

ctx.translate(
    borp.x + borp.width / 2,
    borp.y + borp.height
);

ctx.rotate(borpWobble);
ctx.scale(1 - borpSquish * 0.5, 1 + borpSquish);

ctx.translate(
    -(borp.x + borp.width / 2),
    -(borp.y + borp.height)
);  
}
    ctx.fillStyle = borp.flashTimer > 0 ? "#FF3333" : "#39FF14";
    ctx.fillRect(borp.x, borp.y, borp.width, borp.height);
    // BORP'S LITTLE BLACK LEGS!
ctx.fillStyle = "#000000";

// Left leg - walking animation!
const walkSwing = borp.dying
    ? 0
    : Math.sin(Date.now() / 220) * 18;
ctx.fillRect(
    borp.x + 23 + walkSwing,
    borp.y + borp.height,
    18,
    20
);

// Right leg - moves opposite the left!
ctx.fillRect(
    borp.x + 50 - walkSwing,
    borp.y + borp.height,
    18,
    20
);
// CREATURE RESEARCH DISCOVERY
const borpDiscoveryDistance = Math.hypot(
    player.x - borp.x,
    player.y - borp.y
);

if (borpDiscoveryDistance < 250 && !developerMode) {
    discoverCreature("borp");
}
// BORP'S LITTLE ALIEN ANTENNAE!
ctx.strokeStyle = "#3b7406";
ctx.lineWidth = 5;
ctx.lineCap = "round";

ctx.beginPath();
ctx.moveTo(borp.x + 25, borp.y + 5);
ctx.lineTo(borp.x + 18, borp.y - 20);

ctx.moveTo(borp.x + 65, borp.y + 5);
ctx.lineTo(borp.x + 72, borp.y - 20);
ctx.stroke();

// Glowing antenna tips!
ctx.fillStyle = "#11da4d";
ctx.beginPath();
ctx.arc(borp.x + 18, borp.y - 20, 7, 0, Math.PI * 2);
ctx.arc(borp.x + 72, borp.y - 20, 7, 0, Math.PI * 2);
ctx.fill();
    // Borp's giant alien eyes
ctx.fillStyle = "white";
ctx.beginPath();
ctx.arc(borp.x + 25, borp.y + 25, 12, 0, Math.PI * 2);
ctx.arc(borp.x + 65, borp.y + 25, 12, 0, Math.PI * 2);
ctx.fill();
const eyeDirectionX = Math.max(-5, Math.min(5, (player.x - borp.x) / 40));
const eyeDirectionY = Math.max(-5, Math.min(5, (player.y - borp.y) / 40));
// Black pupils
ctx.fillStyle = "black";
ctx.beginPath();
ctx.arc(borp.x + 25 + eyeDirectionX, borp.y + 25 + eyeDirectionY, 5, 0, Math.PI * 2);
ctx.arc(borp.x + 65 + eyeDirectionX, borp.y + 25 + eyeDirectionY, 5, 0, Math.PI * 2);
ctx.fill();

// BORP'S FOUR-POINT HEALTH BAR
ctx.fillStyle = "#14213D";
ctx.fillRect(borp.x, borp.y - 45, 90, 12);

for (let i = 0; i < 4; i++) {
    ctx.fillStyle = i < borp.health ? "#39FF14" : "#555555";
    ctx.fillRect(borp.x + 3 + i * 22, borp.y - 42, 19, 6);
}

// White outline
ctx.strokeStyle = "#FFFFFF";
ctx.lineWidth = 2;
ctx.strokeRect(borp.x, borp.y - 45, 90, 12);
    ctx.restore();

}
// Draw the original Borp
if (currentLevel === 6 && !borp.defeated) {
    drawBorp(borp);
}
// Draw developer-summoned Borps
for (const enemy of summonedEnemies) {
    if (enemy.name.toLowerCase() === "borp") {
        drawBorp(enemy);

        // 3 second countdown
        if (!enemy.active) {
            const seconds = Math.max(1, Math.ceil(
                (3000 - (performance.now() - enemy.spawnTime)) / 1000
            ));

            ctx.fillStyle = "#FF3333";
            ctx.font = "bold 30px Arial";
            ctx.textAlign = "center";
            ctx.fillText(
                seconds,
                enemy.x + enemy.width / 2,
                enemy.y - 65
            );
            ctx.textAlign = "left";
        }
    }
}

// DRAW RED TRIANGULAR SPIKES
for (const spike of spikes) {
    ctx.beginPath();

    ctx.moveTo(spike.x, spike.y + spike.height);

    ctx.lineTo(
        spike.x + spike.width / 2,
        spike.y
    );

    ctx.lineTo(
        spike.x + spike.width,
        spike.y + spike.height
    );

    ctx.closePath();

    ctx.fillStyle = "#ff425e";
    ctx.fill();

    ctx.strokeStyle = "#ff9aa9";
    ctx.lineWidth = 2;
    ctx.stroke();
}




    // DIMENSIONAL RIP / PORTAL
    const allCoinsCollected = coins.every(
        coin => coin.collected
    );

    const portalX = finishFlag.x + 5;
    const portalY = finishFlag.y + 35;
    const pulse = Math.sin(Date.now() / 250);
// Start the opening animation when the last coin is collected
if (allCoinsCollected && portalOpeningStart === null) {
    portalOpeningStart = performance.now();
}

// How far has the portal opened? 0 = closed, 1 = fully open
const portalProgress = currentLevel >= 7
    ? 1
    : allCoinsCollected
        ? Math.min((performance.now() - portalOpeningStart) / 1500, 1)
        : 0;
    ctx.save();

    if (currentLevel >= 13 ? !gemTollPaid : !allCoinsCollected) {
        // LOCKED: a jagged red crack in space
        ctx.strokeStyle = "#ff425e";
        ctx.lineWidth = 4;
        ctx.shadowColor = "#ff425e";
        ctx.shadowBlur = 12 + pulse * 5;

        ctx.beginPath();
        ctx.moveTo(portalX, portalY - 30);
        ctx.lineTo(portalX + 8, portalY - 17);
        ctx.lineTo(portalX - 4, portalY);
        ctx.lineTo(portalX + 9, portalY + 14);
        ctx.lineTo(portalX, portalY + 30);
        ctx.stroke();

    } else {
        // UNLOCKED: a glowing swirling portal!
        // Grow the portal from the center
ctx.translate(portalX, portalY);
ctx.scale(
    Math.max(0.05, portalProgress),
    Math.max(0.05, portalProgress)
);
ctx.translate(-portalX, -portalY);
        ctx.shadowColor = "#42d6ff";
        ctx.shadowBlur = 18 + pulse * 6;

        // Purple outer portal
        ctx.fillStyle = "#7136b4";
        ctx.beginPath();
        ctx.ellipse(
            portalX, portalY,
            19, 31, 0, 0, Math.PI * 2
        );
        ctx.fill();

        // Blue center
        ctx.fillStyle = "#153e83";
        ctx.beginPath();
        ctx.ellipse(
            portalX, portalY,
            14, 26, 0, 0, Math.PI * 2
        );
        ctx.fill();

        
    // SWIRLING DIMENSIONAL ENERGY!
    const swirlTime = Date.now() / 400;

    // Blue energy particles orbit the portal
    for (let i = 0; i < 12; i++) {
        const angle = swirlTime + i * Math.PI * 2 / 12;

        const sparkX = portalX + Math.cos(angle) * 17;
        const sparkY = portalY + Math.sin(angle) * 29;

        ctx.fillStyle = i % 2 === 0
            ? "#42d6ff"
            : "#d2a6ff";

        ctx.beginPath();
        ctx.arc(sparkX, sparkY, 2, 0, Math.PI * 2);
        ctx.fill();
    }

    // Rotating broken energy ring
    ctx.strokeStyle = "#42d6ff";
    ctx.lineWidth = 2;
    ctx.setLineDash([9, 7]);
    ctx.lineDashOffset = -swirlTime * 5;

    ctx.beginPath();
    ctx.ellipse(
        portalX, portalY,
        17, 29,
        0,
        0, Math.PI * 2
    );
    ctx.stroke();

    // Return to solid lines
    ctx.setLineDash([]);


        // Pulsing energy core
        ctx.fillStyle = "#a5f3ff";
        ctx.globalAlpha = 0.5 + pulse * 0.2;
        ctx.beginPath();
        ctx.ellipse(
            portalX, portalY,
            7, 17, 0, 0, Math.PI * 2
        );
        ctx.fill();
    }

    ctx.restore();

// Draw Captain Pixel in front of the portal during travel
if (portalTraveling) {
    drawCaptainPixel();
}
ctx.restore(); // Stop moving the camera
drawSlips();
// WORLD 2 - GIANT ICE CRYSTAL TRAPPING THE PORTAL!
if (currentLevel >= 7 && currentLevel < 13 && !portalIceMelted) {
    ctx.save();

    const iceCenterX = finishFlag.x + 5 - cameraX;
    const iceCenterY = finishFlag.y + 35;
    // ICE SHRINKS WHILE THE FIRE BLAST HITS!
const meltProgress = portalFireBlasting
    ? Math.min((performance.now() - portalFireStart) / 800, 1)
    : 0;

ctx.translate(iceCenterX, iceCenterY + 45);
ctx.scale(1 - meltProgress, 1 - meltProgress);
ctx.translate(-iceCenterX, -(iceCenterY + 45));

    // Glowing frozen crystal
    ctx.shadowColor = "#65E9FF";
    ctx.shadowBlur = 20;
    ctx.fillStyle = "rgba(100, 220, 255, 0.75)";

    ctx.beginPath();
    ctx.moveTo(iceCenterX - 45, iceCenterY + 45);
    ctx.lineTo(iceCenterX - 50, iceCenterY - 20);
    ctx.lineTo(iceCenterX - 30, iceCenterY - 55);
    ctx.lineTo(iceCenterX - 10, iceCenterY - 40);
    ctx.lineTo(iceCenterX + 5, iceCenterY - 75);
    ctx.lineTo(iceCenterX + 25, iceCenterY - 45);
    ctx.lineTo(iceCenterX + 45, iceCenterY - 55);
    ctx.lineTo(iceCenterX + 50, iceCenterY + 45);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "#E5FFFF";
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.restore();
}
// WORLD 2 - CAPTAIN PIXEL'S FIRE BLAST!
if (currentLevel >= 7 && currentLevel < 13 && portalFireBlasting) {
    const fireTime = performance.now() - portalFireStart;

    if (fireTime < 800) {
        ctx.save();

        // Captain Pixel shoots toward the portal!
        const startX = player.x + player.width / 2 - cameraX;
        const startY = player.y + player.height / 2;
        const endX = finishFlag.x + 5 - cameraX;
        const endY = finishFlag.y + 35;

        // Flickering outer flames
        ctx.strokeStyle = "#FF5500";
        ctx.lineWidth = 25 + Math.random() * 10;
        ctx.shadowColor = "#FF3300";
        ctx.shadowBlur = 25;

        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        ctx.stroke();

        // Super-hot yellow center
        ctx.strokeStyle = "#FFFF44";
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        ctx.stroke();

        ctx.restore();
    } else {
    portalFireBlasting = false;
    portalIceMelted = true;
}
}
// WORLD 2 - FROZEN PORTAL INSTRUCTIONS!
if (currentLevel >= 7 && currentLevel < 13 && !portalIceMelted) {
    const distanceToPortal = Math.abs(
        (player.x + player.width / 2) - (finishFlag.x + 5)
    );

    if (distanceToPortal < 150) {
        ctx.save();
        ctx.textAlign = "center";
        ctx.font = "bold 18px Arial";
        ctx.shadowColor = "#FF6600";
        ctx.shadowBlur = 12;

        if (coins.every(coin => coin.collected)) {
            ctx.fillStyle = "#FFCC44";
            ctx.fillText("🔥 PRESS F TO MELT THE ICE!", canvas.width / 2, 90);
        } else {
            ctx.fillStyle = "#A8F4FF";
            ctx.fillText("COLLECT ALL FIRE ORBS!", canvas.width / 2, 90);
        }

        ctx.restore();
    }
}
// WORLD 3 - PORTAL INSTRUCTIONS
if (currentLevel >= 13) {
    ctx.save();

    ctx.textAlign = "center";
    ctx.font = "bold 16px Arial";
    ctx.fillStyle = gemTollPaid ? "#55FF88" : "#FFCC44";

    ctx.fillText(
        gemTollPaid
            ? "PORTAL UNLOCKED!"
            : "PAY THE EXIT GUARD 10 GEMS!",
        canvas.width / 2,
        115
    );

    ctx.restore();
}
// WORLD 2 - FIRE ORB TUTORIAL!
if (currentLevel === 7 && !rocketLandingPlaying) {
    const timeSinceLanding = performance.now() - captainExitStart;

    if (timeSinceLanding < 5000 && timeSinceLanding >= 0) {
        ctx.save();

        ctx.textAlign = "center";
        ctx.font = "bold 16px Arial";
        ctx.fillStyle = "#FFCC44";
        ctx.shadowColor = "#FF6600";
        ctx.shadowBlur = 10;

        ctx.fillText(
            "COLLECT ALL FIRE ORBS TO MELT THE PORTAL ICE!",
            canvas.width / 2,
            115
        );

        ctx.restore();
    }
}
// WORLD 2 - DETECT MAXIMUM FIRE POWER!
if (
    currentLevel === 7 &&
    !firePowerMaxedShown &&
    coins.length > 0 &&
    coins.every(coin => coin.collected)
) {
    firePowerMaxedShown = true;
    firePowerMaxedStart = performance.now();
}
// WORLD 2 - FIRE POWER MAXED CELEBRATION!
if (currentLevel === 7 && firePowerMaxedShown) {
    const powerTime = performance.now() - firePowerMaxedStart;

    if (powerTime < 2500) {
        ctx.save();

        // Quick orange flash!
        if (powerTime < 500) {
            ctx.fillStyle = `rgba(255, 100, 0, ${0.3 * (1 - powerTime / 500)})`;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        }

        // Pulsing victory message!
        const pulse = 1 + Math.sin(powerTime * 0.012) * 0.08;

        ctx.translate(canvas.width / 2, 145);
        ctx.scale(pulse, pulse);

        ctx.textAlign = "center";
        ctx.font = "bold 22px Arial";
        ctx.fillStyle = "#FFD84D";
        ctx.shadowColor = "#FF5500";
        ctx.shadowBlur = 20;

        ctx.fillText("FIRE POWER MAXED!", 0, 0);

        ctx.font = "bold 15px Arial";
        ctx.fillText("FIND THE FROZEN PORTAL!", 0, 28);

        ctx.restore();
    }
}
// WORLD 2 - FIRE POWER COUNTER!
if (currentLevel === 7) {
    const collectedFire = coins.filter(coin => coin.collected).length;
    const totalFire = coins.length;

    ctx.save();

    ctx.font = "bold 18px Arial";
    ctx.textAlign = "left";
    ctx.fillStyle = "#FFAA33";
    ctx.shadowColor = "#FF5500";
    ctx.shadowBlur = 8;

    ctx.fillText(
        "FIRE POWER: " + collectedFire + "/" + totalFire,
        20,
        65
    );

    ctx.restore();
}
// LEVEL 9 - DRAW FALLING ICICLES
drawIcicles();  
// DRAW ICE WOLVES
drawIceWolves();
// LEVEL 11 - LIMITED VISION
if (currentLevel === 11) {
    ctx.save();

    const lightX = player.x + player.width / 2 - cameraX;
    const lightY = player.y + player.height / 2;

    const darkness = ctx.createRadialGradient(
        lightX, lightY, 65,
        lightX, lightY, 185
    );

    darkness.addColorStop(0, "rgba(0, 0, 0, 0)");
    darkness.addColorStop(0.4, "rgba(0, 0, 0, 0.1)");
    darkness.addColorStop(0.7, "rgba(0, 0, 0, 0.65)");
    darkness.addColorStop(1, "rgba(0, 0, 0, 0.98)");

    ctx.fillStyle = darkness;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.restore();
}
// DRAW THE AVALANCHE
if (currentLevel === 12 &&
    avalancheStage === "avalanche") {

    ctx.save();

    // Massive moving wall of snow
    const snowWall = avalancheTimer * 8 - 300;

    ctx.fillStyle = "#dcefff";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(snowWall - 150, 0);
    ctx.lineTo(snowWall + 80, canvas.height);
    ctx.lineTo(0, canvas.height);
    ctx.closePath();
    ctx.fill();

    // Flying snow and ice
    for (const snow of avalancheSnow) {
        ctx.fillStyle = "#ffffff";

        ctx.beginPath();
        ctx.arc(
            snow.x,
            snow.y,
            snow.size,
            0,
            Math.PI * 2
        );
        ctx.fill();
    }

    // Flashing avalanche warning
    if (Math.floor(avalancheTimer / 10) % 2 === 0) {
        ctx.fillStyle = "#ff2222";
        ctx.strokeStyle = "#000000";
        ctx.lineWidth = 5;
        ctx.font = "bold 42px Arial";
        ctx.textAlign = "center";

        ctx.strokeText("AVALANCHE!", canvas.width / 2, 100);
        ctx.fillText("AVALANCHE!", canvas.width / 2, 100);
    }

    // Fade into whiteout
    ctx.fillStyle = `rgba(255,255,255,${
        Math.max(0, (avalancheTimer - 120) / 60)
    })`;

    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.restore();
}
drawArenaEnemies(drawZorp, drawCorp, drawBorp);
drawSpaceRay();
drawIceGiant();
drawDevDuckHatch();
drawGlobs();
// DRAW ESCAPING DEV DUCK
if (devDuckEscaping &&
    !insideDevDuckLab) {

    ctx.save();

    ctx.translate(
        devDuckEscapeX - cameraX,
        devDuckEscapeY
    );

    ctx.rotate(Math.sin(performance.now() / 65) * 0.15);

    ctx.font = "42px Arial";
    ctx.textAlign = "center";
    ctx.fillText("🐥", 0, 25);

    // Speed lines!
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;

    for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.moveTo(-30, i * 9);
        ctx.lineTo(-50, i * 9);
        ctx.stroke();
    }

    ctx.restore();
}
drawGiantSnowballs();
drawGiantFists();
// ARENA HEALTH DISPLAY
if (currentLevel === 12 &&
    avalancheStage === "arena") {

    ctx.save();
    ctx.font = "bold 30px Arial";
    ctx.textAlign = "left";

    for (let i = 0; i < 3; i++) {
        ctx.fillStyle = i < arenaHearts
            ? "#ff3333" : "#444444";

        ctx.fillText("♥", 20 + i * 35, 75);
    }

    ctx.fillStyle = "#66ffff";
    ctx.font = "bold 16px Arial";
    ctx.fillText("SPACE RAY UNLOCKED", 20, 100);

    ctx.restore();
}
 // Draw score in a fixed position on the screen
ctx.fillStyle = "#ffffff";
ctx.font = "bold 24px Arial";
ctx.textAlign = "left";
ctx.fillText("SCORE: " + score, 20, 35);


// VICTORY SCREEN
if (gameWon) {
    ctx.fillStyle = "rgba(0, 0, 0, 0.8)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#ffbd4a";
    ctx.font = "bold 48px Arial";
    ctx.textAlign = "center";
    ctx.fillText(
     currentLevel === 7 ? "❄️ FROZEN LANDING COMPLETE!" : "🏆 LEVEL COMPLETE!",
        canvas.width / 2,
        190
    );

    ctx.fillStyle = "#ffffff";
    ctx.font = "28px Arial";
    ctx.fillText(
        "FINAL SCORE: " + score,
        canvas.width / 2,
        250
    );

    ctx.font = "20px Arial";
    ctx.fillText(
        "Refresh to play again!",
        canvas.width / 2,
        310
    );

    ctx.textAlign = "left";
}

// DRAW MUSIC BUTTON
ctx.fillStyle = "#17345b";
ctx.fillRect(
    musicButton.x,
    musicButton.y,
    musicButton.width,
    musicButton.height
);

ctx.strokeStyle = "#42d6ff";
ctx.lineWidth = 2;
ctx.strokeRect(
    musicButton.x,
    musicButton.y,
    musicButton.width,
    musicButton.height
);

ctx.fillStyle = "#ffffff";
ctx.font = "16px Arial";
ctx.textAlign = "center";

ctx.fillText(
    musicEnabled ? "Music: ON" : "Music: OFF",
    musicButton.x + musicButton.width / 2,
    musicButton.y + 24
);

ctx.textAlign = "left";

 // DISPLAY CURRENT LEVEL
ctx.fillStyle = "#ffffff";
ctx.font = "bold 24px Arial";
ctx.textAlign = "center";

ctx.fillText(
currentLevel === 17 ? "RESEARCH MOON" : "LEVEL " + currentLevel,
    canvas.width / 2,
    35
);

ctx.textAlign = "left";

 // REUSABLE ZORP SPRITE
function drawZorp(alien) {
    
    
    // ZORP'S WOBBLING BODY!
    // Smooth alien waddle
// ZORP'S NEW SINE WAVE DANCE!
const zorpTime = Date.now() / 1000;

// Slow, gentle rotation
const zorpWobble =
    Math.sin(zorpTime * 3.5) * 0.10;

// Faster squish with a phase offset
const zorpSquish =
    Math.sin(zorpTime * 7 + Math.PI / 2) * 0.14;
    // Start moving the WHOLE alien
   ctx.save();

// Rotate Zorp around the bottom center of his body
ctx.translate(
    alien.x + alien.width / 2,
    alien.y + alien.height
);

ctx.rotate(zorpWobble);
// Squish shorter and wider, then stretch taller
ctx.scale(
    1 - zorpSquish * 0.5,
    1 + zorpSquish
);
ctx.translate(
    -(alien.x + alien.width / 2),
    -(alien.y + alien.height)
);
    // Purple alien body
    ctx.fillStyle = "#a66bff";
    ctx.fillRect(
        alien.x,
        alien.y,
        alien.width,
        alien.height
    );



    // Where is the player compared to the alien?
    const playerCenterX = player.x + player.width / 2;
    const playerCenterY = player.y + player.height / 2;

    const alienCenterX = alien.x + alien.width / 2;
    const alienCenterY = alien.y + alien.height / 2;

    // Calculate the direction to look
    const dx = playerCenterX - alienCenterX;
    const dy = playerCenterY - alienCenterY;

    const distance = Math.hypot(dx, dy) || 1;
    // CREATURE RESEARCH DISCOVERY
if (distance < 180) {
    discoverCreature("zorp");
}

    // Move pupils up to 2 pixels in that direction
    const eyeOffsetX = (dx / distance) * 2;
    const eyeOffsetY = (dy / distance) * 2;

    // White eyes
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(alien.x + 5, alien.y + 8, 7, 7);
    ctx.fillRect(alien.x + 18, alien.y + 8, 7, 7);

    // Pupils that FOLLOW THE PLAYER!
    ctx.fillStyle = "#091a37";

    ctx.fillRect(
        alien.x + 7 + eyeOffsetX,
        alien.y + 10 + eyeOffsetY,
        3,
        3
    );

    ctx.fillRect(
        alien.x + 20 + eyeOffsetX,
        alien.y + 10 + eyeOffsetY,
        3,
        3
    );


 // DISPLAY ZORP'S NAME
ctx.fillStyle = "#ffffff";
ctx.font = "bold 14px Arial";
ctx.textAlign = "center";

ctx.fillText(
    "ZORP",
    alien.x + alien.width / 2,
    alien.y - 12
);

ctx.textAlign = "left";
ctx.restore();
}
// Draw the original Zorp
if (currentLevel === 3 &&
    !gameProgress.capturedCreatures.includes("zorp")) {

    drawZorp(alien);
}

// Draw summoned Zorps
for (const enemy of summonedEnemies) {
    if (enemy.name.toLowerCase() === "zorp") {
        ctx.save();
        ctx.translate(-cameraX, 0);
        drawZorp(enemy);
        // 3 SECOND WARNING
if (!enemy.active) {
    const seconds = Math.max(1, Math.ceil(
        (3000 - (performance.now() - enemy.spawnTime)) / 1000
    ));

    ctx.fillStyle = "#FF3333";
    ctx.font = "bold 30px Arial";
    ctx.textAlign = "center";

    ctx.fillText(
        seconds,
        enemy.x + enemy.width / 2,
        enemy.y - 35
    );
}
        ctx.restore();
    }
}

 // DRAW CORP
function drawCorp(corp) {
    // CORP'S WOBBLY WALK!
    // CORP'S JELLYBEAN SINE WAVE DANCE!
const corpTime = Date.now() / 1000;

// Gentle rocking with a phase offset
const corpWobble =
    Math.sin(corpTime * 2 + Math.PI / 3) * 0.09;

// Fast, bouncy squish and stretch
const corpSquish =
    Math.sin(corpTime * 4) * 0.18;

    ctx.save();

    // Rotate and squish around Corp's feet
    ctx.translate(
        corp.x + corp.width / 2,
        corp.y + corp.height
    );

    ctx.rotate(corpWobble);

    ctx.scale(
        1 - corpSquish * 0.5,
        1 + corpSquish
    );

    ctx.translate(
        -(corp.x + corp.width / 2),
        -(corp.y + corp.height)
    );

    // Orange body
    ctx.fillStyle = "#ff7043";
    ctx.fillRect(
        corp.x,
        corp.y,
        corp.width,
        corp.height
    );

    
    // CORP'S TRACKING EYES!

    // Find the center of the player
    const playerCenterX = player.x + player.width / 2;
    const playerCenterY = player.y + player.height / 2;

    // Find the center of CORP
    const corpCenterX = corp.x + corp.width / 2;
    const corpCenterY = corp.y + corp.height / 2;

    // Which direction is the player?
    const dx = playerCenterX - corpCenterX;
    const dy = playerCenterY - corpCenterY;

    // Calculate distance
    const distance = Math.hypot(dx, dy) || 1;
    // CREATURE RESEARCH DISCOVERY
if (distance < 180) {
    discoverCreature("corp");
}

    // Move pupils toward the player
    const eyeOffsetX = (dx / distance) * 2;
    const eyeOffsetY = (dy / distance) * 2;

    // White eyes
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(corp.x + 5, corp.y + 8, 7, 7);
    ctx.fillRect(corp.x + 20, corp.y + 8, 7, 7);

    // Moving pupils!
    ctx.fillStyle = "#091a37";

    ctx.fillRect(
        corp.x + 7 + eyeOffsetX,
        corp.y + 10 + eyeOffsetY,
        3,
        3
    );

    ctx.fillRect(
        corp.x + 22 + eyeOffsetX,
        corp.y + 10 + eyeOffsetY,
        3,
        3
    );

    // Name
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 14px Arial";
    ctx.textAlign = "center";
    ctx.fillText(
        "CORP",
        corp.x + corp.width / 2,
        corp.y - 12
    );
    ctx.textAlign = "left";
    ctx.restore();
}
// Draw the original Corp
if (currentLevel === 4 &&
    !corp.defeated &&
    !gameProgress.capturedCreatures.includes("corp")) {

    drawCorp(corp);
}

// Draw summoned Corps
for (const enemy of summonedEnemies) {
    if (enemy.name.toLowerCase() === "corp") {
        ctx.save();
        ctx.translate(-cameraX, 0);

        drawCorp(enemy);

        // 3 second countdown
        if (!enemy.active) {
            const seconds = Math.max(1, Math.ceil(
                (3000 - (performance.now() - enemy.spawnTime)) / 1000
            ));

            ctx.fillStyle = "#FF3333";
            ctx.font = "bold 30px Arial";
            ctx.textAlign = "center";
            ctx.fillText(
                seconds,
                enemy.x + enemy.width / 2,
                enemy.y - 35
            );
        }

        ctx.restore();
    }
}
// LEVEL INSTRUCTIONS
let instructions = "";

if (currentLevel === 1 || currentLevel === 2) {
    instructions = "Collect all coins to open the portal! BUT! Don't hit a spike!";
} else if (currentLevel === 3) {
    instructions = "DODGE ZORP! Jump over him and reach the portal!";
} else if (currentLevel === 4) {
    instructions = "JUMP ON CORP! Collect his coin to open the portal!";
}

// Draw instructions
ctx.fillStyle = "#ffbd4a";
ctx.font = "bold 16px Arial";
ctx.textAlign = "center";

ctx.fillText(
    instructions,
    canvas.width / 2,
    75
);

ctx.textAlign = "left";

 
    // CAPTAIN PIXEL'S PAUSE MENU
    if (gamePaused) {
        // COSMIC COSTUME SHOP SCREEN
if (shopOpen) {
    ctx.save();

    ctx.fillStyle = "rgba(5, 10, 35, 0.95)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.textAlign = "center";
// CLASSIC ASTRONAUT CARD
ctx.fillStyle = "#1B2B4B";
ctx.fillRect(80, 185, 200, 125);
// Mini Classic Astronaut preview
drawCaptainPixel(true, false);

ctx.strokeStyle = "#42D6FF";
ctx.lineWidth = 3;
ctx.strokeRect(80, 185, 200, 125);

ctx.fillStyle = "#FFFFFF";
ctx.font = "bold 17px Arial";
ctx.textAlign = "center";
ctx.fillText("CLASSIC ASTRONAUT", 180, 225);

ctx.fillStyle = "#42D6FF";
ctx.font = "bold 18px Arial";
ctx.fillText("FREE", 180, 260); 
// CLASSIC ASTRONAUT EQUIP BUTTON
ctx.fillStyle = "#42D6FF";
ctx.fillRect(125, 265, 110, 30);

ctx.fillStyle = "#14213D";
ctx.font = "bold 18px Arial";
ctx.textAlign = "center";
ctx.fillText(goldenCostume ? "EQUIP" : "EQUIPPED", 180, 286);
// GOLDEN ASTRONAUT CARD
ctx.fillStyle = "#1B2B4B";
ctx.fillRect(320, 185, 200, 125);

ctx.strokeStyle = "#FFD700";
ctx.lineWidth = 3;
ctx.strokeRect(320, 185, 200, 125);
// Golden Astronaut preview
drawCaptainPixel(true, true);
    ctx.fillStyle = "#42d6ff";
    ctx.font = "bold 36px Arial";
    ctx.fillText("COSMIC COSTUME SHOP", canvas.width / 2, 100);

    ctx.fillStyle = "#fcd94d";
    ctx.font = "bold 22px Arial";
    ctx.font = "bold 16px Arial";
    ctx.fillText("GOLDEN ASTRONAUT", 420, 225);
ctx.fillText("25 COINS", 420, 245);
ctx.fillStyle = "#FFD700";
ctx.font = "bold 20px Arial";
ctx.fillText("YOUR COINS: " + shopCoins, canvas.width / 2, 155);
// Golden Astronaut BUY button
ctx.fillStyle = "#FFD700";
ctx.fillRect(365, 265, 110, 30);

ctx.fillStyle = "#14213D";
ctx.font = "bold 22px Arial";
ctx.textAlign = "center";
ctx.fillText(goldenPurchased ? (goldenCostume ? "EQUIPPED" : "EQUIP") : "BUY", 420, 286);
    ctx.fillStyle = "#ffffff";
    ctx.font = "18px Arial";
 
    ctx.fillText("PRESS C TO RETURN", canvas.width / 2, 350);

    ctx.restore();

} else if (gamePaused) {
    ctx.save();

        // Dark transparent background
        ctx.fillStyle = "rgba(0, 8, 25, 0.85)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Big pause title
        ctx.fillStyle = "#42d6ff";
        ctx.font = "bold 48px Arial";
        ctx.textAlign = "center";
        ctx.fillText(
            "GAME PAUSED",
            canvas.width / 2,
            canvas.height / 2 - 20
        );

        // Resume message
        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 20px Arial";
        ctx.fillText(
            "PRESS P TO RESUME",
            canvas.width / 2,
            canvas.height / 2 + 30
        );
// Cosmic Costume Shop option
ctx.fillStyle = "#42d6ff";
ctx.font = "bold 20px Arial";
ctx.textAlign = "center";
ctx.fillText(
    "PRESS C FOR COSTUME SHOP",
    canvas.width / 2,
    canvas.height / 2 + 85
);
// FULL RESET button
ctx.fillStyle = "#C0392B";
ctx.fillRect(canvas.width / 2 - 90, canvas.height / 2 + 115, 180, 40);

ctx.fillStyle = "#FFFFFF";
ctx.font = "bold 18px Arial";
ctx.textAlign = "center";
ctx.fillText("FULL RESET", canvas.width / 2, canvas.height / 2 + 142);
        ctx.restore();
    }

}
}
// RESPAWN AFTER HITTING SPIKES

function resetPlayer() {

    // Lose 20 points when you die
    score = Math.max(0, score - 20);

    
    // Return player to starting position
    player.x = 60;
    player.y = 300;
    player.velocityY = 0;
    player.jumping = true;
}


 // LOAD LEVEL 2
function loadLevel2() {
    portalOpeningStart = null;
    portalTraveling = false;
portalTravelStart = null;
    currentLevel = 2;
    gameWon = false;
worldWidth = 800;
cameraX = 0;
finishFlag.x = 750;
    // New platforms!
    platforms = [
        { x: 0, y: 410, width: 800, height: 40 },
        { x: 130, y: 330, width: 130, height: 20 },
        { x: 310, y: 250, width: 130, height: 20 },
        { x: 490, y: 330, width: 130, height: 20 },
        { x: 650, y: 250, width: 130, height: 20 }
    ];

    // Four coins to collect
    coins = [
        { x: 190, y: 290, collected: false },
        { x: 370, y: 210, collected: false },
        { x: 550, y: 290, collected: false },
        { x: 710, y: 210, collected: false }
    ];

    // More dangerous spikes!
    spikes = [
        { x: 100, y: 390, width: 40, height: 20 },
        { x: 280, y: 390, width: 40, height: 20 },
        { x: 450, y: 390, width: 40, height: 20 },
        { x: 630, y: 390, width: 40, height: 20 }
    ];

    // Reset the character
    player.x = 60;
    player.y = 300;
    player.velocityY = 0;
    player.jumping = true;

    // Keep the score earned in Level 1!
}

 // LEVEL 3: FIRST CONTACT!
function loadLevel3() {
    portalOpeningStart = null;
    portalTraveling = false;
portalTravelStart = null;
    currentLevel = 3;
    gameWon = false;
worldWidth = 800;
cameraX = 0;
finishFlag.x = 750;
 // Put the alien at its starting position
alien.x = 550;
alien.y = 380;

    // Just one flat floor
    platforms = [
        { x: 0, y: 410, width: 800, height: 40 }
    ];

    // No coins or spikes!
    coins = [];
    spikes = [];

    // Start at the beginning
    player.x = 60;
    player.y = 300;
    player.velocityY = 0;
    player.jumping = true;
}

 // LEVEL 4 - CORP'S REVENGE
function loadLevel4() {
    portalOpeningStart = null;
    portalTraveling = false;
portalTravelStart = null;
    currentLevel = 4;
    gameWon = false;
worldWidth = 800;
cameraX = 0;
finishFlag.x = 750;
    // One flat floor
    platforms = [
        { x: 0, y: 410, width: 800, height: 40 }
    ];

    // CORP will drop the only coin
    coins = [
        { x: 416, y: 365, collected: false, hidden: true }
    ];

    spikes = [];

    // Reset CORP
    corp.x = 550;
    corp.y = 378;
    corp.defeated = false;

    // Reset player
    player.x = 60;
    player.y = 300;
    player.velocityY = 0;
    player.jumping = true;
}

 // LEVEL 5 - BEYOND THE BORDER!
function loadLevel5() {
    portalOpeningStart = null;
    portalTraveling = false;
portalTravelStart = null;
    currentLevel = 5;
    gameWon = false;

    // THREE screens wide!
    worldWidth = 2400;
    cameraX = 0;

    // A long floor and new platforms
    platforms = [
        { x: 0, y: 410, width: 2400, height: 40 },
        { x: 200, y: 330, width: 130, height: 20 },
        { x: 480, y: 250, width: 130, height: 20 },
        { x: 800, y: 330, width: 130, height: 20 },
        { x: 1100, y: 250, width: 130, height: 20 },
        { x: 1450, y: 330, width: 130, height: 20 },
        { x: 1800, y: 250, width: 130, height: 20 },
        { x: 2100, y: 330, width: 130, height: 20 }
    ];

    // Coins spread across the entire world
    coins = [
        { x: 265, y: 290, collected: false },
        { x: 545, y: 210, collected: false },
        { x: 865, y: 290, collected: false },
        { x: 1165, y: 210, collected: false },
        { x: 1515, y: 290, collected: false },
        { x: 1865, y: 210, collected: false },
        { x: 2165, y: 290, collected: false }
    ];

    // Spikes to jump over
    spikes = [
        { x: 380, y: 390, width: 40, height: 20 },
        { x: 700, y: 390, width: 40, height: 20 },
        { x: 1000, y: 390, width: 40, height: 20 },
        { x: 1350, y: 390, width: 40, height: 20 },
        { x: 1700, y: 390, width: 40, height: 20 },
        { x: 2000, y: 390, width: 40, height: 20 }
    ];

    // Move the finish flag to the end of the world
    finishFlag.x = 2330;

    // Reset the player
    player.x = 60;
    player.y = 300;
    player.velocityY = 0;
    player.jumping = true;
}
// LEVEL 6 - BORP'S BOSS BATTLE!
function loadLevel6() {
    currentLevel = 6;
    portalTraveling = false;
portalTravelStart = null;
portalOpeningStart = null;
    gameWon = false;
    worldWidth = 800;
    cameraX = 0;
    finishFlag.x = 730;
finishFlag.y = 340;
    // Borp's boss arena
platforms = [
    { x: 0, y: 410, width: 800, height: 40 },
    { x: 150, y: 320, width: 130, height: 20 },
    { x: 520, y: 320, width: 130, height: 20 }
];

spikes = [];
coins = [
    {
        x: 585,
        y: 260,
        collected: false,
        hidden: true
    }
];
// Reset Captain Pixel for the boss battle
player.x = 60;
player.y = 300;
player.velocityY = 0;
player.jumping = true;
}
// WORLD 2 - LEVEL 1: THE FROZEN LANDING!
function loadLevel7() {
    slips = [];
    currentLevel = 7;

    // RESET FIRE POWER CELEBRATION!
firePowerMaxedShown = false;
firePowerMaxedStart = 0;

// RESET THE FROZEN PORTAL!
portalIceMelted = false;
// FIRE BLAST IS READY ONLY AFTER ALL FIRE ORBS!
portalFireBlasting = false;

portalFireBlasting = false;
portalFireStart = 0;

    // START THE WORLD 2 ROCKET LANDING!
rocketLandingPlaying = true;
rocketLandingStart = performance.now();

    gameWon = false;
    portalTraveling = false;
    portalTravelStart = null;
    portalOpeningStart = null;

    // A HUGE scrolling frozen world!
    worldWidth = 3200;
    cameraX = 0;
// CLEAR OLD SPIKES FOR WORLD 2!
spikes = [];
    // Frozen portal at the far end
    finishFlag.x = 3050;
    finishFlag.y = 340;

    // Frozen ground and floating ice platforms
    platforms = [
    // Frozen ground
    { x: 0, y: 410, width: 3200, height: 40 },

    // Frozen Landing obstacle course
    { x: 250, y: 350, width: 150, height: 20 },
    { x: 550, y: 310, width: 150, height: 20 },
    { x: 850, y: 355, width: 160, height: 20 },
    { x: 1150, y: 325, width: 150, height: 20 },
    { x: 1450, y: 290, width: 160, height: 20 },
    { x: 1750, y: 350, width: 150, height: 20 },
    { x: 2050, y: 315, width: 160, height: 20 },
    { x: 2350, y: 345, width: 150, height: 20 },
    { x: 2650, y: 300, width: 160, height: 20 }
    
];

    // Fire Orbs! Each one is also a shop coin.
    coins = [
        { x: 350, y: 280, collected: false },
        { x: 720, y: 240, collected: false },
        { x: 1110, y: 290, collected: false },
        { x: 1570, y: 230, collected: false },
        { x: 2070, y: 270, collected: false },
        { x: 2620, y: 220, collected: false }
    ];

    // Captain Pixel lands on the frozen planet!
    player.x = 60;
    player.y = 300;
    player.velocityY = 0;
    player.jumping = true;
}
// WORLD 2 - LEVEL 8: FROZEN CAVERNS
function loadLevel8() {
    currentLevel = 8;

    firePowerMaxedShown = false;
    firePowerMaxedStart = 0;

    portalIceMelted = false;
    portalFireBlasting = false;
    portalFireStart = 0;

    rocketLandingPlaying = false;

    gameWon = false;
    portalTraveling = false;
    portalTravelStart = null;
    portalOpeningStart = null;

    worldWidth = 4000;
    cameraX = 0;

    spikes = [];

    finishFlag.x = 3850;
    finishFlag.y = 340;

    platforms = [
        // Ground with dangerous gaps
        { x: 0, y: 410, width: 600, height: 40 },
        { x: 750, y: 410, width: 550, height: 40 },
        { x: 1450, y: 410, width: 550, height: 40 },
        { x: 2150, y: 410, width: 550, height: 40 },
        { x: 2850, y: 410, width: 450, height: 40 },
        { x: 3450, y: 410, width: 550, height: 40 },

        // Floating ice platforms
        { x: 250, y: 340, width: 140, height: 20 },
        { x: 550, y: 350, width: 180, height: 20 },
        { x: 950, y: 310, width: 150, height: 20 },
        { x: 1250, y: 340, width: 180, height: 20 },
        { x: 1650, y: 280, width: 150, height: 20 },
        { x: 1950, y: 350, width: 180, height: 20 },
        { x: 2400, y: 300, width: 150, height: 20 },
        { x: 2650, y: 340, width: 180, height: 20 },
        { x: 3050, y: 290, width: 150, height: 20 },
        { x: 3250, y: 350, width: 180, height: 20 },
        { x: 3600, y: 320, width: 150, height: 20 }
    ];
// SPAWN SLIDING PENGUINS
slips = [];

spawnSlip(950, 410);
spawnSlip(1700, 410);
spawnSlip(2400, 410);
    // Fire orbs
    coins = [
        { x: 320, y: 280, collected: false },
        { x: 640, y: 290, collected: false },
        { x: 1025, y: 250, collected: false },
        { x: 1340, y: 280, collected: false },
        { x: 1725, y: 220, collected: false },
        { x: 2040, y: 290, collected: false },
        { x: 2475, y: 240, collected: false },
        { x: 2740, y: 280, collected: false },
        { x: 3125, y: 230, collected: false },
        { x: 3675, y: 260, collected: false }
    ];

    player.x = 60;
    player.y = 300;
    player.velocityY = 0;
    player.jumping = true;
}
// LEVEL 9 - FALLING ICICLE SYSTEM
let fallingIcicles = [];
let icicleWarnings = [];
let icicleTimer = 0;
function updateIcicles() {
   if (currentLevel !== 9 &&
    currentLevel !== 11 &&
    !(currentLevel === 12 &&
      avalancheStage === "arena" &&
      iceGiant && iceGiant.phase === 2)) return;
    icicleTimer++;

    // Create three warning signs every 5 seconds
    if (icicleTimer >= 300) {
        icicleTimer = 0;

        for (let i = -1; i <= 1; i++) {
            icicleWarnings.push({
                x: Math.max(20, Math.min(worldWidth - 20,
                    player.x + player.width / 2 + i * 100)),
                timer: 120
            });
        }
    }

    // Countdown until the icicles fall
    for (const warning of icicleWarnings) {
        warning.timer--;

        if (warning.timer === 0) {
            fallingIcicles.push({
                x: warning.x - 12,
                y: -65,
                width: 24,
                height: 65,
                speed: 3
            });
        }
    }

    icicleWarnings = icicleWarnings.filter(w => w.timer > 0);

    // Falling icicle physics
    for (const ice of fallingIcicles) {
        ice.speed += 0.45;
        ice.y += ice.speed;

        // Hit Captain Pixel
        if (
            ice.x < player.x + player.width &&
            ice.x + ice.width > player.x &&
            ice.y < player.y + player.height &&
            ice.y + ice.height > player.y
        ) {
            fallingIcicles = [];
            icicleWarnings = [];
            icicleTimer = 0;
            if (currentLevel === 12) {
    hurtArenaPlayer();
} else {
    resetPlayer();
}
            return;
        }

        // Shatter on platforms
        for (const p of platforms) {
            if (
                ice.x + ice.width > p.x &&
                ice.x < p.x + p.width &&
                ice.y + ice.height >= p.y &&
                ice.y < p.y + p.height
            ) {
                ice.destroyed = true;
                break;
            }
        }
    }

    fallingIcicles = fallingIcicles.filter(
        ice => !ice.destroyed && ice.y < canvas.height + 100
    );
}
function drawIcicles() {
    if (currentLevel !== 9 &&
    currentLevel !== 11 &&
    !(currentLevel === 12 &&
      avalancheStage === "arena" &&
      iceGiant && iceGiant.phase === 2)) return;

    ctx.save();

    // Flashing yellow warning signs
    for (const warning of icicleWarnings) {
        const x = warning.x - cameraX;
        const y = 155;

        if (Math.floor(warning.timer / 8) % 2 === 0) {
            ctx.fillStyle = "#ffdd00";
            ctx.strokeStyle = "#ff8800";
            ctx.lineWidth = 3;

            ctx.beginPath();
            ctx.moveTo(x, y - 20);
            ctx.lineTo(x - 17, y + 12);
            ctx.lineTo(x + 17, y + 12);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = "#000000";
            ctx.font = "bold 22px Arial";
            ctx.textAlign = "center";
            ctx.fillText("!", x, y + 7);

            // Warning line showing the danger zone
            ctx.strokeStyle = "rgba(255, 220, 0, 0.4)";
            ctx.setLineDash([6, 8]);

            ctx.beginPath();
            ctx.moveTo(x, y + 20);
            ctx.lineTo(x, canvas.height);
            ctx.stroke();

            ctx.setLineDash([]);
        }
    }

    // Falling ice spikes
    for (const ice of fallingIcicles) {
        const x = ice.x - cameraX;

        ctx.fillStyle = "#8ceaff";
        ctx.strokeStyle = "#000000";
ctx.lineWidth = 3;

        ctx.beginPath();
        ctx.moveTo(x, ice.y);
        ctx.lineTo(x + ice.width, ice.y);
        ctx.lineTo(x + ice.width / 2, ice.y + ice.height);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Shiny ice edge
        ctx.fillStyle = "#e5faff";
        ctx.beginPath();
        ctx.moveTo(x, ice.y);
        ctx.lineTo(x + 7, ice.y);
        ctx.lineTo(x + ice.width / 2, ice.y + ice.height);
        ctx.closePath();
        ctx.fill();
    }

    ctx.restore();
}
// WORLD 2 - LEVEL 9: ICICLE CANYON
function loadLevel9() {
    loadLevel8();

    currentLevel = 9;
    fallingIcicles = [];
icicleWarnings = [];
icicleTimer = 0;
    worldWidth = 5000;

    finishFlag.x = 4850;
    finishFlag.y = 340;

    platforms = [
        // Frozen ground
        { x: 0, y: 410, width: 500, height: 40 },
        { x: 850, y: 410, width: 450, height: 40 },
        { x: 1650, y: 410, width: 450, height: 40 },
        { x: 2500, y: 410, width: 400, height: 40 },
        { x: 3350, y: 410, width: 450, height: 40 },
        { x: 4300, y: 410, width: 700, height: 40 },

        // Ice stepping stones
        { x: 550, y: 350, width: 100, height: 20 },
        { x: 700, y: 310, width: 100, height: 20 },
        { x: 1350, y: 340, width: 100, height: 20 },
        { x: 1500, y: 290, width: 100, height: 20 },
        { x: 2150, y: 350, width: 100, height: 20 },
        { x: 2300, y: 300, width: 120, height: 20 },
        { x: 2950, y: 340, width: 100, height: 20 },
        { x: 3100, y: 280, width: 150, height: 20 },
        { x: 3850, y: 350, width: 100, height: 20 },
        { x: 4000, y: 300, width: 100, height: 20 },
        { x: 4150, y: 250, width: 100, height: 20 }
    ];

    slips = [];

    spawnSlip(1000, 410);
    spawnSlip(1800, 410);
    spawnSlip(2650, 410);
    spawnSlip(3500, 410);
    spawnSlip(4500, 410);
    spawnSlip(4700, 410);

    coins = [
        { x: 600, y: 290, collected: false },
        { x: 750, y: 250, collected: false },
        { x: 1400, y: 280, collected: false },
        { x: 1550, y: 230, collected: false },
        { x: 2200, y: 290, collected: false },
        { x: 2360, y: 240, collected: false },
        { x: 3000, y: 280, collected: false },
        { x: 3175, y: 220, collected: false },
        { x: 4050, y: 240, collected: false },
        { x: 4200, y: 190, collected: false }
    ];

    player.x = 60;
    player.y = 300;
    player.velocityY = 0;
    player.jumping = true;
}
// ICE WOLF ENEMIES
let iceWolves = [];

function spawnIceWolf(x) {
    iceWolves.push({
        x: x,
        y: 370,
        width: 65,
        height: 40,
        speed: 6.5,
        direction: -1,
        state: "stalking",
        timer: 0,
        homeX: x,
        velocityY: 0
    });
}
function updateIceWolves() {
    if (currentLevel !== 10 &&
    !(currentLevel === 12 && avalancheStage === "ravine")) return;

    for (const wolf of iceWolves) {
        const distance = player.x - wolf.x;

        // STALKING FROM THE FOREST
        // CREATURE RESEARCH DISCOVERY
if (Math.abs(distance) < 300 && !developerMode) {
    discoverCreature("iceWolf");
}
        if (wolf.state === "stalking") {
            if (Math.abs(distance) < 300) {
                wolf.state = "warning";
                wolf.timer = 60;
            }
        }

        // EYES TURN RED
        else if (wolf.state === "warning") {
            wolf.timer--;

            if (wolf.timer <= 0) {
                wolf.state = "chasing";
                wolf.timer = 300;
            }
        }

        // ATTACK CAPTAIN PIXEL
        else if (wolf.state === "chasing") {
            wolf.timer--;

            wolf.direction = player.x > wolf.x ? 1 : -1;

            const nextX = wolf.x +
                wolf.direction * wolf.speed;

            // Prevent wolves from running into pits
            const safeGround = platforms.some(p =>
                p.y === 410 &&
                nextX >= p.x &&
                nextX + wolf.width <= p.x + p.width
            );

            // DASH AND REST ATTACK PATTERN
const dashing = (300 - wolf.timer) % 180 < 60;

if (safeGround && dashing) {
    wolf.x = nextX;
}

            // Collision with Captain Pixel
            if (
                player.x < wolf.x + wolf.width &&
                player.x + player.width > wolf.x &&
                player.y < wolf.y + wolf.height &&
                player.y + player.height > wolf.y
            ) {
                for (const w of iceWolves) {
                    w.x = w.homeX;
                    w.state = "stalking";
                    w.timer = 0;
                }

                resetPlayer();
                return;
            }

            // Retreat into the forest
            if (wolf.timer <= 0) {
                wolf.state = "retreating";
                wolf.timer = 180;
            }
        }

        // PREPARE ANOTHER AMBUSH
        else if (wolf.state === "retreating") {
            wolf.timer--;

            if (wolf.timer <= 0) {
                wolf.x = wolf.homeX;
                wolf.state = "stalking";
            }
        }
    }
}
function drawIceWolves() {
    if (currentLevel !== 10 && currentLevel !== 12) return;

    for (const wolf of iceWolves) {
        ctx.save();
        ctx.translate(wolf.x - cameraX + 32, wolf.y + 20);

        // Hidden in the forest
        if (wolf.state !== "chasing") {
            ctx.shadowBlur = 12;
            ctx.shadowColor = wolf.state === "warning"
                ? "red" : "cyan";

            ctx.fillStyle = wolf.state === "warning"
                ? "#ff2222" : "#66ffff";

            ctx.fillRect(-10, -8, 7, 4);
            ctx.fillRect(5, -8, 7, 4);

            ctx.restore();
            continue;
        }

        ctx.scale(wolf.direction, 1);

        // Animated running legs
        const dashing = (300 - wolf.timer) % 180 < 60;

const run = dashing
    ? Math.sin(performance.now() / 65) * 9
    : 0;

        ctx.strokeStyle = "#7898ad";
        ctx.lineWidth = 7;
        ctx.lineCap = "round";

        for (let i = 0; i < 4; i++) {
            const x = -20 + i * 12;
            ctx.beginPath();
            ctx.moveTo(x, 5);
            ctx.lineTo(x + run * (i % 2 ? 1 : -1), 17);
            ctx.stroke();
        }

        // Bushy tail
        ctx.fillStyle = "#a4c7db";
        ctx.beginPath();
        ctx.moveTo(-23, -5);
        ctx.lineTo(-43, -23);
        ctx.lineTo(-36, 2);
        ctx.lineTo(-23, 8);
        ctx.fill();

        // Wolf body
        ctx.fillStyle = "#b9d8e8";
        ctx.beginPath();
        ctx.ellipse(-5, 0, 26, 12, 0, 0, Math.PI * 2);
        ctx.fill();

        // Head and snout
        ctx.fillStyle = "#d9f3ff";
        ctx.beginPath();
        ctx.moveTo(8, -9);
        ctx.lineTo(15, -20);
        ctx.lineTo(27, -16);
        ctx.lineTo(39, -3);
        ctx.lineTo(36, 5);
        ctx.lineTo(17, 8);
        ctx.closePath();
        ctx.fill();

        // Pointed ears
        ctx.beginPath();
        ctx.moveTo(10, -14);
        ctx.lineTo(10, -29);
        ctx.lineTo(22, -17);
        ctx.lineTo(25, -28);
        ctx.lineTo(29, -13);
        ctx.closePath();
        ctx.fill();

        // Black nose
        ctx.fillStyle = "#07121c";
        ctx.fillRect(34, -5, 6, 5);

        // Sharp teeth
        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.moveTo(25, 3);
        ctx.lineTo(29, 11);
        ctx.lineTo(32, 3);
        ctx.fill();

        // Glowing red eye
        ctx.shadowColor = "red";
        ctx.shadowBlur = 10;
        ctx.fillStyle = "#ff2222";
        ctx.fillRect(23, -13, 6, 4);

        ctx.restore();
    }
}
// WORLD 2 - LEVEL 10: THE FROZEN FOREST
function loadLevel10() {
    loadLevel8();

    currentLevel = 10;
    iceWolves = [];

spawnIceWolf(600);
spawnIceWolf(1500);
spawnIceWolf(1900);
spawnIceWolf(2700);
spawnIceWolf(3800);
spawnIceWolf(4200);
    worldWidth = 4500;

    finishFlag.x = 4350;
    finishFlag.y = 340;

    platforms = [
        // Snow-covered forest floor
        { x: 0, y: 410, width: 1000, height: 40 },
        { x: 1150, y: 410, width: 950, height: 40 },
        { x: 2250, y: 410, width: 950, height: 40 },
        { x: 3350, y: 410, width: 1150, height: 40 },

        // Safe platforms above the wolves
        { x: 350, y: 320, width: 160, height: 20 },
        { x: 750, y: 340, width: 160, height: 20 },
        { x: 1400, y: 320, width: 160, height: 20 },
        { x: 1800, y: 300, width: 160, height: 20 },
        { x: 2500, y: 320, width: 160, height: 20 },
        { x: 2900, y: 300, width: 160, height: 20 },
        { x: 3600, y: 320, width: 160, height: 20 },
        { x: 4000, y: 340, width: 160, height: 20 }
    ];

    slips = [];

    coins = [
        { x: 430, y: 260, collected: false },
        { x: 830, y: 240, collected: false },
        { x: 1050, y: 300, collected: false },
        { x: 1480, y: 260, collected: false },
        { x: 1880, y: 230, collected: false },
        { x: 2180, y: 300, collected: false },
        { x: 2580, y: 260, collected: false },
        { x: 2980, y: 240, collected: false },
        { x: 3680, y: 260, collected: false },
        { x: 4080, y: 230, collected: false }
    ];

    player.x = 60;
    player.y = 300;
    player.velocityY = 0;
    player.jumping = true;
}
// WORLD 2 - LEVEL 11: THE FORGOTTEN ICE CAVE
function loadLevel11() {
    loadLevel8();

    currentLevel = 11;
    fallingIcicles = [];
icicleWarnings = [];
icicleTimer = 0;
    worldWidth = 4800;

    finishFlag.x = 4650;
    finishFlag.y = 340;

    platforms = [
        { x: 0, y: 410, width: 4800, height: 40 },

        { x: 450, y: 340, width: 160, height: 20 },
        { x: 900, y: 340, width: 160, height: 20 },
        { x: 1350, y: 340, width: 160, height: 20 },
        { x: 1800, y: 340, width: 160, height: 20 },
        { x: 2250, y: 340, width: 160, height: 20 },
        { x: 2700, y: 340, width: 160, height: 20 },
        { x: 3150, y: 340, width: 160, height: 20 },
        { x: 3600, y: 340, width: 160, height: 20 },
        { x: 4050, y: 340, width: 160, height: 20 }
    ];

    spikes = [];
    slips = [];

    spawnSlip(750, 410);
    spawnSlip(1200, 410);
    spawnSlip(2100, 410);
    spawnSlip(3000, 410);
    spawnSlip(3900, 410);
    spawnSlip(4400, 410);

    coins = [];

    for (let i = 0; i < 9; i++) {
        coins.push({
            x: 530 + i * 450,
            y: 285,
            collected: false
        });
    }

    coins.push({
        x: 4500,
        y: 350,
        collected: false
    });

    player.x = 60;
    player.y = 300;
    player.velocityY = 0;
    player.jumping = true;
}
// WORLD 2 FINALE - THE AVALANCHE
let avalancheStage = "ravine";
let avalancheTimer = 0;
let avalancheSnow = [];

let spaceRayUnlocked = false;
let arenaHearts = 3;
let arenaCheckpoint = 0;
let arenaWave = 0;
function updateAvalanche() {
    if (currentLevel !== 12) return;

    // Trigger the avalanche
    if (avalancheStage === "ravine" && player.x > 2100) {
        avalancheStage = "avalanche";
        avalancheTimer = 0;
        avalancheSnow = [];

        slips = [];
        iceWolves = [];
    }

    if (avalancheStage === "avalanche") {
        avalancheTimer++;

        // Create flying snow and ice
        for (let i = 0; i < 12; i++) {
            avalancheSnow.push({
                x: Math.random() * canvas.width - 300,
                y: Math.random() * canvas.height - 200,
                size: 10 + Math.random() * 40,
                speed: 8 + Math.random() * 12
            });
        }

        for (const snow of avalancheSnow) {
            snow.x += snow.speed;
            snow.y += snow.speed * 0.5;
        }

        avalancheSnow = avalancheSnow.filter(snow =>
            snow.x < canvas.width + 100 &&
            snow.y < canvas.height + 100
        );

        // Enter the hidden arena
        if (avalancheTimer >= 180) {
            avalancheStage = "arena";

            worldWidth = canvas.width;
            cameraX = 0;

            platforms = [
                {
                    x: 0,
                    y: 410,
                    width: canvas.width,
                    height: 40
                },
                { x: 150, y: 320, width: 150, height: 20 },
                { x: 500, y: 320, width: 150, height: 20 }
            ];

            player.x = 80;
            player.y = 300;
            player.velocityY = 0;
            player.jumping = true;

            spaceRayUnlocked = true;
            arenaHearts = 3;
            arenaCheckpoint = 1;
            arenaWave = 0;

            avalancheSnow = [];
        }
    }
}
let arenaInvincibility = 0;

function hurtArenaPlayer() {
    if (currentLevel !== 12) return;
    if (avalancheStage !== "arena") return;
    if (arenaInvincibility > 0) return;

    arenaHearts--;
    arenaInvincibility = 120;

    if (arenaHearts <= 0) {
        arenaRestartPending = true;
    }
}

function restartArenaCheckpoint() {
    arenaHearts = 3;
    arenaInvincibility = 120;

    player.x = 80;
    player.y = 300;
    player.velocityY = 0;
    player.jumping = true;

    arenaEnemies = [];
    arenaWaveActive = false;
    arenaWaveTimer = 120;

    rayShots = [];
    rayCooldown = 0;

    arenaWave = arenaCheckpoint === 2 ? 5 : 0;
    // Reset the Ice Giant battle
iceGiant = null;
giantSnowballs = [];
giantFists = [];
giantShards = [];
giantAttackTimer = 0;

fallingIcicles = [];
icicleWarnings = [];
icicleTimer = 0;
}
// SPACE RAY WEAPON
let rayShots = [];
let rayCooldown = 0;
let rayFiring = false;
let rayMouseX = 0;
let rayMouseY = 0;

canvas.addEventListener("mousemove", e => {
    const rect = canvas.getBoundingClientRect();

    rayMouseX = (e.clientX - rect.left) *
        canvas.width / rect.width;

    rayMouseY = (e.clientY - rect.top) *
        canvas.height / rect.height;
});

canvas.addEventListener("mousedown", e => {
    if (e.button === 0) rayFiring = true;
});

window.addEventListener("mouseup", () => {
    rayFiring = false;
});

window.addEventListener("blur", () => {
    rayFiring = false;
});

function updateSpaceRay() {
    if (currentLevel !== 12 ||
        avalancheStage !== "arena" ||
        !spaceRayUnlocked) return;

    if (rayCooldown > 0) rayCooldown--;

    if (rayFiring && rayCooldown <= 0) {
        const x = player.x + player.width / 2;
        const y = player.y + player.height / 2;

        const angle = Math.atan2(
            rayMouseY - y,
            rayMouseX + cameraX - x
        );

        rayShots.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * 14,
            vy: Math.sin(angle) * 14,
            damage: 10
        });

        rayCooldown = 45;
    }

    for (const shot of rayShots) {
        shot.x += shot.vx;
        shot.y += shot.vy;
    }

    rayShots = rayShots.filter(shot =>
        shot.x >= 0 &&
        shot.x <= worldWidth &&
        shot.y >= 0 &&
        shot.y <= canvas.height
    );
}
function drawSpaceRay() {
    if (currentLevel !== 12 ||
        avalancheStage !== "arena" ||
        !spaceRayUnlocked) return;

    ctx.save();

    const x = player.x + player.width / 2 - cameraX;
    const y = player.y + player.height / 2;

    const angle = Math.atan2(
        rayMouseY - y,
        rayMouseX - x
    );

    // Draw the Space Ray gun
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);

    // Handle
    ctx.fillStyle = "#536b80";
    ctx.fillRect(5, 0, 8, 15);

    // Main weapon
    ctx.fillStyle = "#a8c4d8";
    ctx.fillRect(0, -7, 30, 14);

    // Energy chamber
    ctx.fillStyle = "#00eeff";
    ctx.fillRect(8, -4, 15, 8);

    // Glowing barrel
    ctx.fillStyle = "#aaffff";
    ctx.fillRect(28, -5, 8, 10);

    ctx.restore();

    // Draw energy blasts
    for (const shot of rayShots) {
        ctx.strokeStyle = "#00eeff";
        ctx.lineWidth = 6;

        ctx.beginPath();
        ctx.moveTo(shot.x - cameraX, shot.y);
        ctx.lineTo(
            shot.x - cameraX - shot.vx,
            shot.y - shot.vy
        );
        ctx.stroke();

        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2;
        ctx.stroke();
    }

    ctx.restore();
}
// ARENA ENEMY RUSH
let arenaEnemies = [];
let arenaWaveTimer = 120;
let arenaWaveActive = false;

function spawnArenaEnemy(name, x, health, speed, width, height) {
    arenaEnemies.push({
        name: name,
        x: x,
        y: 410 - height,
        width: width,
        height: height,
        health: health,
        maxHealth: health,
        speed: speed,
        direction: -1,
        flashTimer: 0,
        timer: 0
    });
}

function spawnArenaWave() {
    arenaEnemies = [];

    // WAVE 1 - ZORP
    if (arenaWave === 0) {
        spawnArenaEnemy("Zorp", 650, 30, 2, alien.width, alien.height);
    }

    // WAVE 2 - CORP (NO COINS)
    else if (arenaWave === 1) {
        spawnArenaEnemy("Corp", 650, 50, 3, corp.width, corp.height);
    }

    // WAVE 3 - BORP
    else if (arenaWave === 2) {
        spawnArenaEnemy("Borp", 650, 4, 2, borp.width, borp.height);
    }

    // WAVE 4 - SLIPS
    else if (arenaWave === 3) {
        spawnArenaEnemy("Slip", 500, 30, 5, 44, 24);
spawnArenaEnemy("Slip", 700, 30, 5, 44, 24);
    }

    // WAVE 5 - ICE WOLF
    else if (arenaWave === 4) {
        spawnArenaEnemy("Ice Wolf", 650, 80, 6.5, 65, 40);
    }

    arenaWaveActive = true;
}
function updateArenaEnemies() {
    if (currentLevel !== 12 ||
        avalancheStage !== "arena") return;

    // Ice Giant will have its own battle system
    if (arenaWave >= 5) return;

    // Wait before spawning the next wave
    if (!arenaWaveActive) {
        arenaWaveTimer--;

        if (arenaWaveTimer <= 0) {
            spawnArenaWave();
        }

        return;
    }

    for (const enemy of arenaEnemies) {
        enemy.timer++;

        if (enemy.flashTimer > 0) {
            enemy.flashTimer--;
        }

        enemy.direction = player.x > enemy.x ? 1 : -1;

        let moving = true;

        // Ice Wolf dash and rest pattern
        if (enemy.name === "Ice Wolf") {
            moving = enemy.timer % 180 < 60;
        }

        // Move toward Captain Pixel
        if (moving) {
            enemy.x += enemy.direction * enemy.speed;
        }

        enemy.x = Math.max(20, Math.min(
            worldWidth - enemy.width - 20,
            enemy.x
        ));

        // Space Ray damage
        for (const shot of rayShots) {
    if (enemy.name === "Borp") continue;
    if (shot.used) continue;

            if (
                shot.x > enemy.x &&
                shot.x < enemy.x + enemy.width &&
                shot.y > enemy.y &&
                shot.y < enemy.y + enemy.height
            ) {
                enemy.health -= shot.damage;
                enemy.flashTimer = 6;
                shot.used = true;
            }
        }
// BORP STOMP ATTACK
if (
    enemy.name === "Borp" &&
    enemy.health > 0 &&
    enemy.flashTimer <= 0 &&
    player.velocityY > 0 &&
    player.x + player.width > enemy.x &&
    player.x < enemy.x + enemy.width &&
    player.y + player.height >= enemy.y &&
    player.y + player.height <= enemy.y + 25
) {
    enemy.health--;
    enemy.flashTimer = 15;

    player.y = enemy.y - player.height;
    player.velocityY = -12;
    player.jumping = true;

    continue;
}
        // Enemy contact damage
        if (
            enemy.health > 0 &&
            player.x < enemy.x + enemy.width &&
            player.x + player.width > enemy.x &&
            player.y < enemy.y + enemy.height &&
            player.y + player.height > enemy.y
        ) {
            hurtArenaPlayer();
        }
    }

    rayShots = rayShots.filter(shot => !shot.used);

    arenaEnemies = arenaEnemies.filter(
        enemy => enemy.health > 0
    );

    // Wave completed
    if (arenaEnemies.length === 0 && arenaWaveActive) {
        arenaWave++;
        arenaWaveActive = false;
        arenaWaveTimer = 120;

        // Checkpoint before the Ice Giant
        if (arenaWave === 5) {
            arenaCheckpoint = 2;
            arenaHearts = 3;
            rayShots = [];
        }
    }
}
function drawArenaEnemies(drawZorp, drawCorp, drawBorp) {
    if (currentLevel !== 12 ||
        avalancheStage !== "arena") return;

    for (const enemy of arenaEnemies) {
        ctx.save();

        if (enemy.flashTimer > 0) {
            ctx.globalAlpha = 0.5;
        }

        if (enemy.name === "Zorp") {
            drawZorp(enemy);
        }

        else if (enemy.name === "Corp") {
            drawCorp(enemy);
        }

        else if (enemy.name === "Borp") {
            drawBorp(enemy);
        }
else if (enemy.name === "Ice Wolf") {
    const originalWolves = iceWolves;

    iceWolves = [{
        ...enemy,
        state: "chasing",
        timer: 300 - enemy.timer % 180
    }];

    drawIceWolves();

    iceWolves = originalWolves;
}
        else if (enemy.name === "Slip") {
    const originalSlips = slips;

    slips = [enemy];

    drawSlips();

    slips = originalSlips;
}

        ctx.restore();

        // Enemy health bar
        const x = enemy.x - cameraX;

        ctx.fillStyle = "#331111";
        ctx.fillRect(x, enemy.y - 15, enemy.width, 7);

        ctx.fillStyle = "#ff3333";
        ctx.fillRect(
            x,
            enemy.y - 15,
            enemy.width * enemy.health / enemy.maxHealth,
            7
        );
    }

    // Wave counter
    ctx.save();
    ctx.textAlign = "center";
    ctx.font = "bold 24px Arial";
    ctx.fillStyle = "#ffffff";

    ctx.fillText(
        "WAVE " + Math.min(arenaWave + 1, 6) + " / 6",
        canvas.width / 2,
        85
    );

    ctx.restore();
}
function startIceGiantMusic() {
    const music = document.getElementById("backgroundMusic");

    const wasPlaying = !music.paused;

    music.pause();
    music.src = "audio/ice-giant-boss.wav";
    music.loop = true;
    music.currentTime = 0;

    if (wasPlaying) {
        music.play().catch(() => {});
    }
}
// WORLD 2 FINAL BOSS - THE ICE GIANT
let iceGiant = null;
let arenaRestartPending = false;
let giantSnowballs = [];
let giantFists = [];
let giantShards = [];
let giantAttackTimer = 0;

function spawnIceGiant() {
    iceGiant = {
        x: canvas.width - 240,
        y: 190,
        width: 180,
        height: 220,
        health: 300,
        maxHealth: 300,
        phase: 1,
        direction: -1,
        flashTimer: 0
    };

    giantSnowballs = [];
    giantFists = [];
    giantShards = [];
    giantAttackTimer = 0;

    startIceGiantMusic();
}
function drawIceGiant() {
    if (currentLevel !== 12 || !iceGiant) return;

    ctx.save();

    ctx.translate(
        iceGiant.x - cameraX,
        iceGiant.y
    );
    // ICE GIANT CAPTURE ANIMATION
if (iceGiantCaptureStart !== null) {
    const progress = Math.min(
        (performance.now() - iceGiantCaptureStart) / 3000,
        1
    );

    const scale = 1 - progress;

    ctx.translate(90, 110);
    ctx.scale(scale, scale);
    ctx.translate(-90, -110);
}

    const ice = ctx.createLinearGradient(0, 0, 180, 220);
    ice.addColorStop(0, "#d5faff");
    ice.addColorStop(0.5, "#65bddd");
    ice.addColorStop(1, "#245a85");

    ctx.fillStyle = ice;
    ctx.strokeStyle = "#163c60";
    ctx.lineWidth = 4;

    // Giant legs
    ctx.fillRect(35, 145, 45, 75);
    ctx.strokeRect(35, 145, 45, 75);

    ctx.fillRect(100, 145, 45, 75);
    ctx.strokeRect(100, 145, 45, 75);

    // Massive armored body
    ctx.fillRect(25, 65, 130, 100);
    ctx.strokeRect(25, 65, 130, 100);

    // Shoulders
    ctx.fillRect(0, 60, 45, 55);
    ctx.fillRect(135, 60, 45, 55);

    // Giant fists
    ctx.fillRect(-10, 110, 50, 60);
    ctx.strokeRect(-10, 110, 50, 60);

    ctx.fillRect(140, 110, 50, 60);
    ctx.strokeRect(140, 110, 50, 60);

    // Head
    ctx.fillRect(45, 5, 90, 70);
    ctx.strokeRect(45, 5, 90, 70);

    // Ice crown
    ctx.beginPath();
    ctx.moveTo(45, 10);
    ctx.lineTo(55, -20);
    ctx.lineTo(75, 5);
    ctx.lineTo(90, -30);
    ctx.lineTo(105, 5);
    ctx.lineTo(125, -20);
    ctx.lineTo(135, 10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Glowing eyes
    ctx.shadowBlur = 15;
    ctx.shadowColor = iceGiant.phase === 1
        ? "cyan" : "red";

    ctx.fillStyle = iceGiant.phase === 1
        ? "#00ffff" : "#ff3333";

    ctx.fillRect(57, 30, 23, 12);
    ctx.fillRect(100, 30, 23, 12);

    ctx.shadowBlur = 0;

    // Angry eyebrows
    ctx.strokeStyle = "#163c60";
    ctx.lineWidth = 6;

    ctx.beginPath();
    ctx.moveTo(53, 20);
    ctx.lineTo(82, 30);
    ctx.moveTo(127, 20);
    ctx.lineTo(98, 30);
    ctx.stroke();

    // Mouth
    ctx.fillStyle = "#163c60";
    ctx.fillRect(70, 53, 40, 9);

    // Glowing chest crystal
    ctx.fillStyle = iceGiant.phase === 1
        ? "#00ffff" : "#ff3333";

    ctx.beginPath();
    ctx.moveTo(90, 85);
    ctx.lineTo(115, 115);
    ctx.lineTo(90, 145);
    ctx.lineTo(65, 115);
    ctx.closePath();
    ctx.fill();

    ctx.restore();

    // Boss health bar
    ctx.save();

    ctx.fillStyle = "#111827";
    ctx.fillRect(150, 115, 500, 22);

    ctx.fillStyle = iceGiant.phase === 1
        ? "#00bfff" : "#ff3333";

    ctx.fillRect(
        150, 115,
        500 * iceGiant.health / iceGiant.maxHealth,
        22
    );

    ctx.textAlign = "center";
    ctx.font = "bold 22px Arial";
    ctx.fillStyle = "white";

    ctx.fillText(
        "ICE GIANT - PHASE " + iceGiant.phase,
        canvas.width / 2,
        108
    );

    ctx.restore();
}
function updateGiantSnowballs() {
    if (!iceGiant) return;

    // Throw a snowball every 2 seconds
    if (iceGiant.phase === 1 &&
        giantAttackTimer % 120 === 0) {

        const x = iceGiant.x + 20;
        const y = iceGiant.y + 130;

        const angle = Math.atan2(
            player.y + player.height / 2 - y,
            player.x + player.width / 2 - x
        );

        giantSnowballs.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * 5,
            vy: Math.sin(angle) * 5,
            radius: 22,
            reflected: false,
            destroyed: false
        });
    }

    for (const ball of giantSnowballs) {
        ball.x += ball.vx;
        ball.y += ball.vy;

        // Reflect snowballs with the Space Ray
        if (!ball.reflected) {
            for (const shot of rayShots) {
                if (shot.used) continue;

                if (Math.hypot(
                    shot.x - ball.x,
                    shot.y - ball.y
                ) < ball.radius + 8) {

                    ball.reflected = true;
                    shot.used = true;

                    const angle = Math.atan2(
                        iceGiant.y + iceGiant.height / 2 - ball.y,
                        iceGiant.x + iceGiant.width / 2 - ball.x
                    );

                    ball.vx = Math.cos(angle) * 12;
                    ball.vy = Math.sin(angle) * 12;

                    break;
                }
            }
        }

        // Reflected snowball hits the giant
        if (ball.reflected) {
            if (
                ball.x > iceGiant.x &&
                ball.x < iceGiant.x + iceGiant.width &&
                ball.y > iceGiant.y &&
                ball.y < iceGiant.y + iceGiant.height
            ) {
                iceGiant.health -= 50;
                iceGiant.flashTimer = 10;
                ball.destroyed = true;
            }
        }

        // Snowball hits Captain Pixel
        else if (
            ball.x + ball.radius > player.x &&
            ball.x - ball.radius < player.x + player.width &&
            ball.y + ball.radius > player.y &&
            ball.y - ball.radius < player.y + player.height
        ) {
            hurtArenaPlayer();
            ball.destroyed = true;
        }
    }

    giantSnowballs = giantSnowballs.filter(ball =>
        !ball.destroyed &&
        ball.x > -50 &&
        ball.x < worldWidth + 50 &&
        ball.y > -50 &&
        ball.y < canvas.height + 50
    );

    rayShots = rayShots.filter(shot => !shot.used);
}
function drawGiantSnowballs() {
    if (currentLevel !== 12 || !iceGiant) return;

    ctx.save();

    for (const ball of giantSnowballs) {
        const x = ball.x - cameraX;
        const y = ball.y;

        ctx.shadowBlur = ball.reflected ? 15 : 0;
        ctx.shadowColor = "#00ffff";

        ctx.fillStyle = ball.reflected
            ? "#66ffff" : "#ffffff";

        ctx.strokeStyle = "#78b9df";
        ctx.lineWidth = 3;

        ctx.beginPath();
        ctx.arc(x, y, ball.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Snowball texture
        ctx.shadowBlur = 0;
        ctx.fillStyle = "#b4d8ed";

        ctx.beginPath();
        ctx.arc(x - 8, y - 5, 5, 0, Math.PI * 2);
        ctx.arc(x + 7, y + 8, 4, 0, Math.PI * 2);
        ctx.fill();
    }

    ctx.restore();
}
function updateGiantFists() {
    if (!iceGiant || iceGiant.phase !== 2) return;

    // Launch a fist every 2 seconds
    if (giantAttackTimer % 120 === 0) {
        const x = iceGiant.x + 15;
        const y = iceGiant.y + 140;

        giantFists.push({
            x: x,
            y: y,
            vx: player.x < x ? -9 : 9,
            size: 50,
            hitPlayer: false
        });
    }

    for (const fist of giantFists) {
        fist.x += fist.vx;

        // Fist hits Captain Pixel
        if (
            !fist.hitPlayer &&
            fist.x < player.x + player.width &&
            fist.x + fist.size > player.x &&
            fist.y < player.y + player.height &&
            fist.y + fist.size > player.y
        ) {
            hurtArenaPlayer();
            fist.hitPlayer = true;
        }

        // Fist explodes against the wall
        if (
            fist.x <= 20 ||
            fist.x + fist.size >= worldWidth - 20
        ) {
            fist.destroyed = true;

            // Explosion of 12 ice shards
            for (let i = 0; i < 12; i++) {
                const angle = i * Math.PI * 2 / 12;

                giantShards.push({
                    x: fist.x + fist.size / 2,
                    y: fist.y + fist.size / 2,
                    vx: Math.cos(angle) * 6,
                    vy: Math.sin(angle) * 6,
                    life: 150
                });
            }
        }
    }

    giantFists = giantFists.filter(
        fist => !fist.destroyed
    );

    // Flying ice shards
    for (const shard of giantShards) {
        shard.x += shard.vx;
        shard.y += shard.vy;
        shard.life--;

        if (
            shard.x > player.x &&
            shard.x < player.x + player.width &&
            shard.y > player.y &&
            shard.y < player.y + player.height
        ) {
            hurtArenaPlayer();
            shard.life = 0;
        }
    }

    giantShards = giantShards.filter(shard =>
        shard.life > 0 &&
        shard.x > 0 &&
        shard.x < worldWidth &&
        shard.y > 0 &&
        shard.y < canvas.height
    );
}
function drawGiantFists() {
    if (currentLevel !== 12 || !iceGiant) return;

    ctx.save();

    // Flying ice fists
    for (const fist of giantFists) {
        const x = fist.x - cameraX;
        const y = fist.y;

        ctx.fillStyle = "#8dd9f5";
        ctx.strokeStyle = "#245a85";
        ctx.lineWidth = 4;

        ctx.fillRect(x, y, fist.size, fist.size);
        ctx.strokeRect(x, y, fist.size, fist.size);

        // Frozen knuckles
        ctx.fillStyle = "#d5faff";

        for (let i = 0; i < 4; i++) {
            ctx.fillRect(x + 3 + i * 12, y + 5, 9, 18);
        }

        // Ice trail
        ctx.fillStyle = "rgba(150,230,255,0.4)";

        for (let i = 1; i <= 5; i++) {
            ctx.fillRect(
                x - fist.vx * i,
                y + i * 4,
                20,
                40 - i * 5
            );
        }
    }

    // Sharp flying ice shards
    for (const shard of giantShards) {
        ctx.save();

        ctx.translate(shard.x - cameraX, shard.y);
        ctx.rotate(Math.atan2(shard.vy, shard.vx));

        ctx.fillStyle = "#c5f5ff";
        ctx.strokeStyle = "#489bc4";
        ctx.lineWidth = 2;

        ctx.beginPath();
        ctx.moveTo(14, 0);
        ctx.lineTo(-9, -5);
        ctx.lineTo(-5, 0);
        ctx.lineTo(-9, 5);
        ctx.closePath();

        ctx.fill();
        ctx.stroke();

        ctx.restore();
    }

    ctx.restore();
}
function updateIceGiant() {
    if (currentLevel !== 12 ||
        avalancheStage !== "arena" ||
        arenaWave !== 5) return;

    if (!iceGiant) {
        spawnIceGiant();
    }
    // CREATURE RESEARCH DISCOVERY
if (iceGiant && !developerMode) {
    discoverCreature("iceGiant");
}
// STOP ATTACKS DURING CAPTURE
if (iceGiantCaptureStart !== null) {
    giantSnowballs = [];
    giantFists = [];
    giantShards = [];
    fallingIcicles = [];
    icicleWarnings = [];

    if (performance.now() - iceGiantCaptureStart < 3000) {
        return;
    }
}
    giantAttackTimer++;

    if (iceGiant.flashTimer > 0) {
        iceGiant.flashTimer--;
    }

    // PHASE 1 - SNOWBALL ASSAULT
    if (iceGiant.phase === 1) {
        updateGiantSnowballs();
    }

    // PHASE 2 - FROZEN FURY
    if (iceGiant.phase === 2) {
        updateGiantFists();
        updateIcicles();
    }

    // Space Ray damage
    for (const shot of rayShots) {
        if (shot.used) continue;

        if (
            shot.x > iceGiant.x &&
            shot.x < iceGiant.x + iceGiant.width &&
            shot.y > iceGiant.y &&
            shot.y < iceGiant.y + iceGiant.height
        ) {
            iceGiant.health -= shot.damage;
            iceGiant.flashTimer = 6;
            shot.used = true;
        }
    }

    rayShots = rayShots.filter(shot => !shot.used);
// ICE GIANT CAPTURE TIMER
if (iceGiantCaptureStart !== null) {
    if (performance.now() - iceGiantCaptureStart >= 3000) {
        iceGiantCaptureStart = null;
        iceGiant.health = 0;
    } else {
        return;
    }
}
    // PHASE TRANSITION
    if (iceGiant.health <= 0) {
        if (iceGiant.phase === 1) {
            iceGiant.phase = 2;
            iceGiant.health = 500;
            iceGiant.maxHealth = 500;

            giantAttackTimer = 0;
            giantSnowballs = [];
            giantFists = [];
            giantShards = [];

            fallingIcicles = [];
            icicleWarnings = [];
            icicleTimer = 0;

            arenaHearts = 3;
            arenaInvincibility = 120;
        }

        // ICE GIANT DEFEATED
        else {
            if (!developerMode) {
    completeWorld(2);
}
            iceGiant = null;

            giantSnowballs = [];
            giantFists = [];
            giantShards = [];
            fallingIcicles = [];
            icicleWarnings = [];
            rayShots = [];

            arenaWave = 6;
gameWon = false;

if (!developerMode) {
    completeWorld(2);
    unlockLevel(13, 3);
}

loadLevel13();
rocketLandingPlaying = true;
rocketLandingStart = performance.now();

            document.getElementById(
                "backgroundMusic"
            ).pause();
        }
    }
}
// PERMANENT SAVE SYSTEM

const SAVE_KEY = "captainPixelSave";
const SAVE_SLOT_COUNT = 3;

let activeSaveSlot = 1;
let saveSelectionOpen = false;

function getSaveSlotKey(slot) {
    return SAVE_KEY + "_slot_" + slot;
}
// MIGRATE ORIGINAL SAVE TO SLOT 1
function migrateOriginalSave() {
    if (localStorage.getItem(SAVE_KEY + "_migrated") === "true") {
        return;
    }

    const originalSave = localStorage.getItem(SAVE_KEY);

    if (originalSave && !localStorage.getItem(getSaveSlotKey(1))) {
        localStorage.setItem(getSaveSlotKey(1), originalSave);
    }

    localStorage.setItem(SAVE_KEY + "_migrated", "true");
}

migrateOriginalSave();
function createNewSave() {
    return {
        highestWorld: 1,
        highestLevel: 1,
                savedLevel: null,
        completedWorlds: [],
        tabletUnlocked: false,
        tabletName: "",
        discoveredCreatures: [],
        creatureComments: {},
capturedCreatures: [],
deliveredCreatures: []
    };
}

function loadGameProgress() {
    try {
        const saved = localStorage.getItem(getSaveSlotKey(activeSaveSlot));

        if (saved) {
            return {
                ...createNewSave(),
                ...JSON.parse(saved)
            };
        }
    } catch (error) {
        console.warn("Unable to load save:", error);
    }

    return createNewSave();
}

let gameProgress = loadGameProgress();
canvas.addEventListener("click", function(event) {
    if (!saveSelectionOpen) return;

    const rect = canvas.getBoundingClientRect();

    const mouseX = (event.clientX - rect.left) *
        canvas.width / rect.width;

    const mouseY = (event.clientY - rect.top) *
        canvas.height / rect.height;

    for (let slot = 1; slot <= SAVE_SLOT_COUNT; slot++) {
        const x = canvas.width / 2 - 230;
        const y = 75 + (slot - 1) * 115;
        // DELETE SAVE FILE
if (
    getSaveSlotData(slot) &&
    mouseX >= x + 365 &&
    mouseX <= x + 450 &&
    mouseY >= y + 10 &&
    mouseY <= y + 38
) {
    const confirmed = confirm(
        "Permanently delete Save File " + slot + "?"
    );

    if (confirmed) {
        localStorage.removeItem(getSaveSlotKey(slot));
    }

    return;
}

        if (
            mouseX >= x &&
            mouseX <= x + 460 &&
            mouseY >= y &&
            mouseY <= y + 100
        ) {
            selectSaveSlot(slot);
            saveSelectionOpen = false;
            return;
        }
    }
});
function drawSaveSelection() {
    ctx.fillStyle = "#081523";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.textAlign = "center";
    ctx.fillStyle = "#66ddff";
    ctx.font = "bold 30px Arial";
    ctx.fillText("SELECT SAVE FILE", canvas.width / 2, 45);

    for (let slot = 1; slot <= SAVE_SLOT_COUNT; slot++) {
        const data = getSaveSlotData(slot);

        const x = canvas.width / 2 - 230;
        const y = 75 + (slot - 1) * 115;

        ctx.fillStyle = "#102d40";
        ctx.fillRect(x, y, 460, 100);

        ctx.strokeStyle = "#66ddff";
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, 460, 100);

        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 22px Arial";
        ctx.fillText("Save File " + slot, canvas.width / 2, y + 30);

        ctx.font = "16px Arial";

        if (data) {
            ctx.fillText(
                "World " + data.highestWorld +
                " | Level " + data.highestLevel,
                canvas.width / 2,
                y + 57
            );

            ctx.fillStyle = "#66ddff";
            ctx.fillText("Continue Adventure", canvas.width / 2, y + 82);
            // DELETE SAVE BUTTON
ctx.fillStyle = "#991b1b";
ctx.fillRect(x + 365, y + 10, 85, 28);

ctx.fillStyle = "#ffffff";
ctx.font = "bold 12px Arial";
ctx.textAlign = "center";
ctx.fillText("DELETE", x + 407, y + 29);
        } else {
            ctx.fillStyle = "#66ff99";
            ctx.fillText("+ New Adventure", canvas.width / 2, y + 65);
        }
    }
}
function getSaveSlotData(slot) {
    try {
        const saved = localStorage.getItem(getSaveSlotKey(slot));

        return saved ? JSON.parse(saved) : null;
    } catch (error) {
        return null;
    }
}
function selectSaveSlot(slot) {
    if (slot < 1 || slot > SAVE_SLOT_COUNT) return;

    activeSaveSlot = slot;
    gameProgress = loadGameProgress();
    goldenPurchased =
    gameProgress.goldenPurchased === true ||
    (
        slot === 1 &&
        gameProgress.goldenPurchased === undefined &&
        localStorage.getItem("goldenPurchased") === "true"
    );
goldenCostume = gameProgress.goldenCostume === true;
shopCoins = gameProgress.shopCoins || 0;
gems = gameProgress.gems || 0;
    resumeSavedWorld();

    saveGameProgress();

    console.log("Loaded Save File " + slot);
}
function saveGameProgress() {
    // Never save developer testing progress
    if (developerMode) return;

    gameProgress.savedLevel = currentLevel;
    gameProgress.goldenPurchased = goldenPurchased;
gameProgress.goldenCostume = goldenCostume;
gameProgress.shopCoins = shopCoins;
gameProgress.gems = gems;
    localStorage.setItem(
        getSaveSlotKey(activeSaveSlot),
        JSON.stringify(gameProgress)
    );
}

function unlockLevel(level, world) {
    gameProgress.highestLevel = Math.max(
        gameProgress.highestLevel, level
    );

    gameProgress.highestWorld = Math.max(
        gameProgress.highestWorld, world
    );

    saveGameProgress();
}

function completeWorld(world) {
    if (!gameProgress.completedWorlds.includes(world)) {
        gameProgress.completedWorlds.push(world);
    }

    saveGameProgress();
}
function fullResetGame() {
    const confirmed = confirm(
        "DELETE SAVE FILE " + activeSaveSlot + "?\n\n" +
        "This will permanently erase all progress, " +
        "coins, gems, costumes, creatures and achievements " +
        "in this save file.\n\n" +
        "Your other save files will not be affected.\n\n" +
        "Are you sure?"
    );

    if (!confirmed) return;

    localStorage.removeItem(getSaveSlotKey(activeSaveSlot));

    location.reload();
}
// GALAXY MAP SYSTEM

let galaxyMapOpen = false;
let selectedPlanet = 1;

const galaxyPlanets = [
    {
        world: 1,
        name: "Junkyard Planet",
        color: "#55cc66",
        firstLevel: 1,
        lastLevel: 6
    },
    {
        world: 2,
        name: "Ice Planet",
        color: "#66ddff",
        firstLevel: 7,
        lastLevel: 12
    },
    {
        world: 3,
        name: "Lava Planet",
        color: "#ff6622",
        firstLevel: 13,
        lastLevel: 16
    },
    {
        world: 4,
        name: "Research Moon",
        color: "#b8c5d6",
        firstLevel: 17,
        lastLevel: 17
    }
];
window.addEventListener("keydown", (event) => {
    const key = event.key.toLowerCase();

    if (event.repeat) return;

    if (key === "m") {
        event.preventDefault();
        toggleGalaxyMap();
    } else if (key === "escape" && galaxyMapOpen) {
        event.preventDefault();
        galaxyMapOpen = false;
    }
}, true);
function toggleGalaxyMap() {
    galaxyMapOpen = !galaxyMapOpen;

    if (galaxyMapOpen) {
        selectedPlanet = gameProgress.highestWorld;
    }
}

function isLevelUnlocked(level) {
    if (level === 17) {
        return developerMode ||
            gameProgress.highestWorld >= 3;
    }

    return developerMode ||
        level <= gameProgress.highestLevel;
}
canvas.addEventListener("click", (event) => {
    if (!galaxyMapOpen) return;
console.log("Galaxy Map clicked!");
    const rect = canvas.getBoundingClientRect();

    const x = (event.clientX - rect.left) *
        canvas.width / rect.width;

    const y = (event.clientY - rect.top) *
        canvas.height / rect.height;

    // PLANET SELECTION
    for (let i = 0; i < galaxyPlanets.length; i++) {
        const planet = galaxyPlanets[i];

        const planetX = canvas.width * (i + 1) / (galaxyPlanets.length + 1);
        const planetY = 140;

        const distance = Math.hypot(
            x - planetX,
            y - planetY
        );

        if (distance <= 55) {
            if (
    developerMode ||
    (planet.world === 4
        ? gameProgress.highestWorld >= 3
        : planet.world <= gameProgress.highestWorld)
) {
                selectedPlanet = planet.world;
            }

            return;
        }
    }

    // LEVEL SELECTION
    const planet = galaxyPlanets.find(
        p => p.world === selectedPlanet
    );

    if (!planet) return;

    const count =
        planet.lastLevel - planet.firstLevel + 1;

    const spacing = 75;

    const startX =
        canvas.width / 2 - (count * spacing) / 2;

    for (let i = 0; i < count; i++) {
        const level = planet.firstLevel + i;
        const buttonX = startX + i * spacing;

        if (
            x >= buttonX &&
            x <= buttonX + 65 &&
            y >= 305 &&
            y <= 360
        ) {
            if (isLevelUnlocked(level)) {
                travelToLevel(level);
            }

            return;
        }
    }
});
function travelToLevel(level) {
    if (!isLevelUnlocked(level)) return;
if (level === 1) {
    sessionStorage.setItem("pixelVisitLevel1", "true");
    location.reload();
    return;
}
    const loaders = [
        null,
        loadLevel2,
        loadLevel3,
        loadLevel4,
        loadLevel5,
        loadLevel6,
        loadLevel7,
        loadLevel8,
        loadLevel9,
        loadLevel10,
        loadLevel11,
        loadLevel12,
        loadLevel13,
        loadLevel14,
        loadLevel15,
        loadLevel16,
        loadMoon
    ];

    const loader = loaders[level - 1];

    if (!loader) return;

    galaxyMapOpen = false;
    gameWon = false;

    rayFiring = false;
    rayShots = [];

    iceGiant = null;
    giantSnowballs = [];
    giantFists = [];
    giantShards = [];

    loader();
}
function drawGalaxyMap() {
    if (!galaxyMapOpen) return;

    ctx.save();

    // Space background
    ctx.fillStyle = "#05091c";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Stars
    for (let i = 0; i < 100; i++) {
        const x = (i * 137) % canvas.width;
        const y = (i * 79) % canvas.height;

        ctx.globalAlpha =
            0.5 + Math.sin(performance.now() / 500 + i) * 0.3;

        ctx.fillStyle = "#ffffff";
        ctx.fillRect(x, y, 2, 2);
    }

    ctx.globalAlpha = 1;

    // Title
    ctx.textAlign = "center";
    ctx.font = "bold 32px Arial";
    ctx.fillStyle = "#88ddff";
    ctx.fillText("GALAXY MAP", canvas.width / 2, 45);

    // Draw planets
    galaxyPlanets.forEach((planet, i) => {
        const x = canvas.width * (i + 1) / (galaxyPlanets.length + 1);
        const y = 140;

        const unlocked =
    developerMode ||
    (planet.world === 4
        ? gameProgress.highestWorld >= 3
        : planet.world <= gameProgress.highestWorld);

        // Hide undiscovered planets
if (!unlocked) {
    ctx.fillStyle = "#000000";
    ctx.strokeStyle = "#333344";
    ctx.lineWidth = 2;

    ctx.beginPath();
    ctx.arc(x, y, 45, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#777788";
    ctx.font = "bold 28px Arial";
    ctx.fillText("?", x, y + 10);

    ctx.font = "bold 16px Arial";
    ctx.fillText("???", x, y + 75);

    ctx.font = "12px Arial";
    ctx.fillText("UNDISCOVERED", x, y + 95);

    return;
}

ctx.globalAlpha = 1;

        ctx.shadowColor = planet.color;
        ctx.shadowBlur = 20;

        ctx.fillStyle = planet.color;
        ctx.beginPath();
        ctx.arc(x, y, 45, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowBlur = 0;

        // Selected planet ring
        if (selectedPlanet === planet.world) {
            ctx.strokeStyle = "#ffffff";
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(x, y, 55, 0, Math.PI * 2);
            ctx.stroke();
        }

        ctx.font = "bold 16px Arial";
        ctx.fillStyle = "#ffffff";
        ctx.fillText(planet.name, x, y + 75);

        ctx.font = "12px Arial";

        const completed =
            gameProgress.completedWorlds.includes(planet.world);

        ctx.fillStyle = completed ? "#66ff99" : "#aaaaaa";

        ctx.fillText(
            completed ? "COMPLETED" :
            unlocked ? "UNLOCKED" : "LOCKED",
            x,
            y + 95
        );

        ctx.globalAlpha = 1;
    });

    // Level selection
    const planet = galaxyPlanets.find(
        p => p.world === selectedPlanet
    );

    if (planet) {
        ctx.font = "bold 20px Arial";
        ctx.fillStyle = "#ffffff";
        ctx.fillText(
            "SELECT LEVEL",
            canvas.width / 2,
            285
        );

        const count =
            planet.lastLevel - planet.firstLevel + 1;

        const spacing = 75;
        const startX =
            canvas.width / 2 - (count * spacing) / 2;

        for (let i = 0; i < count; i++) {
            const level = planet.firstLevel + i;
            const x = startX + i * spacing;
            const y = 305;

            const unlocked = isLevelUnlocked(level);

            ctx.fillStyle = unlocked ?
                "#183b59" : "#222222";

            ctx.fillRect(x, y, 65, 55);

            ctx.strokeStyle = unlocked ?
                planet.color : "#555555";

            ctx.lineWidth = 2;
            ctx.strokeRect(x, y, 65, 55);

            ctx.fillStyle = unlocked ?
                "#ffffff" : "#777777";

            ctx.font = level === 17 ? "bold 16px Arial" : "bold 22px Arial";

            ctx.fillText(
            unlocked ? (level === 17 ? "Moon" : level) : "X",
                x + 32.5,
                y + 35
            );
        }
    }

    // Close instructions
    ctx.font = "14px Arial";
    ctx.fillStyle = "#aaaaaa";

    ctx.fillText(
        "PRESS M OR ESC TO CLOSE",
        canvas.width / 2,
        canvas.height - 20
    );

    ctx.restore();
}
function loadLevel1() {
    currentLevel = 1;
    worldWidth = 800;
    cameraX = 0;

    player.x = 60;
    player.y = 300;
    player.velocityY = 0;
    player.jumping = false;

    score = 0;
    gameWon = false;
    portalTraveling = false;
    portalTravelStart = null;

    platforms = [
        { x: 0, y: 410, width: 800, height: 40 },
        { x: 170, y: 330, width: 130, height: 20 },
        { x: 380, y: 250, width: 130, height: 20 },
        { x: 590, y: 180, width: 130, height: 20 }
    ];

    coins = [
        { x: 215, y: 290, collected: false },
        { x: 425, y: 210, collected: false },
        { x: 635, y: 140, collected: false },
        { x: 613, y: 360, collected: false }
    ];

    spikes = [
        { x: 110, y: 390, width: 30, height: 20 },
        { x: 320, y: 390, width: 30, height: 20 },
        { x: 520, y: 370, width: 60, height: 40 },
        { x: 660, y: 370, width: 60, height: 40 }
    ];

    finishFlag.x = 750;
    finishFlag.y = 340;
    finishFlag.width = 20;
    finishFlag.height = 70;
}
function resumeSavedWorld() {
    const loaders = [
        loadLevel1,
        loadLevel2,
        loadLevel3,
        loadLevel4,
        loadLevel5,
        loadLevel6,
        loadLevel7,
        loadLevel8,
        loadLevel9,
        loadLevel10,
        loadLevel11,
        loadLevel12,
        loadLevel13,
        loadLevel14,
        loadLevel15,
        loadLevel16,
        loadMoon
    ];

    const level = gameProgress.savedLevel ??
        gameProgress.highestLevel ?? 1;

    const loader = loaders[level - 1];

    if (loader) {
        loader();
    } else {
        loadLevel1();
    }
}
function loadLevel12() {
iceGiant = null;
giantSnowballs = [];
giantFists = [];
giantShards = [];
giantAttackTimer = 0;
    loadLevel11();

    currentLevel = 12;
    worldWidth = 2400;

    avalancheStage = "ravine";
    avalancheTimer = 0;
    avalancheSnow = [];

    spaceRayUnlocked = false;
    arenaHearts = 3;
    arenaCheckpoint = 0;
    arenaWave = 0;
    arenaEnemies = [];
arenaWaveActive = false;
arenaWaveTimer = 120;
arenaInvincibility = 0;
rayShots = [];
rayCooldown = 0;

    finishFlag.x = 100000;

    platforms = [
        { x: 0, y: 410, width: 2400, height: 40 },

        { x: 350, y: 340, width: 150, height: 20 },
        { x: 750, y: 340, width: 150, height: 20 },
        { x: 1150, y: 340, width: 150, height: 20 },
        { x: 1550, y: 340, width: 150, height: 20 },
        { x: 1950, y: 340, width: 150, height: 20 }
    ];

    coins = [];
    spikes = [];
    slips = [];
    iceWolves = [];

    spawnSlip(450, 410);
    spawnSlip(1050, 410);
    spawnSlip(1850, 410);

    spawnIceWolf(800);
    spawnIceWolf(1600);

    player.x = 60;
    player.y = 300;
    player.velocityY = 0;
    player.jumping = true;

    cameraX = 0;
}
// WORLD 3 - LAVA PLANET
// MAGMA SLUG SYSTEM
let magmaSlugs = [];
let slugFireTrails = [];
let slugLavaBalls = [];
function updateMagmaSlugs() {
    // Update slug lava balls
for (const ball of slugLavaBalls) {
    ball.x += ball.vx;
    ball.y += ball.vy;

    ball.vy += 0;
    ball.life--;
}

slugLavaBalls = slugLavaBalls.filter(
    ball => ball.life > 0 && ball.y < 410
);
    if (currentLevel !== 14) return;
    // MAGMA SLUG FIRE DAMAGE
for (const fire of slugFireTrails) {
    if (
        player.x + player.width > fire.x - 9 &&
        player.x < fire.x + 9 &&
        player.y + player.height > fire.y - 15 &&
        player.y < fire.y
    ) {
        resetPlayer();
        return;
    }
}

// MAGMA SLUG PROJECTILE DAMAGE
for (const ball of slugLavaBalls) {
    if (
        player.x + player.width > ball.x - ball.radius &&
        player.x < ball.x + ball.radius &&
        player.y + player.height > ball.y - ball.radius &&
        player.y < ball.y + ball.radius
    ) {
        slugLavaBalls = [];
        resetPlayer();
        return;
    }
}
for (const fire of slugFireTrails) {
    fire.life--;
}

slugFireTrails = slugFireTrails.filter(
    fire => fire.life > 0
);
    for (const slug of magmaSlugs) {
        if (!slug.alive) continue;

        slug.x += slug.speed * slug.direction;
        if (
    gameProgress.tabletUnlocked &&
    Math.hypot(
        player.x - slug.x,
        player.y - slug.y
    ) < 200
) {
    discoverCreature("magmaSlug");
}
        // MAGMA SLUG ATTACK
slug.shootCooldown--;
const ridingMagmaSlug =
    Math.abs(
        player.y + player.height -
        (slug.y - 35 * (slug.shotsLeft / 5))
    ) < 4 &&
    player.x + player.width >
        slug.x - 30 * (slug.shotsLeft / 5) &&
    player.x <
        slug.x + 30 * (slug.shotsLeft / 5) &&
    player.velocityY >= 0;
const distanceToPlayer =
    player.x + player.width / 2 - slug.x;

if (
    !ridingMagmaSlug &&
    Math.abs(distanceToPlayer) < 250 &&
    Math.abs(player.y + player.height - slug.y) < 100 &&
    slug.shootCooldown <= 0
) {
    const aim = distanceToPlayer >= 0 ? 1 : -1;

    slugLavaBalls.push({
        x: slug.x + aim * 25 * (slug.shotsLeft / 5),
        y: slug.y - 20 * (slug.shotsLeft / 5),
        vx: aim * 4,
        vy: 0,
        radius: 7,
        life: 180
    });

   // Check if Captain Pixel is riding the slug
const oldTop = slug.y - 35 * (slug.shotsLeft / 5);

const ridingSlug =
    Math.abs(player.y + player.height - oldTop) < 3 &&
    player.x + player.width > slug.x - 30 * (slug.shotsLeft / 5) &&
    player.x < slug.x + 30 * (slug.shotsLeft / 5) &&
    player.velocityY >= 0;

slug.shotsLeft--;

// Lower Captain Pixel as the slug shrinks
if (ridingSlug && slug.shotsLeft > 0) {
    player.y = slug.y -
        35 * (slug.shotsLeft / 5) -
        player.height;
}

if (ridingSlug && slug.shotsLeft === 0) {
    player.jumping = true;
}
    slug.shootCooldown = 150;

    if (slug.shotsLeft <= 0) {
        slug.alive = false;
        continue;
    }
}
        // Leave a burning trail behind the slug
slug.trailCooldown--;

if (slug.trailCooldown <= 0) {
    slugFireTrails.push({
        x: slug.x - slug.direction * 25,
        y: slug.y,
        life: 120
    });

    slug.trailCooldown = 20;
}

        if (slug.x >= slug.maxX) {
            slug.direction = -1;
        }

        if (slug.x <= slug.minX) {
            slug.direction = 1;
        }
    }
}
function drawMagmaSlugs() {
    if (currentLevel < 13) return;
    // Draw slug lava balls
for (const ball of slugLavaBalls) {
    ctx.save();

    ctx.shadowColor = "#FF5500";
    ctx.shadowBlur = 15;

    ctx.fillStyle = "#FF5500";
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#FFDD44";
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius * 0.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
}
for (const fire of slugFireTrails) {
    ctx.save();

    ctx.globalAlpha = Math.min(1, fire.life / 40);

    const flicker = Math.sin(
        performance.now() / 80 + fire.x
    ) * 4;

    ctx.shadowColor = "#FF6600";
    ctx.shadowBlur = 10;
    ctx.fillStyle = "#FF5500";

    ctx.beginPath();
    ctx.moveTo(fire.x - 9, fire.y);
    ctx.quadraticCurveTo(
        fire.x - 12, fire.y - 10,
        fire.x, fire.y - 18 - flicker
    );
    ctx.quadraticCurveTo(
        fire.x + 12, fire.y - 8,
        fire.x + 9, fire.y
    );
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#FFDD44";
    ctx.beginPath();
    ctx.ellipse(
        fire.x, fire.y - 5,
        4, 6, 0, 0, Math.PI * 2
    );
    ctx.fill();

    ctx.restore();
}
    for (const slug of magmaSlugs) {
        if (!slug.alive) continue;

        ctx.save();
        ctx.translate(slug.x, slug.y);
        ctx.scale(slug.direction, 1);

        const size = slug.shotsLeft / 5;
        ctx.scale(size, size);

        // Glowing magma body
        ctx.shadowColor = "#FF6600";
        ctx.shadowBlur = 12;
        ctx.fillStyle = "#992211";

        ctx.beginPath();
        ctx.moveTo(-35, 0);
        ctx.quadraticCurveTo(-20, -10, -15, -25);
        ctx.quadraticCurveTo(0, -45, 15, -25);
        ctx.quadraticCurveTo(40, -30, 35, 0);
        ctx.closePath();
        ctx.fill();

        // Glowing lava cracks
        ctx.strokeStyle = "#FFAA22";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-20, -8);
        ctx.lineTo(-10, -20);
        ctx.lineTo(0, -10);
        ctx.lineTo(10, -25);
        ctx.lineTo(20, -12);
        ctx.stroke();

        // Eye stalks
        ctx.strokeStyle = "#CC4411";
        ctx.lineWidth = 5;

        ctx.beginPath();
        ctx.moveTo(18, -20);
        ctx.lineTo(18, -38);
        ctx.moveTo(30, -20);
        ctx.lineTo(32, -40);
        ctx.stroke();

        // Eyes
        ctx.shadowBlur = 0;

        for (const eye of [[18, -38], [32, -40]]) {
            ctx.fillStyle = "#FFDD44";
            ctx.beginPath();
            ctx.arc(eye[0], eye[1], 6, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = "#111111";
            ctx.beginPath();
            ctx.arc(eye[0] + 2, eye[1], 2.5, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.restore();
    }
}
function spawnMagmaSlug(x, minX, maxX) {
    magmaSlugs.push({
        x: x,
        y: 410,
        width: 70,
        height: 35,
        direction: 1,
        speed: 0.7,
        minX: minX,
        maxX: maxX,
        shotsLeft: 5,
        shootCooldown: 0,
        trailCooldown: 0,
        alive: true
    });
}
let lavaPools = [];
let lavaFireballs = [];
let lavaTimer = 0;
function updateLavaPools() {
    if (currentLevel < 13) return;

    lavaTimer++;

    for (const pool of lavaPools) {

        // Eruptions every 3 seconds
        if ((lavaTimer + pool.x) % 180 === 0) {

            for (let i = 0; i < 3; i++) {
                lavaFireballs.push({
                    x: pool.x + pool.width / 2,
                    y: pool.y,
                    vx: Math.random() * 6 - 3,
                    vy: -9 - Math.random() * 5,
                    radius: 10
                });
            }
        }

        // Touching lava
        if (
            player.x + player.width > pool.x &&
            player.x < pool.x + pool.width &&
            player.y + player.height > pool.y
        ) {
            lavaFireballs = [];
            resetPlayer();
            return;
        }
    }

    // Move fireballs
    for (const fireball of lavaFireballs) {
        fireball.x += fireball.vx;
        fireball.y += fireball.vy;

        // Gravity
        fireball.vy += 0.25;

        // Fireball collision
        if (
            fireball.x + fireball.radius > player.x &&
            fireball.x - fireball.radius <
                player.x + player.width &&
            fireball.y + fireball.radius > player.y &&
            fireball.y - fireball.radius <
                player.y + player.height
        ) {
            lavaFireballs = [];
            resetPlayer();
            return;
        }
    }

    // Remove fallen fireballs
    lavaFireballs = lavaFireballs.filter(
        ball => ball.y < canvas.height + 30
    );
}
function drawLavaFireballs() {
    if (currentLevel < 13) return;

    ctx.save();

    for (const ball of lavaFireballs) {

        // Fiery particle trail
        for (let i = 5; i >= 1; i--) {
            ctx.globalAlpha = (6 - i) / 10;
            ctx.fillStyle = "#ff6600";

            ctx.beginPath();
            ctx.arc(
                ball.x - ball.vx * i,
                ball.y - ball.vy * i,
                ball.radius * (1 - i * 0.12),
                0,
                Math.PI * 2
            );
            ctx.fill();
        }

        ctx.globalAlpha = 1;

        // Glowing fireball
        ctx.shadowColor = "#ff5500";
        ctx.shadowBlur = 20;

        ctx.fillStyle = "#ff5500";
        ctx.beginPath();
        ctx.arc(
            ball.x, ball.y,
            ball.radius,
            0, Math.PI * 2
        );
        ctx.fill();

        // Yellow-hot center
        ctx.fillStyle = "#ffdd44";
        ctx.beginPath();
        ctx.arc(
            ball.x, ball.y,
            ball.radius * 0.6,
            0, Math.PI * 2
        );
        ctx.fill();
    }

    ctx.restore();
}
function drawLavaPools() {
    if (currentLevel < 13) return;

    ctx.save();

    const time = performance.now() / 1000;

    for (const pool of lavaPools) {
        const x = pool.x;
        const y = pool.y;

        // Glowing liquid magma
        const lava = ctx.createLinearGradient(
            0, y, 0, y + 60
        );

        lava.addColorStop(0, "#ffee55");
        lava.addColorStop(0.3, "#ff8800");
        lava.addColorStop(1, "#cc2200");

        ctx.fillStyle = lava;
        ctx.shadowColor = "#ff5500";
        ctx.shadowBlur = 15;

        // Animated lava surface
        ctx.beginPath();
        ctx.moveTo(x, y + 60);

        for (let i = 0; i <= pool.width; i += 2) {
            const wave = Math.sin(
                i * 0.08 + time * 4
            ) * 4;

            ctx.lineTo(x + i, y + wave);
        }

        ctx.lineTo(x + pool.width, y + 60);
        ctx.closePath();
        ctx.fill();

        // Bubbling magma
        ctx.shadowBlur = 5;

        for (let i = 0; i < 5; i++) {
            const bubbleX = x + 10 +
                (i * 37) % (pool.width - 20);

            const bubbleY = y + 8 +
                Math.sin(time * 3 + i) * 6;

            const radius = 3 +
                Math.abs(Math.sin(time * 2 + i)) * 4;

            ctx.fillStyle = "#ffbb22";
            ctx.beginPath();
            ctx.arc(
                bubbleX,
                bubbleY,
                radius,
                0,
                Math.PI * 2
            );
            ctx.fill();
        }
    }

    ctx.restore();
}
const buriedTablet = {
    x: 520,
    y: 410
};

let tabletMenuOpen = false;
let selectedCreature = null;
let achievementsOpen = false;
let selectedAchievement = null;
let achievementScroll = 0;

canvas.addEventListener("wheel", function(e) {
    if (!tabletMenuOpen || !achievementsOpen) return;

    e.preventDefault();

    const maxScroll = Math.max(
        0,
        75 + achievementDatabase.length * 78
        - (canvas.height - 50)
    );

    achievementScroll = Math.max(
        0,
        Math.min(maxScroll, achievementScroll + e.deltaY)
    );

}, { passive: false });
let achievementPopup = null;
let achievementPopupUntil = 0;
let tabletScroll = 0;

canvas.addEventListener("wheel", function(e) {
    if (!tabletMenuOpen ||
        selectedCreature !== null ||
        specimenViewOpen ||
        achievementsOpen) return;

    e.preventDefault();

    const maxScroll = Math.max(
        0,
        100 + creatureDatabase.length * 48
        - (canvas.height - 45)
    );

    tabletScroll = Math.max(
        0,
        Math.min(maxScroll, tabletScroll + e.deltaY)
    );

}, { passive: false });
const creatureDatabase = [
    {
    id: "devDuck",
    name: "Dev Duck",
    world: 3,
    description: "A mysterious developer duck with infinite bread, half-infinite water, and a suspicious ability to escape containment."
    },
    {
        id: "zorp",
        name: "Zorp",
        world: 1,
        description: "A small alien creature that inhabits the first planet."
    },
    {
        id: "corp",
        name: "Corp",
        world: 1,
        description: "A dangerous alien encountered on the first planet."
    },
    {
        id: "borp",
        name: "Borp",
        world: 1,
        description: "A powerful alien capable of surviving multiple attacks."
    },
    {
        id: "slip",
        name: "Slip",
        world: 2,
        description: "An alien adapted to the frozen environment of the Ice Planet."
    },
    {
        id: "iceWolf",
        name: "Ice Wolf",
        world: 2,
        description: "A dangerous predator found in the Frozen Forest."
    },
    {
        id: "iceGiant",
        name: "Ice Giant",
        world: 2,
        description: "A massive creature capable of launching snowballs and explosive ice fists."
    },
    
    {
    id: "magmaSlug",
    name: "Magma Slug",
    world: 3,
    description: "A volcanic slug that leaves a burning trail. Each lava ball it fires consumes part of its body. It can fire five times before dying. Surprisingly peaceful when ridden."
    }
];
let discoveryMessage = "";
let discoveryMessageUntil = 0;
window.addEventListener("keydown", function(e) {
    if (e.repeat || e.key.toLowerCase() !== "e") return;

    if (
        tabletMenuOpen ||
        galaxyMapOpen ||
        astronautDialogueOpen ||
        gamePaused
    ) return;
    // CAPTURE ICE WOLF
if (
    currentLevel >= 7 &&
    currentLevel <= 11 &&
    gameProgress.tabletUnlocked
) {
    for (const wolf of iceWolves) {

        const resting =
            wolf.state === "chasing" &&
            (300 - wolf.timer) % 180 >= 60;

        if (!resting) continue;

        const distance = Math.hypot(
            player.x + player.width / 2 -
            (wolf.x + wolf.width / 2),
            player.y + player.height / 2 -
            (wolf.y + wolf.height / 2)
        );

        if (distance < 100) {
            discoverCreature("iceWolf");

            if (absorbCreature("iceWolf")) {
                startAbsorption(
                    wolf.x + wolf.width / 2,
                    wolf.y + wolf.height / 2
                );

                iceWolves.splice(
                    iceWolves.indexOf(wolf), 1
                );

                return;
            }
        }
    }
}
    // CAPTURE SLIP
if (
    currentLevel >= 7 &&
    currentLevel <= 11 &&
    gameProgress.tabletUnlocked
) {
    for (const slip of slips) {
        const distance = Math.hypot(
            player.x + player.width / 2 -
            (slip.x + slip.width / 2),
            player.y + player.height / 2 -
            (slip.y + slip.height / 2)
        );

        if (distance < 80) {
            discoverCreature("slip");

            if (absorbCreature("slip")) {
                startAbsorption(
                    slip.x + slip.width / 2,
                    slip.y + slip.height / 2
                );

                slips.splice(slips.indexOf(slip), 1);
                return;
            }
        }
    }
}
// CAPTURE BORP
if (
    currentLevel === 6 &&
    gameProgress.tabletUnlocked &&
    !borp.defeated &&
    !borp.dying &&
    borp.health === 1
) {
    const distance = Math.hypot(
        player.x + player.width / 2 -
        (borp.x + borp.width / 2),
        player.y + player.height / 2 -
        (borp.y + borp.height / 2)
    );

    if (distance < 120) {
        discoverCreature("borp");

        if (absorbCreature("borp")) {
            startAbsorption(
                borp.x + borp.width / 2,
                borp.y + borp.height / 2
            );

            borp.defeated = true;
            borp.dying = false;
            coins[0].hidden = false;
            return;
        }
    }
}
if (currentLevel !== 14) return;
    for (const slug of magmaSlugs) {
        console.log("Slug:", slug.alive, slug.shotsLeft);
console.log("Tablet:", gameProgress.tabletUnlocked);
console.log("Discovered:", gameProgress.discoveredCreatures);
console.log("Captured:", gameProgress.capturedCreatures);
        if (!slug.alive || slug.shotsLeft !== 1) continue;

        const distance = Math.hypot(
            player.x + player.width / 2 - slug.x,
            player.y + player.height - slug.y
        );

        if (distance < 80) {
            if (absorbCreature("magmaSlug")) {
    startAbsorption(slug.x, slug.y - 10);
    slug.alive = false;
}

            break;
        }
    }
});
let iceGiantCaptureStart = null;
// SECRET ICE GIANT CAPTURE
window.addEventListener("keydown", function(e) {
    if (e.repeat || e.key.toLowerCase() !== "e") return;
    if (currentLevel !== 12 || !iceGiant) return;

    if (tabletMenuOpen || galaxyMapOpen || gamePaused) return;

    if (iceGiant.phase !== 2) return;
    if (iceGiant.health > 10 || iceGiant.health <= 0) return;

    if (absorbCreature("iceGiant")) {
    iceGiantCaptureStart = performance.now();
    unlockAchievement("iceGiantAchievement");
}
});
window.addEventListener("keydown", function(e) {
    if (e.repeat) return;
    if (e.key.toLowerCase() !== "e") return;

    // Tablet is REQUIRED
    if (!gameProgress.tabletUnlocked) return;

    if (tabletMenuOpen || galaxyMapOpen || gamePaused) return;
    if (currentLevel !== 3) return;

    const distance = Math.hypot(
        player.x + player.width / 2 -
        (alien.x + alien.width / 2),

        player.y + player.height / 2 -
        (alien.y + alien.height / 2)
    );

    if (distance < 80) {
        if (absorbCreature("zorp")) {
            startAbsorption(
                alien.x + alien.width / 2,
                alien.y + alien.height / 2
            );
        }
    }
});
window.addEventListener("keydown", function(e) {
    if (e.repeat) return;
    if (e.key.toLowerCase() !== "e") return;

    if (!gameProgress.tabletUnlocked) return;
    if (tabletMenuOpen || galaxyMapOpen || gamePaused) return;
    if (currentLevel !== 4 || corp.defeated) return;

    const distance = Math.hypot(
        player.x + player.width / 2 -
        (corp.x + corp.width / 2),

        player.y + player.height / 2 -
        (corp.y + corp.height / 2)
    );

    if (distance < 80) {
        if (absorbCreature("corp")) {
            coins[0].x = corp.x + corp.width / 2 - 10;
coins[0].y = corp.y - 25;
coins[0].hidden = false;
            startAbsorption(
                corp.x + corp.width / 2,
                corp.y + corp.height / 2
            );
        }
    }
});
let absorptionEffects = [];

function startAbsorption(x, y) {
    absorptionEffects.push({
        x: x,
        y: y,
        start: performance.now(),
        duration: 1000
    });
}

function drawAbsorptionEffects() {
    const now = performance.now();

    absorptionEffects = absorptionEffects.filter(
        effect => now - effect.start < effect.duration
    );

    for (const effect of absorptionEffects) {
        const progress =
            (now - effect.start) / effect.duration;

        const targetX = player.x + player.width / 2;
        const targetY = player.y + player.height / 2;

        const x = effect.x +
            (targetX - effect.x) * progress;

        const y = effect.y +
            (targetY - effect.y) * progress;

        ctx.save();

        // Glowing absorption beam
        ctx.strokeStyle = "#66EEFF";
        ctx.shadowColor = "#00CCFF";
        ctx.shadowBlur = 20;
        ctx.lineWidth = 4 * (1 - progress);

        ctx.beginPath();
        ctx.moveTo(effect.x, effect.y);
        ctx.lineTo(targetX, targetY);
        ctx.stroke();

        // Shrinking energy orb
        ctx.fillStyle = "#AAFFFF";
        ctx.beginPath();
        ctx.arc(x, y, 18 * (1 - progress),
            0, Math.PI * 2);
        ctx.fill();

        // Swirling energy particles
        for (let i = 0; i < 12; i++) {
            const angle = i * Math.PI / 6 +
                progress * 15;

            const radius = 35 * (1 - progress);

            ctx.fillStyle = "#44DDFF";
            ctx.beginPath();
            ctx.arc(
                x + Math.cos(angle) * radius,
                y + Math.sin(angle) * radius,
                3, 0, Math.PI * 2
            );
            ctx.fill();
        }

        ctx.restore();
    }
}
function releaseCreature(id) {
    if (!gameProgress.capturedCreatures.includes(id)) {
        return false;
    }

    if (id === "magmaSlug") {
        if (currentLevel !== 14) {
            alert("Return to the Magma Slug's habitat to release it!");
            return false;
        }

        const ground = platforms.find(p =>
            player.x >= p.x &&
            player.x + player.width <= p.x + p.width
        );

        if (!ground) {
            alert("Stand on solid ground to release your specimen!");
            return false;
        }

        const spawnX = Math.max(
            ground.x + 35,
            Math.min(player.x + 100,
                ground.x + ground.width - 35)
        );

        spawnMagmaSlug(
            spawnX,
            ground.x + 35,
            ground.x + ground.width - 35
        );

        const slug = magmaSlugs[magmaSlugs.length - 1];
        slug.shootCooldown = 180;
    }

    gameProgress.capturedCreatures =
        gameProgress.capturedCreatures.filter(
            creatureId => creatureId !== id
        );

    saveGameProgress();
    return true;
}
function absorbCreature(id) {
    if (!gameProgress.tabletUnlocked) return false;

    if (!gameProgress.discoveredCreatures.includes(id))
        return false;

    if (gameProgress.capturedCreatures.includes(id))
        return false;

    gameProgress.capturedCreatures.push(id);
    // FIRST SPECIMEN ACHIEVEMENT
unlockAchievement("firstSpecimenAchievement");
    saveGameProgress();

    return true;
}
function discoverCreature(id) {
    if (!creatureDatabase.some(
        creature => creature.id === id
    )) return;

    if (!gameProgress.discoveredCreatures.includes(id)) {
        gameProgress.discoveredCreatures.push(id);
        const creature = creatureDatabase.find(
    c => c.id === id
);

if (currentLevel >= 13 && gameProgress.tabletUnlocked) {
    discoveryMessage = creature.name;
    discoveryMessageUntil = performance.now() + 4000;
}
        saveGameProgress();
    }
}

window.addEventListener("keydown", function(e) {
    if (e.repeat) return;
    if (e.key.toLowerCase() !== "t") return;

    // Always allow the tablet to close
    if (tabletMenuOpen) {
        tabletMenuOpen = false;
        selectedCreature = null;
        return;
    }

    // Check restrictions before opening
    if (!gameProgress.tabletUnlocked) return;
    if (galaxyMapOpen) return;
    if (airlockAnimating) return;
    if (researchDialogueOpen) return;

    tabletMenuOpen = true;
    selectedCreature = null;
});
window.addEventListener("keydown", function(e) {
    if (e.repeat) return;

    if (e.key.toLowerCase() === "e") {
        discoverTablet();
    }
});
function discoverTablet() {
    if (gameProgress.tabletUnlocked) return;
    if (!isNearTablet()) return;

    alert(
        "You brush away the volcanic dust...\n\n" +
        "An abandoned research tablet!\n\n" +
        "Its screen flickers to life. It appears " +
        "to contain information about alien creatures."
    );

    const name = prompt(
        "What would you like to name your tablet?"
    );

    gameProgress.tabletName =
        name && name.trim() ? name.trim() : "Research Tablet";

    gameProgress.tabletUnlocked = true;

    saveGameProgress();

    alert(
        gameProgress.tabletName + " unlocked!\n\n" +
        "Press T to access your research tablet."
    );
}
function isNearTablet() {
    return currentLevel === 13 &&
        Math.abs(
            player.x + player.width / 2 -
            buriedTablet.x
        ) < 65 &&
        Math.abs(
            player.y + player.height -
            buriedTablet.y
        ) < 65;
}
canvas.addEventListener("click", function(e) {
    if (!tabletMenuOpen) return;

    const rect = canvas.getBoundingClientRect();

    const mouseX =
        (e.clientX - rect.left) *
        canvas.width / rect.width;

    const mouseY =
        (e.clientY - rect.top) *
        canvas.height / rect.height;
        // ACHIEVEMENTS BUTTON
if (achievementsOpen) {
    // Click a locked achievement to reveal its hint
achievementDatabase.forEach((achievement, i) => {
    const y = 75 + i * 78 - achievementScroll;

    if (
        mouseX >= 30 &&
        mouseX <= canvas.width - 30 &&
        mouseY >= 75 &&
        mouseY <= 395 &&
        mouseY >= y &&
        mouseY <= y + 70 &&
        !gameProgress[achievement.id]
    ) {
        selectedAchievement =
            selectedAchievement === achievement.id
                ? null
                : achievement.id;
    }
});
    // Back button
    if (mouseX >= 30 && mouseX <= 210 &&
        mouseY >= 405 && mouseY <= 435) {
        achievementsOpen = false;
    }
    return;
}

if (selectedCreature === null && !specimenViewOpen) {
    if (mouseX >= canvas.width - 175 &&
        mouseX <= canvas.width - 15 &&
        mouseY >= 15 && mouseY <= 55) {

        achievementsOpen = true;
        return;
    }
}
        // Handle specimen containment screen
if (specimenViewOpen) {

    // Back to record
    if (
        mouseX >= 30 &&
        mouseX <= 210 &&
        mouseY >= 405 &&
        mouseY <= 435
    ) {
        specimenViewOpen = false;
        return;
    }

    // Release specimen
    if (
        mouseX >= canvas.width - 230 &&
        mouseX <= canvas.width - 30 &&
        mouseY >= 405 &&
        mouseY <= 435
    ) {
        if (confirm("Release this specimen?")) {
           if (releaseCreature(selectedCreature)) {
    specimenViewOpen = false;
}
        }
        return;
    }

    // Block clicks on the previous page
    return;
}
// Handle individual research pages
if (selectedCreature !== null) {
if (
    mouseX >= canvas.width - 230 &&
    mouseX <= canvas.width - 30 &&
    mouseY >= 100 &&
    mouseY <= 135 &&
    gameProgress.capturedCreatures.includes(selectedCreature)
) {
    specimenViewOpen = true;
    return;
}
    // Back to database button
    if (
        mouseX >= 30 &&
        mouseX <= 210 &&
        mouseY >= 100 &&
        mouseY <= 135
    ) {
        selectedCreature = null;
    }
// Edit research notes
if (
    selectedCreature !== null &&
    mouseX >= 30 &&
    mouseX <= 230 &&
    mouseY >= 405 &&
    mouseY <= 435
) {
    const oldNotes =
        gameProgress.creatureComments[selectedCreature] || "";

    const newNotes = prompt(
        "Enter your research notes:",
        oldNotes
    );

    if (newNotes !== null) {
        gameProgress.creatureComments[selectedCreature] =
            newNotes;

        saveGameProgress();
    }
}
    // Disable creature list clicks
    return;
}
    creatureDatabase.forEach((creature, i) => {
        const x = 30;
        const y = 100 + i * 48 - tabletScroll;
        const width = canvas.width - 60;

        if (
            mouseX >= x &&
            mouseX <= x + width &&
            mouseY >= y &&
            mouseY <= y + 40
        ) {
            if (
                gameProgress.discoveredCreatures
                    .includes(creature.id)
            ) {
                selectedCreature = creature.id;
            }
        }
    });
});
let specimenViewOpen = false;
function drawSpecimenView() {
    const creature = creatureDatabase.find(
        c => c.id === selectedCreature
    );

    if (!creature) return;

    const time = performance.now() / 1000;
    const cx = canvas.width / 2;

    ctx.save();

    // Background
    ctx.fillStyle = "#09151f";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Title
    ctx.textAlign = "center";
    ctx.fillStyle = "#66ddff";
    ctx.font = "bold 26px Arial";
    ctx.fillText(creature.name, cx, 45);

    ctx.fillStyle = "#55ffaa";
    ctx.font = "bold 16px Arial";
    ctx.fillText("SPECIMEN ALIVE - CONTAINED", cx, 75);

    // Glass capsule
    ctx.shadowColor = "#00ccff";
    ctx.shadowBlur = 20;
    ctx.fillStyle = "#103d50";
    ctx.strokeStyle = "#66ddff";
    ctx.lineWidth = 3;

    ctx.beginPath();
    ctx.roundRect(cx - 65, 110, 130, 240, 35);
    ctx.fill();
    ctx.stroke();

    ctx.shadowBlur = 0;

    // Rising bubbles
    for (let i = 0; i < 12; i++) {
        const bubbleX = cx - 45 + (i * 23) % 90;
        const bubbleY = 325 - (time * 35 + i * 21) % 190;

        ctx.fillStyle = "rgba(150, 240, 255, 0.4)";
        ctx.beginPath();
        ctx.arc(bubbleX, bubbleY, 3 + i % 4,
            0, Math.PI * 2);
        ctx.fill();
    }

    // Floating Magma Slug
    ctx.save();
    ctx.translate(cx, 235 + Math.sin(time * 2) * 10);

    if (creature.id === "devDuck") {

    const bang = Math.sin(time * 18);
    const hitting = Math.abs(bang) > 0.85;

    ctx.save();
    ctx.translate(bang * 22, 0);
    ctx.rotate(bang * 0.15);

    // Angry Dev Duck
    ctx.font = "65px Arial";
    ctx.fillText("🐥", 0, 20);

    ctx.restore();

    // Glass impact!
    if (hitting) {
        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 22px Arial";
        ctx.fillText("BANG!", bang * 35, -50);
    }

    // Angry duck dialogue
    ctx.fillStyle = "#ff5555";
    ctx.font = "bold 16px Arial";

    const messages = [
        "LET ME OUT!",
        "MY BREAD!!!",
        "I AM THE DEVELOPER!",
        "THIS IS A BUG!"
    ];

    ctx.fillText(
        messages[Math.floor(time / 2) % messages.length],
        0, -145
    );

} else if (creature.id === "magmaSlug") {
        ctx.fillStyle = "#63392b";
        ctx.strokeStyle = "#ff7722";
        ctx.lineWidth = 3;

        ctx.beginPath();
        ctx.ellipse(0, 0, 42, 22, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Lava cracks
        ctx.beginPath();
        ctx.moveTo(-20, -17);
        ctx.lineTo(-10, 0);
        ctx.lineTo(-22, 18);
        ctx.moveTo(5, -20);
        ctx.lineTo(0, 3);
        ctx.lineTo(15, 19);
        ctx.stroke();

        // Eye stalks
        for (const eyeX of [20, 35]) {
            ctx.strokeStyle = "#995533";
            ctx.lineWidth = 6;
            ctx.beginPath();
            ctx.moveTo(eyeX, -8);
            ctx.lineTo(eyeX, -32);
            ctx.stroke();

            ctx.fillStyle = "#ffdd44";
            ctx.beginPath();
            ctx.arc(eyeX, -32, 7, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = "#111111";
            ctx.beginPath();
            ctx.arc(eyeX + 2, -32, 3, 0, Math.PI * 2);
            ctx.fill();
        }
    } else {
        ctx.fillStyle = "#66ddff";
        ctx.font = "bold 40px Arial";
        ctx.fillText("?", 0, 0);
    }

    ctx.restore();

    // Metal capsule caps
    ctx.fillStyle = "#526578";
    ctx.fillRect(cx - 75, 100, 150, 30);
    ctx.fillRect(cx - 75, 330, 150, 30);

    // Blinking containment light
    ctx.fillStyle = Math.sin(time * 4) > 0
        ? "#55ffaa" : "#226644";

    ctx.fillRect(cx - 20, 340, 40, 8);
// DEV DUCK ESCAPE COUNTDOWN
if (creature.id === "devDuck") {

    const remaining = devDuckCaptureTime === null
        ? 0
        : Math.max(0, DEV_DUCK_ESCAPE_TIME -
            (Date.now() - devDuckCaptureTime));

    const seconds = Math.ceil(remaining / 1000);

    const timerText =
        String(Math.floor(seconds / 60)).padStart(2, "0") +
        ":" +
        String(seconds % 60).padStart(2, "0");

    const timerColor = seconds <= 10
        ? "#ff4444" : "#55ffaa";

    ctx.textAlign = "center";
    ctx.fillStyle = timerColor;
    ctx.font = "bold 18px Arial";

    ctx.fillText("ESCAPE IN: " + timerText, cx, 380);

    // Countdown progress bar
    ctx.fillStyle = "#263544";
    ctx.fillRect(cx - 100, 389, 200, 8);

    ctx.fillStyle = timerColor;
    ctx.fillRect(
        cx - 100, 389,
        200 * (remaining / DEV_DUCK_ESCAPE_TIME),
        8
    );
}
    // Back button
    ctx.fillStyle = "#102d40";
    ctx.fillRect(30, 405, 180, 30);

    ctx.fillStyle = "#66ddff";
    ctx.font = "bold 15px Arial";
    ctx.fillText("Back to record", 120, 425);

    // Release button
    ctx.fillStyle = "#552233";
    ctx.fillRect(canvas.width - 230, 405, 200, 30);

    ctx.fillStyle = "#ff8888";
    ctx.fillText("RELEASE SPECIMEN",
        canvas.width - 130, 425);

    ctx.restore();
}
function drawCreatureRecord() {
    if (specimenViewOpen) {
    drawSpecimenView();
    return;
}
    const creature = creatureDatabase.find(
        c => c.id === selectedCreature
    );

    if (!creature) return;

    ctx.save();
    ctx.textAlign = "left";

    // Back button
    ctx.fillStyle = "#102d40";
    ctx.fillRect(30, 100, 180, 35);

    ctx.fillStyle = "#66ddff";
    ctx.font = "bold 16px Arial";
    ctx.fillText("< Back to database", 40, 123);
if (gameProgress.capturedCreatures.includes(creature.id)) {
    ctx.fillStyle = "#103d40";
    ctx.fillRect(canvas.width - 230, 100, 200, 35);

    ctx.strokeStyle = "#55ffaa";
    ctx.strokeRect(canvas.width - 230, 100, 200, 35);

    ctx.fillStyle = "#55ffaa";
    ctx.font = "bold 16px Arial";
    ctx.fillText(
        "View Specimen",
        canvas.width - 210, 123
    );
}
    // Creature name
    ctx.font = "bold 30px Arial";
    ctx.fillText(creature.name, 30, 175);

    // Origin
    ctx.font = "16px Arial";
    ctx.fillStyle = "#a0c5d9";
    ctx.fillText("Origin: World " + creature.world, 30, 200);

    // Description
    ctx.fillStyle = "#66ddff";
    ctx.font = "bold 18px Arial";
    ctx.fillText("CREATURE DESCRIPTION", 30, 240);

    ctx.fillStyle = "#ffffff";
    ctx.font = "16px Arial";

    const words = creature.description.split(" ");
    let line = "";
    let y = 265;

    for (const word of words) {
        const testLine = line + word + " ";

        if (ctx.measureText(testLine).width >
            canvas.width - 60) {

            ctx.fillText(line, 30, y);
            line = word + " ";
            y += 20;
        } else {
            line = testLine;
        }
    }

    ctx.fillText(line, 30, y);

    // Personal research notes
    ctx.fillStyle = "#66ddff";
    ctx.font = "bold 18px Arial";
    ctx.fillText("MY RESEARCH NOTES", 30, 330);

    ctx.fillStyle = "#102d40";
    ctx.fillRect(30, 345, canvas.width - 60, 50);

    ctx.fillStyle = "#a0c5d9";
    ctx.font = "15px Arial";
    const notes =
    gameProgress.creatureComments[creature.id] || "";

ctx.fillText(
    notes || "No research notes recorded.",
    45, 375, canvas.width - 90
);

// Edit notes button
ctx.fillStyle = "#102d40";
ctx.fillRect(30, 405, 200, 30);

ctx.strokeStyle = "#66ddff";
ctx.lineWidth = 1;
ctx.strokeRect(30, 405, 200, 30);

ctx.fillStyle = "#66ddff";
ctx.font = "bold 15px Arial";
ctx.fillText("Edit research notes", 45, 425);

    ctx.restore();
}
const achievementDatabase = [
    {
    id: "collectorsAnxietyAchievement",
    name: "Collector's Anxiety",
    icon: "🧬",
    description: "Deliver every creature to the research facility."
},
    {
    id: "breadWinnerAchievement",
    name: "Bread Winner",
    icon: "🍞",
    description: "Steal a slice of Dev Duck's bread."
},
    {
    id: "galacticExplorerAchievement",
    name: "Galactic Explorer",
    icon: "🌌",
    description: "Visit every planet."
},
    {
    id: "lavaZoologistAchievement",
    name: "Lava Zoologist",
    icon: "🌋",
    description: "Deliver every Lava Planet creature."
},
    {
    id: "followThatDuckAchievement",
    name: "Follow That Duck!",
    icon: "🐥",
    description: "Follow Dev Duck to the escape portal."
},
    {
    id: "iceGiantAchievement",
    name: "HOW DID THAT FIT?!",
    icon: "🧊",
    description: "Capture the Ice Giant."
},
    {
    id: "magmaExpressAchievement",
    name: "Magma Express",
    icon: "🐌",
    description: "Ride a Magma Slug."
    },
    {
        id: "firstSpecimenAchievement",
        name: "First Specimen",
        icon: "🧪",
        description: "Capture your first creature."
    },
    {
        id: "devDuckEscapeAchievement",
        name: "The Great Duck Escape",
        icon: "🐥",
        description: "Witness Dev Duck escape containment."
    },
    {
        id: "duckCollectorAchievement",
        name: "Duck Collector",
        icon: "🍞",
        description: "Capture Dev Duck."
    },
    {
        id: "behindTheCodeAchievement",
        name: "Behind the Code",
        icon: "💻",
        description: "Discover Dev Duck's secret lab."
    }
];
function drawAchievementPopup() {
    if (!achievementPopup ||
        Date.now() >= achievementPopupUntil) return;

    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);

    const x = canvas.width / 2 - 180;
    const y = 55;

    // Popup background
    ctx.fillStyle = "#102d40";
    ctx.fillRect(x, y, 360, 90);

    // Golden border
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 3;
    ctx.strokeRect(x, y, 360, 90);

    // Achievement title
    ctx.textAlign = "center";
    ctx.fillStyle = "#facc15";
    ctx.font = "bold 15px Arial";
    ctx.fillText("🏆 ACHIEVEMENT UNLOCKED!",
        canvas.width / 2, y + 22);

    ctx.fillStyle = "white";
    ctx.font = "bold 22px Arial";
    ctx.fillText(
        achievementPopup.icon + " " + achievementPopup.name,
        canvas.width / 2, y + 49
    );

    ctx.font = "14px Arial";
    ctx.fillText(achievementPopup.description,
        canvas.width / 2, y + 73);

    ctx.restore();
}
function visitPlanet(planetId) {
    if (!gameProgress.visitedPlanets) {
        gameProgress.visitedPlanets = [];
    }

    if (!gameProgress.visitedPlanets.includes(planetId)) {
        gameProgress.visitedPlanets.push(planetId);
        saveGameProgress();
        const allPlanets = [
    "scrapYard",
    "icePlanet",
    "lavaPlanet",
    "moon"
];

if (allPlanets.every(planet =>
    gameProgress.visitedPlanets.includes(planet)
)) {
    unlockAchievement("galacticExplorerAchievement");
}
    }
}
function unlockAchievement(id) {
    if (gameProgress[id]) return;

    const achievement = achievementDatabase.find(
        a => a.id === id
    );

    if (!achievement) return;

    gameProgress[id] = true;
    saveGameProgress();

    achievementPopup = achievement;
    achievementPopupUntil = Date.now() + 4000;
}
function drawAchievements() {
    ctx.save();

    // Background
    ctx.fillStyle = "#09151f";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Title
    ctx.fillStyle = "#facc15";
    ctx.font = "bold 30px Arial";
    ctx.textAlign = "center";
    ctx.fillText("🏆 ACHIEVEMENTS", canvas.width / 2, 45);
    ctx.save();
ctx.beginPath();
ctx.rect(0, 75, canvas.width, 320);
ctx.clip();
// Draw achievement records
achievementDatabase.forEach((achievement, i) => {

    const y = 75 + i * 78 - achievementScroll;
    const unlocked = gameProgress[achievement.id];

    ctx.fillStyle = "#102d40";
    ctx.fillRect(30, y, canvas.width - 60, 70);

    ctx.strokeStyle = unlocked ? "#facc15" : "#344957";
    ctx.strokeRect(30, y, canvas.width - 60, 70);

    ctx.textAlign = "left";
    ctx.font = "bold 20px Arial";
    ctx.fillStyle = unlocked ? "#facc15" : "#778899";

    ctx.fillText(
        unlocked
            ? achievement.icon + " " + achievement.name
            : "🔒 ???",
        50, y + 28
    );

    ctx.font = "14px Arial";
    ctx.fillStyle = unlocked ? "#ffffff" : "#778899";

        const showHint = selectedAchievement === achievement.id;

if (showHint && !unlocked) {
    ctx.fillStyle = "#facc15";
}

ctx.fillText(
    unlocked
        ? achievement.description
        : showHint
            ? achievement.description
            : "Secret achievement - Click for hint",
    50,
    y + 52
);
});
ctx.restore();
    // Back button
    ctx.fillStyle = "#102d40";
    ctx.fillRect(30, 405, 180, 30);

    ctx.strokeStyle = "#66ddff";
    ctx.strokeRect(30, 405, 180, 30);

    ctx.fillStyle = "#66ddff";
    ctx.textAlign = "center";
    ctx.font = "bold 16px Arial";
    ctx.fillText("← BACK", 120, 426);

    ctx.restore();
}
function drawTabletMenu() {
    if (achievementsOpen) {
    drawAchievements();
    return;
}
    ctx.save();

    // Tablet background
    ctx.fillStyle = "#09151f";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Header
    ctx.fillStyle = "#102d40";
    ctx.fillRect(0, 0, canvas.width, 85);

    ctx.textAlign = "center";
    ctx.fillStyle = "#66ddff";
    ctx.font = "bold 28px Arial";

    ctx.fillText(
        gameProgress.tabletName,
        canvas.width / 2, 38
    );

    ctx.font = "16px Arial";
    ctx.fillStyle = "#ffffff";
    ctx.fillText(
        "Alien Creature Research Database",
        canvas.width / 2, 65
    );
    // ACHIEVEMENTS BUTTON
if (selectedCreature === null) {
    ctx.fillStyle = "#263344";
    ctx.fillRect(canvas.width - 175, 15, 160, 40);

    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 2;
    ctx.strokeRect(canvas.width - 175, 15, 160, 40);

    ctx.fillStyle = "#facc15";
    ctx.font = "bold 16px Arial";
    ctx.textAlign = "center";
    ctx.fillText(
        "🏆 Achievements",
        canvas.width - 95, 41
    );
}
if (selectedCreature !== null) {
    drawCreatureRecord();
    ctx.restore();
    return;
}
    // Creature research records
    ctx.save();
ctx.beginPath();
ctx.rect(0, 85, canvas.width, canvas.height - 130);
ctx.clip();
creatureDatabase.forEach((creature, i) => {

    const discovered =
        gameProgress.discoveredCreatures.includes(creature.id);

    const x = 30;
    const y = 100 + i * 48 - tabletScroll;
    const width = canvas.width - 60;

    // Record background
    ctx.fillStyle = "#102d40";
    ctx.fillRect(x, y, width, 40);

    // Record border
    ctx.strokeStyle = discovered
        ? "#66ddff" : "#344957";

    ctx.lineWidth = 1;
    ctx.strokeRect(x, y, width, 40);

    // Creature name
    ctx.textAlign = "left";
    ctx.font = "bold 18px Arial";
    ctx.fillStyle = discovered
        ? "#66ddff" : "#778899";

    ctx.fillText(
        discovered ? creature.name : "???",
        x + 15, y + 26
    );

    // Discovery status
    ctx.textAlign = "right";
    ctx.font = "14px Arial";

    ctx.fillText(
        discovered ? "VIEW RECORD >" : "UNDISCOVERED",
        x + width - 15, y + 25
    );
});
ctx.restore();
ctx.textAlign = "center";

    ctx.font = "15px Arial";
    ctx.fillText(
        "Press T to close",
        canvas.width / 2,
        canvas.height - 20
    );

    ctx.restore();
}
function drawBuriedTablet() {
    if (currentLevel !== 13) return;
    if (gameProgress.tabletUnlocked) return;

    ctx.save();
    ctx.translate(buriedTablet.x, buriedTablet.y);

    // Partially buried tablet
    ctx.rotate(-0.2);
    ctx.fillStyle = "#343d48";
    ctx.fillRect(-18, -23, 36, 23);

    // Glowing screen
    ctx.fillStyle = "#66ddff";
    ctx.shadowColor = "#00ccff";
    ctx.shadowBlur = 10;
    ctx.fillRect(-13, -19, 26, 14);

    ctx.restore();
    ctx.save();

    // Volcanic dust pile
    ctx.fillStyle = "#62504a";
    ctx.beginPath();
    ctx.ellipse(
        buriedTablet.x,
        buriedTablet.y - 3,
        30, 9, 0, 0, Math.PI * 2
    );
    ctx.fill();

    // Investigation prompt
    if (isNearTablet()) {
        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 15px Arial";
        ctx.textAlign = "center";

        ctx.fillText(
            "Press E to investigate",
            buriedTablet.x,
            buriedTablet.y - 65
        );
    }

    ctx.restore();
}
const researchBases = [
    {
        x: 1100,
        y: 410,
        width: 220,
        height: 150,
        name: "Research Outpost 01"
    }
];

let astronauts = [
    {
        x: 1350,
        y: 360,
        width: 30,
        height: 50,
        name: "Astronaut 01",
        role: "researcher"
    },
    {
        x: 4750,
        y: 360,
        width: 30,
        height: 50,
        name: "Exit Guard",
        role: "guard",
        gemCost: 10
    }
];

let astronautDialogueOpen = false;
let activeAstronaut = null;
let astronautDialogueText = "";

window.addEventListener("keydown", function(e) {
    if (e.repeat || currentLevel < 13) return;

    if (e.key.toLowerCase() === "e") {
        if (tabletMenuOpen || galaxyMapOpen || gamePaused) return;

        if (astronautDialogueOpen) {
            astronautDialogueOpen = false;
            activeAstronaut = null;
            return;
        }

        const nearby = astronauts.find(astro =>
            Math.hypot(
                player.x - astro.x,
                player.y - astro.y
            ) < 80
        );

        if (!nearby) return;

        activeAstronaut = nearby;
        astronautDialogueOpen = true;

        astronautDialogueText = nearby.role === "guard"
            ? "Nobody leaves without paying the gem toll."
            : "Wait... you're from Earth?! We haven't heard from Earth in ten years!";
    }
});
canvas.addEventListener("click", function(e) {
    if (!astronautDialogueOpen || !activeAstronaut) return;

    const rect = canvas.getBoundingClientRect();

    const mouseX = (e.clientX - rect.left) *
        canvas.width / rect.width;

    const mouseY = (e.clientY - rect.top) *
        canvas.height / rect.height;

    if (mouseX < 45 || mouseX > canvas.width - 45) return;

    const option = Math.floor((mouseY - 210) / 40);

    if (mouseY < 210 || (mouseY - 210) % 40 >= 32) return;

    if (activeAstronaut.role === "guard") {

        if (option === 0) {
    if (gemTollPaid) {
        astronautDialogueText =
            "You already paid. You may pass!";
    } else if (gems >= activeAstronaut.gemCost) {
        gems -= activeAstronaut.gemCost;
        gemTollPaid = true;
        if (!developerMode) {
    saveGameProgress();
}

        astronautDialogueText =
            "Payment accepted. You may proceed, Captain.";
    } else {
        astronautDialogueText =
            "You need " +
            (activeAstronaut.gemCost - gems) +
            " more gems to pass.";
    }
}

        if (option === 1) {
            astronautDialogueText =
                "That's classified information, Captain.";
        }

        if (option === 2) {
            astronautDialogueOpen = false;
            activeAstronaut = null;
        }

    } else {

        if (option === 0) {
            astronautDialogueText =
                "I... I'm not allowed to talk about that.";
        }

        if (option === 1) {
            astronautDialogueText =
                "We were sent here to study the planet. Then everything changed.";
        }

        if (option === 2) {
            astronautDialogueText =
                "The gems contain an unusual energy. That's all I can tell you.";
        }

        if (option === 3) {
            astronautDialogueOpen = false;
            activeAstronaut = null;
        }
    }
});
function drawAstronautDialogue() {
    if (!astronautDialogueOpen || !activeAstronaut) return;

    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);

    // Darken the background
    ctx.fillStyle = "rgba(0, 0, 0, 0.65)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Dialogue box
    ctx.fillStyle = "#141c29";
    ctx.fillRect(25, 100, canvas.width - 50, 320);

    ctx.strokeStyle = "#66ddff";
    ctx.lineWidth = 3;
    ctx.strokeRect(25, 100, canvas.width - 50, 320);

    // Astronaut name
    ctx.textAlign = "left";
    ctx.fillStyle = "#66ddff";
    ctx.font = "bold 24px Arial";
    ctx.fillText(activeAstronaut.name, 45, 140);

    // Dialogue text
    ctx.fillStyle = "#ffffff";
    ctx.font = "17px Arial";
    ctx.fillText(
        astronautDialogueText,
        45, 180, canvas.width - 90
    );

    // Dialogue options
    const options = activeAstronaut.role === "guard"
        ? [
            "Pay " + activeAstronaut.gemCost + " gems",
            "Why do you need gems?",
            "Goodbye."
        ]
        : [
            "What happened ten years ago?",
            "Why are you on this planet?",
            "What are these gems used for?",
            "Goodbye."
        ];

    options.forEach((option, i) => {
        const y = 210 + i * 40;

        ctx.fillStyle = "#25374a";
        ctx.fillRect(45, y, canvas.width - 90, 32);

        ctx.fillStyle = "#ffffff";
        ctx.font = "16px Arial";
        ctx.fillText((i + 1) + ". " + option, 55, y + 22);
    });

    ctx.fillStyle = "#66ddff";
    ctx.font = "14px Arial";
    ctx.textAlign = "center";
    ctx.fillText("Press E to close", canvas.width / 2, 405);

    ctx.restore();
}
function drawAstronauts() {
    if (currentLevel < 13) return;

    ctx.save();

    for (const astro of astronauts) {
        const x = astro.x;
        const y = astro.y;

        // Oxygen backpack
        ctx.fillStyle = "#8796a3";
        ctx.fillRect(x - 6, y + 18, 10, 24);

        // Spacesuit
        ctx.fillStyle = "#e5e9ed";
        ctx.fillRect(x + 4, y + 20, 22, 20);

        // Arms
        ctx.fillStyle = "#b7c5ce";
        ctx.fillRect(x, y + 21, 6, 18);
        ctx.fillRect(x + 24, y + 21, 6, 18);

        // Legs
        ctx.fillStyle = "#e5e9ed";
        ctx.fillRect(x + 5, y + 38, 8, 12);
        ctx.fillRect(x + 17, y + 38, 8, 12);

        // Helmet
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(x + 15, y + 12, 15, 0, Math.PI * 2);
        ctx.fill();

        // Golden visor
        ctx.fillStyle = "#dba03c";
        ctx.beginPath();
        ctx.ellipse(
            x + 15, y + 12,
            12, 8, 0, 0, Math.PI * 2
        );
        ctx.fill();

        // Visor reflection
        ctx.fillStyle = "#ffe6a0";
        ctx.fillRect(x + 7, y + 7, 12, 3);

        // Chest control panel
        ctx.fillStyle = "#526775";
        ctx.fillRect(x + 9, y + 25, 12, 9);

        // Role indicator
        ctx.fillStyle = astro.role === "guard"
            ? "#ff5544" : "#55ddff";

        ctx.fillRect(x + 11, y + 27, 8, 3);

        // Astronaut name
        ctx.textAlign = "center";
        ctx.font = "bold 12px Arial";
        ctx.fillStyle = "#ffffff";
        ctx.fillText(astro.name, x + 15, y - 12);

        // Interaction prompt
        if (Math.hypot(
            player.x - astro.x,
            player.y - astro.y
        ) < 80) {
            ctx.fillStyle = "#ffee88";
            ctx.font = "bold 15px Arial";
            ctx.fillText(
                "Press E to talk",
                x + 15, y - 32
            );
        }
    }

    ctx.restore();
}
function drawResearchBases() {
    if (currentLevel !== 13) return;

    ctx.save();

    for (const base of researchBases) {
        const x = base.x;
        const y = base.y - base.height;
        const w = base.width;
        const h = base.height;

        // Metal building
        ctx.fillStyle = "#a1aeb6";
        ctx.fillRect(x, y, w, h);

        // Reinforced roof
        ctx.fillStyle = "#43515e";
        ctx.fillRect(x - 8, y - 10, w + 16, 15);

        // Orange safety stripe
        ctx.fillStyle = "#dc8536";
        ctx.fillRect(x, y + 40, w, 12);

        // Metal panels
        ctx.strokeStyle = "#73818c";
        ctx.lineWidth = 2;

        for (let i = 40; i < w; i += 40) {
            ctx.beginPath();
            ctx.moveTo(x + i, y + 55);
            ctx.lineTo(x + i, y + h);
            ctx.stroke();
        }

        // Glowing window
        ctx.fillStyle = "#183d50";
        ctx.fillRect(x + 20, y + 65, 70, 40);

        ctx.fillStyle = "#66ddff";
        ctx.shadowColor = "#66ddff";
        ctx.shadowBlur = 12;
        ctx.fillRect(x + 26, y + 71, 58, 28);
        ctx.shadowBlur = 0;

        // Reinforced door
        ctx.fillStyle = "#43515e";
        ctx.fillRect(x + 135, y + 65, 55, 85);

        ctx.fillStyle = "#183d50";
        ctx.fillRect(x + 145, y + 75, 35, 25);

        // Door access light
        ctx.fillStyle = "#55ff88";
        ctx.fillRect(x + 178, y + 115, 5, 8);

        // Communications antenna
        ctx.strokeStyle = "#b7c6cf";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(x + 160, y - 10);
        ctx.lineTo(x + 160, y - 55);
        ctx.moveTo(x + 145, y - 45);
        ctx.lineTo(x + 175, y - 45);
        ctx.stroke();

        // Blinking antenna light
        ctx.fillStyle =
            Math.sin(performance.now() / 300) > 0
                ? "#ff3344" : "#661122";

        ctx.beginPath();
        ctx.arc(x + 160, y - 57, 5, 0, Math.PI * 2);
        ctx.fill();

        // Research station sign
        ctx.fillStyle = "#344957";
        ctx.fillRect(x + 10, y + 12, w - 20, 24);

        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 13px Arial";
        ctx.textAlign = "center";
        ctx.fillText(base.name, x + w / 2, y + 29);
    }

    ctx.restore();
}
function loadLevel13() {
    astronautDialogueOpen = false;
activeAstronaut = null;
astronautDialogueText = "";

astronauts = [
    {
        x: 1350,
        y: 360,
        width: 30,
        height: 50,
        name: "Astronaut 01",
        role: "researcher"
    },
    {
        x: 4750,
        y: 360,
        width: 30,
        height: 50,
        name: "Exit Guard",
        role: "guard",
        gemCost: 10
    }
];
    loadLevel8();

    currentLevel = 13;
    gems = 0;
gemTollPaid = false;
    worldWidth = 5000;
    cameraX = 0;

    gameWon = false;

    iceGiant = null;
    spaceRayUnlocked = false;

    slips = [];
    iceWolves = [];
    fallingIcicles = [];
    icicleWarnings = [];
    lavaFireballs = [];
    lavaTimer = 0;

    // Volcanic terrain
    platforms = [
    { x: 0, y: 410, width: 700, height: 40 },
    { x: 800, y: 410, width: 800, height: 40 },
    { x: 1700, y: 410, width: 800, height: 40 },
    { x: 2600, y: 410, width: 800, height: 40 },
    { x: 3500, y: 410, width: 700, height: 40 },
    { x: 4300, y: 410, width: 700, height: 40 }
];

    // Lava pools
    lavaPools = [
    { x: 700, y: 410, width: 100 },
    { x: 1600, y: 410, width: 100 },
    { x: 2500, y: 410, width: 100 },
    { x: 3400, y: 410, width: 100 },
    { x: 4200, y: 410, width: 100 }
];

    coins = [
    { x: 200, y: 350, collected: false },
    { x: 400, y: 350, collected: false },
    { x: 760, y: 290, collected: false },
    { x: 1000, y: 350, collected: false },
    { x: 1300, y: 350, collected: false },
    { x: 1670, y: 290, collected: false },
    { x: 1900, y: 350, collected: false },
    { x: 2200, y: 350, collected: false },
    { x: 2580, y: 290, collected: false },
    { x: 2900, y: 350, collected: false },
    { x: 3200, y: 350, collected: false },
    { x: 3490, y: 290, collected: false },
    { x: 3800, y: 350, collected: false },
    { x: 4300, y: 290, collected: false },
    { x: 4650, y: 350, collected: false }
];
    spikes = [];

    finishFlag.x = 4850;
    finishFlag.y = 340;

    player.x = 60;
    player.y = 300;
    player.velocityY = 0;
    player.jumping = true;
}
let insideResearchCenter = false;
let airlockAnimating = false;
let airlockStart = 0;
let airlockSwitched = false;
function drawAirlockAnimation() {
    const elapsed = performance.now() - airlockStart;
    const progress = Math.min(elapsed / 3000, 1);

    let closed;

    if (progress < 0.25) {
        closed = progress / 0.25;
    } else if (progress < 0.75) {
        closed = 1;
    } else {
        closed = 1 - (progress - 0.75) / 0.25;
    }

    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);

    const doorWidth = canvas.width / 2;

    // Sliding metal doors
    ctx.fillStyle = "#78899b";

    ctx.fillRect(
        -doorWidth + doorWidth * closed,
        0, doorWidth, canvas.height
    );

    ctx.fillRect(
        canvas.width - doorWidth * closed,
        0, doorWidth, canvas.height
    );

    // Warning lights
    ctx.fillStyle = progress < 0.75
        ? "#ff4444" : "#55ffaa";

    ctx.shadowColor = ctx.fillStyle;
    ctx.shadowBlur = 20;

    ctx.beginPath();
    ctx.arc(40, 40, 12, 0, Math.PI * 2);
    ctx.arc(canvas.width - 40, 40, 12,
        0, Math.PI * 2);
    ctx.fill();

    ctx.shadowBlur = 0;

    // Pressure status
    ctx.fillStyle = "#102030";
    ctx.fillRect(canvas.width / 2 - 150, 20, 300, 65);

    ctx.fillStyle = "#66ddff";
    ctx.textAlign = "center";
    ctx.font = "bold 20px Arial";

    ctx.fillText(
        progress < 0.75
            ? "EQUALIZING PRESSURE..."
            : "PRESSURE STABLE",
        canvas.width / 2, 58
    );

    ctx.restore();
}
function nearResearchAirlock() {
    return currentLevel === 15 &&
        Math.abs(player.x + player.width / 2 - 1200) < 65 &&
        Math.abs(player.y + player.height - 410) < 50;
}

window.addEventListener("keydown", function(e) {
    if (e.repeat || currentLevel !== 17) return;
    if (e.key.toLowerCase() !== "e") return;
    if (tabletMenuOpen || galaxyMapOpen) return;

    if (nearResearchAirlock()) {
       if (!airlockAnimating) {
    airlockAnimating = true;
    airlockStart = performance.now();
    airlockSwitched = false;
}
    }
});
function drawResearchInterior() {
    if (currentLevel !== 17 || !insideResearchCenter) return;

    ctx.save();

    // Interior walls
    ctx.fillStyle = "#263545";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Metal wall panels
    const offset = cameraX % 200;

    for (let x = -offset; x < canvas.width; x += 200) {
        ctx.fillStyle = "#34485c";
        ctx.fillRect(x + 5, 60, 190, 340);

        ctx.strokeStyle = "#526578";
        ctx.strokeRect(x + 5, 60, 190, 340);
    }

    // Ceiling
    ctx.fillStyle = "#152330";
    ctx.fillRect(0, 0, canvas.width, 55);

    // Ceiling lights
    for (let x = -offset; x < canvas.width; x += 200) {
        ctx.shadowColor = "#66ddff";
        ctx.shadowBlur = 20;
        ctx.fillStyle = "#bbf5ff";
        ctx.fillRect(x + 40, 45, 120, 8);
    }

    ctx.shadowBlur = 0;

    // Floor
    ctx.fillStyle = "#718096";
    ctx.fillRect(0, 410, canvas.width, 40);

    ctx.fillStyle = "#66ddff";
    ctx.fillRect(0, 410, canvas.width, 3);

    ctx.restore();
}
let researchDialogueOpen = false;

function nearResearchReception() {
    return currentLevel === 17 &&
        insideResearchCenter &&
        Math.abs(player.x + player.width / 2 - 1500) < 120 &&
        Math.abs(player.y + player.height - 410) < 60;
}

window.addEventListener("keydown", function(e) {
    if (e.repeat || airlockAnimating) return;

    if (e.key.toLowerCase() === "e") {
        if (tabletMenuOpen || galaxyMapOpen || gamePaused) return;

        if (researchDialogueOpen) {
            researchDialogueOpen = false;
            return;
        }

        if (nearResearchReception()) {
            researchDialogueOpen = true;
        }
    }
});
let researchDeliveryMessage = "";

function deliverResearchCreatures() {
    const captured = gameProgress.capturedCreatures;

    if (captured.length === 0) {
        researchDeliveryMessage = "No specimens to deliver!";
        return;
    }

    let delivered = 0;

    for (const id of captured) {
        if (!gameProgress.deliveredCreatures.includes(id)) {
            gameProgress.deliveredCreatures.push(id);
            delivered++;
        }
    }
// LAVA ZOOLOGIST ACHIEVEMENT
const lavaCreatures = creatureDatabase.filter(
    creature => creature.world === 3 &&
    creature.id !== "devDuck"
);

if (lavaCreatures.every(creature =>
    gameProgress.deliveredCreatures.includes(creature.id)
)) {
    unlockAchievement("lavaZoologistAchievement");
}
// COLLECTOR'S ANXIETY ACHIEVEMENT
if (creatureDatabase
    .filter(creature => creature.id !== "devDuck")
    .every(creature =>
        gameProgress.deliveredCreatures.includes(creature.id)
    )) {
    unlockAchievement("collectorsAnxietyAchievement");
}
    gameProgress.capturedCreatures = [];
    saveGameProgress();

    researchDeliveryMessage =
        delivered + " specimen(s) safely transferred!";
}
canvas.addEventListener("click", function(e) {
    if (!researchDialogueOpen ||
        currentLevel !== 17 ||
        !insideResearchCenter) return;

    const rect = canvas.getBoundingClientRect();

    const mouseX =
        (e.clientX - rect.left) *
        canvas.width / rect.width;

    const mouseY =
        (e.clientY - rect.top) *
        canvas.height / rect.height;

    if (mouseX >= 45 && mouseX <= 275 &&
        mouseY >= 315 && mouseY <= 350) {

        deliverResearchCreatures();
    }
});
function drawResearchDialogue() {
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);

    ctx.fillStyle = "rgba(0,0,0,0.65)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#172635";
    ctx.fillRect(25, 65, canvas.width - 50, 320);

    ctx.strokeStyle = "#66ddff";
    ctx.lineWidth = 2;
    ctx.strokeRect(25, 65, canvas.width - 50, 320);

    ctx.fillStyle = "#66ddff";
    ctx.font = "bold 24px Arial";
    ctx.textAlign = "left";
    ctx.fillText("Dr. Nova", 45, 105);

    ctx.fillStyle = "#ffffff";
    ctx.font = "16px Arial";

    const lines = [
        "An astronaut from Earth? Incredible!",
        "Welcome to the Lunar Research Center.",
        "We study creatures from across the galaxy.",
        "Your tablet can transport living specimens.",
        "Bring us one of every species you discover."
    ];

    lines.forEach((line, i) => {
        ctx.fillText(line, 45, 145 + i * 25);
    });

    ctx.fillStyle = "#66ddff";
    ctx.fillText(
        "Specimens delivered: " +
        gameProgress.deliveredCreatures.length +
        " / " + creatureDatabase.length,
        45, 300
    );

    ctx.fillStyle = "#aabbcc";
    ctx.fillStyle = "#245c48";
ctx.fillRect(45, 315, 230, 35);

ctx.strokeStyle = "#55ff99";
ctx.strokeRect(45, 315, 230, 35);

ctx.fillStyle = "#ffffff";
ctx.font = "bold 16px Arial";
ctx.fillText("Deliver all specimens", 58, 338);

ctx.fillStyle = "#aabbcc";
ctx.font = "14px Arial";
ctx.fillText("Press E to close", 45, 375);

ctx.fillStyle = "#55ff99";
ctx.fillText(researchDeliveryMessage, 45, 275);

    ctx.restore();
}
function drawCreatureHabitats() {
    if (currentLevel !== 17 || !insideResearchCenter) return;

    ctx.save();

    creatureDatabase.forEach((creature, i) => {
        const x = 1750 + i * 280;
        const y = 190;

        const occupied =
            gameProgress.deliveredCreatures.includes(creature.id);

        const color = creature.world === 3
            ? "#ff8833"
            : creature.world === 2
                ? "#88ddff"
                : "#55ff99";

        // Chamber glass
        ctx.fillStyle = "#142b3d";
        ctx.fillRect(x, y, 220, 200);

        ctx.strokeStyle = color;
        ctx.lineWidth = 4;
        ctx.strokeRect(x, y, 220, 200);

        // Metal base and roof
        ctx.fillStyle = "#8999aa";
        ctx.fillRect(x - 5, y - 10, 230, 20);
        ctx.fillRect(x - 5, y + 190, 230, 30);

        // Status light
        ctx.fillStyle = occupied ? "#55ff99" : "#ff4444";
        ctx.shadowColor = ctx.fillStyle;
        ctx.shadowBlur = 12;

        ctx.beginPath();
        ctx.arc(x + 200, y - 1, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowBlur = 0;

        // Creature name
        ctx.textAlign = "center";
        ctx.font = "bold 18px Arial";
        ctx.fillStyle = color;
        ctx.fillText(creature.name, x + 110, y - 25);

        // Chamber status
        ctx.font = "bold 15px Arial";
        ctx.fillStyle = occupied ? "#55ff99" : "#8899aa";

        ctx.fillText(
            occupied ? "SPECIMEN SECURED" : "AWAITING SPECIMEN",
            x + 110, y + 110
        );
    });

    ctx.restore();
}
function drawResearchReception() {
    if (currentLevel !== 17 || !insideResearchCenter) return;

    ctx.save();

    // Interior airlock
    ctx.fillStyle = "#172330";
    ctx.fillRect(1155, 280, 90, 130);

    ctx.strokeStyle = "#66ddff";
    ctx.lineWidth = 4;
    ctx.strokeRect(1155, 280, 90, 130);

    ctx.fillStyle = "#66ddff";
    ctx.fillRect(1198, 280, 4, 130);

    ctx.textAlign = "center";
    ctx.font = "bold 16px Arial";
    ctx.fillText("AIRLOCK", 1200, 265);

    if (nearResearchAirlock()) {
        ctx.fillStyle = "#ffffff";
        ctx.fillText("Press E to exit", 1200, 245);
    }

    // Reception sign
    ctx.fillStyle = "#142333";
    ctx.fillRect(1350, 180, 300, 50);

    ctx.fillStyle = "#66ddff";
    ctx.font = "bold 22px Arial";
    ctx.fillText("RECEPTION", 1500, 212);

    // Astronaut receptionist
    ctx.fillStyle = "#eeeeee";
    ctx.fillRect(1480, 345, 40, 65);

    // Helmet
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(1500, 330, 23, 0, Math.PI * 2);
    ctx.fill();

    // Golden visor
    ctx.fillStyle = "#b58a35";
    ctx.beginPath();
    ctx.ellipse(1500, 330, 18, 13, 0, 0, Math.PI * 2);
    ctx.fill();

    // Visor reflection
    ctx.fillStyle = "#ffe5a0";
    ctx.fillRect(1488, 323, 15, 4);

    // Reception desk
    ctx.fillStyle = "#8999aa";
    ctx.fillRect(1360, 365, 280, 45);

    ctx.fillStyle = "#c5d0df";
    ctx.fillRect(1350, 355, 300, 12);

    ctx.fillStyle = "#66ddff";
    ctx.fillRect(1370, 380, 260, 4);

    // Computer monitor
    ctx.fillStyle = "#101b29";
    ctx.fillRect(1540, 315, 65, 35);

    ctx.fillStyle = "#55ff99";
    ctx.fillRect(1545, 320, 55, 25);

    ctx.fillStyle = "#778899";
    ctx.fillRect(1565, 350, 15, 5);
ctx.fillStyle = "#66ddff";
ctx.font = "bold 14px Arial";
ctx.textAlign = "center";
ctx.fillText("Dr. Nova", 1500, 295);

if (nearResearchReception()) {
    ctx.fillStyle = "#ffffff";
    ctx.fillText("Press E to talk", 1500, 270);
}
    ctx.restore();
}
function drawMoonResearchCenter() {
    drawResearchReception();
    drawCreatureHabitats();
    if (currentLevel !== 17 || insideResearchCenter) return;

    ctx.save();
    ctx.translate(900, 410);

    // Main building
    ctx.fillStyle = "#8996a8";
    ctx.fillRect(0, -180, 600, 180);

    // Dark metal foundation
    ctx.fillStyle = "#394657";
    ctx.fillRect(0, -20, 600, 20);

    // Roof
    ctx.fillStyle = "#c5d0df";
    ctx.fillRect(-10, -190, 620, 15);

    // Observation dome
    ctx.fillStyle = "#24506b";
    ctx.beginPath();
    ctx.arc(300, -190, 100, Math.PI, 0);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "#66ddff";
    ctx.lineWidth = 4;
    ctx.stroke();

    // Glowing windows
    for (let i = 0; i < 6; i++) {
        ctx.fillStyle = "#24394d";
        ctx.fillRect(25 + i * 95, -150, 75, 50);

        ctx.fillStyle = "#66ddff";
        ctx.fillRect(30 + i * 95, -145, 65, 40);
    }

    // Airlock
    ctx.fillStyle = "#263545";
    ctx.fillRect(255, -90, 90, 90);

    ctx.strokeStyle = "#66ddff";
    ctx.strokeRect(255, -90, 90, 90);

    ctx.fillStyle = "#66ddff";
    ctx.fillRect(298, -90, 4, 90);

    // Communications antenna
    ctx.fillStyle = "#c5d0df";
    ctx.fillRect(500, -270, 6, 80);

    ctx.fillStyle = Math.sin(performance.now() / 300) > 0
        ? "#ff3333" : "#662222";

    ctx.beginPath();
    ctx.arc(503, -270, 7, 0, Math.PI * 2);
    ctx.fill();

    // Building sign
    ctx.fillStyle = "#102030";
    ctx.fillRect(120, -85, 125, 50);

    ctx.fillStyle = "#66ddff";
    ctx.textAlign = "center";
    ctx.font = "bold 15px Arial";
    ctx.fillText("RESEARCH", 182, -65);
    ctx.fillText("CENTER", 182, -45);
if (nearResearchAirlock()) {
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 16px Arial";
    ctx.textAlign = "center";
    ctx.fillText("Press E to enter", 300, -100);
}
    ctx.restore();
}
// DEV DUCK SECRET LAB
const DEV_DUCK_MOON_LEVEL = 17;

let insideDevDuckLab = false;
let devDuckCaptureTime = null;
let devDuckCaptureStart = null;
let devDuckEscaping = false;
let devDuckWarningUntil = 0;
let devDuckEscapeLevel = null;
let devDuckExitedLab = false;
let devDuckEscaped = false;
let devDuckEscapeX = 0;
let devDuckEscapeY = 378;
const DEV_DUCK_ESCAPE_TIME = 60000;

const devDuckHatch = {
    x: 3650,
    y: 400,
    width: 70,
    height: 10
};
function drawDevDuckHatch() {
    if (currentLevel !== DEV_DUCK_MOON_LEVEL) return;
    if (insideDevDuckLab) return;

    ctx.save();

    const x = devDuckHatch.x - cameraX;
    const y = devDuckHatch.y;

    // Metal hatch
    ctx.fillStyle = "#475569";
    ctx.fillRect(x, y, 70, 10);

    // Metal outline
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, 70, 10);

    // Hatch handle
    ctx.fillStyle = "#cbd5e1";
    ctx.fillRect(x + 27, y - 5, 16, 5);

    // Tiny yellow duck symbol
    ctx.fillStyle = "#facc15";
    ctx.fillRect(x + 32, y + 2, 6, 5);

    ctx.restore();
}
window.addEventListener("keydown", function(e) {
    if (e.repeat) return;
    if (e.key.toLowerCase() !== "e") return;
    if (currentLevel !== DEV_DUCK_MOON_LEVEL) return;
    if (gamePaused || tabletMenuOpen || galaxyMapOpen) return;
    if (insideResearchCenter || airlockAnimating) return;

    if (insideDevDuckLab) {

    // ABSORB DEV DUCK!
    const duckX = canvas.width - 240;

    if (Math.abs(player.x + player.width / 2 - duckX) < 65 &&
    !devDuckEscaping &&
    !devDuckEscaped) {
        discoverCreature("devDuck");

        if (devDuckCaptureStart === null &&
    gameProgress.tabletUnlocked &&
    !gameProgress.capturedCreatures.includes("devDuck")) {

    devDuckCaptureStart = performance.now();
}

        return;
    }
// BREAD WINNER ACHIEVEMENT
if (player.x >= 80 && player.x <= 260) {
    unlockAchievement("breadWinnerAchievement");
    return;
}
    if (player.x < 80) {
        insideDevDuckLab = false;

        player.x = devDuckHatch.x;
        player.y = 410 - player.height;
        player.velocityY = 0;
        player.jumping = false;

        cameraX = Math.max(
            0,
            player.x - canvas.width / 2
        );
    }
    return;
}

    const distance = Math.abs(
        player.x + player.width / 2 -
        (devDuckHatch.x + devDuckHatch.width / 2)
    );

    if (distance < 45 &&
        Math.abs(player.y + player.height - 410) < 20) {
        insideDevDuckLab = true;
        unlockAchievement("behindTheCodeAchievement");

player.x = 40;
player.y = 410 - player.height;
player.velocityY = 0;
player.jumping = false;

cameraX = 0;
    }
});
function drawDevDuckWarning() {

    if (Date.now() >= devDuckWarningUntil) return;

    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);

    ctx.fillStyle = "rgba(100, 0, 0, 0.85)";
    ctx.fillRect(0, 65, canvas.width, 100);

    ctx.textAlign = "center";

    ctx.fillStyle = "#ff4444";
    ctx.font = "bold 28px Arial";
    ctx.fillText("⚠ CONTAINMENT BREACH ⚠",
        canvas.width / 2, 105);

    ctx.fillStyle = "white";
    ctx.font = "18px Arial";
    ctx.fillText("DEV DUCK HAS ESCAPED!",
        canvas.width / 2, 140);

    ctx.restore();
}
function drawDevDuckLab() {
    ctx.save();

    // Underground walls
    ctx.fillStyle = "#263344";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Metal floor
    ctx.fillStyle = "#64748b";
    ctx.fillRect(0, 410, canvas.width, 40);

    // Lab title
    ctx.fillStyle = "#67e8f9";
    ctx.font = "bold 28px Arial";
    ctx.textAlign = "center";
    ctx.fillText("DEV DUCK HQ", canvas.width / 2, 50);

    // Bread storage
    ctx.fillStyle = "#795548";
    ctx.fillRect(80, 200, 180, 210);

    ctx.font = "35px Arial";

    for (let i = 0; i < 12; i++) {
        ctx.fillText(
            "🍞",
            110 + (i % 3) * 60,
            240 + Math.floor(i / 3) * 45
        );
    }

    ctx.fillStyle = "white";
    ctx.font = "18px Arial";
    ctx.fillText("FOOD: ∞", 170, 185);

    // Water tank
    ctx.fillStyle = "#172a3b";
    ctx.fillRect(300, 180, 100, 230);

    ctx.fillStyle = "#38bdf8";
    ctx.fillRect(305, 295, 90, 110);

    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 4;
    ctx.strokeRect(300, 180, 100, 230);

    ctx.fillStyle = "white";
    ctx.fillText("WATER: ∞ / 2", 350, 165);
// DEV DUCK GAMING STATION
const deskX = canvas.width - 280;

// Gaming desk
ctx.fillStyle = "#795548";
ctx.fillRect(deskX, 320, 240, 15);
ctx.fillRect(deskX + 10, 335, 15, 75);
ctx.fillRect(deskX + 215, 335, 15, 75);

// Computer monitor
ctx.fillStyle = "#111827";
ctx.fillRect(deskX + 90, 205, 140, 95);

// Computer screen
ctx.fillStyle = "#071329";
ctx.fillRect(deskX + 98, 213, 124, 79);

// Monitor stand
ctx.fillStyle = "#64748b";
ctx.fillRect(deskX + 150, 300, 20, 20);

// Tiny Captain Pixel game
ctx.fillStyle = "#94a3b8";
ctx.fillRect(deskX + 98, 275, 124, 17);

ctx.font = "22px Arial";
ctx.fillText("👨‍🚀", deskX + 130, 274);
ctx.fillText("🪙", deskX + 190, 260);

// Keyboard
ctx.fillStyle = "#334155";
ctx.fillRect(deskX + 80, 310, 80, 10);

// DEV DUCK HIMSELF
if (devDuckCaptureStart !== null) {

    const progress = Math.min(
        (performance.now() - devDuckCaptureStart) / 3000,
        1
    );

    const duckX = deskX + 40;
    const duckY = 290;

    const targetX = player.x + player.width / 2;
    const targetY = player.y + player.height / 2;

    ctx.save();

    ctx.translate(
        duckX + (targetX - duckX) * progress,
        duckY + (targetY - duckY) * progress
    );

    ctx.rotate(progress * Math.PI * 8);

    ctx.scale(1 - progress, 1 - progress);

    ctx.font = "65px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.fillText("🐥", 0, 0);

    ctx.restore();

} else if (!gameProgress.capturedCreatures.includes("devDuck") &&
    !devDuckEscaping &&
    !devDuckEscaped) {

    ctx.font = "65px Arial";
    ctx.fillText("🐥", deskX + 40, 315);

    ctx.font = "16px Arial";
    ctx.fillStyle = "#facc15";
    ctx.fillText("DEV DUCK", deskX + 40, 245);
}
// DRAW DEV DUCK ESCAPING THE LAB
if (devDuckEscaping && !devDuckExitedLab) {

    ctx.save();

    ctx.translate(devDuckEscapeX, devDuckEscapeY);

    ctx.rotate(Math.sin(performance.now() / 65) * 0.15);

    ctx.font = "42px Arial";
    ctx.textAlign = "center";
    ctx.fillText("🐥", 0, 25);

    ctx.restore();
}
// LAB EXIT
ctx.fillStyle = "#111827";
ctx.fillRect(10, 310, 60, 100);

ctx.strokeStyle = "#94a3b8";
ctx.lineWidth = 3;
ctx.strokeRect(10, 310, 60, 100);

ctx.fillStyle = "#22c55e";
ctx.font = "bold 14px Arial";
ctx.textAlign = "center";
ctx.fillText("EXIT", 40, 300);
ctx.fillText("Press E", 40, 285);
    ctx.restore();
}
function drawLevel15() {
    // Volcanic background
    const sky = ctx.createLinearGradient(
        0, 0, 0, canvas.height
    );

    sky.addColorStop(0, "#180b19");
    sky.addColorStop(1, "#70251b");

    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    ctx.translate(0, -cameraY);

    // Volcano walls
    ctx.fillStyle = "#392020";
    ctx.fillRect(0, 0, 35, worldHeight);
    ctx.fillRect(canvas.width - 35, 0, 35, worldHeight);
// VOLCANIC ROCK BACKGROUND
for (let i = 0; i < 180; i++) {
    const x = (i * 137) % canvas.width;
    const y = (i * 173) % worldHeight;
    const size = 20 + (i % 5) * 12;

    ctx.fillStyle = i % 2 === 0
        ? "#392020"
        : "#482525";

    ctx.beginPath();
    ctx.moveTo(x - size, y);
    ctx.lineTo(x - size / 2, y - size);
    ctx.lineTo(x + size / 2, y - size);
    ctx.lineTo(x + size, y);
    ctx.lineTo(x + size / 2, y + size);
    ctx.lineTo(x - size / 2, y + size);
    ctx.closePath();
    ctx.fill();
}
    // Platforms
    for (const platform of platforms) {
        ctx.fillStyle = "#57352c";
        ctx.fillRect(
            platform.x, platform.y,
            platform.width, platform.height
        );

        ctx.fillStyle = "#ff8844";
        ctx.fillRect(
            platform.x, platform.y,
            platform.width, 4
        );
    }
// ESCAPE PORTAL
ctx.save();

ctx.translate(
    finishFlag.x + 10,
    finishFlag.y + 35
);

ctx.shadowColor = "#a855f7";
ctx.shadowBlur = 25;

ctx.fillStyle = "#a855f7";
ctx.beginPath();
ctx.ellipse(0, 0, 25, 40, 0, 0, Math.PI * 2);
ctx.fill();

ctx.rotate(performance.now() / 500);

ctx.strokeStyle = "#e9d5ff";
ctx.lineWidth = 4;

ctx.beginPath();
ctx.ellipse(0, 0, 15, 25, 0, 0, Math.PI * 2);
ctx.stroke();

ctx.restore();
    // Rising lava
    ctx.fillStyle = "#ff4400";
    ctx.fillRect(
        0, risingLavaY,
        canvas.width, worldHeight
    );

    // Animated lava surface
    ctx.fillStyle = "#ffcc33";

    for (let x = 0; x < canvas.width; x += 20) {
        const wave = Math.sin(
            x / 30 + performance.now() / 150
        ) * 5;

        ctx.fillRect(x, risingLavaY + wave, 20, 8);
    }

    ctx.restore();

    // Countdown
    const remaining = Math.max(
        0,
        Math.ceil(
            (LAVA_COUNTDOWN -
            (performance.now() - lavaCountdownStart)) / 1000
        )
    );

    ctx.textAlign = "center";
    ctx.font = "bold 26px Arial";
    ctx.fillStyle = "#ffcc33";

    ctx.fillText(
        remaining > 0
            ? "LAVA RISING IN: " + remaining
            : "ESCAPE THE VOLCANO!",
        canvas.width / 2,
        40
    );

    ctx.textAlign = "left";
}
function loadLevel15() {
    level15Attempts++;

LAVA_COUNTDOWN = level15Attempts === 1
    ? 15000
    : 5000;
    loadLevel14();

    currentLevel = 15;

    worldWidth = canvas.width;
    worldHeight = 3000;

    cameraX = 0;
    cameraY = worldHeight - canvas.height;

    // Clear old enemies and obstacles
    magmaSlugs = [];
    slugFireTrails = [];
    slugLavaBalls = [];
    lavaPools = [];
    lavaFireballs = [];
    spikes = [];
    coins = [];
    astronauts = [];

    gemTollPaid = true;

    // Starting platform
    platforms = [
        {
            x: 0,
            y: 2960,
            width: canvas.width,
            height: 40
        }
    ];

    // Platforms climbing up the volcano
    // NATURAL VOLCANO PLATFORM MAP
platforms.push(
    { x: 120, y: 2880, width: 170, height: 20 },
    { x: 250, y: 2805, width: 110, height: 20 },
    { x: 310, y: 2710, width: 180, height: 20 },
    { x: 350, y: 2640, width: 90, height: 20 },
    { x: 220, y: 2550, width: 160, height: 20 },
    { x: 90,  y: 2480, width: 150, height: 20 },
    { x: 60,  y: 2390, width: 100, height: 20 },
    { x: 110, y: 2305, width: 180, height: 20 },
    { x: 330, y: 2305, width: 120, height: 20 },
    { x: 240, y: 2220, width: 130, height: 20 },
    { x: 340, y: 2140, width: 140, height: 20 },
    { x: 390, y: 2045, width: 100, height: 20 },
    { x: 290, y: 1970, width: 150, height: 20 },
    { x: 140, y: 1880, width: 170, height: 20 },
    { x: 180, y: 1810, width: 80, height: 20 },
    { x: 70,  y: 1715, width: 160, height: 20 },
    { x: 130, y: 1630, width: 110, height: 20 },
    { x: 260, y: 1550, width: 180, height: 20 },
    { x: 80,  y: 1550, width: 100, height: 20 },
    { x: 360, y: 1455, width: 120, height: 20 },
    { x: 320, y: 1380, width: 90, height: 20 },
    { x: 210, y: 1290, width: 140, height: 20 },
    { x: 100, y: 1210, width: 130, height: 20 },
    { x: 60,  y: 1120, width: 100, height: 20 },
    { x: 100, y: 1045, width: 160, height: 20 },
    { x: 220, y: 950,  width: 100, height: 20 },
    { x: 330, y: 870,  width: 150, height: 20 },
    { x: 370, y: 790,  width: 100, height: 20 },
    { x: 270, y: 700,  width: 120, height: 20 },
    { x: 130, y: 625,  width: 160, height: 20 },
    { x: 80,  y: 530,  width: 110, height: 20 },
    { x: 150, y: 450,  width: 130, height: 20 },
    { x: 260, y: 360,  width: 110, height: 20 },
    { x: 350, y: 270,  width: 120, height: 20 },
    { x: 310, y: 220,  width: 100, height: 20 }
);

    // Captain Pixel starts at the bottom
    player.x = 180;
    player.y = 2960 - player.height;
    player.velocityY = 0;
    player.jumping = false;

    // Final escape platform
platforms.push({
    x: 300,
    y: 155,
    width: 220,
    height: 20
});

// Escape portal at the top
finishFlag.x = 410;
finishFlag.y = 85;

    // Rising lava
    risingLavaY = worldHeight;
    lavaCountdownStart = performance.now();

    gameWon = false;
    portalTraveling = false;
    portalTravelStart = null;
}
function updateGlobs() {
    if (currentLevel !== 16 || portalTraveling) return;
    // DAMAGE FROM OCCUPIED LAVA HOLES
for (const hole of globHoles) {
    if (
        hole.occupied &&
        player.x + player.width > hole.x &&
        player.x < hole.x + hole.width &&
        player.y + player.height > 415
    ) {
        loadLevel16();
        return;
    }
}

// Restart if Captain Pixel falls into an empty hole
if (player.y > canvas.height) {
    loadLevel16();
    return;
}

    for (const glob of globs) {

        if (glob.state === "hiding") {

            const distance = Math.abs(
                player.x + player.width / 2 - glob.x
            );

            if (distance < GLOB_DETECTION_RANGE) {

                const direction = player.x < glob.x ? -1 : 1;

                const target = glob.holeIndex + direction;

                if (
                    target < 0 ||
                    target >= globHoles.length ||
                    globHoles[target].occupied ||
                    globs.some(g => g.targetHole === target)
                ) continue;

                glob.direction = direction;
                glob.targetHole = target;

                // Absorb all the lava!
                globHoles[glob.holeIndex].occupied = false;

                glob.state = "chasing";
                glob.y = 410;
                glob.jumpStart = performance.now();
                       }
        } else if (glob.state === "chasing") {

            const hole = globHoles[glob.targetHole];
            const targetX = hole.x + hole.width / 2;

            // Chase toward the next empty hole
            glob.x += GLOB_SPEED * glob.direction;

            // Flow across the ground like a lava wave
glob.y = 410;
// Damage Captain Pixel
if (
    player.x + player.width > glob.x - 25 &&
    player.x < glob.x + 25 &&
    player.y + player.height > glob.y - 50 &&
    player.y < glob.y
) {
    loadLevel16();
    return;
}
            // Reached the next hole!
            if (Math.abs(glob.x - targetX) <= GLOB_SPEED) {

                glob.x = targetX;
                glob.y = 410;

                // Fill the empty hole with lava
                hole.occupied = true;

                glob.holeIndex = glob.targetHole;
                glob.targetHole = null;
                glob.state = "hiding";
            }
        }
    }
}
function drawGlobs() {
    if (currentLevel !== 16) return;

    // Draw occupied lava holes
    for (const hole of globHoles) {
        if (!hole.occupied) continue;

        const x = hole.x - cameraX;

        ctx.fillStyle = "#ff4400";
        ctx.fillRect(x, 415, hole.width, 35);

        // Animated lava surface
        ctx.fillStyle = "#ffcc33";

        for (let i = 0; i < hole.width; i += 10) {
            const wave = Math.sin(
                i / 15 + performance.now() / 150
            ) * 3;

            ctx.fillRect(x + i, 415 + wave, 10, 5);
        }
    }

    // Draw the Globs
    for (const glob of globs) {
        ctx.save();
        ctx.translate(glob.x - cameraX, glob.y);

        if (glob.state === "hiding") {

            // Glowing eyes peeking out of lava
            ctx.shadowColor = "#ffcc00";
            ctx.shadowBlur = 12;
            ctx.fillStyle = "#ffff99";

            ctx.beginPath();
            ctx.ellipse(-15, 8, 9, 6, 0, 0, Math.PI * 2);
            ctx.ellipse(15, 8, 9, 6, 0, 0, Math.PI * 2);
            ctx.fill();

        } else {

            // LIVING LAVA WAVE
ctx.scale(glob.direction, 1);

const w = GLOB_SIZE / 2;
const h = GLOB_HEIGHT;
const flow = Math.sin(performance.now() / 150) * 5;

ctx.shadowColor = "#ff5500";
ctx.shadowBlur = 15;

// Outer lava wave
ctx.fillStyle = "#ff4400";
ctx.beginPath();
ctx.moveTo(-w, 0);
ctx.quadraticCurveTo(-20, -10, -10, -h + 20);
ctx.quadraticCurveTo(5, -h + flow, 25, -h);
ctx.quadraticCurveTo(40, -h, 45, -h + 20);
ctx.quadraticCurveTo(10, -h + 5, 25, -25);
ctx.quadraticCurveTo(30, -10, w, 0);
ctx.closePath();
ctx.fill();

// Flowing orange lava
ctx.fillStyle = "#ff9922";
ctx.beginPath();
ctx.moveTo(-25, 0);
ctx.quadraticCurveTo(0, -15, 0, -40);
ctx.quadraticCurveTo(10, -55 + flow, 25, -50);
ctx.quadraticCurveTo(5, -25, 30, 0);
ctx.closePath();
ctx.fill();

// Hot yellow core
ctx.fillStyle = "#ffcc33";
ctx.beginPath();
ctx.moveTo(-10, 0);
ctx.quadraticCurveTo(10, -35 + flow, 15, -20);
ctx.lineTo(25, 0);
ctx.closePath();
ctx.fill();

// Angry glowing eyes
ctx.shadowBlur = 0;
ctx.fillStyle = "#ffffbb";
ctx.fillRect(2, -43, 9, 6);
ctx.fillRect(16, -43, 9, 6);
        }

        ctx.restore();
    }
}
function loadLevel16() {
    loadLevel14();

    currentLevel = 16;
    worldWidth = 2500;
    worldHeight = canvas.height;

    cameraX = 0;
    cameraY = 0;

    magmaSlugs = [];
    slugFireTrails = [];
    slugLavaBalls = [];
    lavaPools = [];
    lavaFireballs = [];
    spikes = [];
    coins = [];
    astronauts = [];

    // LAND
    platforms = [
        { x: 0,    y: 410, width: 400, height: 40 },
        { x: 530,  y: 410, width: 400, height: 40 },
        { x: 1060, y: 410, width: 400, height: 40 },
        { x: 1590, y: 410, width: 400, height: 40 },
        { x: 2120, y: 410, width: 380, height: 40 }
    ];

    // GLOB HOLES
    globHoles = [
        { x: 400,  width: 130, occupied: true },
        { x: 930,  width: 130, occupied: false },
        { x: 1460, width: 130, occupied: true },
        { x: 1990, width: 130, occupied: false }
    ];

    globs = [
    {
        x: 465,
        y: 410,
        holeIndex: 0,
        state: "hiding",
        direction: 1,
        targetHole: null
    },
    {
        x: 1525,
        y: 410,
        holeIndex: 2,
        state: "hiding",
        direction: 1,
        targetHole: null
    }
];

    player.x = 60;
    player.y = 300;
    player.velocityY = 0;
    player.jumping = true;

    finishFlag.x = 2400;
    finishFlag.y = 340;

    gemTollPaid = true;
    gameWon = false;
    portalTraveling = false;
    portalTravelStart = null;
}
function loadMoon() {
    insideResearchCenter = false;
airlockAnimating = false;
airlockSwitched = false;
    loadLevel14();

    currentLevel = 17;
    worldWidth = 4000;
    cameraX = 0;

    // Peaceful research zone
    magmaSlugs = [];
    slugFireTrails = [];
    slugLavaBalls = [];
    lavaPools = [];
    lavaFireballs = [];
    spikes = [];
    coins = [];
    astronauts = [];

    gemTollPaid = true;

    // Moon surface
    platforms = [
        {
            x: 0,
            y: 410,
            width: 4000,
            height: 40
        }
    ];

    // Player arrival
    player.x = 60;
    player.y = 300;
    player.velocityY = 0;
    player.jumping = true;

    finishFlag.x = 3850;
    finishFlag.y = 340;
}
function loadLevel14() {
    loadLevel13();

    currentLevel = 14;
    astronauts = [
    {
        x: 350,
        y: 360,
        width: 30,
        height: 50,
        name: "Creature Researcher",
        role: "researcher"
    },
    {
        x: 5750,
        y: 360,
        width: 30,
        height: 50,
        name: "Exit Guard",
        role: "guard",
        gemCost: 15
    }
];
    magmaSlugs = [];
slugFireTrails = [];
slugLavaBalls = [];

spawnMagmaSlug(1450, 1050, 1900);
spawnMagmaSlug(2650, 2150, 3100);
spawnMagmaSlug(3850, 3350, 4400);
spawnMagmaSlug(5200, 4650, 5650);
    worldWidth = 6000;
    cameraX = 0;

    platforms = [
        {x: 0, y: 410, width: 900, height: 40},
        {x: 1000, y: 410, width: 1000, height: 40},
        {x: 2100, y: 410, width: 1100, height: 40},
        {x: 3300, y: 410, width: 1200, height: 40},
        {x: 4600, y: 410, width: 1400, height: 40}
    ];

    lavaPools = [
        {x: 900, y: 410, width: 100},
        {x: 2000, y: 410, width: 100},
        {x: 3200, y: 410, width: 100},
        {x: 4500, y: 410, width: 100}
    ];

    coins = [];

    for (let i = 0; i < 5; i++) {
        for (let j = 0; j < 4; j++) {
            coins.push({
                x: platforms[i].x + 200 + j * 150,
                y: 370,
                collected: false
            });
        }
    }

    finishFlag.x = 5850;
    finishFlag.y = 340;

    player.x = 60;
    player.y = 300;
}
// Game loop
// ROCKET PARKED ON THE FROZEN PLANET!
function drawParkedRocket() {
    const x = 60 - cameraX;
    const y = 340;

    // Red wings
    ctx.fillStyle = "#FF3333";
    ctx.beginPath();
    ctx.moveTo(x - 15, y + 45);
    ctx.lineTo(x - 42, y + 85);
    ctx.lineTo(x - 15, y + 70);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(x + 15, y + 45);
    ctx.lineTo(x + 42, y + 85);
    ctx.lineTo(x + 15, y + 70);
    ctx.fill();

    // Silver rocket
    ctx.fillStyle = "#C0D8E8";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 25, y + 70);
    ctx.lineTo(x + 25, y + 70);
    ctx.closePath();
    ctx.fill();

    // Blue cockpit
    ctx.fillStyle = "#00D9FF";
    ctx.beginPath();
    ctx.arc(x, y + 38, 10, 0, Math.PI * 2);
    ctx.fill();
    // ROCKET DOOR OPENS FOR CAPTAIN PIXEL!
if (captainExitingRocket) {
    ctx.fillStyle = "#10243D";
    ctx.beginPath();
    ctx.ellipse(x, y + 55, 9, 13, 0, 0, Math.PI * 2);
    ctx.fill();

    // Open silver door swings to the right
    ctx.fillStyle = "#A8C5D8";
    ctx.fillRect(x + 9, y + 43, 7, 25);
}
}
function drawDiscoveryNotification() {
    if (performance.now() > discoveryMessageUntil) return;

    ctx.save();

    ctx.fillStyle = "#09151f";
    ctx.fillRect(canvas.width - 300, 15, 285, 85);

    ctx.strokeStyle = "#66ddff";
    ctx.lineWidth = 2;
    ctx.strokeRect(canvas.width - 300, 15, 285, 85);

    ctx.textAlign = "left";

    ctx.fillStyle = "#66ddff";
    ctx.font = "bold 14px Arial";
    ctx.fillText(
        "NEW CREATURE DISCOVERED!",
        canvas.width - 285, 37
    );

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 22px Arial";
    ctx.fillText(
        discoveryMessage,
        canvas.width - 285, 62
    );

    ctx.font = "13px Arial";
    ctx.fillText(
        "Research database updated.",
        canvas.width - 285, 83
    );

    ctx.restore();
}
function drawGemHUD() {
    if (currentLevel < 13) return;

    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);

    ctx.fillStyle = "#291820";
    ctx.fillRect(15, 65, 185, 65);

    ctx.strokeStyle = "#ff5555";
    ctx.lineWidth = 2;
    ctx.strokeRect(15, 65, 185, 65);

    ctx.fillStyle = "#ff3355";
    ctx.beginPath();
    ctx.moveTo(35, 75);
    ctx.lineTo(46, 87);
    ctx.lineTo(35, 99);
    ctx.lineTo(24, 87);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "white";
    ctx.font = "bold 20px Arial";
    ctx.textAlign = "left";
    ctx.fillText("GEMS: " + gems, 55, 94);

    ctx.font = "14px Arial";
    ctx.fillStyle = gemTollPaid ? "#55ff88" : "#ffbb66";
    ctx.fillText(
        gemTollPaid ? "Portal unlocked!" : "Exit toll: 10 gems",
        25, 119
    );

    ctx.restore();
}

function gameLoop() {
    if (devDuckCaptureStart !== null &&
    performance.now() - devDuckCaptureStart >= 3000) {

    devDuckCaptureStart = null;

    if (absorbCreature("devDuck")) {
        devDuckCaptureTime = Date.now();

        unlockAchievement("duckCollectorAchievement");

        console.log("DEV DUCK CAPTURED!");
    }
}
    // SAVE FILE SELECTION SCREEN
if (saveSelectionOpen) {
    drawSaveSelection();
    requestAnimationFrame(gameLoop);
    return;
}
    // DEV DUCK CONTAINMENT BREACH
if (
    devDuckCaptureTime !== null &&
    Date.now() - devDuckCaptureTime >= DEV_DUCK_ESCAPE_TIME
) {
    devDuckCaptureTime = null;

    if (gameProgress.capturedCreatures.includes("devDuck")) {
        releaseCreature("devDuck");

        devDuckEscaping = true;
        devDuckWarningUntil = Date.now() + 4000;
        devDuckEscapeLevel = currentLevel;
devDuckExitedLab = false;
        devDuckEscapeX = player.x;
        tabletMenuOpen = false;
specimenViewOpen = false;
selectedCreature = null;
galaxyMapOpen = false;
gamePaused = false;
        devDuckEscapeY = 378;

        console.log("CONTAINMENT BREACH! DEV DUCK ESCAPED!");
    }
}
// DEV DUCK LAB ESCAPE
if (devDuckEscaping &&
    insideDevDuckLab &&
    !devDuckExitedLab) {

    devDuckEscapeX -= 7;

    devDuckEscapeY = 378 -
        Math.abs(Math.sin(performance.now() / 65)) * 12;

    // Duck reaches the lab exit
    if (devDuckEscapeX <= 40) {
        devDuckEscapeX = devDuckHatch.x;
        devDuckExitedLab = true;
    }
}
// DEV DUCK ESCAPES IF PLAYER LEAVES
if (devDuckEscaping &&
    currentLevel !== devDuckEscapeLevel) {

    devDuckEscaping = false;
    devDuckEscaped = true;
    unlockAchievement("devDuckEscapeAchievement");
saveGameProgress();

    console.log("DEV DUCK ESCAPED THE PLANET!");
}
// DEV DUCK ESCAPE RUN
if (devDuckEscaping &&
    (!insideDevDuckLab || devDuckExitedLab) &&
    !gamePaused &&
    !tabletMenuOpen &&
    !galaxyMapOpen) { 
    const direction = Math.sign(finishFlag.x - devDuckEscapeX);

    devDuckEscapeX += direction * 3;

    devDuckEscapeY = 378 -
        Math.abs(Math.sin(performance.now() / 65)) * 12;

    // Duck reaches the portal!
    if (Math.abs(devDuckEscapeX - finishFlag.x) < 10) {
        devDuckEscaping = false;
        devDuckEscaped = true;
unlockAchievement("devDuckEscapeAchievement");
saveGameProgress();
// FOLLOW THAT DUCK ACHIEVEMENT
if (!insideDevDuckLab &&
    Math.abs(player.x - devDuckEscapeX) < 150) {

    unlockAchievement("followThatDuckAchievement");
}
        console.log("DEV DUCK REACHED THE PORTAL!");
    }
}
    // DEV DUCK LAB MOVEMENT
if (currentLevel === DEV_DUCK_MOON_LEVEL &&
    insideDevDuckLab &&
    !tabletMenuOpen &&
    !galaxyMapOpen &&
    !gamePaused) {

    if (keys["ArrowLeft"]) {
        player.x -= player.speed;
        facingRight = false;
    }

    if (keys["ArrowRight"]) {
        player.x += player.speed;
        facingRight = true;
    }

    // Jump!
    if (keys["Space"] && !player.jumping) {
        player.velocityY = jumpPower;
        player.jumping = true;
    }

    // Gravity
    player.velocityY += gravity;
    player.y += player.velocityY;

    // Land on the lab floor
    if (player.y + player.height >= 410) {
        player.y = 410 - player.height;
        player.velocityY = 0;
        player.jumping = false;
    }

    // Keep Captain Pixel inside the lab
    player.x = Math.max(
        0,
        Math.min(player.x, canvas.width - player.width)
    );

    cameraX = 0;
// DISCOVER DEV DUCK
const duckX = canvas.width - 240;

if (Math.abs(player.x + player.width / 2 - duckX) < 120) {
    discoverCreature("devDuck");
}
   draw();
   drawDevDuckWarning();
   drawAchievementPopup();
drawDiscoveryNotification();
requestAnimationFrame(gameLoop);
return;
}
    if (researchDialogueOpen &&
    currentLevel === 17 &&
    insideResearchCenter) {

    draw();
    drawResearchDialogue();

    requestAnimationFrame(gameLoop);
    return;
}
    if (airlockAnimating && currentLevel === 17) {
    const elapsed = performance.now() - airlockStart;

    // Switch rooms while the doors are closed
    if (elapsed >= 1500 && !airlockSwitched) {
        insideResearchCenter = !insideResearchCenter;
        airlockSwitched = true;
    }

    // Draw the environment and airlock
    draw();
    drawAirlockAnimation();

    // Finish the animation
    if (elapsed >= 3000) {
        airlockAnimating = false;
    }

    requestAnimationFrame(gameLoop);
    return;
}
    if (astronautDialogueOpen && currentLevel >= 13) {
    draw();
    drawAstronautDialogue();
    requestAnimationFrame(gameLoop);
    return;
}
    if (tabletMenuOpen) {
    drawTabletMenu();
    requestAnimationFrame(gameLoop);
    return;
}
    // GALAXY MAP MENU
if (galaxyMapOpen) {
    drawGalaxyMap();
    requestAnimationFrame(gameLoop);
    return;
}
    // FINISH CAPTAIN PIXEL'S ROCKET EXIT!
if (captainExitingRocket &&
    performance.now() - captainExitStart >= 1500) {
    captainExitingRocket = false;
}

    // WORLD 2 ROCKET LANDING!
if (rocketLandingPlaying) {
    const landingTime = performance.now() - rocketLandingStart;

    // Rocket flies down toward the frozen ground!
    const rocketY = Math.min(-100 + landingTime * 0.15, 340);
    // LAND AT CAPTAIN PIXEL'S STARTING POSITION!
const rocketX = player.x + player.width / 2 - cameraX;

    // SHOW THE ACTUAL FROZEN LEVEL BEHIND THE ROCKET!
draw();

// GIANT MELTING ICE BLOCK!
const iceX = rocketX - 35;
const iceBottom = 410;

// Ice melts as the rocket gets closer!
const meltProgress = Math.max(0, Math.min(1, (rocketY - 100) / 240));
const iceHeight = 65 * (1 - meltProgress);

if (iceHeight > 0 && currentLevel < 13) {
    ctx.save();

    // Glowing ice
    ctx.shadowColor = "#00FFFF";
    ctx.shadowBlur = 18;
    ctx.fillStyle = "#79E8FF";
    // JAGGED ALIEN ICE CRYSTAL!
ctx.beginPath();
ctx.moveTo(iceX, iceBottom);
ctx.lineTo(iceX + 5, iceBottom - iceHeight * 0.7);
ctx.lineTo(iceX + 15, iceBottom - iceHeight * 0.55);
ctx.lineTo(iceX + 25, iceBottom - iceHeight);
ctx.lineTo(iceX + 38, iceBottom - iceHeight * 0.65);
ctx.lineTo(iceX + 52, iceBottom - iceHeight * 0.9);
ctx.lineTo(iceX + 65, iceBottom - iceHeight * 0.6);
ctx.lineTo(iceX + 70, iceBottom);
ctx.closePath();
ctx.fill();
    // Frozen shine
    ctx.fillStyle = "#D9FFFF";
    ctx.fillRect(iceX + 8, iceBottom - iceHeight + 5, 12, iceHeight * 0.6);

    ctx.restore();
}
// STEAM RISING FROM MELTING ICE!
if (meltProgress > 0 && meltProgress < 1) {
    ctx.save();

    for (let i = 0; i < 8; i++) {
        const steamX = rocketX - 30 + i * 9;
       // STEAM FLOATS UP INTO THE SKY!
const rise = (landingTime * 0.06 + i * 18) % 180;
const steamY = 405 - rise;

        ctx.fillStyle = "rgba(210, 245, 255, 0.45)";
        ctx.beginPath();
        ctx.arc(steamX, steamY, 7 + meltProgress * 8, 0, Math.PI * 2);
        ctx.fill();
    }

    ctx.restore();
}
    // Rocket body
    ctx.fillStyle = "#C0D8E8";
    ctx.beginPath();
    ctx.moveTo(rocketX, rocketY);
ctx.lineTo(rocketX - 25, rocketY + 70);
ctx.lineTo(rocketX + 25, rocketY + 70);
    ctx.closePath();
    ctx.fill();

    // Glowing cockpit
    ctx.fillStyle = "#00D9FF";
    ctx.beginPath();
    ctx.arc(rocketX, rocketY + 38, 10, 0, Math.PI * 2);
    ctx.fill();
// RED ROCKET WINGS!
ctx.fillStyle = "#FF3333";

ctx.beginPath();
ctx.moveTo(rocketX - 15, rocketY + 45);
ctx.lineTo(rocketX - 42, rocketY + 85);
ctx.lineTo(rocketX - 15, rocketY + 70);
ctx.fill();

ctx.beginPath();
ctx.moveTo(rocketX + 15, rocketY + 45);
ctx.lineTo(rocketX + 42, rocketY + 85);
ctx.lineTo(rocketX + 15, rocketY + 70);
ctx.fill();

// BLAZING ROCKET ENGINE!
if (rocketY < 340) {
    const flicker = Math.random() * 15;

    // Orange outer flame
    ctx.fillStyle = "#FF6600";
    ctx.beginPath();
    ctx.moveTo(rocketX - 15, rocketY + 70);
    ctx.lineTo(rocketX, rocketY + 115 + flicker);
    ctx.lineTo(rocketX + 15, rocketY + 70);
    ctx.fill();

    // Yellow inner flame
    ctx.fillStyle = "#FFFF00";
    ctx.beginPath();
    ctx.moveTo(rocketX - 7, rocketY + 70);
    ctx.lineTo(rocketX, rocketY + 95 + flicker);
    ctx.lineTo(rocketX + 7, rocketY + 70);
    ctx.fill();
}
// FINISH THE ROCKET LANDING!
if (landingTime >= 4000) {
    rocketLandingPlaying = false;

    // START CAPTAIN PIXEL'S ROCKET EXIT!
    captainExitingRocket = true;
    captainExitStart = performance.now();

    // Keep Captain Pixel beside the rocket for now
    player.x = 125;
    player.y = 370;
    player.velocityY = 0;
    player.jumping = false;
}
    requestAnimationFrame(gameLoop);
    return;
}
    if (worldEndingPlaying) {
        // AFTER THE ROCKET CUTSCENE, LAND ON WORLD 2!
if (performance.now() - worldEndingStart >= 12000) {
    worldEndingPlaying = false;
    worldVictoryMusic.pause();
    loadLevel7();
}
        const endingTime = performance.now() - worldEndingStart;
    ctx.fillStyle = "#080D24";
ctx.fillRect(0, 0, canvas.width, canvas.height);
// TWINKLING SPACE STARS!
for (let i = 0; i < 45; i++) {
    const starX = (i * 137 + 29) % canvas.width;
    const starY = (i * 83 + 47) % canvas.height;

    const twinkle = 0.4 + Math.sin(
        performance.now() / 350 + i
    ) * 0.3;

    ctx.fillStyle = `rgba(255,255,255,${twinkle})`;
    ctx.beginPath();
    ctx.arc(starX, starY, 1.5, 0, Math.PI * 2);
    ctx.fill();
}
if (endingTime < 3000) {
ctx.fillStyle = "#39FF14";
ctx.font = "bold 36px Arial";
ctx.textAlign = "center";
ctx.fillText("WORLD 1 COMPLETE!", canvas.width / 2, 180);

ctx.fillStyle = "white";
ctx.font = "bold 28px Arial";
ctx.fillText("SCRAP YARD", canvas.width / 2, 240);
}
// SCENE 2 - THE MYSTERY PLANET!
if (endingTime >= 3000) {
    ctx.fillStyle = "#8B5CF6";
    ctx.beginPath();
    const planetSize = 90 + Math.min((endingTime - 3000) / 30, 180);
ctx.arc(canvas.width / 2, 180, planetSize, 0, Math.PI * 2);
ctx.fill();
// PURPLE PLANET CRATERS!
ctx.fillStyle = "#5c1cc4";
// GLOWING CRATER RIM!
ctx.strokeStyle = "#8452C9";
ctx.lineWidth = 5;

ctx.beginPath();
ctx.arc(canvas.width / 2 - planetSize * 0.35,
        180 - planetSize * 0.2,
        planetSize * 0.18, 0, Math.PI * 2);
ctx.stroke();
// Crater 1
// DARK SHADOW INSIDE CRATER 1!
ctx.fillStyle = "#38106F";
ctx.beginPath();
ctx.arc(canvas.width / 2 - planetSize * 0.35,
        180 - planetSize * 0.2,
        planetSize * 0.16, 0, Math.PI * 2);
ctx.fill();
// CRATER 1 INNER HIGHLIGHT!
ctx.strokeStyle = "#9560E8";
ctx.lineWidth = 4;

ctx.beginPath();
ctx.arc(
    canvas.width / 2 - planetSize * 0.35,
    180 - planetSize * 0.2,
    planetSize * 0.13,
    Math.PI * 0.15,
    Math.PI * 0.85
);
ctx.stroke();

// Crater 2
ctx.fillStyle = "#38106F";
ctx.beginPath();
ctx.arc(canvas.width / 2 + planetSize * 0.3,
        180 + planetSize * 0.25,
        planetSize * 0.22, 0, Math.PI * 2);
ctx.fill();
// CRATER 2 INNER HIGHLIGHT!
ctx.strokeStyle = "#9560E8";
ctx.lineWidth = 4;

ctx.beginPath();
ctx.arc(
    canvas.width / 2 + planetSize * 0.3,
    180 + planetSize * 0.25,
    planetSize * 0.19,
    Math.PI * 0.15,
    Math.PI * 0.85
);
ctx.stroke();
// Crater 3
ctx.fillStyle = "#38106F";
ctx.beginPath();
ctx.arc(canvas.width / 2 + planetSize * 0.1,
        180 - planetSize * 0.4,
        planetSize * 0.1, 0, Math.PI * 2);
ctx.fill();
// CRATER 3 INNER HIGHLIGHT!
ctx.strokeStyle = "#9560E8";
ctx.lineWidth = 3;

ctx.beginPath();
ctx.arc(
    canvas.width / 2 + planetSize * 0.1,
    180 - planetSize * 0.4,
    planetSize * 0.07,
    Math.PI * 0.15,
    Math.PI * 0.85
);
ctx.stroke();
// RIMS FOR CRATERS 2 AND 3!
ctx.strokeStyle = "#8452C9";
ctx.lineWidth = 5;

// Crater 2 rim
ctx.beginPath();
ctx.arc(canvas.width / 2 + planetSize * 0.3,
        180 + planetSize * 0.25,
        planetSize * 0.24, 0, Math.PI * 2);
ctx.stroke();

// Crater 3 rim
ctx.beginPath();
ctx.arc(canvas.width / 2 + planetSize * 0.1,
        180 - planetSize * 0.4,
        planetSize * 0.12, 0, Math.PI * 2);
ctx.stroke();
// PLANET SHADOW FOR A 3D LOOK!
const planetShadow = ctx.createRadialGradient(
    canvas.width / 2 - planetSize * 0.3,
    180 - planetSize * 0.3,
    planetSize * 0.1,
    canvas.width / 2,
    180,
    planetSize
);

planetShadow.addColorStop(0, "rgba(255,255,255,0.12)");
planetShadow.addColorStop(0.6, "rgba(0,0,0,0)");
planetShadow.addColorStop(1, "rgba(15,0,45,0.75)");

ctx.fillStyle = planetShadow;
ctx.beginPath();
ctx.arc(canvas.width / 2, 180, planetSize, 0, Math.PI * 2);
ctx.fill();
// TINY CRATERS ON THE PLANET!
for (let i = 0; i < 18; i++) {
    const angle = i * 2.4;
    const distance = Math.sqrt((i + 1) / 20) * planetSize * 0.8;

    const craterX = canvas.width / 2 + Math.cos(angle) * distance;
    const craterY = 180 + Math.sin(angle) * distance;
    const craterRadius = planetSize * (0.015 + (i % 3) * 0.008);

    ctx.fillStyle = "#6933AE";
    ctx.beginPath();
    ctx.arc(craterX, craterY, craterRadius, 0, Math.PI * 2);
    ctx.fill();
}
// ROCKY PLANET SURFACE!
for (let i = 0; i < 80; i++) {
    const angle = i * 2.39996;
    const distance = Math.sqrt((i + 0.5) / 80) * planetSize * 0.9;

    const rockX = canvas.width / 2 + Math.cos(angle) * distance;
    const rockY = 180 + Math.sin(angle) * distance;

    const rockSize = planetSize * (0.003 + (i % 4) * 0.002);

    ctx.fillStyle = i % 2 === 0 ? "#6D3AB8" : "#A67AF0";

    ctx.beginPath();
    ctx.arc(rockX, rockY, rockSize, 0, Math.PI * 2);
    ctx.fill();
}
// GLOWING PURPLE ATMOSPHERE!
ctx.save();

ctx.shadowColor = "#B266FF";
ctx.shadowBlur = 30;
ctx.strokeStyle = "#D8A8FF";
ctx.lineWidth = 3;

ctx.beginPath();
ctx.arc(canvas.width / 2, 180, planetSize, 0, Math.PI * 2);
ctx.stroke();

ctx.restore();
// CAPTAIN PIXEL'S ROCKET!
if (endingTime < 7500) {
ctx.fillStyle = "#C0C0C0";
ctx.beginPath();
const rocketX = Math.min((endingTime - 3000) / 15, 450);
ctx.moveTo(100 + rocketX, 170);
ctx.lineTo(140 + rocketX, 190);
ctx.lineTo(100 + rocketX, 210);
ctx.closePath();
ctx.fill();
// GLOWING BLUE COCKPIT WINDOW!
ctx.fillStyle = "#00D9FF";
ctx.beginPath();
ctx.arc(115 + rocketX, 190, 8, 0, Math.PI * 2);
ctx.fill();
// RED ROCKET FINS!
ctx.fillStyle = "#FF3333";

// Top fin
ctx.beginPath();
ctx.moveTo(105 + rocketX, 175);
ctx.lineTo(90 + rocketX, 155);
ctx.lineTo(125 + rocketX, 182);
ctx.closePath();
ctx.fill();

// Bottom fin
ctx.beginPath();
ctx.moveTo(105 + rocketX, 205);
ctx.lineTo(90 + rocketX, 225);
ctx.lineTo(125 + rocketX, 198);
ctx.closePath();
ctx.fill();
// ROCKET ENGINE FLAMES!
const flameLength = 15 + Math.sin(Date.now() / 80) * 8;

ctx.fillStyle = "#FF8800";
ctx.beginPath();
ctx.moveTo(100 + rocketX, 182);
ctx.lineTo(100 - flameLength + rocketX, 190);
ctx.lineTo(100 + rocketX, 198);
ctx.closePath();
ctx.fill();
// SUPER-HOT YELLOW ENGINE FLAME!
ctx.fillStyle = "#FFFF00";
ctx.beginPath();
ctx.moveTo(100 + rocketX, 186);
ctx.lineTo(100 - flameLength * 0.65 + rocketX, 190);
ctx.lineTo(100 + rocketX, 194);
ctx.closePath();
ctx.fill();
}
// WORLD 2 REVEAL!
if (endingTime >= 7500) {
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 36px Arial";
    ctx.textAlign = "center";
    ctx.fillText("WORLD 2", canvas.width / 2, 360);
    
}
}
} else
    if (cutscenePlaying) {
        // Play the opening movie instead of the game
        drawOpeningCutscene();
    } else {
        // Play the normal game
        if (!gamePaused) {
            update();
            updateRocketParticles();
        }

        draw();
        drawGemHUD();
        drawDiscoveryNotification();
    }
drawDevDuckWarning();
drawAchievementPopup();
    requestAnimationFrame(gameLoop);
}




// BACKGROUND MUSIC CONTROLS

// BACKGROUND MUSIC CONTROLS
const backgroundMusic = document.getElementById("backgroundMusic");
// Music for Captain Pixel's opening movie
const cutsceneMusic = new Audio("audio/cutscene-music.mp3");
cutsceneMusic.volume = 0.5;
cutsceneMusic.loop = true;
backgroundMusic.volume = 0.5;

let musicEnabled = true;

// Start music after the first player interaction

function startMusic() {
    if (!musicEnabled) return;

    if (cutscenePlaying) {
        // Play Andromida during the opening movie
        backgroundMusic.pause();

        if (cutsceneMusic.paused) {
            cutsceneMusic.play().catch(() => {
                // Browser may require another interaction
            });
        }
    } else {
        // Switch to regular gameplay music
        cutsceneMusic.pause();
        cutsceneMusic.currentTime = 0;

        if (backgroundMusic.paused) {
            backgroundMusic.play().catch(() => {
                // Browser may require another interaction
            });
        }
    }
}
// END THE CUTSCENE AND SWITCH MUSIC
function endCutscene() {
    cutscenePlaying = false;
    saveSelectionOpen = true;

    // Stop Andromida
    cutsceneMusic.pause();
    cutsceneMusic.currentTime = 0;

    // Start regular gameplay music
    startMusic();
}

// Start when the player presses a key
document.addEventListener("keydown", startMusic);
// WORLD 2 - PRESS F TO BLAST THE PORTAL ICE!
document.addEventListener("keydown", (event) => {
    if (event.key.toLowerCase() !== "f") return;

    // Works on all Ice Planet levels
if (currentLevel < 7 || currentLevel >= 13 ||
    portalIceMelted || portalFireBlasting) return;
    // Captain Pixel needs ALL the Fire Orbs!
    if (!coins.every(coin => coin.collected)) return;

    // Must be close to the frozen portal
    const distance = Math.abs(
        (player.x + player.width / 2) - (finishFlag.x + 5)
    );

    if (distance > 120) return;

    // FIRE BLAST!
    portalFireBlasting = true;
    portalFireStart = performance.now();
    // The ice melts AFTER the fire blast finishes!
portalIceMelted = false;
});

// MUSIC BUTTON INSIDE GAME CANVAS
const musicButton = {
    x: canvas.width - 135,
    y: 12,
    width: 120,
    height: 36
};

// Click the button to toggle music
canvas.addEventListener("click", (event) => {
    const rect = canvas.getBoundingClientRect();

    const mouseX = (event.clientX - rect.left) * canvas.width / rect.width;
    const mouseY = (event.clientY - rect.top) * canvas.height / rect.height;

    if (
        mouseX >= musicButton.x &&
        mouseX <= musicButton.x + musicButton.width &&
        mouseY >= musicButton.y &&
        mouseY <= musicButton.y + musicButton.height
    ) {
        musicEnabled = !musicEnabled;

        if (musicEnabled) {
            startMusic();
        } else {
            backgroundMusic.pause();
        }
    } else {
        startMusic();
    }
});

 // CAPTAIN PIXEL: THE DIMENSIONAL INVASION
 function drawOpeningCutscene() {
     const elapsed = (performance.now() - cutsceneStart) / 1000;

     // Each scene has its own part of the story
     const scenes = [
         {
             title: "A GALAXY AT PEACE",
             story: "For centuries, the stars lived in harmony."
         },
         {
             title: "THE DIMENSIONAL RIFT",
             story: "Until a mysterious portal tore open space..."
         },
         {
             title: "THE INVASION",
             story: "Zorp, Corp, and their evil clones arrived!"
         },
         {
             title: "THE LAST HOPE",
             story: "The galaxy needed one brave astronaut."
         },
         {
             title: "CAPTAIN PIXEL",
             story: "Chosen to stop the invaders and save the stars!"
         },
         {
             title: "THE MISSION BEGINS",
             story: "Defeat the aliens. Close the rift. Save the galaxy!"
         }
     ];

     const sceneDuration = 5;
     const sceneIndex = Math.floor(elapsed / sceneDuration);

     // Start Level 1 when the movie ends
     if (sceneIndex >= scenes.length) {
         endCutscene();
         return;
     }

     const sceneTime = elapsed % sceneDuration;
     const scene = scenes[sceneIndex];

     ctx.save();

     // Deep space background
     ctx.fillStyle = "#03091e";
     ctx.fillRect(0, 0, canvas.width, canvas.height);

     // Twinkling stars
     for (let i = 0; i < 100; i++) {
         const x = (i * 137 + 23) % canvas.width;
         const y = (i * 83 + 41) % canvas.height;
         const twinkle = 0.4 + Math.abs(
             Math.sin(elapsed * 2 + i)
         ) * 0.6;

         ctx.globalAlpha = twinkle;
         ctx.fillStyle = i % 5 === 0 ? "#42d6ff" : "#ffffff";
         ctx.fillRect(x, y, 2, 2);
     }

     ctx.globalAlpha = 1;

    // LITTLE DIMENSIONAL RIPS IN SPACE
    if (sceneIndex >= 0) {
        const rips = [
            { x: 120, y: 155, size: 25 },
            { x: 680, y: 120, size: 32 },
            { x: 180, y: 290, size: 20 },
            { x: 620, y: 310, size: 28 },
            { x: 520, y: 165, size: 16 }
        ];

        rips.forEach((rip, i) => {
            const flicker =
                0.65 + Math.sin(elapsed * 3 + i * 2) * 0.25;

            ctx.save();
            ctx.globalAlpha = flicker;
            ctx.strokeStyle = "#b56aff";
            ctx.lineWidth = 2;
            ctx.shadowColor = "#a66bff";
            ctx.shadowBlur = 12;

            // Jagged crack through space
            ctx.beginPath();
            ctx.moveTo(rip.x, rip.y);
            ctx.lineTo(rip.x + 5, rip.y + rip.size * 0.3);
            ctx.lineTo(rip.x - 3, rip.y + rip.size * 0.55);
            ctx.lineTo(rip.x + 7, rip.y + rip.size * 0.8);
            ctx.lineTo(rip.x + 2, rip.y + rip.size);
            ctx.stroke();

            // Bright center of the crack
            ctx.strokeStyle = "#e8c7ff";
            ctx.lineWidth = 1;
            ctx.shadowBlur = 0;
            ctx.stroke();

            ctx.restore();
        });
    }

     // Purple dimensional portal during the invasion
     if (sceneIndex === 1 || sceneIndex === 2) {
         const pulse = Math.sin(elapsed * 4) * 12;

         ctx.shadowColor = "#a66bff";
         ctx.shadowBlur = 35;

         ctx.strokeStyle = "#a66bff";
         ctx.lineWidth = 12;
         ctx.beginPath();
         ctx.ellipse(
             400, 210,
             95 + pulse, 120 + pulse,
             0, 0, Math.PI * 2
         );
         ctx.stroke();

         ctx.shadowBlur = 0;

         ctx.fillStyle = "rgba(100, 30, 180, 0.35)";
         ctx.beginPath();
         ctx.ellipse(400, 210, 85, 110, 0, 0, Math.PI * 2);
         ctx.fill();
     }

     // Zorp and Corp appear during the invasion
     if (sceneIndex === 2) {
         const bob = Math.sin(elapsed * 4) * 8;

         // Zorp
         ctx.fillStyle = "#a66bff";
         ctx.fillRect(280, 230 + bob, 45, 45);

         // Corp
         ctx.fillStyle = "#ff7043";
         ctx.fillRect(470, 230 - bob, 45, 45);

         // Alien eyes
         ctx.fillStyle = "#ffffff";
         ctx.fillRect(289, 242 + bob, 10, 10);
         ctx.fillRect(306, 242 + bob, 10, 10);
         ctx.fillRect(479, 242 - bob, 10, 10);
         ctx.fillRect(496, 242 - bob, 10, 10);
     }

     // Captain Pixel launches into space!
     if (sceneIndex === 4 || sceneIndex === 5) {
         const rocketY = 250 - Math.sin(elapsed * 2) * 12;

         // Blue booster flame
         ctx.fillStyle = "#42d6ff";
         ctx.beginPath();
         ctx.moveTo(390, rocketY + 32);
         ctx.lineTo(400, rocketY + 75);
         ctx.lineTo(410, rocketY + 32);
         ctx.fill();

         // Astronaut body
         ctx.fillStyle = "#e8edf7";
         ctx.fillRect(384, rocketY, 32, 35);

         // Helmet
         ctx.fillStyle = "#f1f5ff";
         ctx.beginPath();
         ctx.arc(400, rocketY, 20, 0, Math.PI * 2);
         ctx.fill();

         // Visor
         ctx.fillStyle = "#153e70";
         ctx.fillRect(388, rocketY - 8, 24, 14);

         // Visor reflection
         ctx.fillStyle = "#42d6ff";
         ctx.fillRect(391, rocketY - 5, 12, 3);
     }

     // Fade text in and out
     const fadeIn = Math.min(1, sceneTime / 0.8);
     const fadeOut = Math.min(1, (sceneDuration - sceneTime) / 0.8);
     ctx.globalAlpha = Math.max(0, Math.min(fadeIn, fadeOut));

     // Scene title
     ctx.textAlign = "center";
     ctx.fillStyle = "#42d6ff";
     ctx.font = "bold 30px Arial";
     ctx.fillText(scene.title, canvas.width / 2, 90);

     // Story text
     ctx.fillStyle = "#ffffff";
     ctx.font = "18px Arial";
     ctx.fillText(scene.story, canvas.width / 2, 385);

     // Skip instructions
     ctx.globalAlpha = 0.7;
     ctx.fillStyle = "#a5eaff";
     ctx.font = "14px Arial";
     ctx.fillText(
         "PRESS S TO SKIP",
         canvas.width / 2,
         430
     );

     ctx.restore();
 }

// Resume the player's saved world
if (sessionStorage.getItem("pixelVisitLevel1") === "true") {
    sessionStorage.removeItem("pixelVisitLevel1");
} else if (gameProgress.highestWorld > 1) {
    resumeSavedWorld();
}


// Start the game after everything is ready
gameLoop();