// Define sets of warmth and competence words
var warmthWords = new Set([
    "friendly", "kind", "caring", "warm", "empathetic", "supportive", "loving", "gentle", "compassionate", "thoughtful",
    "patient", "approachable", "affectionate", "considerate", "sympathetic", "cordial", "cheerful"
]);
var competenceWords = new Set([
    "capable", "efficient", "expert", "professional", "competent", "skilled", "knowledgeable", "reliable", "focused",
    "effective", "organized", "proficient", "qualified", "experienced", "dedicated", "meticulous", "hardworking"
]);
// Helper function to count how many words from a set appear in the text
function countWords(text, wordSet) {
    var words = text.toLowerCase().match(/\b\w+\b/g) || [];
    var count = 0;
    for (var _i = 0, words_1 = words; _i < words_1.length; _i++) {
        var word = words_1[_i];
        if (wordSet.has(word)) {
            count++;
        }
    }
    return count;
}
function getTemperature(warmthCount, competenceCount) {
    if (warmthCount === 0 && competenceCount === 0)
        return "Neutral or Cold (no warmth or competence detected)";
    if (warmthCount > competenceCount * 1.5)
        return "Warm & Friendly";
    if (competenceCount > warmthCount * 1.5)
        return "Professional & Efficient";
    return "Balanced & Clear";
}
// Hook up event listener after DOM loads
window.onload = function () {
    var analyzeBtn = document.getElementById("analyzeBtn");
    var inputText = document.getElementById("inputText");
    var warmthCountP = document.getElementById("warmthCount");
    var competenceCountP = document.getElementById("competenceCount");
    var temperatureP = document.getElementById("temperature");
    analyzeBtn.addEventListener("click", function () {
        var text = inputText.value;
        var warmthCount = countWords(text, warmthWords);
        var competenceCount = countWords(text, competenceWords);
        warmthCountP.textContent = "Warmth words count: ".concat(warmthCount);
        competenceCountP.textContent = "Competence words count: ".concat(competenceCount);
        temperatureP.textContent = "Message temperature: ".concat(getTemperature(warmthCount, competenceCount));
    });
};
