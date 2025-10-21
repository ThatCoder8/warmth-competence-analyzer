// Define sets of warmth and competence words
const warmthWords = new Set([
    "friendly", "kind", "caring", "warm", "empathetic", "supportive", "loving", "gentle", "compassionate", "thoughtful",
    "patient", "approachable", "affectionate", "considerate", "sympathetic", "cordial", "cheerful"
  ]);
  
  const competenceWords = new Set([
    "capable", "efficient", "expert", "professional", "competent", "skilled", "knowledgeable", "reliable", "focused",
    "effective", "organized", "proficient", "qualified", "experienced", "dedicated", "meticulous", "hardworking"
  ]);
  
  // Helper function to count how many words from a set appear in the text
  function countWords(text: string, wordSet: Set<string>): number {
    const words = text.toLowerCase().match(/\b\w+\b/g) || [];
    let count = 0;
    for (const word of words) {
      if (wordSet.has(word)) {
        count++;
      }
    }
    return count;
  }
  
  function getTemperature(warmthCount: number, competenceCount: number): string {
    if (warmthCount === 0 && competenceCount === 0) return "Neutral or Cold (no warmth or competence detected)";
    if (warmthCount > competenceCount * 1.5) return "Warm & Friendly";
    if (competenceCount > warmthCount * 1.5) return "Professional & Efficient";
    return "Balanced & Clear";
  }
  
  // Hook up event listener after DOM loads
  window.onload = () => {
    const analyzeBtn = document.getElementById("analyzeBtn")!;
    const inputText = document.getElementById("inputText") as HTMLTextAreaElement;
    const warmthCountP = document.getElementById("warmthCount")!;
    const competenceCountP = document.getElementById("competenceCount")!;
    const temperatureP = document.getElementById("temperature")!;
  
    analyzeBtn.addEventListener("click", () => {
      const text = inputText.value;
  
      const warmthCount = countWords(text, warmthWords);
      const competenceCount = countWords(text, competenceWords);
  
      warmthCountP.textContent = `Warmth words count: ${warmthCount}`;
      competenceCountP.textContent = `Competence words count: ${competenceCount}`;
      temperatureP.textContent = `Message temperature: ${getTemperature(warmthCount, competenceCount)}`;
    });
  };
  