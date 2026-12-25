// -----------------------------------------------------------------------
// 2. STATE MANAGEMENT
// -----------------------------------------------------------------------
let currentEpisodeIndex = 0;
let currentSeconds = episodes[0]?.initialSec ?? 0; // Starts at 04:12 (252s) to match image
let isPlaying = false;
let isLiked = false;
let isShuffle = false;
let isRepeat = false;
let activeCategory = 'all';
let currentModalEpisodeId = 0;
let timerInterval = null;
let isDirectEditMode = false;
let isPeekingLive = false;
let pendingDeleteEpisodeId = null;
let pendingDeleteBookId = null;
let resetConfirmTimer = null;
let tempEpisodeAudioUrl = "";
let tempEpisodeAudioName = "";
let tempEpisodeCoverUrl = "";
let tempBookCoverUrl = "";
let activeExplorerFilePath = "index.html";
let cachedModularFiles = [];
let drawerCloseTimer = null;

// Gentle Web Audio API Ambient Synthesizer (fallback when no audio file/URL is set)
let audioCtx = null;
let ambientGain = null;
let osc1 = null;
let osc2 = null;
