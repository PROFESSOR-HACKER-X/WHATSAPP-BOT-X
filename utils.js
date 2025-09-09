module.exports = {
    calculateSpeed: (latency) => {
        if (latency < 200) return '🚀 Extremely Fast';
        if (latency < 500) return '⚡ Fast';
        if (latency < 1000) return '👍 Normal';
        return '🐢 Slow';
    }
};