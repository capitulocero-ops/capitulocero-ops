// -----------------------------------------------------------------------
// 2. CENTRALIZED APPLICATION STATE
// -----------------------------------------------------------------------
let currentEpisodeIndex = 0;
let currentSeconds = episodes[0]?.initialSec ?? 0;
let isPlaying = true; // Matches screenshot initial Pause icon state
let isAudioActive = false; // Ambient sound starts only after explicit user interaction
let isLiked = false;
let isShuffle = false;
let isRepeat = false;
let activeCategory = "Todos";
let currentModalEpisodeId = null;

let toastTimer = null;
let playbackTimer = null;
let isScrubbing = false;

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
let isAdminUnlocked = false;
let pendingAdminAction = null;
let secretTapCount = 0;
let secretTapTimer = null;
let adminLockTimer = null;
