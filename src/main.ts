// Unicode character mappings for formatting
const boldMap: { [key: string]: string } = {
  'a': '𝗮', 'b': '𝗯', 'c': '𝗰', 'd': '𝗱', 'e': '𝗲', 'f': '𝗳', 'g': '𝗴', 'h': '𝗵', 'i': '𝗶', 'j': '𝗷',
  'k': '𝗸', 'l': '𝗹', 'm': '𝗺', 'n': '𝗻', 'o': '𝗼', 'p': '𝗽', 'q': '𝗾', 'r': '𝗿', 's': '𝘀', 't': '𝘁',
  'u': '𝘂', 'v': '𝘃', 'w': '𝘄', 'x': '𝘅', 'y': '𝘆', 'z': '𝘇',
  'A': '𝗔', 'B': '𝗕', 'C': '𝗖', 'D': '𝗗', 'E': '𝗘', 'F': '𝗙', 'G': '𝗚', 'H': '𝗛', 'I': '𝗜', 'J': '𝗝',
  'K': '𝗞', 'L': '𝗟', 'M': '𝗠', 'N': '𝗡', 'O': '𝗢', 'P': '𝗣', 'Q': '𝗤', 'R': '𝗥', 'S': '𝗦', 'T': '𝗧',
  'U': '𝗨', 'V': '𝗩', 'W': '𝗪', 'X': '𝗫', 'Y': '𝗬', 'Z': '𝗭',
  '0': '𝟬', '1': '𝟭', '2': '𝟮', '3': '𝟯', '4': '𝟰', '5': '𝟱', '6': '𝟲', '7': '𝟳', '8': '𝟴', '9': '𝟵'
};

const italicMap: { [key: string]: string } = {
  'a': '𝘢', 'b': '𝘣', 'c': '𝘤', 'd': '𝘥', 'e': '𝘦', 'f': '𝘧', 'g': '𝘨', 'h': '𝘩', 'i': '𝘪', 'j': '𝘫',
  'k': '𝘬', 'l': '𝘭', 'm': '𝘮', 'n': '𝘯', 'o': '𝘰', 'p': '𝘱', 'q': '𝘲', 'r': '𝘳', 's': '𝘴', 't': '𝘵',
  'u': '𝘶', 'v': '𝘷', 'w': '𝘸', 'x': '𝘹', 'y': '𝘺', 'z': '𝘻',
  'A': '𝘈', 'B': '𝘉', 'C': '𝘊', 'D': '𝘋', 'E': '𝘌', 'F': '𝘍', 'G': '𝘎', 'H': '𝘏', 'I': '𝘐', 'J': '𝘑',
  'K': '𝘒', 'L': '𝘓', 'M': '𝘔', 'N': '𝘕', 'O': '𝘖', 'P': '𝘗', 'Q': '𝘘', 'R': '𝘙', 'S': '𝘚', 'T': '𝘛',
  'U': '𝘜', 'V': '𝘝', 'W': '𝘞', 'X': '𝘟', 'Y': '𝘠', 'Z': '𝘡'
};

// Function to convert text to bold
function toBold(text: string): string {
  return text.split('').map(char => boldMap[char] || char).join('');
}

// Function to convert text to italic
function toItalic(text: string): string {
  return text.split('').map(char => italicMap[char] || char).join('');
}

// Function to add strikethrough
function toStrikethrough(text: string): string {
  const strikeChar = '\u0336'; // Combining long stroke overlay
  return text.split('').join(strikeChar) + strikeChar;
}

// Get DOM elements
const inputText = document.getElementById('inputText') as HTMLTextAreaElement;
const outputText = document.getElementById('outputText') as HTMLDivElement;
const boldBtn = document.getElementById('boldBtn') as HTMLButtonElement;
const italicBtn = document.getElementById('italicBtn') as HTMLButtonElement;
const strikeBtn = document.getElementById('strikeBtn') as HTMLButtonElement;
const bulletBtn = document.getElementById('bulletBtn') as HTMLButtonElement;
const clearBtn = document.getElementById('clearBtn') as HTMLButtonElement;
const copyBtn = document.getElementById('copyBtn') as HTMLButtonElement;
const copyStatus = document.getElementById('copyStatus') as HTMLSpanElement;

// Update output whenever input changes
function updateOutput(): void {
  outputText.textContent = inputText.value;
}

// Format selected text
function formatSelection(formatter: (text: string) => string): void {
  const start = inputText.selectionStart;
  const end = inputText.selectionEnd;
  const selectedText = inputText.value.substring(start, end);

  if (selectedText) {
    const formattedText = formatter(selectedText);
    const newValue =
      inputText.value.substring(0, start) +
      formattedText +
      inputText.value.substring(end);

    inputText.value = newValue;

    // Set cursor position after formatted text
    const newCursorPos = start + formattedText.length;
    inputText.setSelectionRange(newCursorPos, newCursorPos);
    inputText.focus();

    updateOutput();
  }
}

// Add bullet point at cursor position
function addBulletPoint(): void {
  const cursorPos = inputText.selectionStart;
  const textBefore = inputText.value.substring(0, cursorPos);
  const textAfter = inputText.value.substring(cursorPos);

  // Check if we're at the start of a line
  const needsNewline = textBefore.length > 0 && !textBefore.endsWith('\n');
  const bullet = (needsNewline ? '\n' : '') + '• ';

  inputText.value = textBefore + bullet + textAfter;

  const newCursorPos = cursorPos + bullet.length;
  inputText.setSelectionRange(newCursorPos, newCursorPos);
  inputText.focus();

  updateOutput();
}

// Copy to clipboard
async function copyToClipboard(): Promise<void> {
  try {
    await navigator.clipboard.writeText(outputText.textContent || '');
    copyStatus.textContent = '✓ Copied!';
    copyStatus.classList.add('success');

    setTimeout(() => {
      copyStatus.textContent = '';
      copyStatus.classList.remove('success');
    }, 2000);
  } catch (err) {
    copyStatus.textContent = '✗ Failed to copy';
    copyStatus.classList.add('error');

    setTimeout(() => {
      copyStatus.textContent = '';
      copyStatus.classList.remove('error');
    }, 2000);
  }
}

// Clear input
function clearInput(): void {
  inputText.value = '';
  updateOutput();
  inputText.focus();
}

// Event listeners
inputText.addEventListener('input', updateOutput);
boldBtn.addEventListener('click', () => formatSelection(toBold));
italicBtn.addEventListener('click', () => formatSelection(toItalic));
strikeBtn.addEventListener('click', () => formatSelection(toStrikethrough));
bulletBtn.addEventListener('click', addBulletPoint);
clearBtn.addEventListener('click', clearInput);
copyBtn.addEventListener('click', copyToClipboard);

// Initialize
updateOutput();
