let contextID = 0;
let altGrPressed = false;

const altGrMap = {
  "KeyA": ["à", "À"], "KeyE": ["è", "È"], "KeyI": ["ì", "Ì"], "KeyO": ["ò", "Ò"], "KeyU": ["ù", "Ù"],
  "KeyW": ["é", "É"],
  "Digit3": ["ê", "Ê"], "Digit7": ["û", "Û"], "Digit8": ["î", "Î"], "Digit9": ["ô", "Ô"], "KeyQ": ["â", "Â"],
  "KeyD": ["ë", "Ë"], "KeyJ": ["ü", "Ü"], "KeyK": ["ï", "Ï"], "KeyL": ["ö", "Ö"],
  "KeyC": ["ç", "Ç"],
  "KeyP": ["œ", "Œ"],
  "KeyS": ["æ", "Æ"],
  "BracketLeft": ["«", "“"],
  "BracketRight": ["»", "”"],
  "Digit1": ["¹", "¡"],
  "Digit2": ["²", "˝"],
  "Digit4": ["€", "¤"],
  "Space": ["\u00A0", "\u202F"]
};

const deadKeyOverride = {
  "Quote": ["'", "\""],
  "Backquote": ["`", "~"],
  "Digit6": ["6", "^"]
};

// Storing context ID in session storage so the extension doesn't need context to change (e.g. alt-tab) after it was killed (e.g. during sleep).
chrome.storage.session.get(['contextID'], (result) => {
  if (result.contextID) {
    contextID = result.contextID;
  }
});

chrome.input.ime.onFocus.addListener((ctx) => { 
  contextID = ctx.contextID;
  altGrPressed = false;
  chrome.storage.session.set({ contextID: contextID });
});

chrome.input.ime.onKeyEvent.addListener((engineID, keyData) => {
  if (keyData.code === "AltRight") {
    altGrPressed = (keyData.type === "keydown");
    return true; 
  }

  if (altGrPressed) {
    if (keyData.type === "keydown") {
      const mapping = altGrMap[keyData.code];
      if (mapping) {
        const char = keyData.shiftKey ? mapping[1] : mapping[0];
        chrome.input.ime.commitText({ contextID: contextID, text: char });
      }
    }
    return true; 
  }

  // us(intl) Dead Key Suppression
  if (keyData.type === "keydown") {
    const override = deadKeyOverride[keyData.code];
    if (override) {
      const char = keyData.shiftKey ? override[1] : override[0];
      chrome.input.ime.commitText({ contextID: contextID, text: char });
      return true;
    }
  }

  return false;
});