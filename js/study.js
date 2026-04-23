// CurveBreaker — study.js

// Topic questions
const questions = {
  arm: [
    "Explain in your own words: what happens during the <strong>decode stage</strong> of the ARM pipeline, and why is it important for instruction execution?",
    "What is the key difference between a RISC and CISC architecture? Use ARM as an example.",
    "Describe what a load-store architecture means and why ARM follows this model.",
    "Explain the concept of pipelining in ARM processors. What are the stages?",
    "What is register banking in ARM and why is it useful for interrupt handling?"
  ],
  bio: [
    "Explain the fluid mosaic model of the cell membrane in simple terms.",
    "What is the role of ATP in cellular metabolism? Explain as if to a non-biology student.",
    "Describe the difference between passive and active transport across a cell membrane.",
    "Explain how enzymes work using the lock-and-key or induced fit model.",
    "What is PCR and how is it used in genetic engineering?"
  ],
  biochem: [
    "Explain the structure and function of enzymes. What makes them specific?",
    "Describe what happens during enzyme denaturation and give real-world examples.",
    "What is the role of coenzymes and cofactors in enzymatic reactions?",
    "Explain the concept of Km in enzyme kinetics in simple terms.",
    "How are vitamins related to enzyme function? Give two examples."
  ],
  mrna: [
    "Explain how an mRNA vaccine works from injection to immune response.",
    "What is the difference between traditional vaccines and mRNA vaccines?",
    "Why does mRNA not integrate into your DNA? Explain the biology.",
    "Describe the role of lipid nanoparticles in mRNA vaccine delivery.",
    "How does the immune system 'remember' after vaccination?"
  ],
  biosensor: [
    "Explain what a biosensor is and its main components.",
    "What is the difference between amperometric and potentiometric biosensors?",
    "How does a glucose biosensor work? Walk through the mechanism.",
    "What are the key properties that make a good biosensor for medical use?",
    "Explain how enzyme-based biosensors achieve selectivity."
  ]
};

let currentTopic = 'arm';
let currentQ = 0;

const questionEl = document.getElementById('question-text');
const answerEl = document.getElementById('answer-input');

// Chip selection
document.querySelectorAll('#topic-chips .chip').forEach(chip => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('#topic-chips .chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    currentTopic = chip.dataset.topic;
    currentQ = 0;
    loadQuestion();
  });
});

function loadQuestion() {
  if (questionEl) {
    questionEl.innerHTML = questions[currentTopic][currentQ % questions[currentTopic].length];
  }
  if (answerEl) answerEl.value = '';
  document.getElementById('feedback-card').style.display = 'none';
}

// Voice button
const voiceBtn = document.getElementById('voice-btn');
if (voiceBtn) {
  let recording = false;
  voiceBtn.addEventListener('click', () => {
    recording = !recording;
    voiceBtn.textContent = recording ? '⏹ Stop recording' : '🎙 Record Voice';
    voiceBtn.style.background = recording ? '#FAECE7' : '';
    voiceBtn.style.color = recording ? '#993C1D' : '';
  });
}

// Hint
function toggleHint() {
  const box = document.getElementById('hint-box');
  const btn = document.getElementById('hint-btn');
  if (!box) return;
  const visible = box.style.display !== 'none';
  box.style.display = visible ? 'none' : 'block';
  btn.textContent = visible ? 'Show hint' : 'Hide hint';
}

// Submit for AI feedback
async function submitAnswer() {
  const answer = answerEl ? answerEl.value.trim() : '';
  if (!answer) {
    alert('Please write your explanation first.');
    return;
  }

  const submitBtn = document.getElementById('submit-btn');
  submitBtn.textContent = 'Analysing...';
  submitBtn.disabled = true;

  const feedbackCard = document.getElementById('feedback-card');
  const feedbackContent = document.getElementById('feedback-content');
  feedbackCard.style.display = 'block';
  feedbackContent.innerHTML = '<span style="color:#aaa;">Generating AI feedback...</span>';

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        system: `You are an expert tutor evaluating a student's explanation using the Feynman technique. 
Your job is to:
1. Give brief, specific, encouraging feedback on their explanation (2-3 sentences)
2. Point out 1-2 gaps or misconceptions if any
3. Give a score out of 10 for Understanding, Clarity, and Completeness

IMPORTANT: Respond ONLY in this JSON format, no markdown, no extra text:
{
  "feedback": "Your detailed feedback here...",
  "understanding": 7,
  "clarity": 8,
  "completeness": 6
}`,
        messages: [{
          role: 'user',
          content: `Question: ${questionEl ? questionEl.innerText : ''}\n\nStudent's explanation: ${answer}`
        }]
      })
    });

    const data = await response.json();
    const raw = data.content.map(b => b.text || '').join('');

    let parsed;
    try {
      parsed = JSON.parse(raw.replace(/```json|```/g, '').trim());
    } catch {
      parsed = { feedback: raw, understanding: 7, clarity: 7, completeness: 7 };
    }

    feedbackContent.innerHTML = `<p style="margin-bottom:8px;">${parsed.feedback}</p>`;

    // Show scores
    const scoreRow = document.getElementById('score-row');
    scoreRow.style.display = 'grid';

    setScore('understanding', parsed.understanding);
    setScore('clarity', parsed.clarity);
    setScore('completeness', parsed.completeness);

    document.getElementById('next-row').style.display = 'flex';

  } catch (err) {
    feedbackContent.innerHTML = `<span style="color:#D85A30;">Could not connect to AI. Please check your connection.</span>`;
    console.error(err);
  }

  submitBtn.textContent = 'Submit for AI feedback →';
  submitBtn.disabled = false;
}

function setScore(key, val) {
  const bar = document.getElementById('score-' + key);
  const label = document.getElementById('score-' + key + '-val');
  if (bar) bar.style.width = (val * 10) + '%';
  if (bar) bar.style.background = val >= 7 ? '#1D9E75' : val >= 5 ? '#EF9F27' : '#D85A30';
  if (label) label.textContent = val + '/10';
}

function nextQuestion() {
  currentQ++;
  loadQuestion();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
