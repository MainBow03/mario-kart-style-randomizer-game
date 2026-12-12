
        // --- DATA SETUP ---
        // Funzione per generare punti dinamici (utile per la modalità squadre con numero di giocatori variabile)
        function getPointsSystem(totalPlayers) {
            if (pointSystems[totalPlayers]) return pointSystems[totalPlayers];
            
            // Genera sistema punti generico decrescente
            let pts = [];
            for (let i = 0; i < totalPlayers; i++) {
                pts.push(totalPlayers - i); 
            }
            return pts;
        }

        // --- STATE VARIABLES ---
        let gameMode = 'normal';
        let config = { players: 8, normalPlayers: 8, races: 4, teams: 4, teamMembers: 3, cupId: 'mushroom', trackEventsEnabled: false };
        let selectedCharacters = [];
        let playersState = []; 
        let teamScoresState = [];
        let currentRound = 1;
        
        // Variabile globale per salvare chi è stato eliminato in questo round
        let eliminatedThisRoundGlobal = null;

        // --- STREAMING_CHUNK:Config & UI Helpers... ---
        function setGameMode(mode) {
            gameMode = mode;
            document.querySelectorAll('.mode-btn').forEach(b => {
                b.classList.remove('border-green-500', 'bg-green-600');
                b.classList.add('border-gray-600', 'bg-gray-700');
            });
            
            const activeBtn = mode === 'normal' ? 'btn-mode-normal' : mode === 'elimination' ? 'btn-mode-elim' : 'btn-mode-team';
            document.getElementById(activeBtn).classList.remove('border-gray-600', 'bg-gray-700');
            document.getElementById(activeBtn).classList.add('border-green-500', 'bg-green-600');

            const racesContainer = document.getElementById('races-container');
            const playersConfigContainer = document.getElementById('players-config-container');
            const teamConfigContainer = document.getElementById('team-config-container');

            if (mode === 'elimination') {
                racesContainer.classList.add('hidden');
                playersConfigContainer.classList.remove('hidden');
                teamConfigContainer.classList.add('hidden');
            } else if (mode === 'team') {
                racesContainer.classList.remove('hidden');
                playersConfigContainer.classList.add('hidden');
                teamConfigContainer.classList.remove('hidden');
                updateTeamPlayersTotal();
            } else {
                racesContainer.classList.remove('hidden');
                playersConfigContainer.classList.remove('hidden');
                teamConfigContainer.classList.add('hidden');
            }
        }

        function updateTeamPlayersTotal() {
            config.teams = parseInt(document.getElementById('input-teams').value);
            config.teamMembers = parseInt(document.getElementById('input-members').value);
            config.players = config.teams * config.teamMembers;
            document.getElementById('team-total-players').innerText = config.players;
        }

        function setConfig(key, value) {
            config[key] = value;
            if (key === 'players') {
                document.querySelectorAll('.config-btn').forEach(b => b.classList.remove('border-green-500', 'bg-green-600'));
                let btn = document.getElementById(`btn-p-${value}`);
                if(btn) {
                    btn.classList.add('border-green-500', 'bg-green-600');
                    if(value === 48) btn.classList.replace('bg-yellow-900/30', 'bg-green-600');
                }
            }
        }
        
        function switchScreen(screenId) {
            document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
            document.getElementById(screenId).classList.add('active');
            document.getElementById('nav-status').innerText = 
                screenId === 'screen-config' ? 'Configurazione Partita' :
                screenId === 'screen-select' ? 'Selezione Personaggi' :
                screenId === 'screen-race' ? `Round ${currentRound} in corso...` :
                screenId === 'screen-round-results' ? `Risultati Gara ${currentRound}` :
                screenId === 'screen-standings' ? `Classifica Round ${currentRound}` : 'Risultati Finali';
        }

        function startGame(mode) {
            config.races = parseInt(document.getElementById('input-races').value);
            selectedCharacters = [];
            
            if (mode === 'random') {
                let shuffled = gpShuffle([...roster]);
                selectedCharacters = shuffled.slice(0, config.players);
                startChampionship();
            } else {
                renderSelectionGrid();
                document.getElementById('select-max').innerText = config.players;
                updateSelectionHeader();
                switchScreen('screen-select');
            }
        }

        // --- STREAMING_CHUNK:Selection Logic... ---
        function renderSelectionGrid() {
            const grid = document.getElementById('roster-grid');
            grid.innerHTML = '';
            roster.forEach(char => {
                const div = document.createElement('div');
                div.className = 'card-character bg-gray-800 rounded-xl overflow-hidden cursor-pointer border-2 border-transparent transition-all';
                div.id = `char-${char.id}`;
                div.onclick = () => toggleCharacterSelection(char, div);
                div.innerHTML = `
                    <div class="h-24 sm:h-32 w-full bg-gray-700">
                        <img src="${char.url}" alt="${char.name}" class="w-full h-full object-cover" onerror="this.src='https://placehold.co/100x100/333/fff?text=${char.name.charAt(0)}'">
                    </div>
                    <div class="p-2 text-center font-semibold text-sm truncate">${char.name}</div>
                `;
                grid.appendChild(div);
            });
        }

        function updateSelectionHeader() {
            const countDisplay = document.getElementById('select-count');
            const titleDisplay = document.getElementById('select-title');
            
            countDisplay.innerText = selectedCharacters.length;
            
            if (gameMode === 'team') {
                let currentTeamIndex = Math.floor(selectedCharacters.length / config.teamMembers);
                if (currentTeamIndex >= config.teams) currentTeamIndex = config.teams - 1;
                
                const teamData = teamsData[currentTeamIndex];
                titleDisplay.innerHTML = `Seleziona membri: <span class="${teamData.text} font-black">${teamData.emoji} ${teamData.name}</span>`;
            } else {
                titleDisplay.innerText = "Seleziona il tuo Roster";
            }
        }

        function toggleCharacterSelection(char, element) {
            const index = selectedCharacters.findIndex(c => c.id === char.id);
            if (index > -1) {
                selectedCharacters.splice(index, 1);
                element.classList.remove('border-blue-500', 'ring-4', 'ring-blue-500/50', 'opacity-50', ...teamsData.map(t => t.border));
                
                // Riassegna bordi se rimosso (complesso se a squadre, quindi meglio fare solo reset grafico base)
                if(gameMode === 'team') {
                     renderSelectionGrid(); // Ridisegna tutto se cambia l'ordine a squadre
                     selectedCharacters.forEach(c => {
                         const idx = selectedCharacters.indexOf(c);
                         const tIdx = Math.floor(idx / config.teamMembers);
                         const el = document.getElementById(`char-${c.id}`);
                         if(el) el.classList.add(teamsData[tIdx].border, 'ring-4', `ring-[${teamsData[tIdx].color}]`, 'opacity-50');
                     });
                }
            } else {
                if (selectedCharacters.length >= config.players) return;
                
                if (gameMode === 'team') {
                    const tIdx = Math.floor(selectedCharacters.length / config.teamMembers);
                    element.classList.add(teamsData[tIdx].border, 'ring-4', 'opacity-50');
                    // Aggiungo anche un leggero sfondo o colore per far capire a chi appartiene
                } else {
                    element.classList.add('border-blue-500', 'ring-4', 'ring-blue-500/50', 'opacity-50');
                }
                
                selectedCharacters.push(char);
            }
            
            updateSelectionHeader();
            
            const btn = document.getElementById('btn-start-race-manual');
            if (selectedCharacters.length === config.players) {
                btn.classList.remove('hidden');
            } else {
                btn.classList.add('hidden');
            }
        }

        // --- STREAMING_CHUNK:Race Engine Initialization... ---
        function startChampionship() {
            playersState = selectedCharacters.map((char, index) => {
                let teamId = null;
                if (gameMode === 'team') {
                    teamId = Math.floor(index / config.teamMembers);
                }
                
                return {
                    ...char,
                    teamId: teamId,
                    totalPoints: 0,
                    roll1: null,
                    roll2: null,
                    hiddenTieBreaker: 0,
                    prevRank: index + 1,
                    currentRank: index + 1,
                    isEliminated: false,
                    eliminationRound: null
                };
            });
            
            if (gameMode === 'team') {
                teamScoresState = [];
                for(let i=0; i<config.teams; i++) {
                    teamScoresState.push({
                        id: i,
                        ...teamsData[i],
                        totalPoints: 0,
                        currentRank: i+1,
                        prevRank: i+1
                    });
                }
            }

            currentRound = 1;
            setupRaceScreen();
        }

        function setupRaceScreen() {
            document.getElementById('current-round-display').innerText = currentRound;
            
            if (gameMode === 'normal' || gameMode === 'team') {
                document.getElementById('total-rounds-container').style.display = 'inline';
                document.getElementById('total-rounds-display').innerText = config.races;
                document.getElementById('race-subtitle').innerText = "Lancia il D12 per ogni corridore!";
            } else {
                document.getElementById('total-rounds-container').style.display = 'none';
                if (currentRound === 1) {
                    document.getElementById('race-subtitle').innerHTML = "Lancia il D12! <span class='text-red-400 font-bold'>(Nessuna eliminazione al Round 1)</span>";
                } else {
                    document.getElementById('race-subtitle').innerHTML = "Lancia il D12! <span class='text-red-500 font-bold animate-pulse'>L'ultimo classificato sarà ELIMINATO! ☠️</span>";
                }
            }
            
            // Reset rolls
            playersState.forEach(p => { p.roll1 = null; p.roll2 = null; });
            document.getElementById('btn-finish-race').classList.add('hidden');

            const grid = document.getElementById('race-grid');
            grid.innerHTML = '';
            
            playersState.filter(p => !p.isEliminated).sort((a, b) => a.currentRank - b.currentRank).forEach(p => {
                const div = document.createElement('div');
                let teamTag = '';
                if (gameMode === 'team' && p.teamId !== null) {
                    const tData = teamsData[p.teamId];
                    teamTag = `<div class="absolute -top-2 -left-2 text-sm z-10 bg-gray-900 rounded-full w-6 h-6 flex items-center justify-center border ${tData.border}">${tData.emoji}</div>`;
                }

                div.className = 'bg-gray-800 rounded-xl p-3 flex items-center gap-3 border border-gray-700 shadow-md relative';
                div.innerHTML = `
                    ${teamTag}
                    <div class="w-12 h-12 rounded-full overflow-hidden shrink-0 border-2 border-gray-600 relative">
                        <img src="${p.avatarUrl || p.url}" class="w-full h-full object-cover" onerror="this.src='https://placehold.co/50/333/fff?text=${p.name.charAt(0)}'">
                    </div>
                    <div class="flex-grow min-w-0">
                        <div class="font-bold text-sm truncate">${p.name}</div>
                        <div class="text-xs text-gray-400">Pts: ${p.totalPoints}</div>
                        <div id="rolls-text-${p.id}" class="text-xs font-mono text-yellow-400 mt-1 h-4"></div>
                    </div>
                    <button id="btn-roll-${p.id}" onclick="rollDice('${p.id}')" class="shrink-0 bg-red-600 hover:bg-red-500 text-white font-bold w-12 h-12 rounded-lg shadow-lg flex items-center justify-center text-xl transition-all">
                        🎲
                    </button>
                `;
                grid.appendChild(div);
            });

            switchScreen('screen-race');
        }

        // --- STREAMING_CHUNK:Dice Rolling Logic... ---
        function rollDice(playerId, auto = false) {
            const player = playersState.find(p => p.id === playerId);
            if (player.roll1 !== null && player.roll2 !== null) return;

            const btn = document.getElementById(`btn-roll-${playerId}`);
            if(!btn) return; 
            
            if(!auto) {
                btn.classList.add('dice-rolling');
                btn.innerText = "⏳";
                setTimeout(() => finalizeRoll(player, btn), 200);
            } else {
                finalizeRoll(player, btn);
            }
        }

        function finalizeRoll(player, btn) {
            btn.classList.remove('dice-rolling');
            
            const visualRoll = Math.floor(Math.random() * 12) + 1;
            
            if (player.roll1 === null) {
                player.roll1 = visualRoll;
                document.getElementById(`rolls-text-${player.id}`).innerText = `Lancio 1: [ ${visualRoll} ]`;
                btn.innerText = "🎲"; 
                btn.classList.replace('bg-red-600', 'bg-orange-500');
                btn.classList.replace('hover:bg-red-500', 'hover:bg-orange-400');
            } else if (player.roll2 === null) {
                player.roll2 = visualRoll;
                const totalRoll = player.roll1 + player.roll2;
                document.getElementById(`rolls-text-${player.id}`).innerText = `[ ${player.roll1} ] + [ ${visualRoll} ] = ${totalRoll}`;
                
                const tieBreaker = Math.random(); 
                player.hiddenTieBreaker = totalRoll + tieBreaker;

                btn.innerText = totalRoll;
                btn.classList.remove('bg-orange-500', 'hover:bg-orange-400', 'bg-red-600', 'hover:bg-red-500');
                btn.classList.add('bg-blue-600', 'cursor-default');
                btn.onclick = null; 
            }

            checkAllRolled();
        }

        function rollAllRemaining() {
            playersState.filter(p => !p.isEliminated).forEach(p => {
                if (p.roll1 === null) rollDice(p.id, true);
                if (p.roll2 === null) rollDice(p.id, true);
            });
        }

        function checkAllRolled() {
            const activePlayers = playersState.filter(p => !p.isEliminated);
            if (activePlayers.every(p => p.roll1 !== null && p.roll2 !== null)) {
                document.getElementById('btn-finish-race').classList.remove('hidden');
                document.getElementById('btn-finish-race').classList.add('animate-pulse');
            }
        }

        // --- STREAMING_CHUNK:Standings Calculation & Intermediate Results... ---
        
        function finishRace() {
            const activePlayers = playersState.filter(p => !p.isEliminated);

            // 1. Ordina per punteggio del round (hiddenTieBreaker)
            activePlayers.sort((a, b) => b.hiddenTieBreaker - a.hiddenTieBreaker);

            // 2. Prepara il sistema di punti
            const ptsArray = getPointsSystem(config.players);
            
            // 3. Genera la UI per i risultati di questo round
            document.getElementById('results-round-num').innerText = currentRound;
            const resultsGrid = document.getElementById('round-results-grid');
            resultsGrid.innerHTML = '';

            activePlayers.forEach((p, index) => {
                const pointsWon = ptsArray[index];
                // Salviamo temporaneamente i punti vinti per usarli dopo
                p.pointsWonThisRound = pointsWon; 
                
                const isFirst = index === 0;
                const bgClass = isFirst ? 'bg-yellow-500/20 border-yellow-500' : 'bg-gray-800 border-gray-700';
                
                resultsGrid.innerHTML += `
                    <div class="flex items-center justify-between p-3 rounded-lg border ${bgClass}">
                        <div class="flex items-center gap-4">
                            <span class="font-black text-xl w-8 text-center ${isFirst ? 'text-yellow-400' : 'text-gray-400'}">${index + 1}°</span>
                            <img src="${p.avatarUrl || p.url}" class="w-10 h-10 rounded-full border border-gray-600 object-cover">
                            <span class="font-bold text-lg">${p.name}</span>
                        </div>
                        <div class="flex items-center gap-6">
                            <span class="text-sm text-gray-400 font-mono">Dadi: ${p.roll1 + p.roll2}</span>
                            <span class="font-black text-green-400 text-xl">+${pointsWon} pt</span>
                        </div>
                    </div>
                `;
            });

            // Passa alla nuova schermata invece che alla classifica generale
            switchScreen('screen-round-results');
        }

        function showGeneralStandings() {
            const activePlayers = playersState.filter(p => !p.isEliminated);

            // Assegna effettivamente i punti che abbiamo calcolato prima
            activePlayers.forEach(p => {
                p.totalPoints += p.pointsWonThisRound;
            });

            // Salva rank precedente
            playersState.forEach(p => p.prevRank = p.currentRank);
            
            // Ordina la classifica generale
            playersState.sort((a, b) => {
                if (a.isEliminated !== b.isEliminated) return a.isEliminated ? 1 : -1;
                if (a.isEliminated && b.isEliminated) return b.eliminationRound - a.eliminationRound;
                return b.totalPoints - a.totalPoints;
            });

            // Gestione eliminazione
            eliminatedThisRoundGlobal = null;
            if (gameMode === 'elimination' && currentRound >= 2 && activePlayers.length > 1) {
                for (let i = playersState.length - 1; i >= 0; i--) {
                    if (!playersState[i].isEliminated) {
                        playersState[i].isEliminated = true;
                        playersState[i].eliminationRound = currentRound;
                        eliminatedThisRoundGlobal = playersState[i];
                        break;
                    }
                }
                // Riordina se qualcuno è stato eliminato
                playersState.sort((a, b) => {
                    if (a.isEliminated !== b.isEliminated) return a.isEliminated ? 1 : -1;
                    if (a.isEliminated && b.isEliminated) return b.eliminationRound - a.eliminationRound;
                    return b.totalPoints - a.totalPoints;
                });
            }
            
            // Assegna il nuovo currentRank
            playersState.forEach((p, index) => {
                p.currentRank = index + 1;
            });

            // Logica per le squadre
            if (gameMode === 'team') {
                teamScoresState.forEach(t => {
                    t.prevRank = t.currentRank;
                    t.totalPoints = 0; 
                });
                
                playersState.forEach(p => {
                    if(p.teamId !== null) {
                        const team = teamScoresState.find(t => t.id === p.teamId);
                        if(team) team.totalPoints += p.totalPoints;
                    }
                });

                teamScoresState.sort((a,b) => b.totalPoints - a.totalPoints);
                teamScoresState.forEach((t, index) => {
                    t.currentRank = index + 1;
                });
            }

            renderStandings(eliminatedThisRoundGlobal);
        }

        // --- STREAMING_CHUNK:Colors & Grid Setup... ---
        function getBgColorClass(rank, total) {
            if (rank === 1) return 'bg-yellow-400 text-black border-yellow-500'; // Oro
            if (rank === 2) return 'bg-gray-300 text-black border-gray-400';   // Argento
            if (rank === 3) return 'bg-[#cd7f32] text-white border-[#b87333]'; // Bronzo
            
            if (rank === 4 || rank === 5) return 'bg-lime-400 text-black border-lime-500'; 
            if (total >= 12 && (rank === 6 || rank === 7)) return 'bg-pink-300 text-black border-pink-400'; 
            if (total >= 12 && (rank === 8 || rank === 9)) return 'bg-purple-300 text-black border-purple-400'; 
            if (total >= 24 && (rank >= 10 && rank <= 12)) return 'bg-blue-300 text-black border-blue-400'; 
            if (total >= 24 && (rank >= 13 && rank <= 15)) return 'bg-orange-300 text-black border-orange-400'; 

            return 'bg-gray-800 text-white border-gray-700';
        }

        function getTrendHtml(prev, curr) {
            if (curr === prev || currentRound === 1) return `<span class="text-gray-400 font-bold" title="Invariato">=</span>`;
            let diff = prev - curr; 
            if (diff > 0) {
                return diff >= 3 
                    ? `<span class="text-green-500 font-bold tracking-tighter" title="+${diff} posizioni">↑↑ ${diff}</span>` 
                    : `<span class="text-green-500 font-bold" title="+${diff} posizioni">↑ ${diff}</span>`;
            } else {
                diff = Math.abs(diff);
                return diff >= 3 
                    ? `<span class="text-red-500 font-bold tracking-tighter" title="-${diff} posizioni">↓↓ ${diff}</span>` 
                    : `<span class="text-red-500 font-bold" title="-${diff} posizioni">↓ ${diff}</span>`;
            }
        }

        function applyDynamicColumns(gridElement, itemCount) {
            // Logica Colonne Dinamiche ("file")
            let cols = 2; // Default (es. 8 giocatori = 2 colonne x 4 righe)
            
            if (itemCount >= 48) cols = 6;
            else if (itemCount >= 24) cols = 4;
            else if (itemCount >= 12) cols = 3; 
            else if (itemCount >= 8) cols = 2;
            
            // Forza le colonne via CSS inline per gestire il wrap in modo pulito
            gridElement.style.gridTemplateColumns = `repeat(auto-fit, minmax(220px, 1fr))`;
            
            // Per Desktop più ampi fissiamo le colonne massime per estetica
            if(window.innerWidth > 768) {
                 gridElement.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
            }
        }

        function renderStandings(eliminatedThisRound = null) {
            document.getElementById('standings-round-num').innerText = currentRound;
            
            const elimMsgContainer = document.getElementById('elimination-message');
            if (elimMsgContainer) {
                if (eliminatedThisRound) {
                    elimMsgContainer.innerHTML = `<div class="bg-red-900/80 border border-red-500 text-white p-3 rounded-xl mb-2 text-center font-bold shadow-lg shadow-red-900/50 animate-bounce">☠️ ${eliminatedThisRound.name} è stato ELIMINATO!</div>`;
                    elimMsgContainer.classList.remove('hidden');
                } else {
                    elimMsgContainer.classList.add('hidden');
                }
            }

            // RENDER SQUADRE
            const teamContainer = document.getElementById('team-standings-container');
            const teamGrid = document.getElementById('team-standings-grid');
            if (gameMode === 'team') {
                teamContainer.classList.remove('hidden');
                teamGrid.innerHTML = '';
                
                teamGrid.style.gridTemplateColumns = `repeat(auto-fit, minmax(200px, 1fr))`;

                teamScoresState.forEach(t => {
                    const colorClasses = `${t.color} ${t.text} ${t.border}`;
                    const trendHtml = getTrendHtml(t.prevRank, t.currentRank);
                    
                    let tooltipHtml = '';
                    if (currentRound > 1) {
                        tooltipHtml = `
                            <div class="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs font-bold py-1 px-3 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none shadow-lg border border-gray-600">
                                Pos. Precedente: ${t.prevRank}°
                            </div>
                        `;
                    }
                    
                    const div = document.createElement('div');
                    div.className = `group relative flex items-center gap-2 p-2 rounded-lg border-2 shadow-sm transition-all ${colorClasses}`;
                    div.innerHTML = `
                        ${tooltipHtml}
                        <div class="font-black text-xl w-6 text-center opacity-80">${t.currentRank}°</div>
                        <div class="text-3xl shrink-0 p-1">${t.emoji}</div>
                        <div class="flex-grow truncate font-bold">${t.name}</div>
                        <div class="flex flex-col items-end shrink-0 pl-2 border-l border-black/10">
                            <div class="text-sm font-black">${t.totalPoints} pt</div>
                            <div class="text-xs">${trendHtml}</div>
                        </div>
                    `;
                    teamGrid.appendChild(div);
                });
            } else {
                teamContainer.classList.add('hidden');
            }

            // RENDER PILOTI (INDIVIDUALE)
            const grid = document.getElementById('standings-grid');
            grid.innerHTML = '';
            
            applyDynamicColumns(grid, config.players);

            playersState.forEach(p => {
                let colorClasses = p.isEliminated ? 'bg-red-950/80 text-gray-400 border-red-900 grayscale' : getBgColorClass(p.currentRank, config.players);
                
                if (gameMode === 'team' && p.teamId !== null && !p.isEliminated) {
                    const tData = teamsData[p.teamId];
                    colorClasses = `${tData.color} ${tData.text} ${tData.border}`;
                }

                const trendHtml = p.isEliminated ? `<span class="text-red-600 font-bold">☠️</span>` : getTrendHtml(p.prevRank, p.currentRank);
                
                let tooltipHtml = '';
                if (currentRound > 1) {
                    tooltipHtml = `
                        <div class="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs font-bold py-1 px-3 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none shadow-lg border border-gray-600">
                            Pos. Precedente: ${p.prevRank}°
                        </div>
                    `;
                }
                
                let teamTag = '';
                if (gameMode === 'team' && p.teamId !== null) {
                    teamTag = `<div class="absolute -bottom-1 -right-1 text-[10px] z-10 bg-gray-900 rounded-full w-5 h-5 flex items-center justify-center border ${teamsData[p.teamId].border}">${teamsData[p.teamId].emoji}</div>`;
                }

                const div = document.createElement('div');
                div.className = `group relative flex items-center gap-2 p-2 rounded-lg border-2 min-w-[200px] shadow-sm transition-all ${colorClasses} hover:scale-105 cursor-default`;
                div.innerHTML = `
                    ${tooltipHtml}
                    <div class="font-black text-lg w-6 text-center opacity-80">${p.currentRank}°</div>
                    <div class="w-10 h-10 rounded-full overflow-hidden border border-black/20 shrink-0 relative">
                        <img src="${p.avatarUrl || p.url}" class="w-full h-full object-cover" onerror="this.src='https://placehold.co/40/333/fff?text=${p.name.charAt(0)}'">
                        ${p.isEliminated ? '<div class="absolute inset-0 bg-red-900/60 flex items-center justify-center text-xl backdrop-blur-[1px]">☠️</div>' : ''}
                        ${teamTag}
                    </div>
                    <div class="flex-grow truncate font-bold ${p.isEliminated ? 'line-through decoration-red-500 opacity-50' : ''}">${p.name}</div>
                    <div class="flex flex-col items-end shrink-0 pl-2 border-l border-black/10">
                        <div class="text-sm font-black">${p.totalPoints} pt</div>
                        <div class="text-xs">${trendHtml}</div>
                    </div>
                `;
                grid.appendChild(div);
            });

            // Cambia bottone se è fine campionato
            const btn = document.getElementById('btn-next-round');
            
            let isGameOver = false;
            if (gameMode === 'normal' || gameMode === 'team') {
                isGameOver = currentRound >= config.races;
            } else {
                const activeCount = playersState.filter(p => !p.isEliminated).length;
                isGameOver = activeCount <= 1;
            }

            if (isGameOver) {
                btn.innerText = "Mostra Podio Finale 🏆";
                btn.classList.remove('bg-blue-600', 'hover:bg-blue-500', 'shadow-blue-500/30');
                btn.classList.add('bg-yellow-600', 'hover:bg-yellow-500', 'shadow-yellow-500/30');
                btn.onclick = showPodium;
            } else {
                btn.innerText = "Prossima Corsa 🏎️";
                btn.classList.remove('bg-yellow-600', 'hover:bg-yellow-500', 'shadow-yellow-500/30');
                btn.classList.add('bg-blue-600', 'hover:bg-blue-500', 'shadow-blue-500/30');
                btn.onclick = nextRound;
            }

            switchScreen('screen-standings');
        }

        function nextRound() {
            currentRound++;
            setupRaceScreen();
        }

        // --- STREAMING_CHUNK:Final Podium & Results... ---
        function showPodium() {
            switchScreen('screen-podium');
            
            // In modalità squadra, il podio mostra le Squadre
            if (gameMode === 'team') {
                const t1 = teamScoresState[0];
                const t2 = teamScoresState[1];
                const t3 = teamScoresState[2] || {name: '-', totalPoints: 0, emoji: '🏳️', color: 'bg-gray-800'}; // in caso ci siano solo 2 squadre

                document.getElementById('p-img-1').outerHTML = `<div class="w-full h-full flex items-center justify-center text-6xl ${t1.color}">${t1.emoji}</div>`;
                document.getElementById('p-name-1').innerText = t1.name;
                document.getElementById('p-pts-1').innerText = t1.totalPoints + ' pts';

                document.getElementById('p-img-2').outerHTML = `<div class="w-full h-full flex items-center justify-center text-5xl ${t2.color}">${t2.emoji}</div>`;
                document.getElementById('p-name-2').innerText = t2.name;
                document.getElementById('p-pts-2').innerText = t2.totalPoints + ' pts';

                document.getElementById('p-img-3').outerHTML = `<div class="w-full h-full flex items-center justify-center text-4xl ${t3.color}">${t3.emoji}</div>`;
                document.getElementById('p-name-3').innerText = t3.name;
                document.getElementById('p-pts-3').innerText = t3.totalPoints + ' pts';
                
            } else {
                // Podio Piloti normale
                const p1 = playersState[0];
                const p2 = playersState[1];
                const p3 = playersState[2];

                document.getElementById('p-img-1').src = p1.url;
                document.getElementById('p-name-1').innerText = p1.name;
                document.getElementById('p-pts-1').innerText = p1.totalPoints + ' pts';

                document.getElementById('p-img-2').src = p2.url;
                document.getElementById('p-name-2').innerText = p2.name;
                document.getElementById('p-pts-2').innerText = p2.totalPoints + ' pts';

                document.getElementById('p-img-3').src = p3.url;
                document.getElementById('p-name-3').innerText = p3.name;
                document.getElementById('p-pts-3').innerText = p3.totalPoints + ' pts';
            }

            // Suspense Reveal
            setTimeout(() => document.getElementById('podium-3').classList.add('podium-reveal'), 500);
            setTimeout(() => document.getElementById('podium-2').classList.add('podium-reveal'), 2000);
            setTimeout(() => {
                document.getElementById('podium-1').classList.add('podium-reveal');
                shootConfetti(); 
                setTimeout(showFinalTable, 1500);
            }, 4000);
        }

        function showFinalTable() {
            const container = document.getElementById('final-standings-container');
            const grid = document.getElementById('final-standings-grid');
            
            // Applica stili dinamici alla griglia finale
            applyDynamicColumns(grid, config.players);
            
            grid.innerHTML = document.getElementById('standings-grid').innerHTML; 
            
            // Logica classifica squadre dettagliata
            if (gameMode === 'team') {
                const breakdownContainer = document.getElementById('final-team-breakdown-container');
                const breakdownGrid = document.getElementById('final-team-breakdown-grid');
                breakdownContainer.classList.remove('hidden');
                breakdownGrid.innerHTML = '';

                // Mostra i team nell'ordine della classifica finale
                teamScoresState.forEach(team => {
                    const teamCard = document.createElement('div');
                    teamCard.className = `bg-gray-800/80 border-2 ${team.border} rounded-xl p-4 flex flex-col shadow-lg`;

                    let teamHeader = `
                        <div class="flex items-center justify-between mb-4 pb-3 border-b border-gray-700">
                            <div class="flex items-center gap-2">
                                <span class="text-3xl">${team.emoji}</span>
                                <span class="font-bold text-lg ${team.text}">${team.name}</span>
                            </div>
                            <div class="font-black text-2xl">${team.currentRank}°</div>
                        </div>
                        <div class="flex flex-col gap-2">
                    `;

                    // Filtra i membri e ordinali per la loro posizione INDIVIDUALE in classifica
                    const members = playersState.filter(p => p.teamId === team.id).sort((a, b) => a.currentRank - b.currentRank);

                    members.forEach(m => {
                        teamHeader += `
                            <div class="flex items-center justify-between bg-gray-900 p-2 rounded-lg text-sm border border-gray-700">
                                <div class="flex items-center gap-2">
                                    <span class="font-bold text-gray-400 w-6 text-right">${m.currentRank}°</span>
                                    <img src="${m.avatarUrl || m.url}" class="w-8 h-8 rounded-full object-cover border border-gray-600">
                                    <span class="font-semibold truncate max-w-[100px] text-gray-200">${m.name}</span>
                                </div>
                                <span class="font-bold text-yellow-400">${m.totalPoints} pt</span>
                            </div>
                        `;
                    });

                    teamHeader += `</div>`;
                    teamCard.innerHTML = teamHeader;
                    breakdownGrid.appendChild(teamCard);
                });
            } else {
                document.getElementById('final-team-breakdown-container').classList.add('hidden');
            }
            
            container.classList.remove('hidden');
            setTimeout(() => container.classList.remove('opacity-0'), 50);
        }

        function shootConfetti() {
            const flash = document.createElement('div');
            flash.style.position = 'fixed';
            flash.style.top = '0'; flash.style.left = '0'; flash.style.width = '100vw'; flash.style.height = '100vh';
            flash.style.backgroundColor = 'white';
            flash.style.zIndex = '9999';
            flash.style.pointerEvents = 'none';
            flash.style.transition = 'opacity 1s ease-out';
            document.body.appendChild(flash);
            
            setTimeout(() => flash.style.opacity = '0', 50);
            setTimeout(() => flash.remove(), 1050);
        }

        // Window resize listener per ricalcolare la griglia se cambia dimensione finestra
        window.addEventListener('resize', () => {
            const grid = document.getElementById('standings-grid');
            const finalGrid = document.getElementById('final-standings-grid');
            if(grid.innerHTML.trim() !== '') {
               applyDynamicColumns(grid, config.players);
               if(!finalGrid.classList.contains('hidden')) applyDynamicColumns(finalGrid, config.players);
            }
        });

        // Inizializza pulsanti al caricamento
        setConfig('players', 8);

    


// ===== GRAND PRIX EXPANSION =====
let currentScreenId = 'screen-config';
let roundStartSnapshot = null;
let roundPointsApplied = false;
let roundResultsReady = false;
let currentTrackEvent = null;
let historySavedId = null;
let gameCompleted = false;
let finishBusy = false;
let favoriteIds = GPStore.getFavorites();
let tieBreakState = null;
let gpToastTimer = null;
let raceCountdownTimer = null;
let raceCountdownToken = 0;
let raceControlsLocked = false;

function gpClone(value) {
    return JSON.parse(JSON.stringify(value));
}

function gpEscape(value) {
    return String(value === undefined || value === null ? '' : value)
        .replace(/[&<>"']/g, function(ch) {
            return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[ch];
        });
}

function gpNormalize(value) {
    return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

function gpShuffle(list) {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function gpToast(message) {
    const toast = document.getElementById('gp-toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(gpToastTimer);
    gpToastTimer = setTimeout(function() { toast.classList.remove('show'); }, 2600);
}

function getCharacterUniverse(char) {
    if (char && char.universe) return char.universe;
    const prefix = String(char && char.id || '').match(/^[a-z]+/);
    const key = prefix ? prefix[0] : '';
    const groups = {
        c:'Personaggi vari',
        g:'Personaggi extra',
        s:'I Simpson',
        sb:'SpongeBob',
        pp:'Le Superchicche',
        fop:'Due Fantagenitori',
        prin:'Principesse',
        ad:'American Dad',
        sm:'Super Mario',
        ig:'I Griffin',
        zb:'Zatch Bell'
    };
    return groups[key] || 'Altri personaggi';
}

function getSelectedCup() {
    return GP_CUPS.find(function(cup) { return cup.id === config.cupId; }) || GP_CUPS[0];
}

function getCurrentTrack() {
    const cup = getSelectedCup();
    const length = cup.tracks.length || 1;
    const index = (Math.max(1, currentRound) - 1) % length;
    return {cup:cup, track:cup.tracks[index], index:index, cycle:Math.floor((Math.max(1,currentRound)-1)/length)+1};
}

function renderCupSelector() {
    const select = document.getElementById('input-cup');
    if (!select) return;
    select.innerHTML = GP_CUPS.map(function(cup) {
        return '<option value="' + gpEscape(cup.id) + '">' + cup.emoji + ' ' + gpEscape(cup.name) + '</option>';
    }).join('');
    select.value = config.cupId || GP_CUPS[0].id;
    renderCupPreview();
}

function setCup(cupId) {
    config.cupId = GP_CUPS.some(function(cup) { return cup.id === cupId; }) ? cupId : GP_CUPS[0].id;
    const select = document.getElementById('input-cup');
    if (select) select.value = config.cupId;
    renderCupPreview();
}

function renderCupPreview() {
    const preview = document.getElementById('cup-preview');
    if (!preview) return;
    const cup = getSelectedCup();
    preview.innerHTML = '<div class="gp-cup-preview-head"><strong>' + cup.emoji + ' ' + gpEscape(cup.name) + '</strong><span>4 circuiti · percorso a rotazione</span></div>' +
        '<div class="gp-cup-track-grid">' + cup.tracks.map(function(track,index) {
            return '<div class="gp-cup-track" style="background:' + track.background + '"><span>' + track.emoji + '</span><strong>' + (index+1) + '. ' + gpEscape(track.name) + '</strong><small>' + gpEscape(track.description) + '</small></div>';
        }).join('') + '</div>';
}

function updateRaceTrackCard() {
    const el = document.getElementById('current-track-card');
    if (!el) return;
    const info = getCurrentTrack();
    el.style.background = info.track.background;
    const icon = document.getElementById('track-icon');
    const cupLabel = document.getElementById('track-cup');
    const name = document.getElementById('track-name');
    const desc = document.getElementById('track-desc');
    const index = document.getElementById('track-index');
    if (icon) icon.textContent = info.track.emoji;
    if (cupLabel) cupLabel.textContent = info.cup.emoji + ' ' + info.cup.name + (info.cycle > 1 ? ' · Giro ' + info.cycle : '');
    if (name) name.textContent = info.track.name;
    if (desc) desc.textContent = info.track.description;
    if (index) index.textContent = 'CIRCUITO ' + (info.index+1) + '/4';
}

function renderRosterUniverseOptions() {
    const select = document.getElementById('roster-universe');
    if (!select) return;
    const current = select.value;
    const universes = Array.from(new Set(roster.map(getCharacterUniverse))).sort(function(a,b) { return a.localeCompare(b,'it'); });
    select.innerHTML = '<option value="">Tutti gli universi</option>' + universes.map(function(value) {
        return '<option value="' + gpEscape(value) + '">' + gpEscape(value) + '</option>';
    }).join('');
    if (universes.includes(current)) select.value = current;
}

function filterRosterGrid() {
    const grid = document.getElementById('roster-grid');
    if (!grid) return;
    const search = gpNormalize(document.getElementById('roster-search')?.value || '');
    const universe = document.getElementById('roster-universe')?.value || '';
    const onlyFav = !!document.getElementById('roster-only-favorites')?.checked;
    let visible = 0;
    grid.querySelectorAll('[data-roster-id]').forEach(function(card) {
        const char = roster.find(function(item) { return item.id === card.dataset.rosterId; });
        if (!char) return;
        const show = gpNormalize(char.name).includes(search) &&
            (!universe || getCharacterUniverse(char) === universe) &&
            (!onlyFav || favoriteIds.includes(char.id));
        card.hidden = !show;
        if (show) visible++;
    });
    const count = document.getElementById('roster-visible-count');
    if (count) count.textContent = visible + ' / ' + roster.length + ' personaggi';
}

function toggleRosterFavorite(id) {
    if (favoriteIds.includes(id)) favoriteIds = favoriteIds.filter(function(item) { return item !== id; });
    else favoriteIds.push(id);
    GPStore.setFavorites(favoriteIds);
    const scroll = document.getElementById('roster-grid')?.parentElement?.scrollTop || 0;
    renderSelectionGrid();
    updateSelectionHeader();
    const wrap = document.getElementById('roster-grid')?.parentElement;
    if (wrap) wrap.scrollTop = scroll;
}

function renderSelectionGrid() {
    const grid = document.getElementById('roster-grid');
    if (!grid) return;
    renderRosterUniverseOptions();
    grid.innerHTML = '';
    roster.forEach(function(char) {
        const selectedIndex = selectedCharacters.findIndex(function(item) { return item.id === char.id; });
        const isSelected = selectedIndex !== -1;
        const div = document.createElement('div');
        div.className = 'card-character gp-roster-card bg-gray-800 rounded-xl overflow-hidden cursor-pointer border-2 border-transparent transition-all' + (isSelected ? ' gp-roster-selected' : '');
        div.id = 'char-' + char.id;
        div.dataset.rosterId = char.id;
        div.dataset.name = gpNormalize(char.name);
        div.dataset.universe = getCharacterUniverse(char);
        if (isSelected && gameMode === 'team') {
            const teamIndex = Math.min(teamsData.length-1, Math.floor(selectedIndex / config.teamMembers));
            div.classList.add(teamsData[teamIndex].border);
        }
        div.innerHTML =
            '<button type="button" class="roster-favorite ' + (favoriteIds.includes(char.id) ? 'is-favorite' : '') + '" aria-label="' + (favoriteIds.includes(char.id) ? 'Rimuovi dai preferiti' : 'Aggiungi ai preferiti') + '" title="Preferito">' +
                (favoriteIds.includes(char.id) ? '★' : '☆') +
            '</button>' +
            (char.source === 'Star Party' ? '<span class="roster-source-tag">STAR PARTY</span>' : '') +
            '<div class="h-24 sm:h-32 w-full bg-gray-700 gp-roster-image"></div>' +
            '<div class="p-2 text-center font-semibold text-sm truncate">' + gpEscape(char.name) + '</div>' +
            '<div class="gp-roster-universe">' + gpEscape(getCharacterUniverse(char)) + '</div>';
        const imageWrap = div.querySelector('.gp-roster-image');
        const image = document.createElement('img');
        image.src = char.url;
        image.alt = char.name;
        image.loading = 'lazy';
        image.className = 'w-full h-full object-cover';
        image.addEventListener('error', function() {
            image.remove();
            const fallback = document.createElement('span');
            fallback.className = 'gp-roster-fallback';
            fallback.textContent = char.icon || char.name.charAt(0).toUpperCase();
            imageWrap.appendChild(fallback);
        });
        imageWrap.appendChild(image);
        div.addEventListener('click', function() { toggleCharacterSelection(char); });
        div.querySelector('.roster-favorite').addEventListener('click', function(event) {
            event.stopPropagation();
            toggleRosterFavorite(char.id);
        });
        grid.appendChild(div);
    });
    filterRosterGrid();
}

function updateSelectionHeader() {
    const countDisplay = document.getElementById('select-count');
    const titleDisplay = document.getElementById('select-title');
    const maxDisplay = document.getElementById('select-max');
    if (countDisplay) countDisplay.innerText = selectedCharacters.length;
    if (maxDisplay) maxDisplay.innerText = config.players;
    if (gameMode === 'team') {
        let currentTeamIndex = Math.floor(selectedCharacters.length / config.teamMembers);
        if (currentTeamIndex >= config.teams) currentTeamIndex = config.teams - 1;
        const teamData = teamsData[Math.max(0,currentTeamIndex)];
        if (titleDisplay && teamData) titleDisplay.innerHTML = 'Seleziona membri: <span class="' + teamData.text + ' font-black">' + teamData.emoji + ' ' + gpEscape(teamData.name) + '</span>';
    } else if (titleDisplay) {
        titleDisplay.innerText = 'Seleziona il tuo Roster';
    }
    const startButton = document.getElementById('btn-start-race-manual');
    if (startButton) startButton.classList.toggle('hidden', selectedCharacters.length !== config.players);
}

function toggleCharacterSelection(char) {
    const index = selectedCharacters.findIndex(function(item) { return item.id === char.id; });
    if (index > -1) selectedCharacters.splice(index,1);
    else {
        if (selectedCharacters.length >= config.players) {
            gpToast('Hai già selezionato tutti i corridori.');
            return;
        }
        selectedCharacters.push(char);
    }
    renderSelectionGrid();
    updateSelectionHeader();
}

function clearSelection() {
    selectedCharacters = [];
    renderSelectionGrid();
    updateSelectionHeader();
}

function fillRandomSelection() {
    const remaining = config.players - selectedCharacters.length;
    if (remaining <= 0) {
        gpToast('Il roster è già completo.');
        return;
    }
    const already = new Set(selectedCharacters.map(function(item) { return item.id; }));
    const available = gpShuffle(roster.filter(function(char) { return !already.has(char.id); })).slice(0,remaining);
    selectedCharacters = selectedCharacters.concat(available);
    renderSelectionGrid();
    updateSelectionHeader();
    gpToast('Aggiunti ' + available.length + ' corridori casuali.');
}

function setConfig(key, value) {
    config[key] = value;
    if (key === 'players') {
        if (gameMode !== 'team') config.normalPlayers = value;
        document.querySelectorAll('.config-btn').forEach(function(button) {
            button.classList.remove('border-green-500','bg-green-600','border-yellow-600','bg-yellow-900/30','text-yellow-500','font-black');
            button.classList.add('border-gray-600','bg-gray-700');
        });
        const button = document.getElementById('btn-p-' + value);
        if (button) {
            button.classList.remove('border-gray-600','bg-gray-700','bg-yellow-900/30','border-yellow-600','text-yellow-500','font-black');
            button.classList.add('border-green-500','bg-green-600');
        }
    }
}

function setGameMode(mode) {
    const nextMode = ['normal','elimination','team'].includes(mode) ? mode : 'normal';
    const wasTeam = gameMode === 'team';
    gameMode = nextMode;
    if (wasTeam && nextMode !== 'team') setConfig('players',config.normalPlayers || 8);

    document.querySelectorAll('.mode-btn').forEach(function(button) {
        button.classList.remove('border-green-500','bg-green-600');
        button.classList.add('border-gray-600','bg-gray-700');
    });
    const activeId = nextMode === 'normal' ? 'btn-mode-normal' : nextMode === 'elimination' ? 'btn-mode-elim' : 'btn-mode-team';
    const activeButton = document.getElementById(activeId);
    if (activeButton) {
        activeButton.classList.remove('border-gray-600','bg-gray-700');
        activeButton.classList.add('border-green-500','bg-green-600');
    }
    const racesContainer = document.getElementById('races-container');
    const playersContainer = document.getElementById('players-config-container');
    const teamContainer = document.getElementById('team-config-container');
    if (nextMode === 'elimination') {
        racesContainer.classList.add('hidden');
        playersContainer.classList.remove('hidden');
        teamContainer.classList.add('hidden');
    } else if (nextMode === 'team') {
        racesContainer.classList.remove('hidden');
        playersContainer.classList.add('hidden');
        teamContainer.classList.remove('hidden');
        updateTeamPlayersTotal();
    } else {
        racesContainer.classList.remove('hidden');
        playersContainer.classList.remove('hidden');
        teamContainer.classList.add('hidden');
    }
}

function startGame(mode) {
    if (gameMode === 'team') updateTeamPlayersTotal();
    config.races = parseInt(document.getElementById('input-races').value,10) || 4;
    config.cupId = document.getElementById('input-cup')?.value || config.cupId;
    config.trackEventsEnabled = !!document.getElementById('toggle-track-events')?.checked;
    selectedCharacters = [];
    if (mode === 'random') {
        selectedCharacters = gpShuffle(roster).slice(0,config.players);
        startChampionship();
    } else {
        renderSelectionGrid();
        updateSelectionHeader();
        switchScreen('screen-select');
    }
}

function captureRoundStartSnapshot() {
    roundStartSnapshot = {
        currentRound: currentRound,
        gameMode: gameMode,
        playersState: gpClone(playersState),
        teamScoresState: gpClone(teamScoresState),
        config: gpClone(config)
    };
}

function saveGameState() {
    if (!playersState || !playersState.length) {
        updateResumeButton();
        return;
    }
    GPStore.saveSave({
        version:2,
        config:gpClone(config),
        gameMode:gameMode,
        selectedCharacters:gpClone(selectedCharacters),
        playersState:gpClone(playersState),
        teamScoresState:gpClone(teamScoresState),
        currentRound:currentRound,
        eliminatedThisRoundGlobal:eliminatedThisRoundGlobal ? gpClone(eliminatedThisRoundGlobal) : null,
        roundStartSnapshot:roundStartSnapshot ? gpClone(roundStartSnapshot) : null,
        roundPointsApplied:roundPointsApplied,
        roundResultsReady:roundResultsReady,
        currentTrackEvent:currentTrackEvent ? gpClone(currentTrackEvent) : null,
        currentScreenId:currentScreenId,
        historySavedId:historySavedId,
        gameCompleted:gameCompleted
    });
    updateResumeButton();
}

function updateResumeButton() {
    const button = document.getElementById('resume-btn');
    if (!button) return;
    const saved = GPStore.readSave();
    const available = !!(saved && !saved.gameCompleted && saved.playersState && saved.playersState.length);
    button.classList.toggle('hidden',!available);
    if (available) {
        const cup = GP_CUPS.find(function(item) { return item.id === saved.config?.cupId; }) || GP_CUPS[0];
        button.textContent = '▶ Riprendi ' + cup.name + ' · Round ' + saved.currentRound;
    }
}

function resumeChampionship() {
    const saved = GPStore.readSave();
    if (!saved || !saved.playersState || !saved.playersState.length) {
        gpToast('Non c’è nessun Gran Premio da riprendere.');
        updateResumeButton();
        return;
    }
    config = Object.assign({},config,saved.config || {});
    gameMode = saved.gameMode || 'normal';
    selectedCharacters = saved.selectedCharacters || [];
    playersState = saved.playersState || [];
    teamScoresState = saved.teamScoresState || [];
    currentRound = saved.currentRound || 1;
    eliminatedThisRoundGlobal = saved.eliminatedThisRoundGlobal || null;
    roundStartSnapshot = saved.roundStartSnapshot || null;
    roundPointsApplied = !!saved.roundPointsApplied;
    roundResultsReady = !!saved.roundResultsReady;
    currentTrackEvent = saved.currentTrackEvent || null;
    historySavedId = saved.historySavedId || null;
    gameCompleted = !!saved.gameCompleted;
    const cupSelect = document.getElementById('input-cup');
    if (cupSelect) cupSelect.value = config.cupId;
    const eventToggle = document.getElementById('toggle-track-events');
    if (eventToggle) eventToggle.checked = !!config.trackEventsEnabled;
    if (saved.currentScreenId === 'screen-standings') {
        renderStandings(eliminatedThisRoundGlobal);
    } else if (saved.currentScreenId === 'screen-round-results' && roundResultsReady) {
        renderRoundResults();
    } else if (saved.currentScreenId === 'screen-podium' || gameCompleted) {
        showPodium();
    } else {
        setupRaceScreen(true);
    }
    gpToast('Gran Premio ripreso.');
}

function switchScreen(screenId) {
    document.querySelectorAll('.screen').forEach(function(screen) { screen.classList.remove('active'); });
    const target = document.getElementById(screenId);
    if (target) target.classList.add('active');
    const status = document.getElementById('nav-status');
    if (status) {
        status.innerText =
            screenId === 'screen-config' ? 'Configurazione Partita' :
            screenId === 'screen-select' ? 'Selezione Personaggi' :
            screenId === 'screen-race' ? 'Round ' + currentRound + ' in corso...' :
            screenId === 'screen-round-results' ? 'Risultati Gara ' + currentRound :
            screenId === 'screen-standings' ? 'Classifica Round ' + currentRound : 'Risultati Finali';
    }
    currentScreenId = screenId;
    saveGameState();
}

function startChampionship() {
    playersState = selectedCharacters.map(function(char,index) {
        return Object.assign({},char,{
            teamId:gameMode === 'team' ? Math.floor(index / config.teamMembers) : null,
            totalPoints:0,
            roll1:null,
            roll2:null,
            hiddenTieBreaker:0,
            raceTieBreakRank:null,
            raceTieBreakRoll:null,
            standingsTieBreakRank:null,
            standingsTieBreakRoll:null,
            teamTieBreakRank:null,
            teamTieBreakRoll:null,
            prevRank:index+1,
            currentRank:index+1,
            initialRank:index+1,
            rankBeforeRound:index+1,
            raceRank:null,
            raceWins:0,
            roundRanks:[],
            bestComeback:0,
            podiumFinishes:0,
            eventBonus:0,
            pointsWonThisRound:0,
            isEliminated:false,
            eliminationRound:null
        });
    });
    if (gameMode === 'team') {
        teamScoresState = [];
        for (let i=0;i<config.teams;i++) {
            teamScoresState.push(Object.assign({},teamsData[i],{
                totalPoints:0,currentRank:i+1,prevRank:i+1,teamTieBreakRank:null,teamTieBreakRoll:null
            }));
        }
    } else teamScoresState = [];
    currentRound = 1;
    eliminatedThisRoundGlobal = null;
    roundStartSnapshot = null;
    roundPointsApplied = false;
    roundResultsReady = false;
    currentTrackEvent = null;
    historySavedId = null;
    gameCompleted = false;
    finishBusy = false;
    setupRaceScreen(false);
}


function stopRaceCountdown() {
    raceCountdownToken++;
    if (raceCountdownTimer !== null) clearTimeout(raceCountdownTimer);
    raceCountdownTimer = null;
}

function setRaceControlsLocked(locked) {
    raceControlsLocked = !!locked;
    document.querySelectorAll('#race-grid button[id^="btn-roll-"]').forEach(function(button) {
        const playerId = button.id.slice('btn-roll-'.length);
        const player = playersState.find(function(item) { return item.id === playerId; });
        button.disabled = raceControlsLocked || !player || player.roll2 !== null;
    });
    const autoButton = document.getElementById('btn-auto-roll');
    if (autoButton) autoButton.disabled = raceControlsLocked;
}

function startRaceCountdown() {
    stopRaceCountdown();
    const token = raceCountdownToken;
    const banner = document.getElementById('race-start-banner');
    if (!banner) {
        setRaceControlsLocked(false);
        return;
    }
    const steps = ['3','2','1','VIA!'];
    let index = 0;
    setRaceControlsLocked(true);
    banner.classList.remove('hidden');
    function showStep() {
        if (token !== raceCountdownToken) return;
        banner.classList.remove('gp-countdown-pop');
        banner.textContent = steps[index];
        void banner.offsetWidth;
        banner.classList.add('gp-countdown-pop');
        if (index < steps.length - 1) {
            index++;
            raceCountdownTimer = setTimeout(showStep,650);
        } else {
            raceCountdownTimer = setTimeout(function() {
                if (token !== raceCountdownToken) return;
                banner.classList.remove('gp-countdown-pop');
                banner.classList.add('hidden');
                raceCountdownTimer = null;
                setRaceControlsLocked(false);
            },550);
        }
    }
    showStep();
}

function setupRaceScreen(preserveRolls) {
    preserveRolls = !!preserveRolls;
    stopRaceCountdown();
    raceControlsLocked = false;
    if (!preserveRolls) {
        captureRoundStartSnapshot();
        roundPointsApplied = false;
        roundResultsReady = false;
        finishBusy = false;
        playersState.forEach(function(player) {
            player.rankBeforeRound = player.currentRank;
            player.roll1 = null;
            player.roll2 = null;
            player.hiddenTieBreaker = 0;
            player.raceTieBreakRank = null;
            player.raceTieBreakRoll = null;
            player.standingsTieBreakRank = null;
            player.standingsTieBreakRoll = null;
            player.eventBonus = 0;
            player.pointsWonThisRound = 0;
            player.raceRank = null;
        });
        teamScoresState.forEach(function(team) {
            team.teamTieBreakRank = null;
            team.teamTieBreakRoll = null;
        });
        currentTrackEvent = config.trackEventsEnabled ? gpClone(GP_TRACK_EVENTS[Math.floor(Math.random()*GP_TRACK_EVENTS.length)]) : null;
    }
    document.getElementById('current-round-display').innerText = currentRound;
    if (gameMode === 'normal' || gameMode === 'team') {
        document.getElementById('total-rounds-container').style.display = 'inline';
        document.getElementById('total-rounds-display').innerText = config.races;
        document.getElementById('race-subtitle').innerText = 'Lancia due D12 per ogni corridore!';
    } else {
        document.getElementById('total-rounds-container').style.display = 'none';
        document.getElementById('race-subtitle').innerHTML = currentRound === 1 ?
            'Lancia i dadi! <span class="text-red-400 font-bold">(Nessuna eliminazione al Round 1)</span>' :
            'Lancia i dadi! <span class="text-red-500 font-bold animate-pulse">L’ultimo classificato sarà ELIMINATO! ☠️</span>';
    }
    updateRaceTrackCard();
    const grid = document.getElementById('race-grid');
    grid.innerHTML = '';
    playersState.filter(function(player) { return !player.isEliminated; })
        .sort(function(a,b) { return a.currentRank-b.currentRank; })
        .forEach(function(player) {
            const div = document.createElement('div');
            let teamTag = '';
            if (gameMode === 'team' && player.teamId !== null) {
                const team = teamsData[player.teamId];
                teamTag = '<div class="absolute -top-2 -left-2 text-sm z-10 bg-gray-900 rounded-full w-6 h-6 flex items-center justify-center border ' + team.border + '">' + team.emoji + '</div>';
            }
            div.className = 'bg-gray-800 rounded-xl p-3 flex items-center gap-3 border border-gray-700 shadow-md relative gp-racer-card';
            const image = '<img src="' + gpEscape(player.avatarUrl || player.url) + '" alt="' + gpEscape(player.name) + '" class="w-full h-full object-cover" onerror="this.style.display=\'none\'">';
            let rollText = '';
            if (player.roll1 !== null && player.roll2 !== null) rollText = '[ ' + player.roll1 + ' ] + [ ' + player.roll2 + ' ] = ' + (player.roll1+player.roll2);
            else if (player.roll1 !== null) rollText = 'Lancio 1: [ ' + player.roll1 + ' ]';
            let buttonText = player.roll2 !== null ? String(player.roll1+player.roll2) : '🎲';
            let buttonClass = player.roll2 !== null ? 'bg-blue-600 cursor-default' : player.roll1 !== null ? 'bg-orange-500 hover:bg-orange-400' : 'bg-red-600 hover:bg-red-500';
            div.innerHTML =
                teamTag +
                '<div class="w-12 h-12 rounded-full overflow-hidden shrink-0 border-2 border-gray-600 relative gp-racer-avatar">' + image + '</div>' +
                '<div class="flex-grow min-w-0"><div class="font-bold text-sm truncate">' + gpEscape(player.name) + '</div>' +
                '<div class="text-xs text-gray-400">Pts: ' + player.totalPoints + '</div>' +
                '<div id="rolls-text-' + player.id + '" class="text-xs font-mono text-yellow-400 mt-1 h-4">' + rollText + '</div></div>' +
                '<button id="btn-roll-' + player.id + '" onclick="rollDice(\'' + player.id + '\')" class="shrink-0 text-white font-bold w-12 h-12 rounded-lg shadow-lg flex items-center justify-center text-xl transition-all ' + buttonClass + '" ' + (player.roll2 !== null ? 'disabled' : '') + '>' + buttonText + '</button>';
            grid.appendChild(div);
        });
    document.getElementById('btn-finish-race').classList.add('hidden');
    checkAllRolled();
    switchScreen('screen-race');
    if (preserveRolls) setRaceControlsLocked(false);
    else startRaceCountdown();
}

function rollDice(playerId, auto) {
    auto = !!auto;
    if (raceControlsLocked) {
        gpToast('Partenza in corso: i dadi si sbloccano al VIA!');
        return;
    }
    const player = playersState.find(function(item) { return item.id === playerId; });
    if (!player || (player.roll1 !== null && player.roll2 !== null)) return;
    const button = document.getElementById('btn-roll-' + playerId);
    if (!button) return;
    if (!auto) {
        button.disabled = true;
        button.classList.add('dice-rolling','gp-dice-live');
        button.textContent = '🎲';
        setTimeout(function() { finalizeRoll(player,button); },700);
    } else finalizeRoll(player,button);
}

function finalizeRoll(player,button) {
    if (!player || !button || (player.roll1 !== null && player.roll2 !== null)) return;
    button.classList.remove('dice-rolling','gp-dice-live');
    const value = Math.floor(Math.random()*12)+1;
    const label = document.getElementById('rolls-text-' + player.id);
    if (player.roll1 === null) {
        player.roll1 = value;
        if (label) label.textContent = 'Lancio 1: [ ' + value + ' ]';
        button.textContent = '🎲';
        button.classList.remove('bg-red-600','hover:bg-red-500');
        button.classList.add('bg-orange-500','hover:bg-orange-400');
        button.disabled = false;
    } else {
        player.roll2 = value;
        if (label) label.textContent = '[ ' + player.roll1 + ' ] + [ ' + value + ' ] = ' + (player.roll1+value);
        button.textContent = String(player.roll1+value);
        button.classList.remove('bg-orange-500','hover:bg-orange-400','bg-red-600','hover:bg-red-500');
        button.classList.add('bg-blue-600','cursor-default');
        button.disabled = true;
    }
    checkAllRolled();
    saveGameState();
}

function rollAllRemaining() {
    if (raceControlsLocked) {
        gpToast('Aspetta il VIA per lanciare i dadi.');
        return;
    }
    playersState.filter(function(player) { return !player.isEliminated; }).forEach(function(player) {
        if (player.roll1 === null) rollDice(player.id,true);
        if (player.roll2 === null) rollDice(player.id,true);
    });
    checkAllRolled();
}

function checkAllRolled() {
    const active = playersState.filter(function(player) { return !player.isEliminated; });
    const ready = active.length > 0 && active.every(function(player) { return player.roll1 !== null && player.roll2 !== null; });
    const button = document.getElementById('btn-finish-race');
    if (button) {
        button.classList.toggle('hidden',!ready || roundResultsReady);
        button.classList.toggle('animate-pulse',ready && !roundResultsReady);
    }
}

function gpGroupBy(items,keyFn) {
    const map = new Map();
    items.forEach(function(item) {
        const key = keyFn(item);
        if (!map.has(key)) map.set(key,[]);
        map.get(key).push(item);
    });
    return Array.from(map.values());
}

function gpMakeTieSpecs(items,valueFn,rankProperty,rollProperty,keyPrefix,labelPrefix) {
    const sorted = items.slice().sort(function(a,b) { return valueFn(b)-valueFn(a); });
    const groups = gpGroupBy(sorted,valueFn);
    const specs = [];
    let position = 1;
    groups.forEach(function(group) {
        if (group.length > 1 && group.some(function(entry) { return !Number.isFinite(entry[rankProperty]); })) {
            specs.push({
                entries:group.map(function(entry) { return {key:keyPrefix+entry.id,entry:entry}; }),
                rankProperty:rankProperty,
                rollProperty:rollProperty,
                label:labelPrefix + ' · posizione ' + position + '°'
            });
        }
        position += group.length;
    });
    return specs;
}

function openTieBreak(groups,title,onDone) {
    if (!groups.length) {
        onDone();
        return;
    }
    tieBreakState = {
        groups:groups.map(function(group) {
            const keys = group.entries.map(function(entry) { return entry.key; });
            return Object.assign({},group,{
                rolls:{},
                segments:[{keys:keys.slice(),resolved:false}],
                activeKeys:keys.slice(),
                pendingKeys:keys.slice(),
                rolling:new Set(),
                bulkRolling:false,
                round:1,
                note:''
            });
        }),
        groupIndex:0,
        title:title,
        onDone:onDone
    };
    renderTieBreakGroup();
    document.getElementById('tie-break-overlay').classList.remove('hidden');
}

function renderTieBreakGroup() {
    if (!tieBreakState) return;
    const group = tieBreakState.groups[tieBreakState.groupIndex];
    const faces = Math.max(6,group.entries.length*3);
    document.getElementById('tie-break-title').textContent = tieBreakState.title;
    document.getElementById('tie-break-copy').textContent = group.label + ' · spareggio con D' + faces + (group.round > 1 ? ' · tentativo ' + group.round : '');
    document.getElementById('tie-break-note').textContent = group.note || 'Ogni corridore tira una volta. Se esce lo stesso numero, rilanciano soltanto quelli ancora in parità.';
    const list = document.getElementById('tie-break-group');
    list.innerHTML = group.entries.map(function(item) {
        const result = group.rolls[item.key];
        const pending = group.pendingKeys.includes(item.key);
        const active = group.activeKeys.includes(item.key);
        const unresolved = group.segments.some(function(segment) {
            return !segment.resolved && segment.keys.includes(item.key);
        });
        const entry = item.entry;
        const avatarUrl = entry.avatarUrl || entry.url;
        const avatar = avatarUrl ?
            '<img src="' + gpEscape(avatarUrl) + '" alt="" onerror="this.style.display=\'none\'">' :
            '<span>' + gpEscape(entry.emoji || '🏁') + '</span>';
        const value = result === undefined || result === null ? '—' : result;
        const status = group.rolling.has(item.key) ? 'Sta lanciando' : pending ? 'Deve tirare' : active ? 'Risultato da confermare' : unresolved ? 'In attesa dello spareggio precedente' : 'Posizione confermata';
        return '<div class="gp-tie-player"><div class="gp-tie-avatar">' + avatar + '</div><div class="gp-tie-name"><strong>' + gpEscape(entry.name) + '</strong><small>' + status + '</small></div><div class="gp-tie-value">' + value + '</div><button type="button" onclick="rollTieBreakDie(\'' + item.key + '\')" ' + (!pending || group.rolling.has(item.key) || group.bulkRolling ? 'disabled' : '') + '>' + (group.rolling.has(item.key) ? '⏳' : pending ? '🎲 Lancia' : '✓') + '</button></div>';
    }).join('');
    const bulkButton = document.getElementById('tie-break-roll-all');
    bulkButton.disabled = group.pendingKeys.length === 0 || group.bulkRolling;
    bulkButton.textContent = group.bulkRolling ? '⏳ Lancio in corso…' : group.pendingKeys.length ? '⚡ Lancia tutti i dadi rimasti (' + group.pendingKeys.length + ')' : 'Spareggio completato';
}

function rollTieBreakDie(key,fromBulk) {
    if (!tieBreakState) return;
    const group = tieBreakState.groups[tieBreakState.groupIndex];
    if (!group.pendingKeys.includes(key) || group.rolling.has(key) || (group.bulkRolling && !fromBulk)) return;
    group.rolling.add(key);
    renderTieBreakGroup();
    setTimeout(function() {
        const faces = Math.max(6,group.entries.length*3);
        group.rolls[key] = Math.floor(Math.random()*faces)+1;
        group.rolling.delete(key);
        group.pendingKeys = group.pendingKeys.filter(function(item) { return item !== key; });
        if (group.pendingKeys.length === 0 && group.rolling.size === 0) {
            group.bulkRolling = false;
            evaluateTieBreakGroup();
        } else renderTieBreakGroup();
    },420);
}

function rollAllTieBreaks() {
    if (!tieBreakState) return;
    const group = tieBreakState.groups[tieBreakState.groupIndex];
    if (!group.pendingKeys.length || group.bulkRolling) return;
    const pending = group.pendingKeys.slice();
    group.bulkRolling = true;
    renderTieBreakGroup();
    pending.forEach(function(key,index) {
        setTimeout(function() {
            if (!tieBreakState || tieBreakState.groups[tieBreakState.groupIndex] !== group) return;
            rollTieBreakDie(key,true);
        },index*150);
    });
}

function evaluateTieBreakGroup() {
    if (!tieBreakState) return;
    const group = tieBreakState.groups[tieBreakState.groupIndex];
    const segmentIndex = group.segments.findIndex(function(segment) { return !segment.resolved; });
    if (segmentIndex < 0) return;
    const segment = group.segments[segmentIndex];
    const buckets = new Map();
    segment.keys.forEach(function(key) {
        const value = group.rolls[key];
        if (!buckets.has(value)) buckets.set(value,[]);
        buckets.get(value).push(key);
    });
    const orderedBuckets = Array.from(buckets.entries()).sort(function(a,b) { return Number(b[0])-Number(a[0]); });
    const replacementSegments = orderedBuckets.map(function(bucket) {
        return {keys:bucket[1],resolved:bucket[1].length===1};
    });
    group.segments.splice.apply(group.segments,[segmentIndex,1].concat(replacementSegments));
    const nextSegment = group.segments.find(function(item) { return !item.resolved; });
    group.bulkRolling = false;
    if (nextSegment) {
        group.activeKeys = nextSegment.keys.slice();
        group.pendingKeys = nextSegment.keys.slice();
        group.activeKeys.forEach(function(key) { group.rolls[key] = null; });
        group.round++;
        group.note = 'Rilanciano solo i corridori ancora in parità. I gruppi già separati mantengono l’ordine conquistato.';
        renderTieBreakGroup();
        return;
    }
    const orderedKeys = group.segments.reduce(function(all,part) { return all.concat(part.keys); },[]);
    orderedKeys.forEach(function(key,index) {
        const entry = group.entries.find(function(item) { return item.key === key; }).entry;
        entry[group.rankProperty] = index+1;
        entry[group.rollProperty] = group.rolls[key];
    });
    tieBreakState.groupIndex++;
    if (tieBreakState.groupIndex < tieBreakState.groups.length) {
        renderTieBreakGroup();
    } else {
        const callback = tieBreakState.onDone;
        tieBreakState = null;
        document.getElementById('tie-break-overlay').classList.add('hidden');
        callback();
    }
}

function applyTrackEvent(activePlayers) {
    activePlayers.forEach(function(player) { player.eventBonus = 0; });
    if (!currentTrackEvent || !activePlayers.length) return;
    const give = function(player,delta) {
        if (!player) return 0;
        const before = player.pointsWonThisRound || 0;
        const after = Math.max(0,before+delta);
        const applied = after-before;
        player.eventBonus += applied;
        player.pointsWonThisRound = after;
        return applied;
    };
    if (currentTrackEvent.type === 'leader') {
        const applied = give(activePlayers[0],currentTrackEvent.delta);
        currentTrackEvent.outcome = activePlayers[0].name + ' riceve +' + applied + ' punti.';
    } else if (currentTrackEvent.type === 'blueShell') {
        const penalty = give(activePlayers[0],-currentTrackEvent.delta);
        const bonus = activePlayers[1] ? give(activePlayers[1],currentTrackEvent.delta) : 0;
        currentTrackEvent.outcome = activePlayers[0].name + (penalty ? ' perde ' + Math.abs(penalty) + ' pt' : ' non perde punti') + '; ' +
            (activePlayers[1] ? activePlayers[1].name + (bonus ? ' guadagna +' + bonus + '.' : ' non riceve bonus.') : 'nessun secondo classificato.');
    } else if (currentTrackEvent.type === 'second') {
        const applied = give(activePlayers[1],currentTrackEvent.delta);
        currentTrackEvent.outcome = activePlayers[1] ? activePlayers[1].name + ' riceve +' + applied + ' punti.' : 'Bonus non assegnato.';
    } else if (currentTrackEvent.type === 'last') {
        const target = activePlayers[activePlayers.length-1];
        const applied = give(target,currentTrackEvent.delta);
        currentTrackEvent.outcome = target.name + ' riceve +' + applied + ' punti.';
    } else if (currentTrackEvent.type === 'topTwo') {
        const first = give(activePlayers[0],currentTrackEvent.delta);
        const second = activePlayers[1] ? give(activePlayers[1],currentTrackEvent.delta) : 0;
        currentTrackEvent.outcome = 'Bonus +' + first + ' al primo' + (activePlayers[1] ? ' e +' + second + ' al secondo.' : '.');
    } else if (currentTrackEvent.type === 'random') {
        const target = activePlayers[Math.floor(Math.random()*activePlayers.length)];
        const applied = give(target,currentTrackEvent.delta);
        currentTrackEvent.outcome = target.name + ' trova una cassa bonus: +' + applied + ' punti.';
    }
}

function finishRace() {
    if (finishBusy || roundResultsReady) return;
    const activePlayers = playersState.filter(function(player) { return !player.isEliminated; });
    if (!activePlayers.length || !activePlayers.every(function(player) { return player.roll1 !== null && player.roll2 !== null; })) {
        gpToast('Prima completa tutti i lanci.');
        return;
    }
    finishBusy = true;
    const ordered = activePlayers.slice().sort(function(a,b) { return (b.roll1+b.roll2)-(a.roll1+a.roll2); });
    const specs = gpMakeTieSpecs(activePlayers,function(player) { return player.roll1+player.roll2; },'raceTieBreakRank','raceTieBreakRoll','race:','Spareggio gara');
    if (specs.length) {
        openTieBreak(specs,'⚖️ Spareggio del round',function() { completeRaceResults(activePlayers); });
    } else completeRaceResults(ordered);
}

function completeRaceResults(activePlayers) {
    activePlayers.sort(function(a,b) {
        const scoreDiff = (b.roll1+b.roll2)-(a.roll1+a.roll2);
        if (scoreDiff) return scoreDiff;
        return (a.raceTieBreakRank || 999)-(b.raceTieBreakRank || 999);
    });
    const points = getPointsSystem(config.players);
    activePlayers.forEach(function(player,index) {
        player.raceRank = index+1;
        player.pointsWonThisRound = points[index] === undefined ? 0 : points[index];
        player.eventBonus = 0;
        player.roundRanks = player.roundRanks || [];
        player.roundRanks.push(index+1);
        if (index === 0) player.raceWins = (player.raceWins || 0)+1;
        if (index < 3) player.podiumFinishes = (player.podiumFinishes || 0)+1;
        const improvement = (player.rankBeforeRound || player.currentRank || index+1)-(index+1);
        player.bestComeback = Math.max(player.bestComeback || 0,improvement);
    });
    applyTrackEvent(activePlayers);
    roundResultsReady = true;
    finishBusy = false;
    renderRoundResults();
}

function renderRoundResults() {
    const activePlayers = playersState.filter(function(player) { return !player.isEliminated; })
        .sort(function(a,b) { return (a.raceRank || 999)-(b.raceRank || 999); });
    document.getElementById('results-round-num').innerText = currentRound;
    const info = getCurrentTrack();
    const trackLabel = document.getElementById('results-track-label');
    if (trackLabel) trackLabel.textContent = info.cup.name + ' · ' + info.track.name;
    const winnerCard = document.getElementById('results-winner-card');
    if (winnerCard) {
        const winner = activePlayers[0];
        if (winner) {
            winnerCard.classList.remove('hidden');
            winnerCard.innerHTML =
                '<div class="gp-race-winner-kicker">🏁 VINCITORE DEL CIRCUITO</div>' +
                '<div class="gp-race-winner-main"><div class="gp-race-winner-avatar"><img src="' + gpEscape(winner.avatarUrl || winner.url) + '" alt="' + gpEscape(winner.name) + '" onerror="this.style.display=\'none\'"><span>' + gpEscape((winner.name||'?').charAt(0).toUpperCase()) + '</span></div>' +
                '<div class="gp-race-winner-copy"><strong>' + gpEscape(winner.name) + '</strong><small>' + gpEscape(info.cup.name) + ' · ' + gpEscape(info.track.name) + '</small></div>' +
                '<div class="gp-race-winner-points">+' + (winner.pointsWonThisRound||0) + '<small>PT</small></div></div>';
        } else winnerCard.classList.add('hidden');
    }
    const eventCard = document.getElementById('results-event-card');
    if (eventCard) {
        if (currentTrackEvent) {
            eventCard.classList.remove('hidden');
            eventCard.innerHTML = '<strong>🎁 Evento pista: ' + gpEscape(currentTrackEvent.name) + '</strong><span>' + gpEscape(currentTrackEvent.description) + '</span><small>' + gpEscape(currentTrackEvent.outcome || '') + '</small>';
        } else {
            eventCard.classList.add('hidden');
            eventCard.innerHTML = '';
        }
    }
    const resultsGrid = document.getElementById('round-results-grid');
    resultsGrid.innerHTML = '';
    activePlayers.forEach(function(player,index) {
        const first = index===0;
        const bg = first ? 'bg-yellow-500/20 border-yellow-500' : 'bg-gray-800 border-gray-700';
        const tie = player.raceTieBreakRoll ? '<small class="gp-result-detail">Spareggio: ' + player.raceTieBreakRoll + '</small>' : '';
        const bonus = player.eventBonus ? '<small class="gp-result-detail gp-result-bonus">Evento: ' + (player.eventBonus>0?'+':'') + player.eventBonus + ' pt</small>' : '';
        resultsGrid.innerHTML += '<div class="flex items-center justify-between p-3 rounded-lg border ' + bg + '">' +
            '<div class="flex items-center gap-4 min-w-0"><span class="font-black text-xl w-8 text-center ' + (first?'text-yellow-400':'text-gray-400') + '">' + (index+1) + '°</span>' +
            '<img src="' + gpEscape(player.avatarUrl || player.url) + '" alt="" class="w-10 h-10 rounded-full border border-gray-600 object-cover">' +
            '<span class="font-bold text-lg truncate">' + gpEscape(player.name) + '</span></div>' +
            '<div class="flex flex-col items-end gap-1 shrink-0"><span class="text-sm text-gray-400 font-mono">Dadi: ' + (player.roll1+player.roll2) + '</span>' +
            tie + bonus + '<span class="font-black text-green-400 text-xl">+' + player.pointsWonThisRound + ' pt</span></div></div>';
    });
    switchScreen('screen-round-results');
}

function showGeneralStandings() {
    if (!roundPointsApplied) {
        playersState.filter(function(player) { return !player.isEliminated; }).forEach(function(player) {
            player.totalPoints += player.pointsWonThisRound || 0;
        });
        roundPointsApplied = true;
    }
    if (gameMode === 'team') {
        teamScoresState.forEach(function(team) { team.totalPoints = 0; });
        playersState.forEach(function(player) {
            if (player.teamId !== null && player.teamId !== undefined) {
                const team = teamScoresState.find(function(item) { return item.id === player.teamId; });
                if (team) team.totalPoints += player.totalPoints;
            }
        });
    }
    const specs = gpMakeTieSpecs(playersState.filter(function(player) { return !player.isEliminated; }),
        function(player) { return player.totalPoints; },
        'standingsTieBreakRank','standingsTieBreakRoll','standing-player:','Classifica piloti');
    if (gameMode === 'team') {
        specs.push.apply(specs,gpMakeTieSpecs(teamScoresState,
            function(team) { return team.totalPoints; },
            'teamTieBreakRank','teamTieBreakRoll','standing-team:','Classifica squadre'));
    }
    if (specs.length) {
        saveGameState();
        openTieBreak(specs,'🏆 Spareggi della classifica',function() { finalizeGeneralStandings(); });
    } else finalizeGeneralStandings();
}

function finalizeGeneralStandings() {
    playersState.forEach(function(player) { player.prevRank = player.currentRank; });
    teamScoresState.forEach(function(team) { team.prevRank = team.currentRank; });
    playersState.sort(function(a,b) {
        if (a.isEliminated !== b.isEliminated) return a.isEliminated ? 1 : -1;
        if (a.isEliminated && b.isEliminated) return (b.eliminationRound || 0)-(a.eliminationRound || 0);
        const pointsDiff = b.totalPoints-a.totalPoints;
        if (pointsDiff) return pointsDiff;
        return (a.standingsTieBreakRank || 999)-(b.standingsTieBreakRank || 999);
    });
    if (gameMode === 'elimination' && currentRound >= 2) {
        const active = playersState.filter(function(player) { return !player.isEliminated; });
        if (active.length > 1) {
            const eliminated = active[active.length-1];
            eliminated.isEliminated = true;
            eliminated.eliminationRound = currentRound;
            eliminatedThisRoundGlobal = eliminated;
        } else eliminatedThisRoundGlobal = null;
    } else eliminatedThisRoundGlobal = null;
    playersState.sort(function(a,b) {
        if (a.isEliminated !== b.isEliminated) return a.isEliminated ? 1 : -1;
        if (a.isEliminated && b.isEliminated) return (b.eliminationRound || 0)-(a.eliminationRound || 0);
        const pointsDiff = b.totalPoints-a.totalPoints;
        if (pointsDiff) return pointsDiff;
        return (a.standingsTieBreakRank || 999)-(b.standingsTieBreakRank || 999);
    });
    playersState.forEach(function(player,index) { player.currentRank=index+1; });
    if (gameMode === 'team') {
        teamScoresState.forEach(function(team) {
            team.prevRank = team.currentRank;
            team.totalPoints = 0;
        });
        playersState.forEach(function(player) {
            if (player.teamId !== null && player.teamId !== undefined) {
                const team = teamScoresState.find(function(item) { return item.id === player.teamId; });
                if (team) team.totalPoints += player.totalPoints;
            }
        });
        teamScoresState.sort(function(a,b) {
            const diff = b.totalPoints-a.totalPoints;
            if (diff) return diff;
            return (a.teamTieBreakRank || 999)-(b.teamTieBreakRank || 999);
        });
        teamScoresState.forEach(function(team,index) { team.currentRank=index+1; });
    }
    renderStandings(eliminatedThisRoundGlobal);
}

function nextRound() {
    currentRound++;
    setupRaceScreen(false);
}

function undoLastRound() {
    if (!roundStartSnapshot) {
        gpToast('Non c’è un round precedente da annullare.');
        return;
    }
    const snapshot = gpClone(roundStartSnapshot);
    playersState = snapshot.playersState;
    teamScoresState = snapshot.teamScoresState;
    currentRound = snapshot.currentRound;
    gameMode = snapshot.gameMode;
    config = Object.assign({},config,snapshot.config || {});
    eliminatedThisRoundGlobal = null;
    roundPointsApplied = false;
    roundResultsReady = false;
    currentTrackEvent = null;
    finishBusy = false;
    setupRaceScreen(false);
    gpToast('Ultimo round annullato. Puoi giocarlo di nuovo.');
}

function getTournamentAwards() {
    const valid = playersState.filter(function(player) { return (player.roundRanks || []).length; });
    const mostWins = valid.slice().sort(function(a,b) {
        return (b.raceWins || 0)-(a.raceWins || 0) || (b.podiumFinishes || 0)-(a.podiumFinishes || 0);
    })[0];
    const comeback = valid.slice().sort(function(a,b) { return (b.bestComeback || 0)-(a.bestComeback || 0); })[0];
    const consistency = valid.filter(function(player) { return player.roundRanks.length >= 2; }).map(function(player) {
        const values = player.roundRanks;
        const mean = values.reduce(function(sum,n) { return sum+n; },0)/values.length;
        const variance = values.reduce(function(sum,n) { return sum+Math.pow(n-mean,2); },0)/values.length;
        return {player:player,deviation:Math.sqrt(variance)};
    }).sort(function(a,b) { return a.deviation-b.deviation; })[0];
    return {mostWins:mostWins,comeback:comeback,consistency:consistency};
}

function renderTournamentAwards() {
    const box = document.getElementById('tournament-awards');
    if (!box) return;
    const awards = getTournamentAwards();
    const cards = [];
    if (awards.mostWins) cards.push('<article class="gp-award"><span>🏁</span><small>Più vittorie di round</small><strong>' + gpEscape(awards.mostWins.name) + '</strong><b>' + (awards.mostWins.raceWins || 0) + ' vittorie</b></article>');
    if (awards.comeback && (awards.comeback.bestComeback || 0)>0) cards.push('<article class="gp-award"><span>🚀</span><small>Miglior rimonta</small><strong>' + gpEscape(awards.comeback.name) + '</strong><b>+' + awards.comeback.bestComeback + ' posizioni</b></article>');
    if (awards.consistency) cards.push('<article class="gp-award"><span>🎯</span><small>Più costante</small><strong>' + gpEscape(awards.consistency.player.name) + '</strong><b>Media piazzamenti stabile</b></article>');
    box.innerHTML = cards.join('');
}

function recordCompletedTournament() {
    if (gameCompleted) return;
    const cup = getSelectedCup();
    const ranked = playersState.slice().sort(function(a,b) { return a.currentRank-b.currentRank; });
    const winner = gameMode === 'team' ? teamScoresState[0] : ranked[0];
    const podium = gameMode === 'team' ? teamScoresState.slice(0,3).map(function(team) {
        return {name:team.name,points:team.totalPoints,rank:team.currentRank};
    }) : ranked.slice(0,3).map(function(player) {
        return {name:player.name,points:player.totalPoints,rank:player.currentRank};
    });
    const entry = {
        id:'gp-' + Date.now() + '-' + Math.floor(Math.random()*100000),
        date:new Date().toISOString(),
        cup:cup.name,
        mode:gameMode === 'normal' ? 'Gran Premio' : gameMode === 'team' ? 'A Squadre' : 'Eliminazione',
        rounds:currentRound,
        winner:winner ? winner.name : '—',
        winnerPoints:winner ? winner.totalPoints : 0,
        podium:podium
    };
    GPStore.recordTournament(entry,ranked);
    historySavedId = entry.id;
    gameCompleted = true;
    saveGameState();
}

function setPodiumImage(rank,player,isTeam) {
    const id = 'p-img-' + rank;
    const existing = document.getElementById(id);
    if (!existing) return;
    if (isTeam) {
        const emoji = player ? player.emoji : '🏳️';
        const bg = player ? player.color : 'bg-gray-800';
        const replacement = document.createElement('div');
        replacement.id = id;
        replacement.className = 'w-full h-full flex items-center justify-center text-5xl ' + bg;
        replacement.textContent = emoji;
        existing.replaceWith(replacement);
    } else {
        const url = player ? (player.avatarUrl || player.url) : '';
        if (existing.tagName === 'IMG') {
            existing.src = url || 'https://placehold.co/200x200/333/fff?text=—';
        } else {
            const img = document.createElement('img');
            img.id = id;
            img.src = url || 'https://placehold.co/200x200/333/fff?text=—';
            img.alt = player ? player.name : 'Nessun corridore';
            img.className = 'w-full h-full object-cover';
            existing.replaceWith(img);
        }
    }
}

function showPodium() {
    switchScreen('screen-podium');
    recordCompletedTournament();
    const isTeam = gameMode === 'team';
    const rankedPlayers = playersState.slice().sort(function(a,b) { return a.currentRank-b.currentRank; });
    const rankedTeams = teamScoresState.slice().sort(function(a,b) { return a.currentRank-b.currentRank; });
    const podium = isTeam ? rankedTeams : rankedPlayers;
    [1,2,3].forEach(function(rank) {
        const item = podium[rank-1] || null;
        setPodiumImage(rank,item,isTeam);
        document.getElementById('p-name-' + rank).innerText = item ? item.name : '—';
        document.getElementById('p-pts-' + rank).innerText = item ? item.totalPoints + ' pts' : '—';
    });
    [1,2,3].forEach(function(rank) {
        const el = document.getElementById('podium-' + rank);
        el.classList.remove('podium-reveal');
        el.classList.add('podium-hidden');
    });
    renderTournamentAwards();
    setTimeout(function() {
        document.getElementById('podium-3').classList.add('podium-reveal');
        document.getElementById('podium-3').classList.remove('podium-hidden');
    },500);
    setTimeout(function() {
        document.getElementById('podium-2').classList.add('podium-reveal');
        document.getElementById('podium-2').classList.remove('podium-hidden');
    },1800);
    setTimeout(function() {
        document.getElementById('podium-1').classList.add('podium-reveal');
        document.getElementById('podium-1').classList.remove('podium-hidden');
        shootConfetti();
        setTimeout(showFinalTable,1300);
    },3500);
}

function gpCsvEscape(value) {
    const text = String(value === undefined || value === null ? '' : value);
    return '"' + text.replace(/"/g,'""') + '"';
}

function gpDownload(filename,content,type) {
    const blob = new Blob([content],{type:type || 'text/plain;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
}

function exportResults() {
    if (!playersState.length) {
        gpToast('Non ci sono risultati da esportare.');
        return;
    }
    const rows = [['Posizione','Corridore','Punti','Squadra','Round giocati','Vittorie round','Podi','Eliminato']];
    playersState.slice().sort(function(a,b) { return a.currentRank-b.currentRank; }).forEach(function(player) {
        const team = gameMode === 'team' ? teamsData[player.teamId]?.name || '' : '';
        rows.push([player.currentRank,player.name,player.totalPoints,team,(player.roundRanks||[]).length,player.raceWins||0,player.podiumFinishes||0,player.isEliminated?'Sì':'No']);
    });
    const csv = '\uFEFF' + rows.map(function(row) { return row.map(gpCsvEscape).join(';'); }).join('\r\n');
    gpDownload('grand-prix-risultati-' + new Date().toISOString().slice(0,10) + '.csv',csv,'text/csv;charset=utf-8');
}

function exportArchive() {
    const history = GPStore.getHistory();
    const rows = [['Data','Coppa','Modalità','Round','Vincitore','Punti vincitore']];
    history.forEach(function(item) {
        rows.push([new Date(item.date).toLocaleString('it-IT'),item.cup,item.mode,item.rounds,item.winner,item.winnerPoints]);
    });
    const csv = '\uFEFF' + rows.map(function(row) { return row.map(gpCsvEscape).join(';'); }).join('\r\n');
    gpDownload('grand-prix-archivio.csv',csv,'text/csv;charset=utf-8');
}

function showArchiveModal(tab) {
    tab = tab || 'history';
    const modal = document.getElementById('data-modal');
    const title = document.getElementById('data-modal-title');
    const body = document.getElementById('data-modal-body');
    const history = GPStore.getHistory();
    const stats = GPStore.getStats();
    if (tab === 'stats') {
        title.textContent = 'Statistiche personaggi';
        const drivers = Object.values(stats.drivers || {}).sort(function(a,b) {
            return (b.wins||0)-(a.wins||0) || (b.podiums||0)-(a.podiums||0) || (b.points||0)-(a.points||0);
        }).slice(0,20);
        body.innerHTML = '<div class="gp-modal-tabs"><button onclick="showArchiveModal(\'history\')">Archivio tornei</button><button class="active" onclick="showArchiveModal(\'stats\')">Statistiche</button></div>' +
            (drivers.length ? '<div class="gp-stats-list">' + drivers.map(function(driver,index) {
                return '<div class="gp-stats-row"><b>' + (index+1) + '°</b><strong>' + gpEscape(driver.name) + '</strong><span>🏆 ' + (driver.wins||0) + '</span><span>🥉 ' + (driver.podiums||0) + '</span><span>' + (driver.points||0) + ' pt</span></div>';
            }).join('') + '</div>' : '<p class="gp-empty-state">Le statistiche appariranno dopo il primo Gran Premio concluso.</p>');
    } else {
        title.textContent = 'Archivio Gran Premi';
        body.innerHTML = '<div class="gp-modal-tabs"><button class="active" onclick="showArchiveModal(\'history\')">Archivio tornei</button><button onclick="showArchiveModal(\'stats\')">Statistiche</button></div>' +
            (history.length ? '<div class="gp-history-list">' + history.slice(0,25).map(function(item) {
                return '<article class="gp-history-card"><div><small>' + gpEscape(new Date(item.date).toLocaleString('it-IT')) + ' · ' + gpEscape(item.mode) + '</small><strong>' + gpEscape(item.cup) + '</strong><span>🏆 Vincitore: ' + gpEscape(item.winner) + ' · ' + (item.winnerPoints||0) + ' pt</span></div><div class="gp-history-podium">' + (item.podium||[]).map(function(entry) { return '<span>' + entry.rank + '° ' + gpEscape(entry.name) + '</span>'; }).join('') + '</div></article>';
            }).join('') + '</div><button class="secondary wide mt-4" onclick="exportArchive()">⬇ Esporta archivio CSV</button>' : '<p class="gp-empty-state">Non hai ancora concluso un Gran Premio. I risultati verranno salvati qui automaticamente.</p>');
    }
    modal.classList.remove('hidden');
}

function closeDataModal() {
    document.getElementById('data-modal')?.classList.add('hidden');
}

function returnToMainMenu() {
    GPStore.clearSave();
    location.reload();
}

function initializeGrandPrixExpansion() {
    renderCupSelector();
    const search = document.getElementById('roster-search');
    const universeSelect = document.getElementById('roster-universe');
    const onlyFav = document.getElementById('roster-only-favorites');
    if (search) search.addEventListener('input',filterRosterGrid);
    if (universeSelect) universeSelect.addEventListener('change',filterRosterGrid);
    if (onlyFav) onlyFav.addEventListener('change',filterRosterGrid);
    const eventToggle = document.getElementById('toggle-track-events');
    if (eventToggle) eventToggle.addEventListener('change',function() { config.trackEventsEnabled = eventToggle.checked; });
    updateResumeButton();
}
initializeGrandPrixExpansion();
