
window.GPStore = (function() {
    const PREFIX = 'grandPrixSimulator.v2.';
    function read(key,fallback) {
        try {
            const value = localStorage.getItem(PREFIX+key);
            return value === null ? fallback : JSON.parse(value);
        } catch (error) {
            return fallback;
        }
    }
    function write(key,value) {
        try {
            localStorage.setItem(PREFIX+key,JSON.stringify(value));
            return true;
        } catch (error) {
            return false;
        }
    }
    function getHistory() { return read('history',[]); }
    function getStats() { return read('stats',{drivers:{},processedTournaments:[]}); }
    function recordTournament(entry,players) {
        const history = getHistory();
        if (!history.some(function(item) { return item.id === entry.id; })) {
            history.unshift(entry);
            write('history',history.slice(0,100));
        }
        const stats = getStats();
        stats.drivers = stats.drivers || {};
        stats.processedTournaments = stats.processedTournaments || [];
        if (!stats.processedTournaments.includes(entry.id)) {
            (players || []).forEach(function(player) {
                const key = player.id || player.name;
                const current = stats.drivers[key] || {
                    id:key,name:player.name,starts:0,races:0,wins:0,podiums:0,points:0,bestFinish:null
                };
                current.name = player.name;
                current.starts += 1;
                current.races += (player.roundRanks || []).length;
                current.wins += player.currentRank === 1 ? 1 : 0;
                current.podiums += player.currentRank <= 3 ? 1 : 0;
                current.points += player.totalPoints || 0;
                current.bestFinish = current.bestFinish === null ? player.currentRank : Math.min(current.bestFinish,player.currentRank);
                current.lastPlayed = entry.date;
                stats.drivers[key] = current;
            });
            stats.processedTournaments.push(entry.id);
            write('stats',stats);
        }
    }
    return {
        readSave:function() { return read('save',null); },
        saveSave:function(value) { return write('save',value); },
        clearSave:function() { try { localStorage.removeItem(PREFIX+'save'); } catch(error) {} },
        getFavorites:function() { return read('favorites',[]); },
        setFavorites:function(value) { return write('favorites',value); },
        getHistory:getHistory,
        getStats:getStats,
        recordTournament:recordTournament
    };
})();
