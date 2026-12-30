(function () {
  "use strict";

  const ROWS = 6;
  const COLS = 5;
  const FLIP_STAGGER_MS = 150;
  const FLIP_DURATION_MS = 750;
  const DAY_GAME_BOARD_FLIP_STAGGER_MS = 100;
  const DAY_GAME_BOARD_FLIP_MS = 500;
  const DAY_GAME_RETRY_CLEAR_DELAY_MS = 300;
  const NORMAL_WORD_MS = 1000;
  const WIN_HERO_MS = 800;
  const MINI_UNFLIP_FLIP_MS = 360;
  const MINI_UNFLIP_WAVE_COUNT = ROWS + COLS - 1;
  const MINI_UNFLIP_WAVE_STAGGER_MS =
    MINI_UNFLIP_WAVE_COUNT > 1
      ? (WIN_HERO_MS - MINI_UNFLIP_FLIP_MS) / (MINI_UNFLIP_WAVE_COUNT - 1)
      : 0;
  const MINI_GRID_GAP_PX = 4;
  const MINI_CELL_RATIO_W = 23;
  const MINI_CELL_RATIO_H = 22;
  const MINI_GRID_MARGIN_TOP_PX = 24;
  const REVERSE_NORMAL_WORD_MS = 1000;
  const WIN_SPLASH_FADE_MS = 600;
  const WIN_SPLASH_PATTERN_FADE_MS = 400;
  const WIN_SPLASH_PATTERN_DELAY_MS = 600;
  const ONBOARDING_LEAVE_MS = 600;
  const ONBOARDING_ANSWER = "БУКВА";
  const ONBOARDING_WORD_DEBUT = "ДЕБЮТ";
  const ONBOARDING_WORD_BLESK = "БЛЕСК";
  const ONBOARDING_TOOLTIP_MS = 3000;
  const ONBOARDING_PLAQUE_FADE_MS = 400;
  const ONBOARDING_TOOLTIP_IN_MS = 300;
  const ONBOARDING_TOOLTIP_OUT_MS = 150;
  const ONBOARDING_TOOLTIP_EDGE_PX = 16;
  const ONBOARDING_TOOLTIP_GAP_PX = 8;
  const ONBOARDING_SPOTLIGHT_MS = 3000;
  const ONBOARDING_HELP_PAUSE_MS = 600;
  const ONBOARDING_INTRO_MS = 300;
  const ONBOARDING_INTRO_CLOSE_MS = 300;
  const ONBOARDING_DIALOG_EXIT_MS = 600;
  const ONBOARDING_CHROME_MS = 400;
  const ONBOARDING_TAB_BAR_MS = 600;
  const ONBOARDING_FLIP_TO_SCALE_MS = 400;
  const ONBOARDING_TASK_TOOLTIP_DELAY_MS = 500;
  const ONBOARDING_PRIZES_HINT_DELAY_MS = 300;
  const ONBOARDING_TASK_HINT_AFTER_RESULT_MS = 600;
  const ONBOARDING_PRIZES_TOOLTIP_MS = 300;
  const ONBOARDING_PLAY_COINS = 0;
  const ONBOARDING_PLAY_ENERGY = 9;
  const ONBOARDING_PROGRESS_BADGES = [1, 2, 3, 4];
  const ONBOARDING_RESULT_MESSAGE = "Первое слово — и сразу в яблочко!";
  const ONBOARDING_PLAQUE_START_HTML =
    "Давайте начнём<br />со слова «<b>ДЕБЮТ</b>»";
  const ONBOARDING_PLAQUE_DEBUT_SPOT_HTML =
    "Буква «<b>Б</b>» есть в слове,<br />но&nbsp;не&nbsp;на&nbsp;этом месте";
  const ONBOARDING_PLAQUE_BLESK_HTML =
    "Теперь попробуйте<br />слово «<b>БЛЕСК</b>»";
  const ONBOARDING_PLAQUE_BLESK_SPOT_HTML =
    "Ура! Буква «<b>Б</b>»<br />на своем месте";
  const ONBOARDING_PLAQUE_FREE_HINT_HTML =
    "Ну не могли же мы загадать «<b>БУКВА</b>»";
  const ONBOARDING_TASK1_TITLE_HTML =
    "Включите уведомления<br />в игре «5 букв»";
  const DEFAULT_YELLOW_BUTTON_TEXT = "Играть ещё за 3";
  const WIN_SPLASH_CONTENT_DELAY_MS = 200;
  const WIN_SPLASH_CONTENT_MS = 700;
  const WIN_SPLASH_CONFETTI_AT = 0.3;
  const WIN_SPLASH_TITLE_AT = 0.6;
  const WIN_SPLASH_TITLE_MS = 700;
  const WIN_SPLASH_CONTENT_OUT_MS = 1000;
  const WIN_SPLASH_SECONDARY_AT = 0.7;
  const WIN_SPLASH_RESULT_AT = 0.7;
  const WIN_SPLASH_TASKS_CONTENT_MS = 1000;
  const WIN_SPLASH_TASKS_PROGRESS_AT = 0.9;
  const WIN_SPLASH_TASKS_PROGRESS_DELAY_MS = 500;
  const WIN_SPLASH_TASKS_PROGRESS_MS = 1000;
  const WIN_SPLASH_TASKS_SWEEP_MS = 500;
  const WIN_SPLASH_TASKS_SHIMMER_DELAY_MS = 1000;
  const DAY_CHEST_MARKS = [5, 10, 20, 30];
  const DAY_CHEST_REWARD_ENERGY = 3;
  const DAY_CHEST_REWARD_COINS = 100;
  const DAY_CHEST_IDLE_SHAKE_MS = 2000;
  const DAY_CHEST_FIRST_SHAKE_MS = 600;
  const DAY_CHEST_SHAKE_MS = 500;
  const DAY_CHEST_VALUE_OUT_MS = 600;
  const DAY_CHEST_VALUE_OUT_STIFFNESS = 324;
  const DAY_CHEST_VALUE_OUT_DAMPING = 20;
  const DAY_CHEST_VALUE_OUT_MASS = 1;
  const DAY_CHEST_CTA_OUT_MS = 400;
  const DAY_CHEST_FLY_EXIT_AT = 0.5;
  const DAY_CHEST_REWARD_EXIT_MS = 800;
  const DAY_CHEST_GLOW_MS = 2500;
  const DAY_CHEST_OPEN_MS = 1250;
  const DAY_CHEST_REWARDS_MS = 1250;
  const DAY_CHEST_REWARDS_DELAY_MS = 300;
  const DAY_CHEST_CLAIM_FADE_DELAY_MS = 300;
  const DAY_PROGRESS_COUNT_MS = 800;
  const WIN_SPLASH_TASKS_SHIMMER_EVERY_MS = 4000;
  const LOSE_SPLASH_FLIP_DELAY_MS = 100;
  const PROGRESS_PHASE1_MS = 280;
  const PROGRESS_PHASE2_MS = 420;
  const PROGRESS_PHASE3_MS = 380;
  const PROGRESS_WORD_DOTS_AT = 0.05;
  const PROGRESS_WORD_DOTS_FOR = 0.25;
  const PROGRESS_WORD_DONE_AT = 0.95;

  const KB_ROWS = ["ЙЦУКЕНГШЩЗХЪ", "ФЫВАПРОЛДЖЭ", "ЯЧСМИТЬБЮ"];

  const ANSWER = "ВКЛАД";

  const gridEl = document.getElementById("grid");
  const kbEl = document.getElementById("keyboard");
  const tooltipEl = document.getElementById("tooltip");
  const winPanelEl = document.getElementById("win-panel");
  const frameEl = document.getElementById("game-frame");
  const confettiEl = document.getElementById("confetti");
  const winSplashEl = document.getElementById("win-splash");
  const winSplashConfettiEl = document.getElementById("win-splash-confetti");
  const winSplashBodyWinEl = document.getElementById("win-splash-body-win");
  const winSplashBodyLoseEl = document.getElementById("win-splash-body-lose");
  const winSplashBodyDayLoseEl = document.getElementById(
    "win-splash-body-day-lose"
  );
  const winSplashDayLoseCoinValueEl = document.getElementById(
    "win-splash-day-lose-coin-value"
  );
  const winSplashDayLoseRetryEl = document.getElementById(
    "win-splash-day-lose-retry"
  );
  const winSplashDayLoseSkipEl = document.getElementById(
    "win-splash-day-lose-skip"
  );
  const winSplashBodyPassLoseEl = document.getElementById(
    "win-splash-body-pass-lose"
  );
  const winSplashPassLoseEnergyValueEl = document.getElementById(
    "win-splash-pass-lose-energy-value"
  );
  const winSplashPassLoseRetryEl = document.getElementById(
    "win-splash-pass-lose-retry"
  );
  const winSplashPassLoseSkipEl = document.getElementById(
    "win-splash-pass-lose-skip"
  );
  const winSplashBodyThematicEl = document.getElementById(
    "win-splash-body-thematic"
  );
  const winSplashBodyNotifyEl = document.getElementById(
    "win-splash-body-notify"
  );
  const winSplashBodyTasksEl = document.getElementById(
    "win-splash-body-tasks"
  );
  const winSplashBodyDayChestEl = document.getElementById(
    "win-splash-body-day-chest"
  );
  const winSplashBodyDayClaimEl = document.getElementById(
    "win-splash-body-day-claim"
  );
  const dayChestSplashProgressEl = document.getElementById(
    "day-chest-splash-progress"
  );
  const dayChestSplashChestEl = document.getElementById("day-chest-splash-chest");
  const dayChestSplashStarEl = document.getElementById("day-chest-splash-star");
  const dayChestSplashOpenEl = document.getElementById("day-chest-splash-open");
  const dayClaimSplashEnergyEl = document.getElementById(
    "day-claim-splash-energy"
  );
  const dayClaimSplashCoinsEl = document.getElementById("day-claim-splash-coins");
  const winSplashDayClaimCtaEl = document.getElementById(
    "win-splash-day-claim-cta"
  );
  const winSplashDayClaimEnergyValueEl = document.getElementById(
    "win-splash-day-claim-energy-value"
  );
  const winSplashDayClaimCoinValueEl = document.getElementById(
    "win-splash-day-claim-coin-value"
  );
  const winSplashDayClaimEnergyBadgeEl = document.getElementById(
    "win-splash-day-claim-energy-badge"
  );
  const winSplashDayClaimCoinBadgeEl = document.getElementById(
    "win-splash-day-claim-coin-badge"
  );
  const winSplashImageAreaEl = document.getElementById("win-splash-image-area");
  const winSplashImageEl = document.getElementById("win-splash-image");
  const winSplashAnswerRowEl = document.getElementById("win-splash-answer-row");
  const winSplashTitleEl = document.getElementById("win-splash-title");
  const winSplashSubtitleEl = document.getElementById("win-splash-subtitle");
  const winSplashShareEl = document.getElementById("win-splash-share");
  const winSplashSkipEl = document.getElementById("win-splash-skip");
  const winSplashThematicCtaEl = document.getElementById(
    "win-splash-thematic-cta"
  );
  const winSplashThematicSkipEl = document.getElementById(
    "win-splash-thematic-skip"
  );
  const winSplashNotifyCtaEl = document.getElementById("win-splash-notify-cta");
  const winSplashNotifySwitchEl = document.getElementById("win-splash-notify-switch");
  const winSplashNotifySubtitleEl = document.getElementById(
    "win-splash-notify-subtitle"
  );
  const winSplashNotifyImageEl = document.querySelector(
    ".win-splash__notify-image"
  );
  const winSplashTasksCtaEl = document.getElementById("win-splash-tasks-cta");
  const winSplashTasksListEl = document.getElementById("win-splash-tasks-list");
  const winSplashTasksClaimIconEl = document.getElementById(
    "win-splash-tasks-claim-icon"
  );
  const winSplashTasksEnergyValueEl = document.getElementById(
    "win-splash-tasks-energy-value"
  );
  const winSplashTasksCoinValueEl = document.getElementById(
    "win-splash-tasks-coin-value"
  );
  const winSplashTasksCoinBadgeEl = document.getElementById(
    "win-splash-tasks-coin-badge"
  );
  const winProgressStageEl = document.getElementById("win-progress-stage");
  const winProgressPrizeOverlayEl = document.getElementById("win-progress-prize-overlay");
  let winProgressPanelEl = document.getElementById("win-progress-panel");
  let fifthWordPanelIndex = 0;
  let fifthWordPrizeLabelRevealed = false;
  const mainEl = document.querySelector(".main");
  const gameScreenEl = document.getElementById("game-screen");
  const raffleScreenEl = document.getElementById("raffle-screen");
  const rafflePageEl = document.querySelector(".raffle-page");
  const prizesScreenEl = document.getElementById("prizes-screen");
  const prizesPageEl = document.querySelector("#prizes-screen .prizes-page");
  const drawsScreenEl = document.getElementById("draws-screen");
  const drawsPageEl = document.querySelector("#draws-screen .prizes-page");
  const profileScreenEl = document.getElementById("profile-screen");
  const winMessageEl = document.getElementById("win-message");
  const winWordEl = document.getElementById("win-word");
  const resultSheetEl = document.getElementById("result-sheet");
  const resultSheetBackdropEl = document.getElementById("result-sheet-backdrop");
  const resultSheetPanelEl = document.getElementById("result-sheet-panel");
  const resultSheetBarEl = document.getElementById("result-sheet-bar");
  const resultSheetCloseEl = document.getElementById("result-sheet-close");
  const resultSheetTitleEl = document.getElementById("result-sheet-title");
  const resultSheetSubtitleEl = document.getElementById("result-sheet-subtitle");
  const resultSheetGridAreaEl = document.getElementById("result-sheet-grid-area");
  const resultSheetGridEl = document.getElementById("result-sheet-grid");
  const resultSheetActionEl = document.getElementById("result-sheet-action");
  const taskSheetEl = document.getElementById("task-sheet");
  const taskSheetBackdropEl = document.getElementById("task-sheet-backdrop");
  const taskSheetPanelEl = document.getElementById("task-sheet-panel");
  const taskSheetBarEl = document.getElementById("task-sheet-bar");
  const taskSheetCloseEl = document.getElementById("task-sheet-close");
  const taskSheetBadgeEl = document.getElementById("task-sheet-badge");
  const taskSheetBadgeIconEl = document.getElementById("task-sheet-badge-icon");
  const taskSheetBadgeDateEl = document.getElementById("task-sheet-badge-date");
  const taskSheetTitleEl = document.getElementById("task-sheet-title");
  const taskSheetSubtitleEl = document.getElementById("task-sheet-subtitle");
  const taskSheetRewardIconEl = document.getElementById("task-sheet-reward-icon");
  const taskSheetRewardLabelEl = document.getElementById("task-sheet-reward-label");
  const taskSheetRewardTicketEl = document.getElementById("task-sheet-reward-ticket");
  const taskSheetRewardOnboardingPrizeEl = document.getElementById(
    "task-sheet-reward-onboarding-prize"
  );
  const taskSheetRewardNoteEl = document.getElementById("task-sheet-reward-note");
  const taskSheetActionEl = document.getElementById("task-sheet-action");
  const taskSheetRewardMainEl = document.getElementById("task-sheet-reward-main");
  const onboardingRulesSheetEl = document.getElementById("onboarding-rules-sheet");
  const onboardingRulesBackdropEl = document.getElementById(
    "onboarding-rules-backdrop"
  );
  const onboardingRulesPanelEl = document.getElementById("onboarding-rules-panel");
  const onboardingRulesBarEl = document.getElementById("onboarding-rules-bar");
  const onboardingRulesCloseEl = document.getElementById("onboarding-rules-close");
  const onboardingRulesBodyEl = document.getElementById("onboarding-rules-body");
  const onboardingTaskTooltipEl = document.getElementById("onboarding-task-tooltip");
  const onboardingPrizesTooltipEl = document.getElementById(
    "onboarding-prizes-tooltip"
  );
  const partnerRaffleTooltipEl = document.getElementById("partner-raffle-tooltip");
  const taskExecuteStubEl = document.getElementById("task-execute-stub");
  const scenarioSelectEl = document.getElementById("scenario-select");
  const thematicWordSwitchEl = document.getElementById("thematic-word-switch");
  const notifySplashSwitchEl = document.getElementById("notify-splash-switch");
  const tasksProgressSplashSwitchEl = document.getElementById(
    "tasks-progress-splash-switch"
  );
  const raffleSectionSwitchEl = document.getElementById("raffle-section-switch");
  const raffleCardsPaginationLabelEl = document.getElementById("raffle-cards-pagination-label");
  const coinBadgeEl = document.getElementById("coin-badge");
  const coinBadgeValueEl = coinBadgeEl?.querySelector(".energy-badge__value");
  const energyBadgeEl = document.querySelector(
    ".app > .header .nav-row__badges .energy-badge:not(.coin-badge)"
  );
  const energyBadgeValueEl = energyBadgeEl?.querySelector(".energy-badge__value");
  const raffleResetProgressBtnEl = document.getElementById("raffle-reset-progress-btn");
  const raffleAddCoinsBtnEl = document.getElementById("raffle-add-coins-btn");
  const raffleRemoveCoinsBtnEl = document.getElementById("raffle-remove-coins-btn");
  const startOnboardingBtnEl = document.getElementById("start-onboarding-btn");
  const onboardingEl = document.getElementById("onboarding");
  const onboardingCloseBtnEl = document.getElementById("onboarding-close-btn");
  const onboardingInfoBtnEl = document.getElementById("onboarding-info-btn");
  const onboardingGridAreaEl = document.getElementById("onboarding-grid-area");
  const onboardingGridEl = document.getElementById("onboarding-grid");
  const onboardingKbEl = document.getElementById("onboarding-keyboard");
  const onboardingDialogTextEl = document.getElementById("onboarding-dialog-text");
  const onboardingTooltipEl = document.getElementById("onboarding-tooltip");
  const onboardingTooltipTextEl = document.getElementById("onboarding-tooltip-text");
  const onboardingTooltipTailEl = onboardingTooltipEl?.querySelector(
    ".onboarding-tooltip__tail"
  );
  const onboardingTooltipBodyEl = onboardingTooltipEl?.querySelector(
    ".onboarding-tooltip__body"
  );
  const prizeProgressTooltipEl = document.getElementById(
    "prize-progress-tooltip"
  );
  const prizeProgressTooltipTextEl = document.getElementById(
    "prize-progress-tooltip-text"
  );
  const prizeProgressTooltipTailEl = prizeProgressTooltipEl?.querySelector(
    ".prize-progress-tooltip__tail"
  );
  const prizeProgressTooltipBodyEl = prizeProgressTooltipEl?.querySelector(
    ".prize-progress-tooltip__body"
  );
  const onboardingIntroEl = document.getElementById("onboarding-intro");
  const onboardingIntroBackEl = document.getElementById("onboarding-intro-back");
  const onboardingIntroActionEl = document.getElementById(
    "onboarding-intro-action"
  );
  const onboardingIntroActionLabels = onboardingIntroActionEl
    ? Array.from(
        onboardingIntroActionEl.querySelectorAll(".onboarding-intro__action-label")
      )
    : [];
  const raffleTabEl = document.querySelector('.tab[data-tab="raffle"]');
  const prizesTabEl = document.querySelector('.tab[data-tab="prizes"]');
  const drawsTabEl = document.querySelector('.tab[data-tab="draws"]');

  let onboardingActive = false;
  let onboardingClosing = false;
  let onboardingAnimating = false;
  let onboardingDone = false;
  let mainGameChromeSnapshot = null;
  let onboardingStep = "debut";
  let onboardingWrongCount = 0;
  let onboardingAbsentTipShown = false;
  let onboardingSubmitted = [];
  let onboardingCurRow = 0;
  let onboardingCurCol = 0;
  let onboardingBoard = Array.from({ length: ROWS }, () => Array(COLS).fill(""));
  let onboardingTooltipTimer = null;
  let onboardingTooltipResolve = null;
  let onboardingTooltipArmed = false;
  let onboardingSpotlightTimer = null;
  let onboardingSpotlightResolve = null;
  let onboardingSpotlightArmed = false;
  let onboardingSpotlightActive = false;
  let onboardingSpotlightBaseText = null;
  let onboardingSpotlightBaseHtml = false;
  let onboardingIntroStep = 0;
  let onboardingIntroOpen = false;
  let onboardingIntroAnimating = false;

  let activeScenario = scenarioSelectEl?.value ?? "2-4-word";
  let activeThematicWord = Boolean(thematicWordSwitchEl?.checked);
  let activeNotifySplash = Boolean(notifySplashSwitchEl?.checked);
  let activeTasksProgressSplash = Boolean(
    tasksProgressSplashSwitchEl?.checked
  );
  let profileSettingsDirty = false;
  let isWordNotGuessedActive = false;

  const WIN_MESSAGES_ATTEMPT_1 = [
    "Этого не может быть.<br />Вы точно не робот?",
    "Магия? Интуиция?<br />Или вы просто гений?",
    "Ну вы даете... В следующий раз<br />загадаем слово посложнее!",
    "Вот как выглядит умнейший человек.<br />Приятно видеть вас в игре!",
  ];

  const WIN_MESSAGES_ATTEMPT_2_3 = [
    "Точно в цель!<br />Ловко вы это",
    "Отгадали на раз-два.<br />Вот это да!",
    "Легендарно!<br />Может, сделаем победную серию?",
    "Вот как выглядит умнейший человек.<br />Приятно видеть вас в игре!",
  ];

  const WIN_MESSAGES_ATTEMPT_4_6 = [
    "Угаданное слово уже в кармане!<br />А мы и не сомневались",
    "У вас отлично получается —<br />продолжайте",
    "Не сдавались — и угадали!<br />Так играют мастера",
    "Что-что, а гениальность<br />у вас не отнять",
  ];

  const WIN_MESSAGES_FIFTH_WORD = [
    "Нет слов, одни эмоции<br />от вашей легендарной игры",
    "У самурая нет цели, а у вас есть.<br />Так держать",
    "В шоке от вашей эрудиции,<br />так держать!",
  ];

  const WIN_MESSAGES_NOT_GUESSED = [
    "Не сошлось — но вы были близко.<br />В следующий раз точно получится",
    "Это была тренировка.<br />Попробуем снова?",
    "Не сомневаемся, что следующее<br />слово — точно ваше",
    "Слово осталось загадкой. Не беда —<br />в следующий раз точно получится",
  ];

  const WIN_PROGRESS_WORDS = ["АРТЕМ", null, null, null];

  const FIFTH_WORD_PROGRESS_WORDS = ["АРТЕМ", "ПАЛКА", "БАРОН", "ПЕТЛЯ"];
  const FIFTH_WORD_BADGES = [36, 37, 38, 39];
  const FIFTH_WORD_NEXT_BADGES = [41, 42, 43, 44];
  const PRIZE_COLUMN_WORD = "ВКЛАД";
  const PRIZE_TO_TAB_MS = 1200;
  const PROGRESS_SWAP_MS = 1200;
  const FIFTH_WORD_PRIZE_LINE_MS = 420;
  const PRIZE_FLY_DELAY_MS = 1000;
  const PRIZE_POP_SCALE = 1.2;
  const PRIZE_LAYER_BOTTOM_SRC = "assets/prize-bottom.png?v=1";
  const PRIZE_LAYER_TOP_SRC = "assets/prize-top.png?v=1";
  const PRIZE_EARNED_STICKER_SRC = "assets/prize-earned-sticker.png?v=1";
  const PRIZE_REVEAL_MS = 700;

  const CONFETTI_COUNT = 200;
  const CONFETTI_COLORS = ["#ffdd2d", "#19b1ff", "#7d3bc0", "#ffb400"];
  const CONFETTI_SPEED_MIN = 4.5;
  const CONFETTI_SPEED_RANGE = 5;
  const CONFETTI_GRAVITY_MIN = 0.11;
  const CONFETTI_GRAVITY_RANGE = 0.07;
  const CONFETTI_DECAY_MIN = 0.005;
  const CONFETTI_DECAY_RANGE = 0.004;
  const PRIZE_WIGGLE_INTERVAL_MS = 7000;
  const PRIZE_TOOLTIP_GAP_PX = 4;
  const PRIZE_TOOLTIP_BODY_TAIL_RIGHT_PX = 9;
  const PRIZE_TOOLTIP_TAIL_WIDTH_PX = 24;
  const PRIZE_TOOLTIP_TAIL_HEIGHT_PX = 8;
  const PRIZE_PARTICLE_COLORS = ["#ffdd2d", "#ffb400", "#ffcd33", "#ffe566"];

  const RESULT_SHEET_OPEN_MS = 500;
  const RESULT_SHEET_CLOSE_MS = 300;
  const RAFFLE_CARD_COUNT = 3;
  const RAFFLE_CARD_WIDTH = 270;
  const RAFFLE_CARD_HEIGHT = 388;
  const RAFFLE_CARD_GAP = 20;
  const RAFFLE_SLIDE_STEP = RAFFLE_CARD_WIDTH + RAFFLE_CARD_GAP;
  const RAFFLE_CARD_SRC = "assets/raffle-event-card-inactive.svg?v=2";
  const RAFFLE_SHARE_BG_SRC = "assets/raffle-share-bg.svg?v=2";
  const RAFFLE_GARANT_BG_SRC = "assets/raffle-garant-bg.svg?v=2";
  const RAFFLE_PARTNER_BG_SRC = "assets/raffle-partner-bg.svg?v=2";
  const RAFFLE_TOKEN_SRC = "assets/Монетка активная.png";
  const RAFFLE_TOKEN_INACTIVE_SRC = "assets/Монетка неактивная.png";
  const INITIAL_COIN_BALANCE = 17500;
  const RAFFLE_BTN_TRANSITION_MS = 400;
  const TASK_REWARD_READY_TEXT = "Заберите до 25 ноября";
  const TASK_CLAIM_BUTTON_TEXT = "Забрать награду";
  const ONBOARDING_TASK_SHEET_CLAIM_TEXT = "Забрать";
  const ONBOARDING_TASK_GIFT_SRC = "assets/Gift_Alt.png";
  const NOTIFY_SPLASH_SUBTITLE_OFF =
    "Включите уведомления, чтобы не&nbsp;пропускать новые слова и события";
  const NOTIFY_SPLASH_SUBTITLE_ON =
    "Раньше всех узнаете<br />о&nbsp;новых словах и событиях";
  const NOTIFY_SPLASH_SUBTITLE_SWAP_MS = 300;
  const NOTIFY_SPLASH_TILT_MS = 600;
  const ENERGY_FLY_SRC = "assets/Энергия.png";
  const TASK_SWAP_MS = 800;
  const TASK_BADGE_MS = 400;
  const TASK_CLAIM_MS = 300;
  const TASK_CLAIM_REORDER_MS = 300;
  const TASK_COIN_BURST_MS = 350;
  const TASK_COIN_BURST_DISTANCE = 36;
  const TASK_COIN_COUNT_MIN = 5;
  const TASK_COIN_COUNT_MAX = 7;
  const TASK_REWARD_COIN_AMOUNT = 250;
  const COIN_FLY_SRC = "assets/badge-coin.png?v=2";
  const COIN_FLY_SIZE = 24;
  const COIN_COUNTER_START_PROGRESS = 0.8;
  const TASK_STUB_FADE_MS = 300;
  const TASK_STUB_HOLD_MS = 1200;
  const TASK_STUB_ACTION_DELAY_MS = 300;
  const RAFFLE_CHECK_SRC = "assets/check-circle-positive.svg";
  const RAFFLE_TURNOVER_SRC = "assets/raffle-turnover.svg";
  const RAFFLE_TURNOVER_ENTRY_SRC = "assets/raffle-turnover-entry.svg";
  const RAFFLE_INTRO_SEEN_KEY = "raffle-intro-seen";
  const RAFFLE_INTRO_ENTRY_DELAY_MS = 400;
  const RAFFLE_INTRO_STAGE1_MS = 900;
  const RAFFLE_INTRO_PAUSE_MS = 400;
  const RAFFLE_INTRO_STAGE2_MS = 1200;
  const RAFFLE_PARTICIPATE_SCALE = 1.05;
  const RAFFLE_PARTICIPATE_SCALE_DELAY_MS = 200;
  const RAFFLE_PARTICIPATE_SCALE_MS = 600;
  const RAFFLE_PARTICIPATE_FLIP_SLOW_MS = 500;
  const RAFFLE_PARTICIPATE_FLIP_FAST_MS = 1200;
  const RAFFLE_PARTICIPATE_PAUSE_MS = 400;
  const RAFFLE_PARTICIPATE_RETURN_MS = 300;
  const RAFFLE_PARTICIPATE_SPARKS_AT_MS = Math.round(
    RAFFLE_PARTICIPATE_RETURN_MS * 0.5
  );
  const RAFFLE_CARDS = [
    {
      badge: "Делим деньги",
      title: "5 000 000₽",
      subtitle: "Для участия купите долю",
      buttonCost: 200,
      buttonLabel: "Доля за 2 000",
      buyUnit: 2000,
      buySuffix: "",
      legal: "До 28 ноября",
      sheetKind: "share",
      sheetTitle: "Делим 5 000 000 ₽",
      sheetHint: "Для участия купите долю",
      sheetDescHtml:
        "Разделим 5 000 000 между участниками.<br />Больше долей – больше выигрыш",
      sheetImage: "assets/raffle-share-sheet.webp?v=2",
      sheetIcon: "assets/raffle-share-quarter.svg?v=2",
      visualSrc: "assets/raffle-visual-share.webp",
      activeBaseSrc: "assets/raffle-event-card-1-active.svg?v=2",
      participatedSubtitle: "Делят 155 456 игроков",
      backTitle: "Делим деньги",
      backSubtitle:
        "Разделим 5 000 000 рублей между всеми игроками, принявшими участие в розыгрыше этого приза",
    },
    {
      badge: "Гарантированный приз",
      title: "5 000 ₽",
      subtitle: "Для участия купите приз",
      buttonCost: 50,
      buttonLabel: "Приз за 2 000",
      buyUnit: 2000,
      buySuffix: "",
      legal: "До 30 ноября",
      sheetKind: "garant",
      sheetTitleHtml: "Гарантированный<br />приз 5 000 ₽",
      sheetHint: "Осталось призов: 2 754",
      sheetBoughtHint: "У вас 1 приз",
      sheetDescHtml:
        "Подарок для первых 3 000 участников.<br />Купить приз можно только 1 раз",
      sheetBoughtDescHtml:
        "Купить приз можно только 1 раз. Выдадим его в течении N дней после подведения итогов",
      sheetBoughtDate: "Итоги 1 декабря",
      sheetImage: "assets/raffle-garant-sheet.webp?v=1",
      sheetIcon: "assets/raffle-garant-gift.svg?v=2",
      visualSrc: "assets/raffle-visual-garant.webp",
      activeBaseSrc: "assets/raffle-event-card-2-active.svg?v=2",
      participatedSubtitle: "Участвуют 564 238 игроков",
      backTitle: "Розыгрыш",
      backSubtitle:
        "Разыграем 1 000 призов с кэшбэком 50% в шопинге между всеми игроками, принявшими участие в этом розыгрыше",
    },
    {
      badge: "Розыгрыш 1 приза",
      title: "Аааавтомобиль<br>от Fresh Auto",
      subtitle: "Для участия получите билет",
      buttonCost: 500,
      buttonLabel: "Билет за задание",
      buttonCoin: false,
      buyUnit: null,
      buySuffix: "",
      buyLabel: "задание",
      legal: "До 7 декабря",
      sheetKind: "partner",
      sheetTitleHtml: "Розыгрыш автомобиля<br />от Fresh Auto",
      sheetHint: "Для участия получите билет",
      sheetJoinedHint: "У вас 1 билет",
      sheetDescHtml:
        "Чтобы получить билеты на розыгрыш,<br />выполняйте задания от Fresh Auto",
      sheetActionLabel: "К заданиям",
      sheetImage: "assets/raffle-partner-sheet.webp?v=1",
      sheetIcon: "assets/raffle-partner-coupon.svg?v=2",
      visualSrc: "assets/raffle-visual-car.webp",
      activeBaseSrc: "assets/raffle-event-card-3-active.svg?v=2",
      participatedSubtitle: "Участвуют 37 174 игрока",
      backTitle: "Розыгрыш",
      backSubtitle:
        "Разыграем Jeepv X-Cross 7 от Fresh Auto в полной комплектации между всеми игроками, принявшими участие в этом розыгрыше",
    },
  ];
  const RAFFLE_SLIDE_INDICES = [0, 1, 2];
  const RAFFLE_CENTER_ROTATIONS = [1, -2, 0];

  let raffleCarouselRefs = null;
  let raffleParticipateSession = null;
  let isTask2RewardReady = false;
  let isTask2RewardClaimed = false;
  let isTask2ClaimAnimating = false;
  let isOnboardingTrainingTaskClaimed = false;
  let isOnboardingTrainingTaskClaiming = false;
  let removedOnboardingTaskListItem = null;
  let onboardingPrizesHintTimer = null;
  let onboardingPrizesHintHiding = false;
  let partnerRaffleTooltipTimer = null;
  let partnerRaffleTooltipHiding = false;
  let rafflePartnerRevealPending = false;
  let partnerRevealToken = 0;
  let partnerRevealFlipStarted = false;
  let onboardingPrizesFirstVisitDone = false;
  let onboardingTask1TitleOriginalHtml = null;
  let setPrizesSegmentActive = null;
  let taskExecuteStubRunning = false;
  let removedTask2ListItem = null;
  let coinBalance = INITIAL_COIN_BALANCE;
  let activeTaskSheetCard = null;
  let raffleIntroRunning = false;
  let raffleIntroLayerEl = null;
  const raffleParticipatedIndices = new Set();

  let confettiRafId = null;
  let splashConfettiRafId = null;
  let prizeAnimTimer = null;
  let prizeAnimStartTimer = null;
  let prizeProgressTooltipTimer = null;
  let prizeProgressTooltipArmed = false;
  let prizeProgressTooltipToken = 0;
  let progressAnimTimers = [];
  let savedGameCellWidth = null;
  let savedGameCellHeight = null;

  let curRow = 0;
  let curCol = 0;
  let gameOver = false;
  let lastResultAttempts = null;
  let isAnimating = false;
  let board = Array.from({ length: ROWS }, () => Array(COLS).fill(""));
  const submittedWords = [];

  const ACTION_ICONS = {
    enter: "assets/key-enter.svg",
    backspace: "assets/key-backspace.svg",
  };

  const HAPTIC_KEY_MS = 12;
  const HAPTIC_TICK_MS = 8;
  const HAPTIC_SELECTION_MS = 10;

  function triggerHaptic(durationMs) {
    if (typeof navigator === "undefined" || typeof navigator.vibrate !== "function") {
      return;
    }
    try {
      navigator.vibrate(durationMs);
    } catch (_) {
      /* Vibration API may throw if blocked */
    }
  }

  function buildGrid() {
    if (!gridEl) return;

    for (let r = 0; r < ROWS; r++) {
      const rowEl = document.createElement("div");
      rowEl.className = "grid-row";
      rowEl.dataset.row = String(r);

      for (let c = 0; c < COLS; c++) {
        const cell = document.createElement("div");
        cell.className = "cell";
        cell.dataset.row = String(r);
        cell.dataset.col = String(c);
        cell.innerHTML =
          '<div class="cell-inner"><div class="cell-front"></div><div class="cell-back"></div></div>';
        rowEl.appendChild(cell);
      }

      gridEl.appendChild(rowEl);
    }
  }

  function buildKeyboard() {
    if (!kbEl) return;

    KB_ROWS.forEach((row, index) => {
      const rowEl = document.createElement("div");
      rowEl.className = "kb-row" + (index === 1 ? " kb-row--middle" : "");

      if (index === 2) {
        rowEl.appendChild(createActionKey("enter", "✓"));
      }

      for (const ch of row) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "key";
        btn.textContent = ch;
        btn.dataset.key = ch;
        btn.addEventListener("click", () => onKey(ch));
        rowEl.appendChild(btn);
      }

      if (index === 2) {
        rowEl.appendChild(createActionKey("backspace", "⌫"));
      }

      kbEl.appendChild(rowEl);
    });
  }

  function createActionKey(type, dataKey) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `key key--action key--${type} is-disabled`;
    btn.dataset.key = dataKey;
    btn.innerHTML = `<img src="${ACTION_ICONS[type]}" alt="" width="24" height="24" />`;
    btn.addEventListener("click", () => onKey(dataKey));
    return btn;
  }

  function getRowEl(row) {
    return gridEl?.querySelector(`.grid-row[data-row="${row}"]`) ?? null;
  }

  function getCell(row, col) {
    return getRowEl(row)?.children[col] ?? null;
  }

  function updateMainScrollFade() {
    if (!mainEl) return;
    mainEl.classList.toggle(
      "is-scrolled",
      mainEl.classList.contains("main--scrollable") && mainEl.scrollTop > 0
    );
  }

  function updateRaffleScrollFade() {
    if (!rafflePageEl) return;
    rafflePageEl.classList.toggle("is-scrolled", rafflePageEl.scrollTop > 0);
  }

  function syncRafflePageOverflow() {
    if (!rafflePageEl) return;
    if (rafflePageEl.classList.contains("raffle-page--scroll-locked")) return;
    if (document.getElementById("raffle-screen")?.hidden) return;

    rafflePageEl.classList.remove("raffle-page--fit");
    const paddingBottom =
      Number.parseFloat(window.getComputedStyle(rafflePageEl).paddingBottom) || 0;
    const paddingSlack = Math.max(0, paddingBottom - 24);
    const overflows =
      rafflePageEl.scrollHeight - paddingSlack > rafflePageEl.clientHeight + 0.5;

    if (!overflows) {
      rafflePageEl.scrollTop = 0;
      rafflePageEl.classList.add("raffle-page--fit");
      rafflePageEl.classList.remove("is-scrolled");
      return;
    }

    updateRaffleScrollFade();
  }

  function updatePrizesScrollFade() {
    if (!prizesPageEl) return;
    prizesPageEl.classList.toggle("is-scrolled", prizesPageEl.scrollTop > 0);
  }

  function updateDrawsScrollFade() {
    if (!drawsPageEl) return;
    drawsPageEl.classList.toggle("is-scrolled", drawsPageEl.scrollTop > 0);
  }

  function setMainScrollable(enabled) {
    if (!mainEl) return;
    mainEl.classList.toggle("main--scrollable", enabled);
    if (!enabled) {
      if (mainEl.scrollTop > 0) {
        mainEl.scrollTop = 0;
      }
      mainEl.classList.remove("is-scrolled");
      return;
    }
    updateMainScrollFade();
  }

  function isThematicWordEnabled() {
    return activeThematicWord;
  }

  function isNotifySplashEnabled() {
    return activeNotifySplash;
  }

  function isTasksProgressSplashEnabled() {
    return activeTasksProgressSplash;
  }

  function isWordNotGuessedScenario() {
    return isWordNotGuessedActive;
  }

  function isFifthWordScenario() {
    return activeScenario === "5-word";
  }

  function isPrizeWiggleAllowed() {
    return !isFifthWordScenario() || fifthWordPanelIndex >= 1;
  }

  function isResultPageVisible() {
    return Boolean(
      gameScreenEl &&
        !gameScreenEl.hidden &&
        winPanelEl &&
        !winPanelEl.hidden
    );
  }

  function markProfileSettingsDirty() {
    profileSettingsDirty = true;
  }

  function setCoinBadgeVisible(visible) {
    const badge = coinBadgeEl ?? document.getElementById("coin-badge");
    if (!badge) return;
    badge.hidden = !visible;
  }

  function setRaffleTabVisible(visible) {
    setCoinBadgeVisible(visible);

    if (!raffleTabEl) return;

    raffleTabEl.hidden = !visible;

    if (!visible && raffleTabEl.classList.contains("tab--active")) {
      activateTab("game");
      showAppScreen("game");
      updateLayout();
    }
  }

  function applyRaffleSectionVisibility() {
    setCoinBadgeVisible(true);
    if (raffleTabEl) raffleTabEl.hidden = false;

    const active = isRaffleSectionEnabled();
    const availableEl = document.querySelector(".prizes-available");
    const cardsEl = availableEl?.querySelector(".raffle-cards-block");
    const stubEl =
      document.getElementById("prizes-stage-stub") ??
      availableEl?.querySelector(".prizes-stage-stub");

    if (cardsEl) cardsEl.hidden = !active;
    if (stubEl) stubEl.hidden = active;
    const drawsEl = document.getElementById("raffle-draws");
    if (drawsEl) drawsEl.hidden = !active;
    availableEl?.classList.toggle("is-stage-inactive", !active);

    if (!active) {
      skipRaffleParticipateAnimation();
      cancelPartnerTicketEntryReveal();
      cancelRaffleIntro(false);
      cancelRaffleIntroPresentation();
      return;
    }

    if (drawsScreenEl && !drawsScreenEl.hidden) {
      prepareRaffleIntroPresentation();
      void maybePlayRaffleIntro();
    }
  }

  function isRaffleSectionEnabled() {
    return Boolean(raffleSectionSwitchEl?.checked);
  }

  const TAB_SCREENS = {
    game: () => gameScreenEl,
    raffle: () => raffleScreenEl,
    draws: () => drawsScreenEl,
    prizes: () => prizesScreenEl,
    profile: () => profileScreenEl,
  };

  function resetDrawsEntryPosition() {
    if (drawsPageEl) drawsPageEl.scrollTop = 0;
    updateDrawsScrollFade();
    raffleCarouselRefs?.scrollToSlide?.(0);
    raffleCarouselRefs?.updateCardTransforms?.();
  }

  function setDrawsPageRevealLocked(locked) {
    drawsPageEl?.classList.toggle("is-partner-reveal", locked);
  }

  function cancelPartnerTicketEntryReveal() {
    partnerRevealToken += 1;
    setDrawsPageRevealLocked(false);
    if (!partnerRevealFlipStarted && !raffleIntroRunning) {
      setRaffleScrollLocked(false);
    }
  }

  function scrollRaffleCarouselToSlide(slideIndex) {
    const track = raffleCarouselRefs?.track;
    if (!track || !raffleCarouselRefs?.scrollToSlide) return Promise.resolve();
    const maxIndex = Math.max(0, (raffleCarouselRefs.slides?.length || 1) - 1);
    const clamped = Math.max(0, Math.min(maxIndex, slideIndex));
    const target = clamped * RAFFLE_SLIDE_STEP;
    if (Math.abs(track.scrollLeft - target) <= 1) {
      raffleCarouselRefs.scrollToSlide(clamped, "auto");
      raffleCarouselRefs.updateCardTransforms?.();
      return Promise.resolve();
    }

    const start = track.scrollLeft;
    const delta = target - start;
    const duration = Math.round(526 * 1.5);
    const previousSnap = track.style.scrollSnapType;
    track.style.scrollSnapType = "none";

    return new Promise((resolve) => {
      let startedAt = 0;
      const step = (now) => {
        if (!startedAt) startedAt = now;
        const t = Math.min(1, (now - startedAt) / duration);
        track.scrollLeft = start + delta * (1 - Math.pow(1 - t, 3));
        if (t < 1) {
          requestAnimationFrame(step);
          return;
        }
        track.scrollLeft = target;
        track.style.scrollSnapType = previousSnap;
        raffleCarouselRefs?.updateCardTransforms?.();
        resolve();
      };
      requestAnimationFrame(step);
    });
  }

  async function playPartnerTicketEntryReveal() {
    const token = ++partnerRevealToken;
    const alive = () =>
      token === partnerRevealToken && Boolean(drawsScreenEl && !drawsScreenEl.hidden);
    partnerRevealFlipStarted = false;
    setDrawsPageRevealLocked(true);
    setRaffleScrollLocked(true);
    let startedFlip = false;

    try {
      if (!hasSeenRaffleIntro()) {
        prepareRaffleIntroPresentation();
        await maybePlayRaffleIntro();
        if (!alive()) return;
        setRaffleScrollLocked(true);
        await waitRaffleDelay(RAFFLE_PARTICIPATE_SCALE_DELAY_MS);
      } else {
        await waitRaffleDelay(Math.round(RAFFLE_INTRO_ENTRY_DELAY_MS * 1.5));
      }
      if (!alive()) return;

      const partnerSlide = Math.max(0, RAFFLE_SLIDE_INDICES.indexOf(2));
      await scrollRaffleCarouselToSlide(partnerSlide);
      if (!alive()) return;

      await waitRaffleDelay(RAFFLE_PARTICIPATE_SCALE_DELAY_MS);
      if (!alive()) return;

      partnerRevealFlipStarted = true;
      startedFlip = true;
      rafflePartnerRevealPending = false;
      playRaffleBuyEdgeConfetti();
      await playRaffleCardPurchaseFlip(
        2,
        () => setRafflePartnerCardSubtitle(true),
        setRafflePartnerCardBackground
      );
    } finally {
      if (startedFlip) partnerRevealFlipStarted = false;
      if (token === partnerRevealToken) {
        setDrawsPageRevealLocked(false);
        setRaffleScrollLocked(false);
      }
    }
  }

  function showAppScreen(tabId) {
    const enteringDraws = tabId === "draws" && Boolean(drawsScreenEl?.hidden);
    const enteringRaffle = tabId === "raffle" && Boolean(raffleScreenEl?.hidden);
    const enteringPrizes = tabId === "prizes" && Boolean(prizesScreenEl?.hidden);

    if (tabId !== "game") {
      stopPrizeIdleAnimation();
      void hidePrizeProgressTooltip();
    }

    if (tabId !== "raffle") {
      closeTaskSheet({ animateClose: false });
    }

    if (tabId !== "draws") {
      skipRaffleParticipateAnimation();
      cancelPartnerTicketEntryReveal();
      cancelRaffleIntro(false);
      cancelRaffleIntroPresentation();
      closeRaffleBuySheet({ animateClose: false });
    }

    Object.entries(TAB_SCREENS).forEach(([id, getScreen]) => {
      const screen = getScreen();
      if (!screen) return;
      screen.hidden = id !== tabId;
    });

    if (tabId === "raffle") {
      if (enteringRaffle) scrollRafflePageToTop();
      syncOnboardingTrainingTask();
      requestAnimationFrame(syncRafflePageOverflow);
    }

    if (tabId === "draws") {
      if (enteringDraws) resetDrawsEntryPosition();
      setDrawsTabDot(false);
      hidePartnerRaffleTooltip({ animate: false });
      if (isRaffleSectionEnabled()) {
        if (enteringDraws && rafflePartnerRevealPending) {
          void playPartnerTicketEntryReveal();
        } else {
          prepareRaffleIntroPresentation();
          void maybePlayRaffleIntro();
        }
      }
      requestAnimationFrame(updateDrawsScrollFade);
    }

    if (tabId === "prizes") {
      if (enteringPrizes && prizesPageEl) {
        prizesPageEl.scrollTop = 0;
        updatePrizesScrollFade();
      }
      setPrizesTabDot(false);
      if (isOnboardingSession()) {
        const app = document.querySelector(".app");
        if (!onboardingPrizesFirstVisitDone) {
          onboardingPrizesFirstVisitDone = true;
          app?.classList.add("is-onboarding-owned-preview");
        } else {
          app?.classList.remove("is-onboarding-owned-preview");
        }
      }
      requestAnimationFrame(updatePrizesScrollFade);
    }

    if (tabId === "game") {
      syncActivePrizePosition();
      startPrizeIdleAnimation();
    }
  }

  function activateTab(tabId) {
    document.querySelectorAll(".tab-bar .tab[data-tab]").forEach((tab) => {
      tab.classList.toggle("tab--active", tab.dataset.tab === tabId);
    });
  }

  function commitProfileSettingsIfNeeded() {
    if (!profileSettingsDirty) return;

    const nextScenario = scenarioSelectEl?.value ?? "2-4-word";
    const nextThematic = Boolean(thematicWordSwitchEl?.checked);
    const nextNotifySplash = Boolean(notifySplashSwitchEl?.checked);
    const nextTasksProgressSplash = Boolean(
      tasksProgressSplashSwitchEl?.checked
    );
    const scenarioChanged = nextScenario !== activeScenario;
    const thematicChanged = nextThematic !== activeThematicWord;

    activeScenario = nextScenario;
    activeThematicWord = nextThematic;
    activeNotifySplash = nextNotifySplash;
    activeTasksProgressSplash = nextTasksProgressSplash;
    profileSettingsDirty = false;

    if (scenarioChanged) {
      resetWinProgress();
    }
    if (thematicChanged) {
      applyWinResultContent();
    }
  }

  function shouldAttachThematicSticker() {
    return (
      isThematicWordEnabled() &&
      !isFifthWordScenario() &&
      !isWordNotGuessedScenario()
    );
  }

  function getActiveWinProgress() {
    return document.getElementById("win-progress");
  }

  function refreshWinProgressRefs() {
    winProgressPanelEl = document.getElementById("win-progress-panel");
    return getActiveWinProgress();
  }

  function getPrizePanelId(panel) {
    if (!panel) return "";
    if (!panel.dataset.prizePanelId) {
      panel.dataset.prizePanelId =
        panel.id || `panel-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    }
    return panel.dataset.prizePanelId;
  }

  function getPanelPrizeUnit(panel) {
    const panelId = getPrizePanelId(panel);
    return winProgressPrizeOverlayEl?.querySelector(`[data-prize-panel="${panelId}"]`);
  }

  function getActivePrizeUnit() {
    return getPanelPrizeUnit(winProgressPanelEl);
  }

  function setPrizePopOverflowEnabled(enabled) {
    winProgressStageEl?.classList.toggle("win-progress-stage--prize-pop", enabled);
  }

  function getPrizeColumnLabelWord() {
    if (isFifthWordScenario()) {
      return fifthWordPanelIndex === 0 && fifthWordPrizeLabelRevealed
        ? PRIZE_COLUMN_WORD
        : null;
    }

    return getCompletedCount() >= 4 ? PRIZE_COLUMN_WORD : null;
  }

  function shouldSplitPrizeLayers() {
    return isFifthWordScenario();
  }

  function buildPrizeOverlayHtml(options = {}) {
    const { topOnly = false } = options;
    const bottomLayer =
      `<img class="win-progress__prize-layer win-progress__prize-layer--bottom" src="${PRIZE_LAYER_BOTTOM_SRC}" alt="" width="44" height="52" />`;
    const topLayer =
      `<img class="win-progress__prize-layer win-progress__prize-layer--top" src="${PRIZE_LAYER_TOP_SRC}" alt="" width="44" height="52" />`;

    return (
      '<div class="win-progress__prize-stack win-progress__prize--overlay" aria-hidden="true">' +
      (topOnly ? "" : bottomLayer) +
      topLayer +
      "</div>"
    );
  }

  function getActivePrizeBottomWrap() {
    return winProgressPanelEl?.querySelector(".win-progress__prize-panel-layer");
  }

  function removePrizePanelBottomLayer(panel) {
    panel?.querySelector(".win-progress__prize-panel-layer")?.remove();
  }

  function mountPrizePanelBottomLayer(panel, options = {}) {
    const { hidden = false } = options;
    const slot = panel?.querySelector(".win-progress__prize-slot");
    if (!slot) return null;

    let wrap = slot.querySelector(".win-progress__prize-panel-layer");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.className = "win-progress__prize-panel-layer";
      wrap.setAttribute("aria-hidden", "true");
      wrap.innerHTML = `<img class="win-progress__prize-layer win-progress__prize-layer--bottom" src="${PRIZE_LAYER_BOTTOM_SRC}" alt="" width="44" height="52" />`;
      slot.appendChild(wrap);
    }

    wrap.classList.remove("is-revealing", "is-popped", "is-wiggling");
    if (hidden) {
      wrap.classList.add("win-progress__prize-panel-layer--hidden");
      wrap.classList.remove("is-revealed");
    } else {
      wrap.classList.remove("win-progress__prize-panel-layer--hidden");
      wrap.classList.add("is-revealed");
    }

    return wrap;
  }

  function revealActivePrizeBottom() {
    const wrap = getActivePrizeBottomWrap();
    if (!wrap) return;

    syncActivePrizePosition();
    wrap.classList.add("win-progress__prize-panel-layer--hidden", "is-revealing");
    wrap.classList.remove("is-revealed");

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        wrap.classList.remove("win-progress__prize-panel-layer--hidden");
        wrap.classList.add("is-revealed");
      });
    });
  }

  function getActivePrizeEl() {
    return getActivePrizeUnit()?.querySelector(".win-progress__prize--overlay");
  }

  function getActivePrizeParticlesEl() {
    return getActivePrizeUnit()?.querySelector(".win-progress-prize-unit__particles");
  }

  function getPrizeAlignElement(panel) {
    if (!panel) return null;

    if (shouldSplitPrizeLayers()) {
      return (
        panel.querySelector(".win-progress__prize-panel-layer") ||
        panel.querySelector("[data-prize-anchor]")
      );
    }

    return panel.querySelector("[data-prize-anchor]");
  }

  function syncPrizeUnitPosition(unit, alignEl) {
    if (!unit || !alignEl || !winProgressPrizeOverlayEl) return;

    const alignRect = alignEl.getBoundingClientRect();
    const overlayRect = winProgressPrizeOverlayEl.getBoundingClientRect();
    const centerX = alignRect.left + alignRect.width / 2 - overlayRect.left;
    const centerY = alignRect.top + alignRect.height / 2 - overlayRect.top;

    unit.style.left = `${centerX}px`;
    unit.style.top = `${centerY}px`;
  }

  function syncActivePrizePosition() {
    const panel = winProgressPanelEl;
    const unit = getPanelPrizeUnit(panel);
    const alignEl = getPrizeAlignElement(panel);
    if (unit && alignEl) {
      syncPrizeUnitPosition(unit, alignEl);
    }
  }

  function clearPrizeOverlay() {
    if (winProgressPrizeOverlayEl) {
      winProgressPrizeOverlayEl.replaceChildren();
    }
  }

  function mountPrizeForPanel(panel, options = {}) {
    const { hidden = false, bottomHidden = hidden } = options;
    if (!panel || !winProgressPrizeOverlayEl) return null;

    const splitLayers = shouldSplitPrizeLayers();
    const panelId = getPrizePanelId(panel);
    let unit = getPanelPrizeUnit(panel);

    if (!unit) {
      unit = document.createElement("div");
      unit.className = "win-progress-prize-unit";
      unit.dataset.prizePanel = panelId;
      unit.innerHTML =
        '<div class="win-progress-prize-unit__particles" aria-hidden="true"></div>' +
        buildPrizeOverlayHtml({ topOnly: splitLayers });
      winProgressPrizeOverlayEl.appendChild(unit);
    }

    const prize = unit.querySelector(".win-progress__prize--overlay");
    if (prize) {
      prize.classList.remove("is-revealing", "is-popped", "is-wiggling");
      prize.style.visibility = "";
      if (hidden) {
        prize.classList.add("win-progress__prize--hidden");
        prize.classList.remove("is-revealed");
      } else {
        prize.classList.remove("win-progress__prize--hidden");
        prize.classList.add("is-revealed");
      }
    }

    if (splitLayers) {
      mountPrizePanelBottomLayer(panel, { hidden: bottomHidden });
    } else {
      removePrizePanelBottomLayer(panel);
    }

    const alignEl = getPrizeAlignElement(panel);
    if (alignEl) {
      syncPrizeUnitPosition(unit, alignEl);
    }

    return unit;
  }

  function removePrizeForPanel(panel) {
    getPanelPrizeUnit(panel)?.remove();
  }

  function revealActivePrize() {
    const prize = getActivePrizeEl();
    if (!prize) return;

    syncActivePrizePosition();
    prize.classList.add("win-progress__prize--hidden", "is-revealing");
    prize.classList.remove("is-revealed");

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        prize.classList.remove("win-progress__prize--hidden");
        prize.classList.add("is-revealed");
      });
    });
  }

  function buildPrizeColumnHtml() {
    return (
      '<div class="win-progress__col win-progress__col--prize">' +
      '<div class="win-progress__prize-badge-ref" aria-hidden="true">' +
      `<img class="win-progress__sticker win-progress__sticker--prize" src="${PRIZE_EARNED_STICKER_SRC}" alt="" width="20" height="20" hidden />` +
      "</div>" +
      '<div class="win-progress__prize-slot">' +
      '<div class="win-progress__prize-connector" aria-hidden="true">' +
      '<span class="win-progress__prize-connector-fill"></span>' +
      "</div>" +
      '<span class="win-progress__prize-anchor" data-prize-anchor aria-hidden="true">' +
      '<span class="win-progress__prize-anchor-fill" aria-hidden="true"></span>' +
      "</span>" +
      "</div>" +
      '<div class="win-progress__label"></div>' +
      "</div>"
    );
  }

  function buildProgressBadgeHtml(badgeNum) {
    return (
      '<span class="win-progress__badge">' +
      '<span class="win-progress__badge-layer win-progress__badge-layer--outer">' +
      '<span class="win-progress__badge-fill win-progress__badge-fill--white" aria-hidden="true"></span>' +
      "</span>" +
      '<span class="win-progress__badge-layer win-progress__badge-layer--inner">' +
      '<span class="win-progress__badge-fill win-progress__badge-fill--yellow" aria-hidden="true"></span>' +
      "</span>" +
      `<span class="win-progress__badge-text">${badgeNum}</span>` +
      '<img class="win-progress__sticker" src="assets/thematic-sticker.png" alt="" width="20" height="20" hidden />' +
      "</span>"
    );
  }

  function buildProgressHtml(badgeNums) {
    let html = "";

    badgeNums.forEach((badgeNum, index) => {
      html +=
        `<div class="win-progress__col" data-step="${index}">` +
        '<div class="win-progress__step">' +
        buildProgressBadgeHtml(badgeNum) +
        "</div>" +
        '<div class="win-progress__label"></div>' +
        "</div>" +
        `<div class="win-progress__line" data-line="${index}">` +
        '<span class="win-progress__line-fill"></span>' +
        "</div>";
    });

    html += buildPrizeColumnHtml();

    return html;
  }

  function resetProgressStageToDefault() {
    if (!winProgressStageEl) return;

    fifthWordPanelIndex = 0;
    fifthWordPrizeLabelRevealed = false;
    setPrizePopOverflowEnabled(false);

    winProgressStageEl.innerHTML =
      '<div class="win-progress-panel is-active" id="win-progress-panel">' +
      `<div class="win-progress" id="win-progress">${buildProgressHtml(FIFTH_WORD_BADGES)}</div>` +
      "</div>";

    refreshWinProgressRefs();
    clearPrizeOverlay();
    mountPrizeForPanel(winProgressPanelEl, { hidden: false });
    syncActivePrizePosition();
  }

  function pickRandomItem(items) {
    if (!items.length) return "";
    return items[Math.floor(Math.random() * items.length)];
  }

  function getWinMessageHtml() {
    if (isWordNotGuessedScenario()) {
      return pickRandomItem(WIN_MESSAGES_NOT_GUESSED);
    }

    if (isFifthWordScenario()) {
      return pickRandomItem(WIN_MESSAGES_FIFTH_WORD);
    }

    if (lastResultAttempts === 1) {
      return pickRandomItem(WIN_MESSAGES_ATTEMPT_1);
    }

    if (lastResultAttempts === 2 || lastResultAttempts === 3) {
      return pickRandomItem(WIN_MESSAGES_ATTEMPT_2_3);
    }

    if (
      lastResultAttempts === 4 ||
      lastResultAttempts === 5 ||
      lastResultAttempts === 6
    ) {
      return pickRandomItem(WIN_MESSAGES_ATTEMPT_4_6);
    }

    return WIN_MESSAGES_ATTEMPT_4_6[0];
  }

  function applyWinResultContent() {
    const app = document.querySelector(".app");
    app?.classList.toggle("scenario-thematic-word", isThematicWordEnabled());
    app?.classList.toggle("scenario-word-not-guessed", isWordNotGuessedScenario());
    app?.classList.toggle("scenario-fifth-word", isFifthWordScenario());

    if (winWordEl && !app?.classList.contains("scenario-onboarding-result")) {
      winWordEl.textContent = ANSWER;
    }

    if (winMessageEl) {
      winMessageEl.innerHTML = getWinMessageHtml();
    }
  }

  function isResultSheetOpen() {
    return (
      resultSheetEl?.classList.contains("is-open") ||
      resultSheetEl?.classList.contains("is-closing") ||
      false
    );
  }

  function finishResultSheetClose() {
    resultSheetEl?.classList.remove("is-closing");
    resultSheetBackdropEl?.classList.remove("is-closing");
    resultSheetPanelEl?.classList.remove("is-dragging");
    if (resultSheetPanelEl) {
      resultSheetPanelEl.style.transform = "";
    }
    if (resultSheetEl) {
      resultSheetEl.hidden = true;
      resultSheetEl.setAttribute("aria-hidden", "true");
    }
    if (resultSheetBackdropEl) {
      resultSheetBackdropEl.hidden = true;
      resultSheetBackdropEl.setAttribute("aria-hidden", "true");
    }
  }

  function canOpenResultSheet() {
    const app = document.querySelector(".app");
    if (!app?.classList.contains("scenario-normal-word")) return false;
    if (
      app.classList.contains("is-animating-normal-word") ||
      app.classList.contains("is-animating-reverse-normal-word") ||
      app.classList.contains("is-returning-to-game")
    ) {
      return false;
    }
    return !isAnimating;
  }

  function getResultSheetTitle() {
    return isFifthWordScenario() ? "40 слово" : "37 слово";
  }

  function getResultSheetActionText() {
    if (isWordNotGuessedScenario() && !isThematicWordEnabled()) {
      return "Поделиться результатом";
    }
    return "Похвастаться";
  }

  function getResultSheetSubtitle() {
    if (isWordNotGuessedScenario()) {
      return "Не смогли отгадать";
    }

    const subtitles = {
      1: "Отгадали с 1 попытки",
      2: "Отгадали со 2 попытки",
      3: "Отгадали с 3 попытки",
      4: "Отгадали с 4 попытки",
      5: "Отгадали с 5 попытки",
      6: "Отгадали с 6 попытки",
    };

    return subtitles[lastResultAttempts] ?? "Не смогли отгадать";
  }

  function updateResultSheetContent() {
    if (resultSheetTitleEl) {
      resultSheetTitleEl.textContent = getResultSheetTitle();
    }
    if (resultSheetSubtitleEl) {
      resultSheetSubtitleEl.textContent = getResultSheetSubtitle();
    }
    if (resultSheetActionEl) {
      resultSheetActionEl.textContent = getResultSheetActionText();
    }
  }

  function syncResultSheetGridFromBoard() {
    if (!resultSheetGridEl || !gridEl) return;

    resultSheetGridEl.innerHTML = "";

    for (let row = 0; row < ROWS; row += 1) {
      const sourceRow = getRowEl(row);
      const rowEl = document.createElement("div");
      rowEl.className = "grid-row";
      rowEl.dataset.row = String(row);

      for (let col = 0; col < COLS; col += 1) {
        const sourceCell = sourceRow?.children[col];
        const cell = document.createElement("div");
        cell.className = sourceCell?.className || "cell";
        cell.dataset.row = String(row);
        cell.dataset.col = String(col);

        const sourceInner = sourceCell?.querySelector(".cell-inner");
        const sourceFront = sourceCell?.querySelector(".cell-front");
        const sourceBack = sourceCell?.querySelector(".cell-back");
        const flipped = sourceInner?.classList.contains("flipped");
        const frontText = sourceFront?.textContent ?? "";
        const backText = sourceBack?.textContent ?? "";
        const backClass = sourceBack?.className || "cell-back";

        cell.innerHTML =
          '<div class="cell-inner' +
          (flipped ? " flipped" : "") +
          '"><div class="cell-front">' +
          frontText +
          '</div><div class="' +
          backClass +
          '">' +
          backText +
          "</div></div>";
        rowEl.appendChild(cell);
      }

      resultSheetGridEl.appendChild(rowEl);
    }
  }

  function layoutResultSheetGrid() {
    if (!resultSheetGridAreaEl || !resultSheetGridEl || !isResultSheetOpen()) return;
    if (resultSheetGridAreaEl.clientWidth <= 0 || resultSheetGridAreaEl.clientHeight <= 0) {
      return;
    }

    const gap = 3;
    const availW = resultSheetGridAreaEl.clientWidth;
    const availH = resultSheetGridAreaEl.clientHeight;

    let cellW = (availW - (COLS - 1) * gap) / COLS;
    let cellH = (availH - (ROWS - 1) * gap) / ROWS;

    if (cellW > cellH * 1.2) cellW = cellH * 1.2;
    if (cellH > cellW * 1.1) cellH = cellW * 1.1;
    if (cellW > cellH * 1.2) cellW = cellH * 1.2;

    cellW = Math.floor(cellW);
    cellH = Math.floor(cellH);

    resultSheetGridEl.style.setProperty("--cell-width", cellW + "px");
    resultSheetGridEl.style.setProperty("--cell-height", cellH + "px");
  }

  function setAppSheetChrome(open, animateClose) {
    const app = document.querySelector(".app");
    if (!app) return;

    if (open) {
      app.classList.add("is-sheet-open");
      app.classList.remove("is-sheet-closing");
      return;
    }

    app.classList.remove("is-sheet-open");
    if (animateClose) {
      app.classList.add("is-sheet-closing");
      window.setTimeout(() => {
        app.classList.remove("is-sheet-closing");
      }, RESULT_SHEET_CLOSE_MS);
      return;
    }

    app.classList.remove("is-sheet-closing");
  }

  function openResultSheet() {
    if (!resultSheetEl || !resultSheetBackdropEl || !resultSheetPanelEl || isResultSheetOpen()) {
      return;
    }

    updateResultSheetContent();
    syncResultSheetGridFromBoard();

    resultSheetEl.hidden = false;
    resultSheetBackdropEl.hidden = false;
    resultSheetEl.classList.remove("is-closing");
    resultSheetBackdropEl.classList.remove("is-closing");
    resultSheetPanelEl?.classList.remove("is-dragging");
    if (resultSheetPanelEl) {
      resultSheetPanelEl.style.transform = "";
    }
    resultSheetEl.setAttribute("aria-hidden", "false");
    resultSheetBackdropEl.setAttribute("aria-hidden", "false");
    mainEl?.classList.add("result-sheet-open");
    setAppSheetChrome(true);

    requestAnimationFrame(() => {
      resultSheetEl.classList.add("is-open");
      resultSheetBackdropEl.classList.add("is-visible");
      layoutResultSheetGrid();
      requestAnimationFrame(layoutResultSheetGrid);
    });
  }

  function closeResultSheet(options = {}) {
    if (!resultSheetEl || !resultSheetBackdropEl) return;
    if (!resultSheetEl.classList.contains("is-open") && !resultSheetEl.classList.contains("is-closing")) {
      return;
    }

    const animateClose = options.animateClose !== false;

    mainEl?.classList.remove("result-sheet-open");
    resultSheetBackdropEl.classList.remove("is-visible");
    setAppSheetChrome(false, animateClose);

    if (animateClose) {
      resultSheetEl.classList.add("is-closing");
      resultSheetEl.classList.remove("is-open");
      resultSheetBackdropEl.classList.add("is-closing");
      resultSheetPanelEl?.classList.remove("is-dragging");
      if (resultSheetPanelEl) {
        resultSheetPanelEl.style.transform = "";
      }
      window.setTimeout(finishResultSheetClose, RESULT_SHEET_CLOSE_MS);
      return;
    }

    resultSheetEl.classList.remove("is-open", "is-closing");
    resultSheetBackdropEl.classList.remove("is-visible", "is-closing");
    finishResultSheetClose();
  }

  function initResultSheet() {
    const gridArea = document.querySelector(".grid-area");
    let dragStartY = 0;
    let isDragging = false;
    let activePointerId = null;

    const finishDrag = (clientY) => {
      if (!isDragging || !resultSheetPanelEl) return;
      isDragging = false;
      activePointerId = null;
      resultSheetPanelEl.classList.remove("is-dragging");

      const delta = Math.max(0, clientY - dragStartY);
      if (delta > resultSheetPanelEl.offsetHeight * 0.25) {
        resultSheetPanelEl.style.transform = "";
        closeResultSheet({ animateClose: true });
        return;
      }

      resultSheetPanelEl.style.transform = "";
    };

    resultSheetCloseEl?.addEventListener("click", () => {
      closeResultSheet({ animateClose: true });
    });

    gridArea?.addEventListener("click", () => {
      if (canOpenResultSheet()) {
        openResultSheet();
      }
    });

    resultSheetBarEl?.addEventListener("pointerdown", (event) => {
      if (!isResultSheetOpen() || !resultSheetPanelEl) return;
      isDragging = true;
      activePointerId = event.pointerId;
      dragStartY = event.clientY;
      resultSheetPanelEl.classList.add("is-dragging");
      resultSheetBarEl.setPointerCapture(event.pointerId);
      event.preventDefault();
    });

    resultSheetBarEl?.addEventListener("pointermove", (event) => {
      if (!isDragging || event.pointerId !== activePointerId || !resultSheetPanelEl) return;
      const offset = Math.max(0, event.clientY - dragStartY);
      resultSheetPanelEl.style.transform = "translateY(" + offset + "px)";
    });

    resultSheetBarEl?.addEventListener("pointerup", (event) => {
      if (event.pointerId !== activePointerId) return;
      finishDrag(event.clientY);
    });

    resultSheetBarEl?.addEventListener("pointercancel", (event) => {
      if (event.pointerId !== activePointerId) return;
      finishDrag(event.clientY);
    });
  }

  function isTaskSheetOpen() {
    return (
      taskSheetEl?.classList.contains("is-open") ||
      taskSheetEl?.classList.contains("is-closing") ||
      false
    );
  }

  function finishTaskSheetClose() {
    taskSheetEl?.classList.remove("is-closing");
    taskSheetBackdropEl?.classList.remove("is-closing");
    taskSheetPanelEl?.classList.remove("is-dragging");
    if (taskSheetPanelEl) {
      taskSheetPanelEl.style.transform = "";
    }
    if (taskSheetEl) {
      taskSheetEl.hidden = true;
      taskSheetEl.setAttribute("aria-hidden", "true");
    }
    if (taskSheetBackdropEl) {
      taskSheetBackdropEl.hidden = true;
      taskSheetBackdropEl.setAttribute("aria-hidden", "true");
    }
    activeTaskSheetCard = null;
  }

  function getTaskRewardType(cardEl) {
    if (cardEl.querySelector('.raffle-task-card__reward-item[data-reward="coin"]')) {
      return "coin";
    }
    if (cardEl.querySelector('.raffle-task-card__reward-item[data-reward="energy"]')) {
      return "energy";
    }
    if (cardEl.querySelector('.raffle-task-card__reward-item[data-reward="ticket"]')) {
      return "ticket";
    }
    return "coin";
  }

  function getTaskRewardAmount(cardEl) {
    const preferred =
      cardEl.querySelector(
        '.raffle-task-card__reward-item[data-reward="coin"] .raffle-task-card__reward-value'
      ) ??
      cardEl.querySelector(
        '.raffle-task-card__reward-item[data-reward="energy"] .raffle-task-card__reward-value'
      ) ??
      cardEl.querySelector(".raffle-task-card__reward-value");
    const value = preferred?.textContent ?? "";
    return value.replace(/^\+/, "").trim();
  }

  function getTaskCardRewardIcon(cardEl) {
    return (
      cardEl.querySelector(
        '.raffle-task-card__reward-item[data-reward="coin"] .raffle-task-card__reward-icon'
      ) ?? cardEl.querySelector(".raffle-task-card__reward-icon")
    );
  }

  function formatTaskRewardLabel(amount, type) {
    if (type === "energy") {
      return amount + " энергии";
    }
    if (type === "ticket") {
      return "Участие в розыгрыше";
    }

    const n = Number(amount);
    const mod10 = n % 10;
    const mod100 = n % 100;
    let word = "монет";
    if (mod10 === 1 && mod100 !== 11) word = "монета";
    else if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) word = "монеты";
    return amount + " " + word;
  }

  function isTaskRewardReady(cardEl) {
    if (!cardEl) return false;
    if (cardEl.dataset.taskId === "onboarding") {
      return !isOnboardingTrainingTaskClaimed;
    }
    return cardEl.dataset.taskId === "2" && isTask2RewardReady;
  }

  function getOnboardingTrainingCardEl() {
    return document.querySelector('.raffle-task-card[data-task-id="onboarding"]');
  }

  function getTask1CardTitleEl() {
    return document.querySelector(
      '.raffle-task-card[data-task-id="1"] .raffle-task-card__title'
    );
  }

  function applyOnboardingTask1Title() {
    const titleEl = getTask1CardTitleEl();
    if (!titleEl) return;
    if (onboardingTask1TitleOriginalHtml == null) {
      onboardingTask1TitleOriginalHtml = titleEl.innerHTML;
    }
    titleEl.innerHTML = ONBOARDING_TASK1_TITLE_HTML;
  }

  function restoreOnboardingTask1Title() {
    const titleEl = getTask1CardTitleEl();
    if (!titleEl || onboardingTask1TitleOriginalHtml == null) return;
    titleEl.innerHTML = onboardingTask1TitleOriginalHtml;
    onboardingTask1TitleOriginalHtml = null;
  }

  function syncOnboardingTrainingTask() {
    const cardEl = getOnboardingTrainingCardEl();
    const li = cardEl?.closest("li");
    if (!li) return;
    const visible =
      !isOnboardingTrainingTaskClaimed &&
      Boolean(
        document.querySelector(".app")?.classList.contains("scenario-onboarding-result")
      );
    li.hidden = !visible;
    syncRafflePageOverflow();
  }

  function getTask2CardEl() {
    return document.querySelector('.raffle-task-card[data-task-id="2"]');
  }

  function restoreRaffleTasksListOrder() {
    const list = document.querySelector(".raffle-tasks-list");
    if (!list) return;

    [...list.children]
      .sort((a, b) => {
        const aRank = Number(a.querySelector("[data-task-id]")?.dataset.taskId ?? 100);
        const bRank = Number(b.querySelector("[data-task-id]")?.dataset.taskId ?? 100);
        return aRank - bRank;
      })
      .forEach((item) => {
        list.appendChild(item);
      });
  }

  function getTaskListItem(taskId) {
    return document
      .querySelector('.raffle-task-card[data-task-id="' + taskId + '"]')
      ?.closest("li");
  }

  async function animateTaskCardsSwap(mutator) {
    const list = document.querySelector(".raffle-tasks-list");
    const item1 = getTaskListItem("1");
    const item2 = getTaskListItem("2");
    if (!list || !item1 || !item2) return;

    const items = [item1, item2];
    const firstRects = new Map(
      items.map((item) => [item, item.getBoundingClientRect()])
    );

    mutator(list, item1, item2);

    items.forEach((item) => {
      const first = firstRects.get(item);
      const last = item.getBoundingClientRect();
      const deltaY = first.top - last.top;
      if (Math.abs(deltaY) < 0.5) return;
      item.classList.add("is-reordering");
      item.style.transform = "translateY(" + deltaY + "px)";
    });

    await new Promise((resolve) => {
      requestAnimationFrame(() => requestAnimationFrame(resolve));
    });

    items.forEach((item) => {
      if (!item.classList.contains("is-reordering")) return;
      item.style.transform = "";
    });

    await waitRaffleDelay(TASK_SWAP_MS + 30);

    items.forEach((item) => {
      item.classList.remove("is-reordering");
      item.style.transform = "";
    });
  }

  function animateTaskCardsSwapToRewardOrder() {
    return animateTaskCardsSwap((list, item1, item2) => {
      list.insertBefore(item2, item1);
    });
  }

  function animateTaskCardsSwapToDefaultOrder() {
    return animateTaskCardsSwap((list, item1, item2) => {
      if (item1.compareDocumentPosition(item2) & Node.DOCUMENT_POSITION_FOLLOWING) {
        return;
      }
      list.insertBefore(item1, item2);
    });
  }

  async function animateTaskSheetBadgeToRewardReady() {
    if (!taskSheetBadgeEl || !taskSheetBadgeDateEl) return;

    taskSheetBadgeEl.classList.add("is-badge-animating");

    if (taskSheetBadgeIconEl) {
      taskSheetBadgeIconEl.style.opacity = "0";
    }
    taskSheetBadgeDateEl.style.opacity = "0";

    await waitRaffleDelay(TASK_BADGE_MS);

    taskSheetBadgeEl.classList.add("is-reward-ready");
    if (taskSheetBadgeIconEl) {
      taskSheetBadgeIconEl.hidden = true;
      taskSheetBadgeIconEl.style.opacity = "";
    }
    taskSheetBadgeDateEl.textContent = TASK_REWARD_READY_TEXT;

    await new Promise((resolve) => requestAnimationFrame(resolve));
    taskSheetBadgeDateEl.style.opacity = "1";

    if (taskSheetActionEl) {
      taskSheetActionEl.textContent = TASK_CLAIM_BUTTON_TEXT;
      taskSheetActionEl.hidden = false;
    }

    await waitRaffleDelay(TASK_BADGE_MS);
    taskSheetBadgeEl.classList.remove("is-badge-animating");
  }

  function resetTaskSheetBadgeFromRewardReady(fallbackDate) {
    if (!taskSheetBadgeEl || !taskSheetBadgeDateEl) return;

    taskSheetBadgeEl.classList.remove("is-reward-ready", "is-badge-animating");
    if (taskSheetBadgeIconEl) {
      taskSheetBadgeIconEl.hidden = false;
      taskSheetBadgeIconEl.style.opacity = "";
    }
    taskSheetBadgeDateEl.textContent = fallbackDate;
    taskSheetBadgeDateEl.style.opacity = "1";
    if (taskSheetActionEl) {
      taskSheetActionEl.textContent = "Выполнить";
      taskSheetActionEl.hidden = false;
    }
  }

  function applyTask2RewardReadyContent(cardEl) {
    if (!cardEl) return;

    cardEl.classList.add("is-reward-ready");

    const claimUntil = cardEl.querySelector(".raffle-task-card__claim-until");
    if (claimUntil) {
      claimUntil.textContent = TASK_REWARD_READY_TEXT;
      claimUntil.hidden = false;
    }

    const partnerLabel = cardEl.querySelector(".raffle-task-card__partner-label");
    if (partnerLabel) {
      partnerLabel.textContent =
        cardEl.dataset.taskPartnerReadyLabel ?? "Fresh Auto";
    }

    const claimBtn = cardEl.querySelector(".raffle-task-card__claim");
    if (claimBtn) {
      claimBtn.hidden = false;
    }
  }

  function restoreTask2RewardReadyContent(cardEl) {
    if (!cardEl) return;

    cardEl.classList.remove("is-reward-ready");

    const claimUntil = cardEl.querySelector(".raffle-task-card__claim-until");
    if (claimUntil) {
      claimUntil.hidden = true;
    }

    const partnerLabel = cardEl.querySelector(".raffle-task-card__partner-label");
    if (partnerLabel) {
      partnerLabel.textContent =
        cardEl.dataset.taskPartnerLabel ?? "Fresh Auto";
    }

    const date = cardEl.querySelector(".raffle-task-card__date");
    if (date) {
      date.textContent = cardEl.dataset.taskDeadline ?? "До 25 ноя";
    }

    const claimBtn = cardEl.querySelector(".raffle-task-card__claim");
    if (claimBtn) {
      claimBtn.hidden = true;
    }

    resetRewardIconStyles(getTaskCardRewardIcon(cardEl));
  }

  function resetTask2RewardReady() {
    resetTask2RewardClaimed();

    if (!isTask2RewardReady) {
      restoreRaffleTasksListOrder();
      return;
    }

    const cardEl = getTask2CardEl();
    const sheetOpenOnTask2 = activeTaskSheetCard?.dataset.taskId === "2";
    const fallbackDate = cardEl?.dataset.taskDeadline ?? "До 25 ноя";
    isTask2RewardReady = false;

    void (async () => {
      await animateTaskCardsSwapToDefaultOrder();
      restoreTask2RewardReadyContent(cardEl);
      if (sheetOpenOnTask2) {
        resetTaskSheetBadgeFromRewardReady(fallbackDate);
      }
    })();
  }

  function getRaffleCardButtonCost(cardIndex) {
    return RAFFLE_CARDS[cardIndex]?.buttonCost ?? 0;
  }

  function formatCoinBadgeValue(value) {
    return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  }

  function syncCoinBadgeValue() {
    // Во время результата онбординга бейджи не из игры — не перезаписывать.
    if (
      document
        .querySelector(".app")
        ?.classList.contains("scenario-onboarding-result")
    ) {
      return;
    }
    if (coinBadgeValueEl) {
      coinBadgeValueEl.textContent = formatCoinBadgeValue(coinBalance);
    }
    if (winSplashDayLoseCoinValueEl) {
      winSplashDayLoseCoinValueEl.textContent = formatCoinBadgeValue(coinBalance);
    }
    if (winSplashDayClaimCoinValueEl) {
      winSplashDayClaimCoinValueEl.textContent = formatCoinBadgeValue(coinBalance);
    }
    if (winSplashTasksCoinValueEl) {
      winSplashTasksCoinValueEl.textContent = formatCoinBadgeValue(coinBalance);
    }
  }

  function setCoinBalance(value) {
    coinBalance = value;
    syncCoinBadgeValue();
    updateRaffleParticipateButtonsState();
  }

  function raffleParticipateButtonHtml(card) {
    const icon =
      card.buttonCoin === false
        ? ""
        : '<img class="raffle-event-card__btn-icon" src="' +
          RAFFLE_TOKEN_SRC +
          '" data-state-src="' +
          RAFFLE_TOKEN_SRC +
          '" width="24" height="24" alt="" draggable="false" />';
    return (
      '<span class="raffle-event-card__btn-text">' +
      card.buttonLabel +
      "</span>" +
      icon
    );
  }

  function updateRaffleParticipateButtonsState() {
    document.querySelectorAll(".raffle-event-card__btn").forEach((btn) => {
      if (btn.classList.contains("is-participated")) return;

      const wrap = btn.closest(".raffle-event-card-wrap");
      if (wrap?.dataset.participating === "true") return;

      btn.disabled = false;
      btn.classList.remove("is-insufficient");

      const icon = btn.querySelector(".raffle-event-card__btn-icon");
      if (icon && icon.dataset.stateSrc !== RAFFLE_TOKEN_SRC) {
        icon.src = RAFFLE_TOKEN_SRC;
        icon.dataset.stateSrc = RAFFLE_TOKEN_SRC;
        icon.style.opacity = "1";
      }
    });
  }

  function animateCoinBadgeValue(start, end) {
    return new Promise((resolve) => {
      const valueEl = coinBadgeValueEl ?? coinBadgeEl?.querySelector(".energy-badge__value");
      const claimValueEl = winSplashDayClaimCoinValueEl;
      const tasksValueEl = winSplashTasksCoinValueEl;
      if (!valueEl && !claimValueEl && !tasksValueEl) {
        updateRaffleParticipateButtonsState(end);
        resolve();
        return;
      }

      const duration = 800;
      const startTime = performance.now();
      let lastHapticValue = start;

      function tick(now) {
        const t = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const current = Math.round(start + (end - start) * eased);
        if (valueEl) valueEl.textContent = formatCoinBadgeValue(current);
        if (claimValueEl) claimValueEl.textContent = formatCoinBadgeValue(current);
        if (tasksValueEl) tasksValueEl.textContent = formatCoinBadgeValue(current);
        updateRaffleParticipateButtonsState(current);
        if (current !== lastHapticValue) {
          lastHapticValue = current;
          triggerHaptic(HAPTIC_TICK_MS);
        }

        if (t < 1) {
          requestAnimationFrame(tick);
        } else {
          if (valueEl) valueEl.textContent = formatCoinBadgeValue(end);
          if (claimValueEl) claimValueEl.textContent = formatCoinBadgeValue(end);
          if (tasksValueEl) tasksValueEl.textContent = formatCoinBadgeValue(end);
          updateRaffleParticipateButtonsState(end);
          resolve();
        }
      }

      requestAnimationFrame(tick);
    });
  }

  function scrollRafflePageToTop() {
    if (!rafflePageEl) return;
    rafflePageEl.scrollTop = 0;
    updateRaffleScrollFade();
  }

  function hideTaskExecuteStub() {
    if (!taskExecuteStubEl) return;

    taskExecuteStubEl.classList.remove("is-visible", "is-image-visible");
    taskExecuteStubEl.hidden = true;
    taskExecuteStubEl.setAttribute("aria-hidden", "true");
  }

  async function runTaskExecuteStubFlow() {
    if (
      !taskExecuteStubEl ||
      taskExecuteStubRunning ||
      isTask2RewardReady ||
      isTask2ClaimAnimating
    ) {
      return;
    }

    taskExecuteStubRunning = true;
    if (taskSheetActionEl) {
      taskSheetActionEl.disabled = true;
    }

    taskExecuteStubEl.classList.remove("is-visible", "is-image-visible");
    taskExecuteStubEl.hidden = false;
    taskExecuteStubEl.setAttribute("aria-hidden", "false");

    await new Promise((resolve) => requestAnimationFrame(resolve));
    taskExecuteStubEl.classList.add("is-visible");

    const actionsPromise = waitRaffleDelay(TASK_STUB_ACTION_DELAY_MS).then(async () => {
      closeTaskSheet({ animateClose: false });
      scrollRafflePageToTop();
      await activateTask2RewardReady();
    });

    await waitRaffleDelay(TASK_STUB_FADE_MS);
    taskExecuteStubEl.classList.add("is-image-visible");

    await waitRaffleDelay(TASK_STUB_HOLD_MS);

    taskExecuteStubEl.classList.remove("is-visible", "is-image-visible");
    await waitRaffleDelay(TASK_STUB_FADE_MS);

    hideTaskExecuteStub();
    await actionsPromise;

    taskExecuteStubRunning = false;
    if (taskSheetActionEl) {
      taskSheetActionEl.disabled = false;
    }
  }

  async function activateTask2RewardReady() {
    if (isTask2RewardReady) return;

    isTask2RewardReady = true;
    const cardEl = getTask2CardEl();
    applyTask2RewardReadyContent(cardEl);

    if (taskSheetActionEl) {
      taskSheetActionEl.disabled = true;
    }

    const animations = [animateTaskCardsSwapToRewardOrder()];
    if (activeTaskSheetCard?.dataset.taskId === "2") {
      animations.push(animateTaskSheetBadgeToRewardReady());
    }

    await Promise.all(animations);

    if (taskSheetActionEl) {
      taskSheetActionEl.disabled = false;
    }
  }

  function resetRewardIconStyles(rewardIcon) {
    if (!rewardIcon) return;
    rewardIcon.style.visibility = "";
    rewardIcon.style.opacity = "";
  }

  function createCoinFlyGhost(coinSize, src = COIN_FLY_SRC) {
    const ghost = document.createElement("img");
    ghost.src = src;
    ghost.alt = "";
    ghost.draggable = false;
    ghost.classList.add("task-reward-coin-fly-ghost");
    ghost.style.width = `${coinSize}px`;
    ghost.style.height = `${coinSize}px`;
    ghost.style.pointerEvents = "none";
    ghost.style.userSelect = "none";
    ghost.style.webkitUserDrag = "none";
    return ghost;
  }

  function runCoinsToBadgeAnimation(sourceEl, hooks = {}) {
    const { onTick, targetIcon: customTarget, src = COIN_FLY_SRC, size = COIN_FLY_SIZE, count } =
      hooks;
    const flyTotalMs = TASK_COIN_BURST_MS + PRIZE_TO_TAB_MS;
    const flyHalfwayMs = flyTotalMs * 0.5;
    const animationStart = performance.now();
    let firstArrivalResolved = false;
    let halfwayResolved = false;

    let resolveFirstArrival = () => {};
    let resolveHalfway = () => {};
    const firstArrival = new Promise((resolve) => {
      resolveFirstArrival = resolve;
    });
    const halfway = new Promise((resolve) => {
      resolveHalfway = resolve;
    });

    const finishFirstArrival = () => {
      if (firstArrivalResolved) return;
      firstArrivalResolved = true;
      resolveFirstArrival();
    };

    const finishHalfway = () => {
      if (halfwayResolved) return;
      halfwayResolved = true;
      resolveHalfway();
    };

    const handleTick = (now) => {
      onTick?.(now);
      if (!halfwayResolved && now - animationStart >= flyHalfwayMs) {
        finishHalfway();
      }
    };

    const targetIcon =
      customTarget ??
      (coinBadgeEl && !coinBadgeEl.hidden
        ? coinBadgeEl.querySelector(".energy-badge__icon")
        : null);
    if (!sourceEl || !targetIcon) {
      finishFirstArrival();
      finishHalfway();
      return { firstArrival, halfway };
    }

    const startRect = sourceEl.getBoundingClientRect();
    if (!startRect.width && !startRect.height) {
      finishFirstArrival();
      finishHalfway();
      return { firstArrival, halfway };
    }

    const startX = startRect.left + startRect.width / 2;
    const startY = startRect.top + startRect.height / 2;
    const coinSize = size;
    const endRect = targetIcon.getBoundingClientRect();
    const endX = endRect.left + endRect.width / 2;
    const endY = endRect.top + endRect.height / 2;

    const coinCount =
      count ??
      TASK_COIN_COUNT_MIN +
        Math.floor(Math.random() * (TASK_COIN_COUNT_MAX - TASK_COIN_COUNT_MIN + 1));

    const coins = Array.from({ length: coinCount }, (_, index) => {
      const baseAngle = (index / coinCount) * Math.PI * 2;
      const jitter = (Math.random() - 0.5) * 0.55;
      const angle = baseAngle + jitter;
      const distance = TASK_COIN_BURST_DISTANCE * (0.85 + Math.random() * 0.35);
      const burstX = startX + Math.cos(angle) * distance;
      const burstY = startY + Math.sin(angle) * distance;
      const ghost = createCoinFlyGhost(coinSize, src);

      ghost.style.left = `${startX}px`;
      ghost.style.top = `${startY}px`;
      ghost.style.transform = "translate(-50%, -50%) scale(1)";
      ghost.style.opacity = "1";
      document.body.appendChild(ghost);

      return { ghost, burstX, burstY };
    });

    const burstStartTime = performance.now();

    function animateBurst(now) {
      handleTick(now);

      const rawT = Math.min(1, (now - burstStartTime) / TASK_COIN_BURST_MS);
      const t = 1 - Math.pow(1 - rawT, 3);

      coins.forEach((coin) => {
        const x = startX + (coin.burstX - startX) * t;
        const y = startY + (coin.burstY - startY) * t;
        coin.ghost.style.left = `${x}px`;
        coin.ghost.style.top = `${y}px`;
      });

      if (rawT < 1) {
        requestAnimationFrame(animateBurst);
      } else {
        startFlyToBadge();
      }
    }

    function startFlyToBadge() {
      coins.forEach((coin, index) => {
        const flyStartX = coin.burstX;
        const flyStartY = coin.burstY;
        const controlX = (flyStartX + endX) / 2;
        const controlY =
          Math.min(flyStartY, endY) - Math.max(48, Math.abs(endX - flyStartX) * 0.22);
        const flyStartTime = performance.now() + index * 24;
        const startScale = 1;
        const endScale = 0.5;

        function tickFly(now) {
          handleTick(now);

          const elapsed = now - flyStartTime;
          if (elapsed < 0) {
            requestAnimationFrame(tickFly);
            return;
          }

          const rawT = Math.min(1, elapsed / PRIZE_TO_TAB_MS);
          const t = 1 - Math.pow(1 - rawT, 3);
          const pos = quadraticBezierPoint(
            { x: flyStartX, y: flyStartY },
            { x: controlX, y: controlY },
            { x: endX, y: endY },
            t
          );
          const scale = startScale + (endScale - startScale) * t;
          const opacity = flyOpacity(rawT);

          coin.ghost.style.left = `${pos.x}px`;
          coin.ghost.style.top = `${pos.y}px`;
          coin.ghost.style.transform = `translate(-50%, -50%) scale(${scale})`;
          coin.ghost.style.opacity = String(opacity);

          if (index === 0 && rawT >= COIN_COUNTER_START_PROGRESS) {
            finishFirstArrival();
          }

          if (rawT < 1) {
            requestAnimationFrame(tickFly);
          } else {
            coin.ghost.remove();
          }
        }

        requestAnimationFrame(tickFly);
      });
    }

    requestAnimationFrame(animateBurst);
    return { firstArrival, halfway };
  }

  function flyCoinsToBadge(sourceEl) {
    return runCoinsToBadgeAnimation(sourceEl).firstArrival;
  }

  function flyTaskCoinsToBadge(sourceIcon) {
    if (!sourceIcon) {
      return Promise.resolve();
    }
    return runCoinsToBadgeAnimation(sourceIcon).halfway;
  }

  function animateCoinBadgeCounter(amount) {
    const start = coinBalance;
    const end = start + amount;

    return animateCoinBadgeValue(start, end).then(() => {
      coinBalance = end;
      syncCoinBadgeValue();
      updateRaffleParticipateButtonsState();
    });
  }

  async function animateTaskCardRemove(cardEl) {
    const li = cardEl.closest("li");
    const list = li?.parentElement;
    if (!li || !list) return;

    cardEl.classList.add("is-claim-removing");
    await waitRaffleDelay(TASK_CLAIM_MS);

    const startHeight = li.getBoundingClientRect().height;
    const listGap = Number.parseFloat(window.getComputedStyle(list).rowGap) || 20;

    li.style.height = `${startHeight}px`;
    li.style.overflow = "hidden";
    li.style.marginBottom = "0";
    li.classList.add("is-claim-collapsing-out");

    await new Promise((resolve) => {
      requestAnimationFrame(() => requestAnimationFrame(resolve));
    });

    li.style.height = "0";
    li.style.marginBottom = `-${listGap}px`;

    await waitRaffleDelay(TASK_CLAIM_REORDER_MS);

    if (cardEl.dataset.taskId === "onboarding") {
      removedOnboardingTaskListItem = { el: li, nextSibling: li.nextElementSibling };
    } else if (cardEl.dataset.taskId === "2") {
      removedTask2ListItem = { el: li, nextSibling: li.nextElementSibling };
    }
    li.classList.remove("is-claim-collapsing-out");
    li.style.height = "";
    li.style.overflow = "";
    li.style.marginBottom = "";
    li.remove();

    cardEl.classList.remove("is-reward-ready", "is-claim-removing");
    cardEl.style.pointerEvents = "";
    if (rafflePageEl) {
      rafflePageEl.style.webkitOverflowScrolling = "auto";
      void rafflePageEl.offsetHeight;
      rafflePageEl.style.webkitOverflowScrolling = "";
    }
    syncRafflePageOverflow();
  }

  function resetTask2RewardClaimed() {
    const cardEl = getTask2CardEl();

    if (removedTask2ListItem) {
      const list = document.querySelector(".raffle-tasks-list");
      if (list) {
        list.insertBefore(removedTask2ListItem.el, removedTask2ListItem.nextSibling);
      }
      removedTask2ListItem = null;
    }

    isTask2RewardClaimed = false;

    if (cardEl) {
      cardEl.style.pointerEvents = "";
      cardEl.classList.remove("is-claiming", "is-claim-removing");
      resetRewardIconStyles(getTaskCardRewardIcon(cardEl));
      const li = cardEl.closest("li");
      if (li) {
        li.style.height = "";
        li.style.overflow = "";
        li.style.marginBottom = "";
        li.classList.remove("is-claim-collapsing-out");
      }
    }
  }

  async function claimTask2Reward(source) {
    if (isTask2ClaimAnimating || isTask2RewardClaimed || !isTask2RewardReady) return;

    const cardEl = getTask2CardEl();
    if (!cardEl) return;

    isTask2ClaimAnimating = true;
    cardEl.style.pointerEvents = "none";

    if (source === "sheet" && isTaskSheetOpen()) {
      await closeTaskSheet({ animateClose: true });
    }

    const rewardIcon = getTaskCardRewardIcon(cardEl);
    const ticketIcon = cardEl.querySelector(
      '.raffle-task-card__reward-item[data-reward="ticket"] .raffle-task-card__reward-icon'
    );
    const coinFly = rewardIcon ? runCoinsToBadgeAnimation(rewardIcon) : null;
    const ticketFly = ticketIcon
      ? runCoinsToBadgeAnimation(ticketIcon, {
          targetIcon: getDrawsTabIconEl(),
          src: ticketIcon.getAttribute("src") || "assets/Ticet_Alt.png",
          count: 1,
        })
      : null;

    await (coinFly?.halfway ?? Promise.resolve());

    isTask2RewardClaimed = true;

    const ticketDone = (ticketFly?.firstArrival ?? Promise.resolve()).then(() => {
      rafflePartnerOwned = true;
      if (rafflePartnerTickets.length === 0) {
        rafflePartnerTickets.push(createRaffleTicketRecord());
      }
      rafflePartnerRevealPending = true;
      setDrawsTabDot(true);
    });

    await Promise.all([
      animateTaskCardRemove(cardEl),
      (coinFly?.firstArrival ?? Promise.resolve()).then(() =>
        animateCoinBadgeCounter(TASK_REWARD_COIN_AMOUNT)
      ),
      ticketDone,
    ]);

    startPartnerRaffleTooltip();

    isTask2ClaimAnimating = false;
  }

  function setPrizesTabDot(visible) {
    const prizesTab = document.querySelector('.tab[data-tab="prizes"]');
    prizesTab?.classList.toggle("has-prize-dot", Boolean(visible));
  }

  function setDrawsTabDot(visible) {
    drawsTabEl?.classList.toggle("has-prize-dot", Boolean(visible));
  }

  function animateEnergyBadgeTo(end) {
    return new Promise((resolve) => {
      if (
        document
          .querySelector(".app")
          ?.classList.contains("scenario-onboarding-result")
      ) {
        resolve();
        return;
      }
      const valueEl = energyBadgeValueEl;
      if (!valueEl) {
        resolve();
        return;
      }

      const start = Number.parseInt(valueEl.textContent, 10) || 0;
      const duration = 800;
      const startTime = performance.now();

      function tick(now) {
        const t = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const current = Math.round(start + (end - start) * eased);
        valueEl.textContent = String(current);
        if (winSplashDayClaimEnergyValueEl) {
          winSplashDayClaimEnergyValueEl.textContent = String(current);
        }

        if (t < 1) {
          requestAnimationFrame(tick);
        } else {
          valueEl.textContent = String(end);
          if (winSplashDayClaimEnergyValueEl) {
            winSplashDayClaimEnergyValueEl.textContent = String(end);
          }
          resolve();
        }
      }

      requestAnimationFrame(tick);
    });
  }

  function resetOnboardingTrainingTask() {
    const cardEl = getOnboardingTrainingCardEl();

    if (removedOnboardingTaskListItem) {
      const list = document.querySelector(".raffle-tasks-list");
      if (list) {
        list.insertBefore(
          removedOnboardingTaskListItem.el,
          list.firstElementChild
        );
      }
      removedOnboardingTaskListItem = null;
    }

    isOnboardingTrainingTaskClaimed = false;
    isOnboardingTrainingTaskClaiming = false;
    setPrizesTabDot(false);

    if (cardEl) {
      cardEl.style.pointerEvents = "";
      cardEl.classList.remove("is-claiming", "is-claim-removing");
      cardEl.classList.add("is-reward-ready");
      const claimBtn = cardEl.querySelector(".raffle-task-card__claim");
      if (claimBtn) claimBtn.hidden = false;
      const li = cardEl.closest("li");
      if (li) {
        li.style.height = "";
        li.style.overflow = "";
        li.style.marginBottom = "";
        li.classList.remove("is-claim-collapsing-out");
      }
    }

    hideOnboardingPrizesHint({ animate: false });
    document.querySelector(".app")?.classList.remove("is-onboarding-play-again");
    syncOnboardingTrainingTask();
  }

  function isOnboardingPrizesHintActive() {
    return Boolean(
      document.querySelector(".app")?.classList.contains("is-onboarding-prizes-hint")
    );
  }


  function setOnboardingBadgeDisplay() {
    // Только константы онбординга. Не читать coinBalance / энергию игры.
    const coins = String(ONBOARDING_PLAY_COINS);
    const energy = String(ONBOARDING_PLAY_ENERGY);

    onboardingEl?.querySelectorAll(".onboarding-nav-badges .energy-badge").forEach((badge) => {
      const valueEl = badge.querySelector(".energy-badge__value");
      if (!valueEl) return;
      valueEl.textContent = badge.classList.contains("coin-badge") ? coins : energy;
    });

    // Визуал хедера результата (DOM), без изменения игрового стейта — restore вернёт снимок.
    document
      .querySelectorAll(".app > .header .nav-row__badges .energy-badge")
      .forEach((badge) => {
        const valueEl = badge.querySelector(".energy-badge__value");
        if (!valueEl) return;
        valueEl.textContent = badge.classList.contains("coin-badge") ? coins : energy;
      });
  }

  function enableOnboardingPlayAgainButton() {
    const app = document.querySelector(".app");
    app?.classList.add("is-onboarding-play-again");
    const yellowText = document.querySelector(".win-block--yellow__text");
    const yellowEnergy = document.querySelector(".win-block--yellow__energy");
    if (yellowText) yellowText.textContent = DEFAULT_YELLOW_BUTTON_TEXT;
    if (yellowEnergy) yellowEnergy.hidden = false;
  }

  function layoutOnboardingPrizesTooltip() {
    const tooltip = onboardingPrizesTooltipEl;
    const tail = tooltip?.querySelector(".onboarding-prizes-tooltip__tail");
    const body = tooltip?.querySelector(".onboarding-prizes-tooltip__body");
    if (!tooltip || !tail || tooltip.hidden || !prizesTabEl || !frameEl) return;

    const frameRect = frameEl.getBoundingClientRect();
    const tabRect = prizesTabEl.getBoundingClientRect();
    const tailWidth = tail.offsetWidth || 30;
    const tailHeight = tail.offsetHeight || 12;
    tooltip.style.bottom = `${frameRect.bottom - tabRect.top + 8}px`;
    tail.style.left = `${
      tabRect.left + tabRect.width / 2 - frameRect.left - tailWidth / 2
    }px`;

    if (body) {
      const bodyWidth = body.offsetWidth;
      const bodyHeight = body.offsetHeight;
      const frameWidth = frameRect.width;
      const tailCenter = tabRect.left + tabRect.width / 2 - frameRect.left;
      // Центр тела = центр хвоста, с отступами 16px от краёв фрейма.
      let bodyLeft = tailCenter - bodyWidth / 2;
      bodyLeft = Math.max(16, Math.min(bodyLeft, frameWidth - 16 - bodyWidth));
      body.style.left = `${bodyLeft}px`;
      body.style.right = "auto";
      body.style.transform = "none";

      const tailLeft = parseFloat(tail.style.left) || 0;
      const minX = Math.min(bodyLeft, tailLeft);
      const maxX = Math.max(bodyLeft + bodyWidth, tailLeft + tailWidth);
      tooltip.style.transformOrigin = `${(minX + maxX) / 2}px ${
        -(bodyHeight + tailHeight) / 2
      }px`;
    }
  }

  function revealOnboardingPrizesTooltip() {
    if (!isOnboardingPrizesHintActive() || !onboardingPrizesTooltipEl) return;
    onboardingPrizesTooltipEl.classList.remove("is-visible");
    onboardingPrizesTooltipEl.hidden = false;
    onboardingPrizesTooltipEl.setAttribute("aria-hidden", "false");
    layoutOnboardingPrizesTooltip();
    requestAnimationFrame(() => {
      layoutOnboardingPrizesTooltip();
      requestAnimationFrame(() => {
        if (!isOnboardingPrizesHintActive() || !onboardingPrizesTooltipEl) return;
        onboardingPrizesTooltipEl.classList.add("is-visible");
      });
    });
  }

  function startOnboardingPrizesHint() {
    const app = document.querySelector(".app");
    if (!app) return;

    app.classList.add("is-onboarding-prizes-hint");
    window.clearTimeout(onboardingPrizesHintTimer);
    onboardingPrizesHintTimer = window.setTimeout(() => {
      onboardingPrizesHintTimer = null;
      if (!isOnboardingPrizesHintActive()) return;
      revealOnboardingPrizesTooltip();
    }, ONBOARDING_PRIZES_HINT_DELAY_MS);
  }

  async function hideOnboardingPrizesHint(options = {}) {
    const animate = options.animate !== false;
    const app = document.querySelector(".app");
    const tooltip = onboardingPrizesTooltipEl;
    const hintActive = Boolean(app?.classList.contains("is-onboarding-prizes-hint"));
    const tooltipVisible = Boolean(tooltip && !tooltip.hidden);

    window.clearTimeout(onboardingPrizesHintTimer);
    onboardingPrizesHintTimer = null;

    if (!hintActive && !tooltipVisible) return;
    if (onboardingPrizesHintHiding && animate) return;

    if (!animate) {
      onboardingPrizesHintHiding = false;
      app?.classList.remove("is-onboarding-prizes-hint");
      if (tooltip) {
        tooltip.classList.remove("is-visible");
        tooltip.hidden = true;
        tooltip.setAttribute("aria-hidden", "true");
      }
      return;
    }

    onboardingPrizesHintHiding = true;
    tooltip?.classList.remove("is-visible");
    await waitRaffleDelay(ONBOARDING_PRIZES_TOOLTIP_MS);
    app?.classList.remove("is-onboarding-prizes-hint");
    if (tooltip) {
      tooltip.hidden = true;
      tooltip.setAttribute("aria-hidden", "true");
    }
    onboardingPrizesHintHiding = false;
  }

  function handlePrizesHintPointerDown() {
    if (!partnerRaffleTooltipEl?.hidden) {
      void hidePartnerRaffleTooltip();
    }
    if (!isOnboardingPrizesHintActive()) return;
    void hideOnboardingPrizesHint();
  }

  function layoutPartnerRaffleTooltip() {
    const tooltip = partnerRaffleTooltipEl;
    const tail = tooltip?.querySelector(".onboarding-prizes-tooltip__tail");
    const body = tooltip?.querySelector(".onboarding-prizes-tooltip__body");
    if (!tooltip || !tail || tooltip.hidden || !drawsTabEl || !frameEl) return;

    const frameRect = frameEl.getBoundingClientRect();
    const tabRect = drawsTabEl.getBoundingClientRect();
    const tailWidth = tail.offsetWidth || 30;
    const tailHeight = tail.offsetHeight || 12;
    tooltip.style.bottom = `${frameRect.bottom - tabRect.top + 8}px`;
    tail.style.left = `${
      tabRect.left + tabRect.width / 2 - frameRect.left - tailWidth / 2
    }px`;

    if (body) {
      const bodyWidth = body.offsetWidth;
      const bodyHeight = body.offsetHeight;
      const frameWidth = frameRect.width;
      const tailCenter = tabRect.left + tabRect.width / 2 - frameRect.left;
      let bodyLeft = tailCenter - bodyWidth / 2;
      bodyLeft = Math.max(16, Math.min(bodyLeft, frameWidth - 16 - bodyWidth));
      body.style.left = `${bodyLeft}px`;
      body.style.right = "auto";
      body.style.transform = "none";

      const tailLeft = parseFloat(tail.style.left) || 0;
      const minX = Math.min(bodyLeft, tailLeft);
      const maxX = Math.max(bodyLeft + bodyWidth, tailLeft + tailWidth);
      tooltip.style.transformOrigin = `${(minX + maxX) / 2}px ${
        -(bodyHeight + tailHeight) / 2
      }px`;
    }
  }

  function revealPartnerRaffleTooltip() {
    if (!partnerRaffleTooltipEl) return;
    partnerRaffleTooltipEl.classList.remove("is-visible");
    partnerRaffleTooltipEl.hidden = false;
    partnerRaffleTooltipEl.setAttribute("aria-hidden", "false");
    layoutPartnerRaffleTooltip();
    requestAnimationFrame(() => {
      layoutPartnerRaffleTooltip();
      requestAnimationFrame(() => {
        if (!partnerRaffleTooltipEl || partnerRaffleTooltipEl.hidden) return;
        partnerRaffleTooltipEl.classList.add("is-visible");
      });
    });
  }

  function startPartnerRaffleTooltip() {
    window.clearTimeout(partnerRaffleTooltipTimer);
    partnerRaffleTooltipTimer = window.setTimeout(() => {
      partnerRaffleTooltipTimer = null;
      revealPartnerRaffleTooltip();
    }, ONBOARDING_PRIZES_HINT_DELAY_MS);
  }

  async function hidePartnerRaffleTooltip(options = {}) {
    const animate = options.animate !== false;
    const tooltip = partnerRaffleTooltipEl;
    window.clearTimeout(partnerRaffleTooltipTimer);
    partnerRaffleTooltipTimer = null;
    if (!tooltip || tooltip.hidden) return;
    if (partnerRaffleTooltipHiding && animate) return;

    if (!animate) {
      partnerRaffleTooltipHiding = false;
      tooltip.classList.remove("is-visible");
      tooltip.hidden = true;
      tooltip.setAttribute("aria-hidden", "true");
      return;
    }

    partnerRaffleTooltipHiding = true;
    tooltip.classList.remove("is-visible");
    await waitRaffleDelay(ONBOARDING_PRIZES_TOOLTIP_MS);
    tooltip.hidden = true;
    tooltip.setAttribute("aria-hidden", "true");
    partnerRaffleTooltipHiding = false;
  }

  async function claimOnboardingTrainingReward(source) {
    if (isOnboardingTrainingTaskClaiming || isOnboardingTrainingTaskClaimed) return;

    const cardEl = getOnboardingTrainingCardEl();
    if (!cardEl) return;

    isOnboardingTrainingTaskClaiming = true;
    cardEl.style.pointerEvents = "none";

    if (source === "sheet" && isTaskSheetOpen()) {
      await closeTaskSheet({ animateClose: true });
    }

    const giftIcon = cardEl.querySelector(
      '.raffle-task-card__reward-item[data-reward="gift"] .raffle-task-card__reward-icon'
    );
    const prizesIcon = getGiftIconEl();

    const giftFly = giftIcon
      ? runCoinsToBadgeAnimation(giftIcon, {
          targetIcon: prizesIcon,
          src: ONBOARDING_TASK_GIFT_SRC,
          count: 1,
        })
      : null;

    await (giftFly?.halfway ?? Promise.resolve());

    isOnboardingTrainingTaskClaimed = true;

    await Promise.all([
      animateTaskCardRemove(cardEl),
      (giftFly?.firstArrival ?? Promise.resolve()).then(() => {
        setPrizesTabDot(true);
      }),
    ]);

    isOnboardingTrainingTaskClaiming = false;
    syncOnboardingTrainingTask();
    startOnboardingPrizesHint();
  }

  function updateTaskSheetContent(cardEl, options = {}) {
    const title = cardEl.querySelector(".raffle-task-card__title")?.textContent?.trim() ?? "";
    const date = cardEl.querySelector(".raffle-task-card__date")?.textContent?.trim() ?? "";
    const sheetSubtitle = cardEl.dataset.taskSheetSubtitle?.trim() ?? "";
    const showAction = cardEl.dataset.taskSheetAction === "true";
    const rewardReady = isTaskRewardReady(cardEl);
    const rewardType = getTaskRewardType(cardEl);
    const rewardAmount = getTaskRewardAmount(cardEl);
    const rewardIconSrc = getTaskCardRewardIcon(cardEl)?.getAttribute("src") ?? "";

    if (!options.skipBadge) {
      if (taskSheetBadgeEl) {
        taskSheetBadgeEl.classList.toggle("is-reward-ready", rewardReady);
      }
      if (taskSheetBadgeIconEl) {
        taskSheetBadgeIconEl.hidden = rewardReady;
        taskSheetBadgeIconEl.style.opacity = "";
      }
      if (taskSheetBadgeDateEl) {
        if (cardEl.dataset.taskId === "onboarding") {
          const claimUntil = cardEl
            .querySelector(".raffle-task-card__claim-until")
            ?.textContent?.trim();
          taskSheetBadgeDateEl.textContent = claimUntil || "Заберите до 30 ноября";
        } else {
          taskSheetBadgeDateEl.textContent = rewardReady ? TASK_REWARD_READY_TEXT : date;
        }
        taskSheetBadgeDateEl.style.opacity = "1";
      }
    }
    if (taskSheetTitleEl) {
      taskSheetTitleEl.textContent = title;
    }
    if (taskSheetSubtitleEl) {
      if (sheetSubtitle) {
        taskSheetSubtitleEl.textContent = sheetSubtitle;
        taskSheetSubtitleEl.hidden = false;
      } else {
        taskSheetSubtitleEl.textContent = "";
        taskSheetSubtitleEl.hidden = true;
      }
    }
    if (taskSheetRewardTicketEl) {
      const showTicket = cardEl.dataset.taskId === "2";
      taskSheetRewardTicketEl.hidden = !showTicket;
    }
    if (taskSheetRewardOnboardingPrizeEl) {
      taskSheetRewardOnboardingPrizeEl.hidden = cardEl.dataset.taskId !== "onboarding";
    }
    if (taskSheetRewardMainEl) {
      taskSheetRewardMainEl.hidden = cardEl.dataset.taskId === "onboarding";
    }
    if (taskSheetRewardIconEl && rewardIconSrc) {
      taskSheetRewardIconEl.src = rewardIconSrc;
    }
    if (cardEl.dataset.taskId === "onboarding") {
      if (taskSheetRewardNoteEl) {
        taskSheetRewardNoteEl.textContent = "Выдадим сразу";
      }
    } else {
      if (taskSheetRewardLabelEl) {
        taskSheetRewardLabelEl.textContent = formatTaskRewardLabel(rewardAmount, rewardType);
      }
      if (taskSheetRewardNoteEl) {
        taskSheetRewardNoteEl.textContent = "Зачислим сразу";
      }
    }
    if (taskSheetActionEl) {
      if (rewardReady) {
        taskSheetActionEl.hidden = false;
        taskSheetActionEl.textContent =
          cardEl.dataset.taskSheetClaim || TASK_CLAIM_BUTTON_TEXT;
      } else {
        taskSheetActionEl.textContent = "Выполнить";
        taskSheetActionEl.hidden = !showAction;
      }
    }
  }

  function openTaskSheet(cardEl) {
    if (!taskSheetEl || !taskSheetBackdropEl || !taskSheetPanelEl || !cardEl || isTaskSheetOpen()) {
      return;
    }

    activeTaskSheetCard = cardEl;
    updateTaskSheetContent(cardEl);

    taskSheetEl.hidden = false;
    taskSheetBackdropEl.hidden = false;
    taskSheetEl.classList.remove("is-closing");
    taskSheetBackdropEl.classList.remove("is-closing");
    taskSheetPanelEl.classList.remove("is-dragging");
    taskSheetPanelEl.style.transform = "";
    taskSheetEl.setAttribute("aria-hidden", "false");
    taskSheetBackdropEl.setAttribute("aria-hidden", "false");
    rafflePageEl?.classList.add("task-sheet-open");
    setAppSheetChrome(true);

    requestAnimationFrame(() => {
      taskSheetEl.classList.add("is-open");
      taskSheetBackdropEl.classList.add("is-visible");
    });
  }

  function closeTaskSheet(options = {}) {
    if (!taskSheetEl || !taskSheetBackdropEl) {
      return Promise.resolve();
    }
    if (!taskSheetEl.classList.contains("is-open") && !taskSheetEl.classList.contains("is-closing")) {
      return Promise.resolve();
    }

    const animateClose = options.animateClose !== false;

    rafflePageEl?.classList.remove("task-sheet-open");
    taskSheetBackdropEl.classList.remove("is-visible");
    setAppSheetChrome(false, animateClose);

    if (animateClose) {
      taskSheetEl.classList.add("is-closing");
      taskSheetEl.classList.remove("is-open");
      taskSheetBackdropEl.classList.add("is-closing");
      taskSheetPanelEl?.classList.remove("is-dragging");
      if (taskSheetPanelEl) {
        taskSheetPanelEl.style.transform = "";
      }
      return new Promise((resolve) => {
        window.setTimeout(() => {
          finishTaskSheetClose();
          resolve();
        }, RESULT_SHEET_CLOSE_MS);
      });
    }

    taskSheetEl.classList.remove("is-open", "is-closing");
    taskSheetBackdropEl.classList.remove("is-visible", "is-closing");
    finishTaskSheetClose();
    return Promise.resolve();
  }

  function initTaskSheet() {
    let dragStartY = 0;
    let isDragging = false;
    let activePointerId = null;

    const finishDrag = (clientY) => {
      if (!isDragging || !taskSheetPanelEl) return;
      isDragging = false;
      activePointerId = null;
      taskSheetPanelEl.classList.remove("is-dragging");

      const delta = Math.max(0, clientY - dragStartY);
      if (delta > taskSheetPanelEl.offsetHeight * 0.25) {
        taskSheetPanelEl.style.transform = "";
        closeTaskSheet({ animateClose: true });
        return;
      }

      taskSheetPanelEl.style.transform = "";
    };

    document.querySelectorAll(".raffle-task-card[data-task-sheet]").forEach((cardEl) => {
      cardEl.addEventListener("click", () => {
        openTaskSheet(cardEl);
      });

      cardEl.querySelector(".raffle-task-card__claim")?.addEventListener("click", (event) => {
        event.stopPropagation();
        if (cardEl.dataset.taskId === "onboarding") {
          if (isOnboardingTrainingTaskClaimed || isOnboardingTrainingTaskClaiming) return;
          void claimOnboardingTrainingReward("card");
          return;
        }
        if (
          !isTask2RewardReady ||
          isTask2RewardClaimed ||
          isTask2ClaimAnimating ||
          cardEl.dataset.taskId !== "2"
        ) {
          return;
        }
        void claimTask2Reward("card");
      });
    });

    taskSheetCloseEl?.addEventListener("click", () => {
      closeTaskSheet({ animateClose: true });
    });

    taskSheetActionEl?.addEventListener("click", () => {
      if (!activeTaskSheetCard || taskSheetActionEl.disabled) {
        return;
      }

      if (activeTaskSheetCard.dataset.taskId === "onboarding") {
        if (!isOnboardingTrainingTaskClaimed && !isOnboardingTrainingTaskClaiming) {
          void claimOnboardingTrainingReward("sheet");
        }
        return;
      }

      if (activeTaskSheetCard.dataset.taskId !== "2") {
        return;
      }

      if (isTask2RewardReady && !isTask2RewardClaimed && !isTask2ClaimAnimating) {
        void claimTask2Reward("sheet");
        return;
      }

      if (!isTask2RewardReady) {
        void runTaskExecuteStubFlow();
      }
    });

    taskSheetBackdropEl?.addEventListener("click", () => {
      closeTaskSheet({ animateClose: true });
    });

    taskSheetBarEl?.addEventListener("pointerdown", (event) => {
      if (!isTaskSheetOpen() || !taskSheetPanelEl) return;
      isDragging = true;
      activePointerId = event.pointerId;
      dragStartY = event.clientY;
      taskSheetPanelEl.classList.add("is-dragging");
      taskSheetBarEl.setPointerCapture(event.pointerId);
      event.preventDefault();
    });

    taskSheetBarEl?.addEventListener("pointermove", (event) => {
      if (!isDragging || event.pointerId !== activePointerId || !taskSheetPanelEl) return;
      const offset = Math.max(0, event.clientY - dragStartY);
      taskSheetPanelEl.style.transform = "translateY(" + offset + "px)";
    });

    taskSheetBarEl?.addEventListener("pointerup", (event) => {
      if (event.pointerId !== activePointerId) return;
      finishDrag(event.clientY);
    });

    taskSheetBarEl?.addEventListener("pointercancel", (event) => {
      if (event.pointerId !== activePointerId) return;
      finishDrag(event.clientY);
    });
  }

  function isOnboardingRulesSheetOpen() {
    return (
      onboardingRulesSheetEl?.classList.contains("is-open") ||
      onboardingRulesSheetEl?.classList.contains("is-closing") ||
      false
    );
  }

  function finishOnboardingRulesSheetClose() {
    onboardingRulesSheetEl?.classList.remove("is-closing");
    onboardingRulesBackdropEl?.classList.remove("is-closing");
    onboardingRulesPanelEl?.classList.remove("is-dragging");
    if (onboardingRulesPanelEl) {
      onboardingRulesPanelEl.style.transform = "";
    }
    if (onboardingRulesSheetEl) {
      onboardingRulesSheetEl.hidden = true;
      onboardingRulesSheetEl.setAttribute("aria-hidden", "true");
    }
    if (onboardingRulesBackdropEl) {
      onboardingRulesBackdropEl.hidden = true;
      onboardingRulesBackdropEl.setAttribute("aria-hidden", "true");
    }
  }

  function openOnboardingRulesSheet() {
    if (
      !onboardingRulesSheetEl ||
      !onboardingRulesBackdropEl ||
      !onboardingRulesPanelEl ||
      isOnboardingRulesSheetOpen()
    ) {
      return;
    }

    if (onboardingRulesBodyEl) {
      onboardingRulesBodyEl.scrollTop = 0;
    }

    onboardingRulesSheetEl.hidden = false;
    onboardingRulesBackdropEl.hidden = false;
    onboardingRulesSheetEl.classList.remove("is-closing");
    onboardingRulesBackdropEl.classList.remove("is-closing");
    onboardingRulesPanelEl.classList.remove("is-dragging");
    onboardingRulesPanelEl.style.transform = "";
    onboardingRulesSheetEl.setAttribute("aria-hidden", "false");
    onboardingRulesBackdropEl.setAttribute("aria-hidden", "false");

    requestAnimationFrame(() => {
      onboardingRulesSheetEl.classList.add("is-open");
      onboardingRulesBackdropEl.classList.add("is-visible");
    });
  }

  function closeOnboardingRulesSheet(options = {}) {
    if (!onboardingRulesSheetEl || !onboardingRulesBackdropEl) {
      return;
    }
    if (
      !onboardingRulesSheetEl.classList.contains("is-open") &&
      !onboardingRulesSheetEl.classList.contains("is-closing")
    ) {
      return;
    }

    const animateClose = options.animateClose !== false;

    onboardingRulesBackdropEl.classList.remove("is-visible");

    if (animateClose) {
      onboardingRulesSheetEl.classList.add("is-closing");
      onboardingRulesSheetEl.classList.remove("is-open");
      onboardingRulesBackdropEl.classList.add("is-closing");
      onboardingRulesPanelEl?.classList.remove("is-dragging");
      if (onboardingRulesPanelEl) {
        onboardingRulesPanelEl.style.transform = "";
      }
      window.setTimeout(finishOnboardingRulesSheetClose, RESULT_SHEET_CLOSE_MS);
      return;
    }

    onboardingRulesSheetEl.classList.remove("is-open", "is-closing");
    onboardingRulesBackdropEl.classList.remove("is-visible", "is-closing");
    finishOnboardingRulesSheetClose();
  }

  function initOnboardingRulesSheet() {
    let dragStartY = 0;
    let isDragging = false;
    let activePointerId = null;

    const finishDrag = (clientY) => {
      if (!isDragging || !onboardingRulesPanelEl) return;
      isDragging = false;
      activePointerId = null;
      onboardingRulesPanelEl.classList.remove("is-dragging");

      const delta = Math.max(0, clientY - dragStartY);
      if (delta > onboardingRulesPanelEl.offsetHeight * 0.25) {
        onboardingRulesPanelEl.style.transform = "";
        closeOnboardingRulesSheet({ animateClose: true });
        return;
      }

      onboardingRulesPanelEl.style.transform = "";
    };

    onboardingRulesCloseEl?.addEventListener("click", () => {
      closeOnboardingRulesSheet({ animateClose: true });
    });

    onboardingRulesBackdropEl?.addEventListener("click", () => {
      closeOnboardingRulesSheet({ animateClose: true });
    });

    onboardingRulesBarEl?.addEventListener("pointerdown", (event) => {
      if (!isOnboardingRulesSheetOpen() || !onboardingRulesPanelEl) return;
      isDragging = true;
      activePointerId = event.pointerId;
      dragStartY = event.clientY;
      onboardingRulesPanelEl.classList.add("is-dragging");
      onboardingRulesBarEl.setPointerCapture(event.pointerId);
      event.preventDefault();
    });

    onboardingRulesBarEl?.addEventListener("pointermove", (event) => {
      if (
        !isDragging ||
        event.pointerId !== activePointerId ||
        !onboardingRulesPanelEl
      ) {
        return;
      }
      const offset = Math.max(0, event.clientY - dragStartY);
      onboardingRulesPanelEl.style.transform = "translateY(" + offset + "px)";
    });

    onboardingRulesBarEl?.addEventListener("pointerup", (event) => {
      if (event.pointerId !== activePointerId) return;
      finishDrag(event.clientY);
    });

    onboardingRulesBarEl?.addEventListener("pointercancel", (event) => {
      if (event.pointerId !== activePointerId) return;
      finishDrag(event.clientY);
    });
  }

  let onboardingTaskTooltipTimer = null;

  function prepareOnboardingNotifyDim() {
    document.querySelector(".app")?.classList.add("is-onboarding-notify-dim");
  }

  function isOnboardingTaskHintActive() {
    return Boolean(
      document.querySelector(".app")?.classList.contains("is-onboarding-task-hint")
    );
  }

  function layoutOnboardingTaskTooltip() {
    const tooltip = onboardingTaskTooltipEl;
    const tail = tooltip?.querySelector(".onboarding-task-tooltip__tail");
    const body = tooltip?.querySelector(".onboarding-task-tooltip__body");
    if (!tooltip || !tail || tooltip.hidden || !raffleTabEl || !frameEl) return;

    const frameRect = frameEl.getBoundingClientRect();
    const tabRect = raffleTabEl.getBoundingClientRect();
    const tailWidth = tail.offsetWidth || 30;
    const tailHeight = tail.offsetHeight || 12;
    tooltip.style.bottom = `${frameRect.bottom - tabRect.top + 8}px`;
    tail.style.left = `${
      tabRect.left + tabRect.width / 2 - frameRect.left - tailWidth / 2
    }px`;

    if (body) {
      const bodyLeft = 16;
      const bodyWidth = body.offsetWidth;
      const bodyHeight = body.offsetHeight;
      const tailLeft = parseFloat(tail.style.left) || 0;
      const minX = Math.min(bodyLeft, tailLeft);
      const maxX = Math.max(bodyLeft + bodyWidth, tailLeft + tailWidth);
      tooltip.style.transformOrigin = `${(minX + maxX) / 2}px ${
        -(bodyHeight + tailHeight) / 2
      }px`;
    }
  }

  function prepareOnboardingTaskHint() {
    prepareOnboardingNotifyDim();
    const app = document.querySelector(".app");
    app?.classList.add("is-onboarding-task-hint");
    window.clearTimeout(onboardingTaskTooltipTimer);
    onboardingTaskTooltipTimer = null;
    if (onboardingTaskTooltipEl) {
      onboardingTaskTooltipEl.classList.remove("is-visible");
      onboardingTaskTooltipEl.hidden = true;
      onboardingTaskTooltipEl.setAttribute("aria-hidden", "true");
    }
  }

  function revealOnboardingTaskTooltip() {
    if (!isOnboardingTaskHintActive() || !onboardingTaskTooltipEl) return;
    window.clearTimeout(onboardingTaskTooltipTimer);
    onboardingTaskTooltipTimer = window.setTimeout(() => {
      onboardingTaskTooltipTimer = null;
      if (!isOnboardingTaskHintActive() || !onboardingTaskTooltipEl) return;
      onboardingTaskTooltipEl.classList.remove("is-visible");
      onboardingTaskTooltipEl.hidden = false;
      onboardingTaskTooltipEl.setAttribute("aria-hidden", "false");
      layoutOnboardingTaskTooltip();
      requestAnimationFrame(() => {
        layoutOnboardingTaskTooltip();
        requestAnimationFrame(() => {
          if (!isOnboardingTaskHintActive() || !onboardingTaskTooltipEl) return;
          onboardingTaskTooltipEl.classList.add("is-visible");
        });
      });
    }, ONBOARDING_TASK_TOOLTIP_DELAY_MS);
  }

  function hideOnboardingTaskHint() {
    window.clearTimeout(onboardingTaskTooltipTimer);
    onboardingTaskTooltipTimer = null;
    const app = document.querySelector(".app");
    app?.classList.remove("is-onboarding-task-hint", "is-onboarding-notify-dim");
    if (onboardingTaskTooltipEl) {
      onboardingTaskTooltipEl.classList.remove("is-visible");
      onboardingTaskTooltipEl.hidden = true;
      onboardingTaskTooltipEl.setAttribute("aria-hidden", "true");
    }
  }

  function prepareWordNotGuessedProgress() {
    fifthWordPanelIndex = 0;
    resetProgressStageToDefault();
    clearProgressAnimTimers();

    WIN_PROGRESS_WORDS[0] = "АРТЕМ";
    for (let i = 1; i < WIN_PROGRESS_WORDS.length; i += 1) {
      WIN_PROGRESS_WORDS[i] = null;
    }

    renderWinProgress();
    resetProgressStickers();
  }

  function resetProgressStickers() {
    getActiveWinProgress()?.querySelectorAll(".win-progress__sticker").forEach((sticker) => {
      sticker.hidden = true;
      sticker.classList.remove("is-attaching");
    });
  }

  function attachPrizeSticker() {
    if (!shouldSplitPrizeLayers()) return;

    const sticker = getActiveWinProgress()?.querySelector(
      ".win-progress__col--prize .win-progress__sticker"
    );
    if (!sticker) return;

    sticker.hidden = false;
    sticker.classList.remove("is-attaching");
    void sticker.offsetWidth;
    sticker.classList.add("is-attaching");
  }

  function attachThematicSticker(slot) {
    if (!shouldAttachThematicSticker()) return;

    const progressEl = getActiveWinProgress();
    if (!progressEl) return;

    const cols = progressEl.querySelectorAll(
      ".win-progress__col:not(.win-progress__col--prize)"
    );
    const sticker = cols[slot]?.querySelector(".win-progress__sticker");
    if (!sticker) return;

    sticker.hidden = false;
    sticker.classList.remove("is-attaching");
    void sticker.offsetWidth;
    sticker.classList.add("is-attaching");
  }

  function initPrizesSegment() {
    const segmentEl = document.getElementById("prizes-segment");
    if (!segmentEl) return;

    const buttons = [
      ...segmentEl.querySelectorAll("[data-prizes-segment]"),
    ];
    const panels = [
      ...document.querySelectorAll("[data-prizes-panel]"),
    ];

    const setActive = (segmentId) => {
      segmentEl.dataset.active = segmentId;

      buttons.forEach((btn) => {
        const isActive = btn.dataset.prizesSegment === segmentId;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-selected", isActive ? "true" : "false");
      });

      panels.forEach((panel) => {
        panel.hidden = panel.dataset.prizesPanel !== segmentId;
      });
    };

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const segmentId = btn.dataset.prizesSegment;
        if (!segmentId || segmentEl.dataset.active === segmentId) return;
        setActive(segmentId);
      });
    });

    setPrizesSegmentActive = setActive;
    setActive(segmentEl.dataset.active || "available");
  }

  function initTabBar() {
    const navigableTabs = new Set(["game", "raffle", "draws", "prizes", "profile"]);

    document.querySelectorAll(".tab-bar .tab[data-tab]").forEach((tab) => {
      tab.addEventListener("click", () => {
        const tabId = tab.dataset.tab;
        if (!navigableTabs.has(tabId)) return;
        if (isOnboardingTaskHintActive() && tabId !== "raffle") return;
        if (tabId === "raffle" && raffleTabEl?.hidden) return;

        if (tabId === "raffle") {
          hideOnboardingTaskHint();
        }
        if (tabId === "prizes") {
          hideOnboardingPrizesHint({ animate: true });
        }

        activateTab(tabId);
        showAppScreen(tabId);

        if (tabId === "game") {
          updateLayout();
        }
      });
    });
  }

  function layoutMiniGrid() {
    const app = document.querySelector(".app");
    const gridArea = document.querySelector(".grid-area");
    const inner = document.querySelector(".main__inner");
    if (!gridArea) return;

    const sideMargin =
      parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--side-margin")) ||
      16;
    const inResult = Boolean(app?.classList.contains("scenario-normal-word"));

    let availW = 0;
    let availH = 0;

    if (inResult && gridArea.clientWidth > 0 && gridArea.clientHeight > 0) {
      availW = gridArea.clientWidth;
      availH = gridArea.clientHeight;
    } else if (inner && winPanelEl && !winPanelEl.hidden) {
      availW = inner.clientWidth - sideMargin * 2;
      availH =
        inner.clientHeight - winPanelEl.offsetHeight - MINI_GRID_MARGIN_TOP_PX;
    }

    if (availW <= 0 || availH <= 0) return;

    let cellH = (availH - (ROWS - 1) * MINI_GRID_GAP_PX) / ROWS;
    let cellW = (cellH * MINI_CELL_RATIO_W) / MINI_CELL_RATIO_H;
    const totalW = cellW * COLS + MINI_GRID_GAP_PX * (COLS - 1);

    if (totalW > availW) {
      cellW = (availW - MINI_GRID_GAP_PX * (COLS - 1)) / COLS;
      cellH = (cellW * MINI_CELL_RATIO_H) / MINI_CELL_RATIO_W;
    }

    cellW = Math.max(1, Math.floor(cellW));
    cellH = Math.max(1, Math.floor(cellH));

    gridArea.style.setProperty("--mini-cell-width", `${cellW}px`);
    gridArea.style.setProperty("--mini-cell-height", `${cellH}px`);
  }

  function updateLayout(options = {}) {
    if (onboardingActive) {
      updateOnboardingLayout();
      return;
    }

    const app = document.querySelector(".app");
    if (!options.force && !options.gameMode && app?.classList.contains("scenario-normal-word")) {
      layoutMiniGrid();
      return;
    }

    const gridArea = document.querySelector("#game-main .grid-area") ?? document.querySelector(".grid-area");
    if (!gridArea || !gridEl) return;

    const gap =
      parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--grid-gap")) || 6;

    let availW = gridArea.clientWidth;
    let availH = gridArea.clientHeight;

    if (availH <= 0 && mainEl && kbEl) {
      const styles = getComputedStyle(document.documentElement);
      const sideMargin =
        parseFloat(styles.getPropertyValue("--side-margin")) || 20;
      const gridKbMargin =
        parseFloat(styles.getPropertyValue("--grid-kb-margin")) || 24;
      const mainStyles = getComputedStyle(mainEl);

      availW = mainEl.clientWidth - sideMargin * 2;
      availH =
        mainEl.clientHeight -
        kbEl.offsetHeight -
        parseFloat(mainStyles.paddingTop || "0") -
        parseFloat(mainStyles.paddingBottom || "0") -
        8 -
        gridKbMargin -
        parseFloat(getComputedStyle(kbEl).paddingBottom || "0");
    } else if (options.gameMode && mainEl && kbEl) {
      const styles = getComputedStyle(document.documentElement);
      const sideMargin =
        parseFloat(styles.getPropertyValue("--side-margin")) || 20;
      const gridKbMargin =
        parseFloat(styles.getPropertyValue("--grid-kb-margin")) || 24;

      availW = mainEl.clientWidth - sideMargin * 2;
      availH =
        mainEl.clientHeight -
        kbEl.offsetHeight -
        8 -
        gridKbMargin -
        parseFloat(getComputedStyle(kbEl).paddingBottom || "0");
    }

    let cellW = (availW - (COLS - 1) * gap) / COLS;
    let cellH = (availH - (ROWS - 1) * gap) / ROWS;

    if (cellW > cellH * 1.2) cellW = cellH * 1.2;
    if (cellH > cellW * 1.1) cellH = cellW * 1.1;
    if (cellW > cellH * 1.2) cellW = cellH * 1.2;

    cellW = Math.floor(cellW);
    cellH = Math.floor(cellH);

    gridArea.style.setProperty("--cell-width", `${cellW}px`);
    gridArea.style.setProperty("--cell-height", `${cellH}px`);

    const row1 = kbEl?.querySelector(".kb-row");
    if (row1) {
      const keyW = (row1.clientWidth - 11 * 3) / 12;
      kbEl.style.setProperty("--kb-mid-pad", `${(keyW + 3) / 2}px`);
    }

    updateMainScrollFade();
  }

  function syncFrameViewportHeight() {
    if (!frameEl) return;

    const isMobileLayout = window.matchMedia("(max-width: 450px)").matches;
    if (!isMobileLayout) {
      frameEl.style.height = "";
      frameEl.style.maxHeight = "";
      document.documentElement.style.removeProperty("--app-height");
      return;
    }

    const visualHeight = Math.round(window.visualViewport?.height ?? window.innerHeight);
    const layoutHeight = Math.round(window.innerHeight);
    const bottomInset = readSafeAreaInset("bottom");
    const topInset = readSafeAreaInset("top");
    let height = layoutHeight - visualHeight <= bottomInset + 1 ? layoutHeight : visualHeight;
    const screenHeight = Math.round(
      window.innerWidth > window.innerHeight
        ? Math.min(window.screen.width, window.screen.height)
        : Math.max(window.screen.width, window.screen.height)
    );
    const standalone =
      window.navigator.standalone === true ||
      window.matchMedia("(display-mode: standalone)").matches;
    if (standalone || (screenHeight - height > 1 && screenHeight - height <= topInset + 2)) {
      height = Math.max(height, screenHeight);
    }
    document.documentElement.style.setProperty("--app-height", `${height}px`);
    frameEl.style.height = `${height}px`;
    frameEl.style.maxHeight = `${height}px`;
  }

  function readSafeAreaInset(side) {
    const probe = document.createElement("div");
    probe.style.cssText =
      `position:absolute;left:0;${side}:0;visibility:hidden;pointer-events:none;padding-${side}:env(safe-area-inset-${side}, 0px);`;
    document.body.appendChild(probe);
    const value = parseFloat(getComputedStyle(probe).getPropertyValue(`padding-${side}`)) || 0;
    probe.remove();
    return value;
  }

  function preventMobileZoomGestures() {
    if (!frameEl) return;

    let lastTouchEnd = 0;

    frameEl.addEventListener(
      "touchend",
      (event) => {
        const now = Date.now();
        if (now - lastTouchEnd <= 300) {
          event.preventDefault();
        }
        lastTouchEnd = now;
      },
      { passive: false }
    );

    frameEl.addEventListener(
      "gesturestart",
      (event) => {
        event.preventDefault();
      },
      { passive: false }
    );

    frameEl.addEventListener(
      "touchmove",
      (event) => {
        if (event.touches.length > 1) {
          event.preventDefault();
        }
      },
      { passive: false }
    );
  }

  function handleViewportChange() {
    syncFrameViewportHeight();
    updateLayout();
    layoutDayGame();
    syncActivePrizePosition();
    layoutResultSheetGrid();
    layoutOnboardingTaskTooltip();
    layoutOnboardingEnergyTooltip();
    layoutPrizeProgressTooltip();
  }

  function updateActionKeys() {
    const enterKey = kbEl?.querySelector(".key--enter");
    const backspaceKey = kbEl?.querySelector(".key--backspace");

    if (enterKey) {
      const enabled = curCol >= COLS && !gameOver && !isAnimating;
      enterKey.classList.toggle("is-enabled", enabled);
      enterKey.classList.toggle("is-disabled", !enabled);
    }

    if (backspaceKey) {
      const enabled = curCol > 0 && !gameOver && !isAnimating;
      backspaceKey.classList.toggle("is-enabled", enabled);
      backspaceKey.classList.toggle("is-disabled", !enabled);
    }
  }

  function showTooltip(message, duration = 1800) {
    if (!tooltipEl || !frameEl) return;

    const rowEl = getRowEl(curRow);
    if (!rowEl) return;

    const frameRect = frameEl.getBoundingClientRect();
    const rowRect = rowEl.getBoundingClientRect();

    tooltipEl.textContent = message;
    tooltipEl.style.top = `${rowRect.top - frameRect.top - 12}px`;
    tooltipEl.classList.add("is-visible");

    window.clearTimeout(showTooltip._timer);
    showTooltip._timer = window.setTimeout(() => {
      tooltipEl.classList.remove("is-visible");
    }, duration);
  }

  function shakeRow(row) {
    const rowEl = getRowEl(row);
    if (!rowEl) return;

    rowEl.classList.remove("shake");
    void rowEl.offsetWidth;
    rowEl.classList.add("shake");
    rowEl.addEventListener("animationend", () => rowEl.classList.remove("shake"), { once: true });
  }

  function showRowError(row) {
    for (let c = 0; c < COLS; c++) {
      getCell(row, c)?.classList.add("error");
    }
  }

  function clearRowError(row) {
    for (let c = 0; c < COLS; c++) {
      getCell(row, c)?.classList.remove("error");
    }
  }

  function evaluateGuess(guess) {
    const answerArr = ANSWER.split("");
    const status = Array(COLS).fill("absent");

    for (let i = 0; i < COLS; i++) {
      if (guess[i] === answerArr[i]) {
        status[i] = "correct";
        answerArr[i] = null;
      }
    }

    for (let i = 0; i < COLS; i++) {
      if (status[i] === "correct") continue;
      const idx = answerArr.indexOf(guess[i]);
      if (idx !== -1) {
        status[i] = "present";
        answerArr[idx] = null;
      }
    }

    return status;
  }

  function updateKeyboardKey(letter, state) {
    const key = kbEl?.querySelector(`[data-key="${letter}"]`);
    if (!key || key.classList.contains("key--action")) return;

    const rank = { absent: 0, present: 1, correct: 2 };
    const current =
      key.classList.contains("correct") ? "correct" :
      key.classList.contains("present") ? "present" :
      key.classList.contains("absent") ? "absent" : null;

    if (!current || rank[state] > rank[current]) {
      key.classList.remove("absent", "present", "correct");
      key.classList.add(state);
    }
  }

  function playWinScaleAnimation(row) {
    return new Promise((resolve) => {
      isAnimating = true;
      updateActionKeys();

      for (let col = 0; col < COLS; col++) {
        const cell = getCell(row, col);
        if (!cell) continue;
        cell.style.setProperty("--win-col", String(col));
        cell.classList.add("win-scale");
      }

      const totalMs = (COLS - 1) * 100 + 1000;
      window.setTimeout(() => {
        document.querySelectorAll(".cell.win-scale").forEach((cell) => cell.classList.remove("win-scale"));
        isAnimating = false;
        updateActionKeys();
        resolve();
      }, totalMs);
    });
  }

  function placeholderMarkup() {
    return (
      '<div class="win-progress__placeholder" aria-hidden="true">' +
      "<span></span><span></span><span></span><span></span><span></span>" +
      "</div>"
    );
  }

  function applyProgressVisuals(progressEl, completedSteps) {
    if (!progressEl) return;

    progressEl
      .querySelectorAll(".win-progress__col:not(.win-progress__col--prize)")
      .forEach((col, index) => {
        const step = col.querySelector(".win-progress__step");
        const fills = col.querySelectorAll(".win-progress__badge-fill");
        const text = col.querySelector(".win-progress__badge-text");
        const isDone = index < completedSteps;

        step?.classList.toggle("win-progress__step--done", isDone);

        fills.forEach((fill) => {
          fill.classList.remove("is-transitioning");
          fill.style.transform = isDone ? "scaleX(1)" : "scaleX(0)";
        });
        if (text) {
          text.classList.remove("is-transitioning");
          text.style.color = isDone ? "#333333" : "#7a7a7b";
        }
      });

    progressEl.querySelectorAll(".win-progress__line-fill").forEach((fill, index) => {
      fill.classList.remove("is-transitioning", "is-transitioning--slow");
      fill.style.width = `${lineFillPercent(index, completedSteps)}%`;
    });

    const connector = progressEl.querySelector(".win-progress__prize-connector-fill");
    if (connector) {
      connector.classList.remove("is-transitioning", "is-transitioning--slow");
      connector.style.width = "0%";
    }

    const anchorFill = progressEl.querySelector(".win-progress__prize-anchor-fill");
    const anchor = progressEl.querySelector(".win-progress__prize-anchor");
    if (anchorFill) {
      anchorFill.classList.remove("is-transitioning", "is-transitioning--slow");
      anchorFill.style.transform = "scaleX(0)";
    }
    anchor?.classList.remove("is-filled");
  }

  function applyPanelPlaceholders(progressEl) {
    if (!progressEl) return;

    progressEl.querySelectorAll(".win-progress__label").forEach((label) => {
      label.innerHTML = placeholderMarkup();
    });
  }

  function waitTransition(el, propertyName) {
    return new Promise((resolve) => {
      if (!el) {
        resolve();
        return;
      }

      const durationSec = parseFloat(getComputedStyle(el).transitionDuration) || 0;
      if (durationSec <= 0) {
        resolve();
        return;
      }

      const fallbackMs = Math.ceil(durationSec * 1000) + 40;
      let done = false;

      const finish = () => {
        if (done) return;
        done = true;
        el.removeEventListener("transitionend", onEnd);
        resolve();
      };

      const onEnd = (event) => {
        if (event.target !== el || event.propertyName !== propertyName) return;
        finish();
      };

      el.addEventListener("transitionend", onEnd);
      progressAnimTimers.push(window.setTimeout(finish, fallbackMs));
    });
  }

  function getCompletedCount() {
    return WIN_PROGRESS_WORDS.filter(Boolean).length;
  }

  function lineFillPercent(lineIndex, completedSteps) {
    if (completedSteps <= 0) return 0;
    if (lineIndex < completedSteps - 1) return 100;
    if (lineIndex === completedSteps - 1) return 50;
    return 0;
  }

  function clearProgressAnimTimers() {
    progressAnimTimers.forEach((id) => window.clearTimeout(id));
    progressAnimTimers = [];
  }

  function scheduleProgressPhase(fn, delay) {
    progressAnimTimers.push(window.setTimeout(fn, delay));
  }

  function getLineFill(lineIndex) {
    return getActiveWinProgress()?.querySelectorAll(".win-progress__line-fill")[lineIndex];
  }

  function getConnectorFill() {
    return getActiveWinProgress()?.querySelector(".win-progress__prize-connector-fill");
  }

  function getPrizeAnchor() {
    return getActiveWinProgress()?.querySelector(".win-progress__prize-anchor");
  }

  function getAnchorFill() {
    return getPrizeAnchor()?.querySelector(".win-progress__prize-anchor-fill");
  }

  function getProgressBadgeFlySource(slot) {
    const progressEl = getActiveWinProgress();
    if (!progressEl) return null;

    const cols = progressEl.querySelectorAll(".win-progress__col:not(.win-progress__col--prize)");
    return cols[slot]?.querySelector(".win-progress__badge") ?? null;
  }

  function setAnchorFill(scale, animate, slow) {
    const anchor = getPrizeAnchor();
    const fill = getAnchorFill();
    if (!anchor || !fill) return;

    fill.classList.remove("is-transitioning", "is-transitioning--slow");
    if (animate) {
      fill.classList.add(slow ? "is-transitioning--slow" : "is-transitioning");
    }
    void fill.offsetWidth;
    fill.style.transform = `scaleX(${scale})`;
    anchor.classList.toggle("is-filled", scale >= 1);
  }

  function setConnectorFill(percent, animate, slow) {
    const el = getConnectorFill();
    if (!el) return;

    el.classList.remove("is-transitioning", "is-transitioning--slow");
    if (animate) {
      el.classList.add(slow ? "is-transitioning--slow" : "is-transitioning");
    }
    void el.offsetWidth;
    el.style.width = `${percent}%`;
  }

  function setLineFill(lineIndex, percent, animate, slow) {
    const el = getLineFill(lineIndex);
    if (!el) return;

    el.classList.remove("is-transitioning", "is-transitioning--slow");
    if (animate) {
      el.classList.add(slow ? "is-transitioning--slow" : "is-transitioning");
    }
    void el.offsetWidth;
    el.style.width = `${percent}%`;
  }

  function setBadgeFillScale(slot, scale, animate) {
    const cols = getActiveWinProgress()?.querySelectorAll(
      ".win-progress__col:not(.win-progress__col--prize)"
    );
    const col = cols?.[slot];
    const fills = col?.querySelectorAll(".win-progress__badge-fill");
    const text = col?.querySelector(".win-progress__badge-text");
    if (!fills?.length) return;

    fills.forEach((fill) => {
      fill.classList.toggle("is-transitioning", animate);
      if (!animate) {
        fill.style.transform = `scaleX(${scale})`;
      } else {
        void fill.offsetWidth;
        fill.style.transform = `scaleX(${scale})`;
      }
    });

    if (text) {
      if (animate) {
        text.classList.add("is-transitioning");
        void text.offsetWidth;
        text.style.color = scale >= 1 ? "#333333" : "#7a7a7b";
      } else {
        text.classList.remove("is-transitioning");
        text.style.color = scale >= 1 ? "#333333" : "#7a7a7b";
      }
    }
  }

  function setProgressLines(completedSteps) {
    const progressEl = getActiveWinProgress();
    if (!progressEl) return;

    if (isFifthWordScenario() && progressEl.dataset.fifthToPrize === "pending") {
      progressEl.querySelectorAll(".win-progress__line-fill").forEach((fill, index) => {
        fill.classList.remove("is-transitioning", "is-transitioning--slow");
        fill.style.width = index < 3 ? "100%" : "50%";
      });
      setConnectorFill(0, false);
      setAnchorFill(0, false);
      return;
    }

    progressEl.querySelectorAll(".win-progress__line-fill").forEach((fill, index) => {
      fill.classList.remove("is-transitioning", "is-transitioning--slow");
      fill.style.width = `${lineFillPercent(index, completedSteps)}%`;
    });

    const connector = getConnectorFill();
    if (connector) {
      connector.classList.remove("is-transitioning", "is-transitioning--slow");
      connector.style.width = "0%";
    }

    setAnchorFill(0, false);
  }

  function setProgressBadges(completedSteps) {
    const progressEl = getActiveWinProgress();
    if (!progressEl) return;

    progressEl
      .querySelectorAll(".win-progress__col:not(.win-progress__col--prize)")
      .forEach((col, index) => {
        const step = col.querySelector(".win-progress__step");
        const fills = col.querySelectorAll(".win-progress__badge-fill");
        const text = col.querySelector(".win-progress__badge-text");
        const isDone = index < completedSteps;

        step?.classList.toggle("win-progress__step--done", isDone);

        fills.forEach((fill) => {
          fill.classList.remove("is-transitioning");
          fill.style.transform = isDone ? "scaleX(1)" : "scaleX(0)";
        });
        if (text) {
          text.classList.remove("is-transitioning");
          text.style.color = isDone ? "#333333" : "#7a7a7b";
        }
      });
  }

  function setProgressLabel(col, word) {
    const label = col.querySelector(".win-progress__label");
    if (!label) return;

    label.innerHTML = word
      ? `<span class="win-progress__word">${word}</span>`
      : placeholderMarkup();
  }

  function renderWinProgress() {
    const progressEl = getActiveWinProgress();
    if (!progressEl) return;

    const completed = isWordNotGuessedScenario()
      ? 1
      : isFifthWordScenario()
        ? fifthWordPanelIndex === 0
          ? FIFTH_WORD_PROGRESS_WORDS.length
          : 0
        : getCompletedCount();

    setProgressBadges(completed);
    setProgressLines(completed);

    progressEl
      .querySelectorAll(".win-progress__col:not(.win-progress__col--prize)")
      .forEach((col, index) => {
        let words = WIN_PROGRESS_WORDS;
        if (isWordNotGuessedScenario()) {
          words = ["АРТЕМ", null, null, null];
        } else if (isFifthWordScenario()) {
          words =
            fifthWordPanelIndex === 0
              ? FIFTH_WORD_PROGRESS_WORDS
              : [null, null, null, null];
        }
        setProgressLabel(col, words[index]);
      });

    const prizeCol = progressEl.querySelector(".win-progress__col--prize");
    if (prizeCol) {
      setProgressLabel(prizeCol, getPrizeColumnLabelWord());
    }

    syncActivePrizePosition();
  }

  function getProgressTotalMs(slot) {
    return (
      (slot === 0 ? 0 : PROGRESS_PHASE1_MS) +
      PROGRESS_PHASE2_MS +
      PROGRESS_PHASE3_MS
    );
  }

  function getProgressWordTiming(slot) {
    const totalMs = getProgressTotalMs(slot);
    const dotsStartMs = Math.round(totalMs * PROGRESS_WORD_DOTS_AT);
    const dotsDurationMs = Math.round(totalMs * PROGRESS_WORD_DOTS_FOR);
    const revealStartMs = dotsStartMs + dotsDurationMs;
    const revealEndMs = Math.round(totalMs * PROGRESS_WORD_DONE_AT);
    const wordRevealDurationMs = Math.max(revealEndMs - revealStartMs, 240);

    return {
      dotsStartMs,
      dotsDurationMs,
      revealStartMs,
      wordRevealDurationMs,
    };
  }

  function applyProgressWordTiming(el, timing) {
    el.style.setProperty("--dots-duration", `${timing.dotsDurationMs}ms`);
    el.style.setProperty(
      "--word-reveal-duration",
      `${timing.wordRevealDurationMs}ms`
    );
  }

  function scheduleWordAnimation(word, label, slot) {
    if (!label) return;

    const timing = getProgressWordTiming(slot);

    scheduleProgressPhase(() => {
      const placeholder = label.querySelector(".win-progress__placeholder");
      if (!placeholder) return;

      applyProgressWordTiming(placeholder, timing);
      requestAnimationFrame(() => {
        placeholder.classList.add("win-progress__placeholder--collapse");
      });
    }, timing.dotsStartMs);

    scheduleProgressPhase(() => {
      label.innerHTML = `<span class="win-progress__word win-progress__word--enter">${word}</span>`;
      const wordEl = label.querySelector(".win-progress__word");
      if (!wordEl) return;

      applyProgressWordTiming(wordEl, timing);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          wordEl.classList.add("win-progress__word--visible");
        });
      });
    }, timing.revealStartMs);
  }

  function animateWinProgress(word) {
    const progressEl = getActiveWinProgress();
    if (!progressEl) return;

    const slot = getCompletedCount();
    if (slot >= 4) return;

    clearProgressAnimTimers();
    resetProgressStickers();
    renderWinProgress();

    const cols = progressEl.querySelectorAll(
      ".win-progress__col:not(.win-progress__col--prize)"
    );
    const label = cols[slot]?.querySelector(".win-progress__label");
    const prizeLabel = progressEl.querySelector(
      ".win-progress__col--prize .win-progress__label"
    );

    progressEl.classList.add("win-progress--animating");
    setProgressBadges(slot);
    setProgressLines(slot);
    setBadgeFillScale(slot, 0, false);
    void hidePrizeProgressTooltip();
    scheduleWordAnimation(word, label, slot);
    if (slot === 3) {
      scheduleWordAnimation(PRIZE_COLUMN_WORD, prizeLabel, 3);
    }

    const finish = () => {
      WIN_PROGRESS_WORDS[slot] = word;
      progressEl.classList.remove("win-progress--animating");
      progressEl
        .querySelectorAll(
          ".win-progress__line-fill, .win-progress__badge-fill, .win-progress__badge-text, .win-progress__prize-anchor-fill"
        )
        .forEach((el) => {
          el.classList.remove("is-transitioning", "is-transitioning--slow");
        });
      renderWinProgress();
    };

    const runPhase3 = () => {
      setLineFill(slot, 50, true, true);
      scheduleProgressPhase(finish, PROGRESS_PHASE3_MS);
    };

    const runPhase2 = () => {
      setBadgeFillScale(slot, 1, true);
      if (shouldAttachThematicSticker()) {
        attachThematicSticker(slot);
      }
      scheduleProgressPhase(runPhase3, PROGRESS_PHASE2_MS);
    };

    const runPhase1 = () => {
      if (slot === 0) {
        runPhase2();
        return;
      }
      setLineFill(slot - 1, 100, true, false);
      scheduleProgressPhase(runPhase2, PROGRESS_PHASE1_MS);
    };

    requestAnimationFrame(() => {
      requestAnimationFrame(runPhase1);
    });
  }

  function getDrawsTabIconEl() {
    return document.querySelector('.tab[data-tab="draws"] .tab__icon-svg');
  }

  function getGiftIconEl() {
    return document.querySelector('.tab[data-tab="prizes"] .tab__icon-svg');
  }

  function revealActivePanelContent(options = {}) {
    const { revealBottom = true } = options;
    revealActivePrize();
    if (shouldSplitPrizeLayers() && revealBottom) {
      revealActivePrizeBottom();
    }
  }

  function bounceGiftIcon() {
    const giftIcon = getGiftIconEl();
    if (!giftIcon) return;

    giftIcon.classList.remove("is-prize-landing");
    void giftIcon.offsetWidth;
    giftIcon.classList.add("is-prize-landing");
    giftIcon.addEventListener(
      "animationend",
      () => {
        giftIcon.classList.remove("is-prize-landing");
      },
      { once: true }
    );
  }

  function flyOpacity(rawT) {
    if (rawT <= 0.4) return 1;
    return 1 - (rawT - 0.4) / 0.6;
  }

  function quadraticBezierPoint(p0, p1, p2, t) {
    const u = 1 - t;
    return {
      x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x,
      y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y,
    };
  }

  function settleBottomPrizeLayer() {
    return new Promise((resolve) => {
      const bottomWrap = getActivePrizeBottomWrap();
      if (!bottomWrap?.classList.contains("is-popped")) {
        resolve();
        return;
      }

      bottomWrap.classList.remove("is-popped");
      bottomWrap.classList.add("is-settling");

      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        bottomWrap.classList.remove("is-settling");
        resolve();
      };

      bottomWrap.addEventListener(
        "transitionend",
        (event) => {
          if (event.target !== bottomWrap || event.propertyName !== "transform") return;
          finish();
        },
        { once: true }
      );

      progressAnimTimers.push(window.setTimeout(finish, 460));
    });
  }

  function flyPrizeToGiftIcon() {
    return new Promise((resolve) => {
      const prize = getActivePrizeEl();
      const panel = winProgressPanelEl;
      const giftIcon = getGiftIconEl();
      const splitLayers = shouldSplitPrizeLayers();
      const flySource = splitLayers
        ? prize?.querySelector(".win-progress__prize-layer--top")
        : prize;

      if (splitLayers) {
        settleBottomPrizeLayer().then(attachPrizeSticker);
      }

      if (!flySource || !giftIcon) {
        removePrizeForPanel(panel);
        resolve();
        return;
      }

      const startRect = flySource.getBoundingClientRect();
      const startX = startRect.left + startRect.width / 2;
      const startY = startRect.top + startRect.height / 2;
      const endRect = giftIcon.getBoundingClientRect();
      const endX = endRect.left + endRect.width / 2;
      const endY = endRect.top + endRect.height / 2;
      const controlX = (startX + endX) / 2;
      const controlY =
        Math.min(startY, endY) - Math.max(48, Math.abs(endX - startX) * 0.22);

      const ghost = flySource.cloneNode(true);
      ghost.classList.add("win-progress__prize-fly-ghost");
      ghost.classList.remove(
        "win-progress__prize-stack",
        "win-progress__prize--overlay",
        "win-progress__prize--hidden",
        "is-revealed",
        "is-revealing",
        "is-popped",
        "is-wiggling"
      );
      ghost.style.width = `${startRect.width}px`;
      ghost.style.height = `${startRect.height}px`;
      ghost.style.left = `${startX}px`;
      ghost.style.top = `${startY}px`;
      ghost.style.transform = `translate(-50%, -50%) scale(${PRIZE_POP_SCALE})`;
      ghost.style.opacity = "1";
      document.body.appendChild(ghost);

      if (splitLayers) {
        flySource.style.visibility = "hidden";
      } else {
        prize.style.visibility = "hidden";
      }

      const startScale = PRIZE_POP_SCALE;
      const endScale = 0.5;
      const startTime = performance.now();
      let giftLandingPlayed = false;

      function tick(now) {
        const rawT = Math.min(1, (now - startTime) / PRIZE_TO_TAB_MS);
        const t = 1 - Math.pow(1 - rawT, 3);
        const pos = quadraticBezierPoint(
          { x: startX, y: startY },
          { x: controlX, y: controlY },
          { x: endX, y: endY },
          t
        );
        const scale = startScale + (endScale - startScale) * t;
        const opacity = flyOpacity(rawT);

        if (!giftLandingPlayed && rawT >= 0.6) {
          giftLandingPlayed = true;
          bounceGiftIcon();
        }

        ghost.style.left = `${pos.x}px`;
        ghost.style.top = `${pos.y}px`;
        ghost.style.transform = `translate(-50%, -50%) scale(${scale})`;
        ghost.style.opacity = String(opacity);

        if (rawT < 1) {
          requestAnimationFrame(tick);
        } else {
          ghost.remove();
          removePrizeForPanel(panel);
          resolve();
        }
      }

      requestAnimationFrame(tick);
    });
  }

  function swapProgressToNext() {
    return new Promise((resolve) => {
      setPrizePopOverflowEnabled(false);
      const stage = winProgressStageEl;
      const currentPanel = winProgressPanelEl;
      if (!stage || !currentPanel) {
        resolve();
        return;
      }

      const nextPanel = document.createElement("div");
      nextPanel.className = "win-progress-panel win-progress-panel--enter";
      nextPanel.innerHTML = `<div class="win-progress" id="win-progress-next">${buildProgressHtml(
        FIFTH_WORD_NEXT_BADGES
      )}</div>`;

      const nextProgress = nextPanel.querySelector(".win-progress");
      applyProgressVisuals(nextProgress, 0);
      applyPanelPlaceholders(nextProgress);

      if (shouldSplitPrizeLayers()) {
        mountPrizePanelBottomLayer(nextPanel, { hidden: false });
      }

      stage.appendChild(nextPanel);

      requestAnimationFrame(() => {
        currentPanel.classList.add("win-progress-panel--exit");
        nextPanel.classList.add("is-active");
      });

      window.setTimeout(() => {
        removePrizeForPanel(currentPanel);
        currentPanel.remove();
        nextPanel.classList.remove("win-progress-panel--enter");
        nextPanel.id = "win-progress-panel";
        const inner = nextPanel.querySelector("#win-progress-next");
        if (inner) {
          inner.id = "win-progress";
        }
        fifthWordPanelIndex = 1;
        refreshWinProgressRefs();
        renderWinProgress();
        mountPrizeForPanel(winProgressPanelEl, { hidden: true, bottomHidden: false });
        revealActivePanelContent({ revealBottom: false });
        window.setTimeout(resolve, PRIZE_REVEAL_MS);
      }, PROGRESS_SWAP_MS);
    });
  }

  function animateFifthWordProgress() {
    const progressEl = getActiveWinProgress();
    if (!progressEl) return;

    clearProgressAnimTimers();
    resetProgressStickers();
    stopPrizeIdleAnimation();
    fifthWordPrizeLabelRevealed = false;
    void hidePrizeProgressTooltip();

    progressEl.dataset.fifthToPrize = "pending";
    renderWinProgress();
    progressEl.classList.add("win-progress--animating");

    const prizeLabel = progressEl.querySelector(
      ".win-progress__col--prize .win-progress__label"
    );
    const prizeWordTiming = getProgressWordTiming(3);
    scheduleWordAnimation(PRIZE_COLUMN_WORD, prizeLabel, 3);
    scheduleProgressPhase(() => {
      fifthWordPrizeLabelRevealed = true;
    }, prizeWordTiming.revealStartMs + prizeWordTiming.wordRevealDurationMs);

    const finish = () => {
      setPrizePopOverflowEnabled(false);
      fifthWordPrizeLabelRevealed = false;
      const activeProgress = getActiveWinProgress();
      if (activeProgress) {
        delete activeProgress.dataset.fifthToPrize;
        activeProgress.classList.remove("win-progress--animating");
        activeProgress
          .querySelectorAll(
            ".win-progress__line-fill, .win-progress__badge-fill, .win-progress__badge-text, .win-progress__prize-anchor-fill"
          )
          .forEach((el) => {
            el.classList.remove("is-transitioning", "is-transitioning--slow");
          });
      }
      renderWinProgress();
      startPrizeIdleAnimation();
    };

    const runSwap = () => {
      swapProgressToNext().then(finish);
    };

    const runFlyPrize = () => {
      flyPrizeToGiftIcon().then(runSwap);
    };

    const runAfterAnchorFilled = () => {
      const prize = getActivePrizeEl();
      const bottomWrap = getActivePrizeBottomWrap();
      const particlesEl = getActivePrizeParticlesEl();

      syncActivePrizePosition();

      if (prize) {
        prize.classList.remove("is-wiggling", "is-popped");
        void prize.offsetWidth;
        prize.classList.add("is-popped");
      }
      if (bottomWrap) {
        bottomWrap.classList.remove("is-wiggling", "is-popped");
        void bottomWrap.offsetWidth;
        bottomWrap.classList.add("is-popped");
        setPrizePopOverflowEnabled(true);
      }
      if (particlesEl) {
        spawnPrizeParticles(particlesEl, 1.7);
      }
      scheduleProgressPhase(runFlyPrize, PRIZE_FLY_DELAY_MS);
    };

    const runPrizeLine = () => {
      const lineEl = getLineFill(3);
      setLineFill(3, 100, true, true);

      waitTransition(lineEl, "width").then(() => {
        const connectorEl = getConnectorFill();
        setConnectorFill(100, true, true);

        waitTransition(connectorEl, "width").then(() => {
          const anchorFillEl = getAnchorFill();
          setAnchorFill(1, true, true);

          waitTransition(anchorFillEl, "transform").then(() => {
            runAfterAnchorFilled();
          });
        });
      });
    };

    requestAnimationFrame(() => {
      requestAnimationFrame(runPrizeLine);
    });
  }

  function raffleCardMarkup(cardIndex) {
    const card = RAFFLE_CARDS[cardIndex];
    if (!card) return "";

    const baseMarkup =
      '<img class="raffle-event-card__base" src="' +
      RAFFLE_CARD_SRC +
      '" width="270" height="388" alt="" draggable="false" />';

    const frontFaceMarkup =
      '<div class="raffle-event-card__face raffle-event-card__face--front">' +
      baseMarkup +
      '<div class="raffle-event-card__content">' +
      '<span class="raffle-event-card__badge">' +
      card.badge +
      "</span>" +
      '<h3 class="raffle-event-card__title">' +
      card.title +
      "</h3>" +
      '<p class="raffle-event-card__subtitle">' +
      card.subtitle +
      "</p>" +
      '<button class="raffle-event-card__btn" type="button" data-participate-cost="' +
      card.buttonCost +
      '">' +
      raffleParticipateButtonHtml(card) +
      "</button></div>" +
      '<img class="raffle-event-card__visual" src="' +
      card.visualSrc +
      '" width="286" height="222" alt="" draggable="false" />' +
      "</div>";

    const backFaceMarkup =
      '<div class="raffle-event-card__face raffle-event-card__face--back">' +
      baseMarkup +
      '<img class="raffle-event-card__turnover" src="' +
      RAFFLE_TURNOVER_SRC +
      '" width="270" height="388" alt="" draggable="false" />' +
      '<img class="raffle-event-card__turnover-entry" src="' +
      RAFFLE_TURNOVER_ENTRY_SRC +
      '" width="270" height="388" alt="" draggable="false" />' +
      '<div class="raffle-event-card__back-content">' +
      '<h3 class="raffle-event-card__back-title">' +
      card.backTitle +
      "</h3>" +
      '<p class="raffle-event-card__back-subtitle">' +
      card.backSubtitle +
      "</p></div></div>";

    return (
      '<article class="raffle-event-card" data-card-index="' +
      cardIndex +
      '">' +
      '<div class="raffle-event-card__flip">' +
      frontFaceMarkup +
      backFaceMarkup +
      "</div></article>"
    );
  }

  function getRaffleWrapProgress(wrap, carousel) {
    const carouselRect = carousel.getBoundingClientRect();
    const centerX = carouselRect.left + carouselRect.width / 2;
    const cardRect = wrap.getBoundingClientRect();
    const cardCenterX = cardRect.left + cardRect.width / 2;
    return Math.min(1, Math.abs(cardCenterX - centerX) / RAFFLE_SLIDE_STEP);
  }

  function isRaffleButtonSafeZone(event, card) {
    const btn = card.querySelector(".raffle-event-card__btn");
    if (!btn) return false;

    const rect = btn.getBoundingClientRect();
    const safe = 16;
    const point = event.changedTouches?.[0] ?? event;
    const x = point.clientX;
    const y = point.clientY;

    if (x == null || y == null) return false;

    return (
      x >= rect.left - safe &&
      x <= rect.right + safe &&
      y >= rect.top - safe &&
      y <= rect.bottom + safe
    );
  }

  const raffleFlipMidTimers = new WeakMap();

  function clearRaffleFlipMid(flip) {
    delete flip.dataset.flipMid;
    const midTimer = raffleFlipMidTimers.get(flip);
    if (midTimer != null) {
      window.clearTimeout(midTimer);
      raffleFlipMidTimers.delete(flip);
    }
  }

  function armRaffleFlipMid(flip, durationMs, toBack) {
    clearRaffleFlipMid(flip);
    const half = Math.round(durationMs / 2);

    if (toBack) {
      const midTimer = window.setTimeout(() => {
        flip.dataset.flipMid = "true";
        raffleFlipMidTimers.delete(flip);
      }, half);
      raffleFlipMidTimers.set(flip, midTimer);
      return;
    }

    flip.dataset.flipMid = "true";
    const midTimer = window.setTimeout(() => {
      delete flip.dataset.flipMid;
      raffleFlipMidTimers.delete(flip);
    }, half);
    raffleFlipMidTimers.set(flip, midTimer);
  }

  function resetRaffleFlip(flip) {
    flip.style.transition = "none";
    flip.classList.remove("is-flipped");
    flip.style.transform = "";
    delete flip.dataset.rotation;
    clearRaffleFlipMid(flip);
    delete flip.dataset.flipAnimating;
    void flip.offsetWidth;
    flip.style.transition = "";
  }

  function animateRaffleCardToFront(flip) {
    if (!flip.classList.contains("is-flipped")) return;
    if (flip.dataset.flipAnimating === "true") return;
    toggleRaffleCardFlip(flip);
  }

  function unflipRaffleCardsOnScroll(carousel, wraps) {
    wraps.forEach((wrap) => {
      const flip = wrap.querySelector(".raffle-event-card__flip");
      if (!flip?.classList.contains("is-flipped")) return;
      if (getRaffleWrapProgress(wrap, carousel) <= 0.08) return;
      animateRaffleCardToFront(flip);
    });
  }

  function waitRaffleDelay(durationMs) {
    return new Promise((resolve) => {
      window.setTimeout(resolve, durationMs);
    });
  }

  function buildOnboardingGrid() {
    if (!onboardingGridEl || onboardingGridEl.children.length > 0) return;

    for (let r = 0; r < ROWS; r++) {
      const rowEl = document.createElement("div");
      rowEl.className = "grid-row";
      rowEl.dataset.row = String(r);

      for (let c = 0; c < COLS; c++) {
        const cell = document.createElement("div");
        cell.className = "cell";
        cell.dataset.row = String(r);
        cell.dataset.col = String(c);
        cell.innerHTML =
          '<div class="cell-inner"><div class="cell-front"></div><div class="cell-back"></div></div>';
        rowEl.appendChild(cell);
      }

      onboardingGridEl.appendChild(rowEl);
    }
  }

  function buildOnboardingKeyboard() {
    if (!onboardingKbEl || onboardingKbEl.children.length > 0) return;

    KB_ROWS.forEach((row, index) => {
      const rowEl = document.createElement("div");
      rowEl.className = "kb-row" + (index === 1 ? " kb-row--middle" : "");

      if (index === 2) {
        rowEl.appendChild(createOnboardingActionKey("enter", "✓"));
      }

      for (const ch of row) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "key";
        btn.textContent = ch;
        btn.dataset.key = ch;
        btn.addEventListener("click", () => onboardingOnKey(ch));
        rowEl.appendChild(btn);
      }

      if (index === 2) {
        rowEl.appendChild(createOnboardingActionKey("backspace", "⌫"));
      }

      onboardingKbEl.appendChild(rowEl);
    });
  }

  function createOnboardingActionKey(type, dataKey) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `key key--action key--${type} is-disabled`;
    btn.dataset.key = dataKey;
    btn.innerHTML = `<img src="${ACTION_ICONS[type]}" alt="" width="24" height="24" />`;
    btn.addEventListener("click", () => onboardingOnKey(dataKey));
    return btn;
  }

  function getOnboardingCell(row, col) {
    return (
      onboardingGridEl?.querySelector(
        `.cell[data-row="${row}"][data-col="${col}"]`
      ) ?? null
    );
  }

  function getOnboardingRowEl(row) {
    return (
      onboardingGridEl?.querySelector(`.grid-row[data-row="${row}"]`) ?? null
    );
  }

  function evaluateOnboardingGuess(guess) {
    const answerArr = ONBOARDING_ANSWER.split("");
    const status = Array(COLS).fill("absent");

    for (let i = 0; i < COLS; i++) {
      if (guess[i] === answerArr[i]) {
        status[i] = "correct";
        answerArr[i] = null;
      }
    }

    for (let i = 0; i < COLS; i++) {
      if (status[i] === "correct") continue;
      const idx = answerArr.indexOf(guess[i]);
      if (idx !== -1) {
        status[i] = "present";
        answerArr[idx] = null;
      }
    }

    return status;
  }

  function updateOnboardingKeyboardKey(letter, state) {
    const key = onboardingKbEl?.querySelector(`[data-key="${letter}"]`);
    if (!key || key.classList.contains("key--action")) return;

    const rank = { absent: 0, present: 1, correct: 2 };
    const current = key.classList.contains("correct")
      ? "correct"
      : key.classList.contains("present")
        ? "present"
        : key.classList.contains("absent")
          ? "absent"
          : null;

    if (!current || rank[state] > rank[current]) {
      key.classList.remove("absent", "present", "correct");
      key.classList.add(state);
    }
  }

  function updateOnboardingActionKeys() {
    const enterKey = onboardingKbEl?.querySelector(".key--enter");
    const backspaceKey = onboardingKbEl?.querySelector(".key--backspace");
    const locked =
      onboardingDone ||
      onboardingAnimating ||
      onboardingClosing ||
      onboardingSpotlightActive;
    const rowFull = !locked && onboardingCurCol >= COLS;
    const hasLetters = !locked && onboardingCurCol > 0;

    enterKey?.classList.toggle("is-disabled", !rowFull);
    enterKey?.classList.toggle("is-enabled", rowFull);
    backspaceKey?.classList.toggle("is-disabled", !hasLetters);
    backspaceKey?.classList.toggle("is-enabled", hasLetters);
  }

  function shakeOnboardingRow(row) {
    const rowEl = getOnboardingRowEl(row);
    if (!rowEl) return;
    rowEl.classList.remove("shake");
    void rowEl.offsetWidth;
    rowEl.classList.add("shake");
    rowEl.addEventListener(
      "animationend",
      () => rowEl.classList.remove("shake"),
      { once: true }
    );
  }

  function showOnboardingRowError(row) {
    for (let c = 0; c < COLS; c++) {
      getOnboardingCell(row, c)?.classList.add("error");
    }
  }

  function clearOnboardingRowError(row) {
    for (let c = 0; c < COLS; c++) {
      getOnboardingCell(row, c)?.classList.remove("error");
    }
  }

  async function setOnboardingPlaqueText(text, options = {}) {
    if (!onboardingDialogTextEl) return;
    const asHtml = options.html === true;
    const current = asHtml
      ? onboardingDialogTextEl.innerHTML
      : onboardingDialogTextEl.textContent;
    if (current === text && onboardingDialogTextEl.style.opacity !== "0") {
      return;
    }

    onboardingDialogTextEl.style.opacity = "0";
    await waitRaffleDelay(ONBOARDING_PLAQUE_FADE_MS);
    if (asHtml) {
      onboardingDialogTextEl.innerHTML = text;
    } else {
      onboardingDialogTextEl.textContent = text;
    }
    fitOnboardingPlaqueText();
    void onboardingDialogTextEl.offsetWidth;
    onboardingDialogTextEl.style.opacity = "1";
    await waitRaffleDelay(ONBOARDING_PLAQUE_FADE_MS);
  }

  function fitOnboardingPlaqueText() {
    if (!onboardingDialogTextEl) return;

    const plaque = onboardingDialogTextEl.closest(".onboarding-dialog__plaque");
    if (!plaque) return;

    const compact = window.matchMedia("(max-width: 359px)").matches;
    const baseSize = compact ? 13 : 15;
    const baseLine = compact ? 16 : 20;

    onboardingDialogTextEl.style.fontSize = `${baseSize}px`;
    onboardingDialogTextEl.style.lineHeight = `${baseLine}px`;

    void onboardingDialogTextEl.offsetHeight;

    const plaqueStyle = getComputedStyle(plaque);
    const padY =
      parseFloat(plaqueStyle.paddingTop) + parseFloat(plaqueStyle.paddingBottom);
    const maxHeight = plaque.clientHeight - padY;
    const overflowsHeight = onboardingDialogTextEl.scrollHeight > maxHeight + 0.5;
    const overflowsWidth =
      onboardingDialogTextEl.scrollWidth > onboardingDialogTextEl.clientWidth + 0.5;

    if (overflowsHeight || overflowsWidth) {
      onboardingDialogTextEl.style.fontSize = `${baseSize - 1}px`;
    }
  }

  function clearOnboardingSpotlightTargets() {
    onboardingGridEl
      ?.querySelectorAll(".cell.is-spotlight-target")
      .forEach((cell) => cell.classList.remove("is-spotlight-target"));
  }

  function clearOnboardingSpotlightTimers() {
    if (onboardingSpotlightTimer) {
      window.clearTimeout(onboardingSpotlightTimer);
      onboardingSpotlightTimer = null;
    }
    if (onboardingSpotlightArmed) {
      onboardingEl?.removeEventListener(
        "pointerdown",
        handleOnboardingSpotlightDismiss,
        true
      );
      document.removeEventListener(
        "keydown",
        handleOnboardingSpotlightDismiss,
        true
      );
      onboardingSpotlightArmed = false;
    }
  }

  function handleOnboardingSpotlightDismiss(event) {
    if (!onboardingSpotlightArmed) return;
    if (
      event?.type === "keydown" &&
      (event.ctrlKey || event.metaKey || event.altKey)
    ) {
      return;
    }
    void hideOnboardingCellSpotlight({
      restorePlaqueText: onboardingSpotlightBaseText,
    });
  }

  function resolveOnboardingSpotlight() {
    if (!onboardingSpotlightResolve) return;
    const resolve = onboardingSpotlightResolve;
    onboardingSpotlightResolve = null;
    resolve();
  }

  async function hideOnboardingCellSpotlight(options = {}) {
    const { restorePlaqueText = null } = options;
    clearOnboardingSpotlightTimers();

    if (!onboardingSpotlightActive) {
      resolveOnboardingSpotlight();
      return;
    }

    const plaqueText = restorePlaqueText ?? onboardingSpotlightBaseText;
    onboardingSpotlightBaseText = null;

    onboardingEl?.classList.remove("is-spotlight");
    clearOnboardingSpotlightTargets();
    onboardingSpotlightActive = false;
    updateOnboardingActionKeys();

    if (plaqueText != null) {
      await setOnboardingPlaqueText(plaqueText, {
        html: onboardingSpotlightBaseHtml,
      });
    }
    onboardingSpotlightBaseHtml = false;

    resolveOnboardingSpotlight();
  }

  async function showOnboardingCellSpotlight({
    text,
    row,
    cols,
    basePlaqueText,
    html = false,
    basePlaqueHtml = false,
  }) {
    if (!onboardingEl) return;

    await hideOnboardingTooltip();
    if (onboardingSpotlightActive) {
      await hideOnboardingCellSpotlight();
    }

    onboardingSpotlightBaseText = basePlaqueText ?? null;
    onboardingSpotlightBaseHtml = basePlaqueHtml === true;

    const targetCols = Array.isArray(cols) ? cols : [];
    targetCols.forEach((col) => {
      getOnboardingCell(row, col)?.classList.add("is-spotlight-target");
    });

    onboardingSpotlightActive = true;
    updateOnboardingActionKeys();
    onboardingEl.classList.add("is-spotlight");
    await setOnboardingPlaqueText(text, { html });

    return new Promise((resolve) => {
      onboardingSpotlightResolve = resolve;
      onboardingSpotlightTimer = window.setTimeout(() => {
        void hideOnboardingCellSpotlight({
          restorePlaqueText: onboardingSpotlightBaseText,
        });
      }, ONBOARDING_SPOTLIGHT_MS);

      window.setTimeout(() => {
        if (!onboardingSpotlightActive) return;
        onboardingSpotlightArmed = true;
        onboardingEl?.addEventListener(
          "pointerdown",
          handleOnboardingSpotlightDismiss,
          true
        );
        document.addEventListener(
          "keydown",
          handleOnboardingSpotlightDismiss,
          true
        );
      }, 40);
    });
  }

  function clearOnboardingTooltipTimers() {
    if (onboardingTooltipTimer) {
      window.clearTimeout(onboardingTooltipTimer);
      onboardingTooltipTimer = null;
    }
    if (onboardingTooltipArmed) {
      onboardingEl?.removeEventListener(
        "pointerdown",
        handleOnboardingTooltipDismiss,
        true
      );
      document.removeEventListener(
        "keydown",
        handleOnboardingTooltipDismiss,
        true
      );
      onboardingTooltipArmed = false;
    }
  }

  function handleOnboardingTooltipDismiss(event) {
    if (!onboardingTooltipArmed) return;
    if (event?.type === "keydown" && (event.ctrlKey || event.metaKey || event.altKey)) {
      return;
    }
    void hideOnboardingTooltip();
  }

  function resolveOnboardingTooltip() {
    if (!onboardingTooltipResolve) return;
    const resolve = onboardingTooltipResolve;
    onboardingTooltipResolve = null;
    resolve();
  }

  async function hideOnboardingTooltip() {
    clearOnboardingTooltipTimers();
    if (!onboardingTooltipEl || onboardingTooltipEl.hidden) {
      resolveOnboardingTooltip();
      return;
    }

    onboardingTooltipEl.classList.remove("is-visible");
    onboardingTooltipEl.classList.add("is-hiding");
    await waitRaffleDelay(ONBOARDING_TOOLTIP_OUT_MS);
    onboardingTooltipEl.classList.remove("is-hiding", "is-anchored");
    onboardingTooltipEl.hidden = true;
    onboardingTooltipEl.setAttribute("aria-hidden", "true");
    onboardingTooltipEl.style.left = "";
    onboardingTooltipEl.style.top = "";
    onboardingTooltipEl.style.width = "";
    if (onboardingTooltipTailEl) {
      onboardingTooltipTailEl.style.left = "";
      onboardingTooltipTailEl.style.top = "";
    }
    if (onboardingTooltipBodyEl) {
      onboardingTooltipBodyEl.style.left = "";
      onboardingTooltipBodyEl.style.top = "";
    }
    resolveOnboardingTooltip();
  }

  function getOnboardingFrameRect() {
    return onboardingEl?.getBoundingClientRect() ?? null;
  }

  function getOnboardingTooltipOriginRect() {
    const origin = onboardingTooltipEl?.offsetParent;
    if (origin) return origin.getBoundingClientRect();
    return (
      onboardingEl?.querySelector(".onboarding__body")?.getBoundingClientRect() ??
      getOnboardingFrameRect()
    );
  }

  function clampTooltipBodyLeft(idealLeft, bodyWidth, frameWidth) {
    const minLeft = ONBOARDING_TOOLTIP_EDGE_PX;
    const maxLeft = Math.max(
      minLeft,
      frameWidth - ONBOARDING_TOOLTIP_EDGE_PX - bodyWidth
    );
    return Math.min(Math.max(idealLeft, minLeft), maxLeft);
  }

  function fitTooltipBodyToTail(anchorX, bodyWidth, frameWidth) {
    let bodyLeft = anchorX - bodyWidth / 2;
    bodyLeft = clampTooltipBodyLeft(bodyLeft, bodyWidth, frameWidth);

    if (anchorX < bodyLeft) {
      bodyLeft = anchorX;
    } else if (anchorX > bodyLeft + bodyWidth) {
      bodyLeft = anchorX - bodyWidth;
    }

    return bodyLeft;
  }

  function getOnboardingRowCellsBottom(row) {
    const rowEl = getOnboardingRowEl(row);
    if (!rowEl) return 0;
    const cells = rowEl.querySelectorAll(".cell");
    let bottom = 0;
    cells.forEach((cell) => {
      bottom = Math.max(bottom, cell.getBoundingClientRect().bottom);
    });
    return bottom;
  }

  async function showOnboardingTooltip({ text, row, mode, anchorX }) {
    if (!onboardingEl || !onboardingTooltipEl || !onboardingTooltipTextEl) {
      return;
    }

    await hideOnboardingTooltip();

    const rowEl = getOnboardingRowEl(row);
    if (!rowEl) return;

    onboardingTooltipTextEl.textContent = text;
    onboardingTooltipEl.hidden = false;
    onboardingTooltipEl.setAttribute("aria-hidden", "false");
    onboardingTooltipEl.classList.remove("is-hiding", "is-visible", "is-anchored");

    await new Promise((resolve) => requestAnimationFrame(resolve));

    const originRect = getOnboardingTooltipOriginRect();
    if (!originRect) return;

    // 8px от нижнего края ячеек строки до кончика хвостика (верх тултипа)
    const rowCellsBottom = getOnboardingRowCellsBottom(row);
    const bodyWidth = onboardingTooltipBodyEl?.offsetWidth ?? onboardingTooltipEl.offsetWidth;
    const top = rowCellsBottom - originRect.top + ONBOARDING_TOOLTIP_GAP_PX;
    const rowRect = rowEl.getBoundingClientRect();
    const rowCenter = rowRect.left + rowRect.width / 2 - originRect.left;

    if (mode === "unit-center") {
      const tipWidth = onboardingTooltipEl.offsetWidth;
      const left = clampTooltipBodyLeft(
        rowCenter - tipWidth / 2,
        tipWidth,
        originRect.width
      );
      onboardingTooltipEl.style.left = `${left}px`;
      onboardingTooltipEl.style.top = `${top}px`;
    } else {
      const localAnchorX = (anchorX ?? 0) - originRect.left;
      let bodyLeft;

      if (mode === "edge-left") {
        bodyLeft = ONBOARDING_TOOLTIP_EDGE_PX;
        if (localAnchorX > bodyLeft + bodyWidth) {
          bodyLeft = fitTooltipBodyToTail(
            localAnchorX,
            bodyWidth,
            originRect.width
          );
        }
      } else {
        bodyLeft = fitTooltipBodyToTail(
          localAnchorX,
          bodyWidth,
          originRect.width
        );
      }

      onboardingTooltipEl.classList.add("is-anchored");
      onboardingTooltipEl.style.left = "0";
      onboardingTooltipEl.style.top = `${top}px`;
      onboardingTooltipEl.style.width = "100%";
      if (onboardingTooltipTailEl) {
        onboardingTooltipTailEl.style.left = `${localAnchorX - 12}px`;
        onboardingTooltipTailEl.style.top = "0";
      }
      if (onboardingTooltipBodyEl) {
        onboardingTooltipBodyEl.style.left = `${bodyLeft}px`;
        onboardingTooltipBodyEl.style.top = "8px";
      }
    }

    await new Promise((resolve) => requestAnimationFrame(resolve));
    onboardingTooltipEl.classList.add("is-visible");

    return new Promise((resolve) => {
      onboardingTooltipResolve = resolve;
      onboardingTooltipTimer = window.setTimeout(() => {
        void hideOnboardingTooltip();
      }, ONBOARDING_TOOLTIP_MS);

      window.setTimeout(() => {
        if (!onboardingTooltipEl || onboardingTooltipEl.hidden) return;
        onboardingTooltipArmed = true;
        onboardingEl?.addEventListener(
          "pointerdown",
          handleOnboardingTooltipDismiss,
          true
        );
        document.addEventListener(
          "keydown",
          handleOnboardingTooltipDismiss,
          true
        );
      }, 40);
    });
  }

  function resetOnboardingIntroModal() {
    onboardingIntroStep = 0;
    onboardingIntroAnimating = false;
    onboardingIntroOpen = false;
    if (!onboardingIntroEl) return;

    onboardingIntroEl.classList.remove("is-open", "is-closing", "is-step-2");
    onboardingIntroEl.hidden = true;
    onboardingIntroEl.setAttribute("aria-hidden", "true");
    if (onboardingIntroBackEl) onboardingIntroBackEl.hidden = true;
    onboardingIntroActionLabels.forEach((label) => {
      label.classList.toggle("is-active", label.dataset.step === "0");
    });
  }

  function applyOnboardingIntroStep(step, { animate = true } = {}) {
    onboardingIntroStep = step;
    const isStep2 = step === 1;

    if (!animate && onboardingIntroEl) {
      onboardingIntroEl.classList.add("is-swap-instant");
    }

    onboardingIntroEl?.classList.toggle("is-step-2", isStep2);
    if (onboardingIntroBackEl) onboardingIntroBackEl.hidden = !isStep2;
    onboardingIntroActionLabels.forEach((label) => {
      label.classList.toggle(
        "is-active",
        label.dataset.step === String(step)
      );
    });

    if (!animate && onboardingIntroEl) {
      void onboardingIntroEl.offsetWidth;
      onboardingIntroEl.classList.remove("is-swap-instant");
    }
  }

  function openOnboardingIntroModal() {
    if (!onboardingIntroEl) return;
    applyOnboardingIntroStep(0, { animate: false });
    onboardingIntroEl.hidden = false;
    onboardingIntroEl.setAttribute("aria-hidden", "false");
    onboardingIntroEl.classList.remove("is-closing");
    onboardingIntroEl.classList.add("is-open");
    onboardingIntroOpen = true;
    onboardingIntroAnimating = false;
  }

  async function closeOnboardingIntroModal() {
    if (!onboardingIntroEl || !onboardingIntroOpen) {
      resetOnboardingIntroModal();
      return;
    }

    onboardingIntroAnimating = true;
    onboardingIntroEl.classList.add("is-closing");
    await waitRaffleDelay(ONBOARDING_INTRO_CLOSE_MS);
    resetOnboardingIntroModal();
  }

  async function goOnboardingIntroStep(nextStep) {
    if (
      !onboardingIntroOpen ||
      onboardingIntroAnimating ||
      onboardingClosing ||
      nextStep === onboardingIntroStep
    ) {
      return;
    }

    onboardingIntroAnimating = true;
    applyOnboardingIntroStep(nextStep, { animate: true });
    await waitRaffleDelay(ONBOARDING_INTRO_MS);
    onboardingIntroAnimating = false;
  }

  async function handleOnboardingIntroAction() {
    if (!onboardingIntroOpen || onboardingIntroAnimating || onboardingClosing) {
      return;
    }

    if (onboardingIntroStep === 0) {
      await goOnboardingIntroStep(1);
      return;
    }

    await closeOnboardingIntroModal();
  }

  function resetOnboardingPlayfield() {
    void hideOnboardingTooltip();
    clearOnboardingSpotlightTimers();
    onboardingEl?.classList.remove(
      "is-spotlight",
      "is-help-reveal",
      "is-dialog-exiting",
      "is-chrome-result",
      "is-result-handoff",
      "is-tab-handoff",
      "is-tab-handoff-in"
    );
    onboardingGridEl
      ?.querySelectorAll(".grid-row.is-help-focus")
      .forEach((rowEl) => rowEl.classList.remove("is-help-focus"));
    clearOnboardingSpotlightTargets();
    onboardingSpotlightActive = false;
    onboardingSpotlightBaseText = null;
    resolveOnboardingSpotlight();
    resetOnboardingIntroModal();
    onboardingCurRow = 0;
    onboardingCurCol = 0;
    onboardingAnimating = false;
    onboardingDone = false;
    onboardingStep = "debut";
    onboardingWrongCount = 0;
    onboardingAbsentTipShown = false;
    onboardingSubmitted = [];
    onboardingBoard = Array.from({ length: ROWS }, () => Array(COLS).fill(""));
    onboardingSpotlightBaseText = null;
    onboardingSpotlightBaseHtml = false;

    if (onboardingDialogTextEl) {
      onboardingDialogTextEl.style.opacity = "1";
      onboardingDialogTextEl.innerHTML = ONBOARDING_PLAQUE_START_HTML;
      fitOnboardingPlaqueText();
    }
    setOnboardingBadgeDisplay();

    onboardingGridEl?.querySelectorAll(".cell").forEach((cell) => {
      cell.classList.remove(
        "filled",
        "error",
        "correct",
        "present",
        "absent"
      );
      const front = cell.querySelector(".cell-front");
      const back = cell.querySelector(".cell-back");
      if (front) front.textContent = "";
      if (back) {
        back.textContent = "";
        back.className = "cell-back";
      }
      cell.querySelector(".cell-inner")?.classList.remove("flipped");
    });

    onboardingKbEl?.querySelectorAll(".key").forEach((key) => {
      key.classList.remove("correct", "present", "absent");
    });

    updateOnboardingActionKeys();
  }

  function revealOnboardingRow(row) {
    const guess = onboardingBoard[row].join("");
    const status = evaluateOnboardingGuess(guess);
    onboardingAnimating = true;
    updateOnboardingActionKeys();

    return new Promise((resolve) => {
      let completed = 0;

      status.forEach((state, col) => {
        const cell = getOnboardingCell(row, col);
        if (!cell) return;

        const back = cell.querySelector(".cell-back");
        const inner = cell.querySelector(".cell-inner");

        if (back) {
          back.textContent = guess[col];
          back.className = `cell-back ${state}`;
        }

        window.setTimeout(() => {
          inner?.classList.add("flipped");

          window.setTimeout(() => {
            completed += 1;
            if (completed === COLS) {
              for (let c = 0; c < COLS; c++) {
                updateOnboardingKeyboardKey(guess[c], status[c]);
              }
              window.setTimeout(() => {
                onboardingAnimating = false;
                updateOnboardingActionKeys();
                resolve({ won: guess === ONBOARDING_ANSWER, status });
              }, 120);
            }
          }, FLIP_DURATION_MS);
        }, col * FLIP_STAGGER_MS);
      });
    });
  }

  function revealOnboardingAnswerRow(row) {
    const answer = ONBOARDING_ANSWER;
    onboardingAnimating = true;
    updateOnboardingActionKeys();

    const flipWave = (onColStart) =>
      new Promise((resolve) => {
        let completed = 0;

        for (let col = 0; col < COLS; col++) {
          const cell = getOnboardingCell(row, col);
          if (!cell) {
            completed += 1;
            if (completed === COLS) resolve();
            continue;
          }

          window.setTimeout(() => {
            onColStart(col, cell);
            window.setTimeout(() => {
              completed += 1;
              if (completed === COLS) resolve();
            }, FLIP_DURATION_MS);
          }, col * FLIP_STAGGER_MS);
        }
      });

    return (async () => {
      // 1) Flip to empty face (unflip onto cleared front).
      await flipWave((col, cell) => {
        const front = cell.querySelector(".cell-front");
        const inner = cell.querySelector(".cell-inner");
        if (front) front.textContent = "";
        cell.classList.remove("filled", "error");
        onboardingBoard[row][col] = "";
        inner?.classList.remove("flipped");
      });

      // Clear old backs while empty front is showing.
      for (let col = 0; col < COLS; col++) {
        const back = getOnboardingCell(row, col)?.querySelector(".cell-back");
        if (back) {
          back.textContent = "";
          back.className = "cell-back";
        }
      }

      // 2) Flip again onto correct answer (letters only on the back).
      await flipWave((col, cell) => {
        const front = cell.querySelector(".cell-front");
        const back = cell.querySelector(".cell-back");
        const inner = cell.querySelector(".cell-inner");
        onboardingBoard[row][col] = answer[col];
        if (front) front.textContent = "";
        if (back) {
          back.textContent = answer[col];
          back.className = "cell-back correct";
        }
        cell.classList.remove("filled", "error");
        inner?.classList.add("flipped");
      });

      for (let c = 0; c < COLS; c++) {
        updateOnboardingKeyboardKey(answer[c], "correct");
      }
      await waitRaffleDelay(120);
      onboardingAnimating = false;
      updateOnboardingActionKeys();
    })();
  }

  async function playOnboardingLastRowHelp(row) {
    await hideOnboardingTooltip();
    if (onboardingSpotlightActive) {
      await hideOnboardingCellSpotlight({ restorePlaqueText: null });
    }

    const rowEl = getOnboardingRowEl(row);
    onboardingGridEl
      ?.querySelectorAll(".grid-row.is-help-focus")
      .forEach((el) => el.classList.remove("is-help-focus"));
    rowEl?.classList.add("is-help-focus");

    const plaquePromise = setOnboardingPlaqueText(
      "Поможем вам, но только в этот раз"
    );
    onboardingEl?.classList.add("is-help-reveal");
    await plaquePromise;

    await waitRaffleDelay(ONBOARDING_HELP_PAUSE_MS);
    await revealOnboardingAnswerRow(row);
    await waitRaffleDelay(ONBOARDING_HELP_PAUSE_MS);

    onboardingEl?.classList.remove("is-help-reveal");
    await waitRaffleDelay(ONBOARDING_PLAQUE_FADE_MS);
    rowEl?.classList.remove("is-help-focus");
  }

  function playOnboardingWinScaleAnimation(row) {
    return new Promise((resolve) => {
      onboardingAnimating = true;
      updateOnboardingActionKeys();

      for (let col = 0; col < COLS; col++) {
        const cell = getOnboardingCell(row, col);
        if (!cell) continue;
        cell.style.setProperty("--win-col", String(col));
        cell.classList.add("win-scale");
      }

      const totalMs = (COLS - 1) * 100 + 1000;
      window.setTimeout(() => {
        onboardingGridEl
          ?.querySelectorAll(".cell.win-scale")
          .forEach((cell) => {
            cell.classList.remove("win-scale");
            cell.style.removeProperty("--win-col");
          });
        onboardingAnimating = false;
        updateOnboardingActionKeys();
        resolve();
      }, totalMs);
    });
  }

  function syncOnboardingBoardToGame() {
    board = onboardingBoard.map((row) => row.slice());
    submittedWords.length = 0;
    onboardingSubmitted.forEach((word) => submittedWords.push(word));
    curRow = Math.min(onboardingCurRow, ROWS - 1);
    curCol = 0;
    gameOver = true;

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const src = getOnboardingCell(r, c);
        const dst = getCell(r, c);
        if (!src || !dst) continue;

        const srcFront = src.querySelector(".cell-front");
        const srcBack = src.querySelector(".cell-back");
        const srcInner = src.querySelector(".cell-inner");
        const dstFront = dst.querySelector(".cell-front");
        const dstBack = dst.querySelector(".cell-back");
        const dstInner = dst.querySelector(".cell-inner");

        dst.className = src.className;
        dst.classList.remove("win-scale", "is-spotlight-target", "error");
        if (dstFront) dstFront.textContent = srcFront?.textContent ?? "";
        if (dstBack) {
          dstBack.textContent = srcBack?.textContent ?? "";
          dstBack.className = srcBack?.className || "cell-back";
        }
        dstInner?.classList.toggle(
          "flipped",
          Boolean(srcInner?.classList.contains("flipped"))
        );
      }
    }

    kbEl?.querySelectorAll(".key").forEach((key) => {
      if (key.classList.contains("key--action")) return;
      key.classList.remove("absent", "present", "correct");
      const ch = key.dataset.key;
      const src = onboardingKbEl?.querySelector(
        `.key[data-key="${ch}"]:not(.key--action)`
      );
      if (!src) return;
      ["absent", "present", "correct"].forEach((state) => {
        if (src.classList.contains(state)) key.classList.add(state);
      });
    });
  }

  function prepareOnboardingResultContent() {
    const app = document.querySelector(".app");
    isWordNotGuessedActive = false;
    lastResultAttempts = 1;

    for (let i = 0; i < WIN_PROGRESS_WORDS.length; i += 1) {
      WIN_PROGRESS_WORDS[i] = null;
    }

    fifthWordPanelIndex = 0;
    resetProgressStageToDefault();
    clearProgressAnimTimers();

    const progressEl = document.getElementById("win-progress");
    if (progressEl) {
      progressEl.innerHTML = buildProgressHtml(ONBOARDING_PROGRESS_BADGES);
    }
    clearPrizeOverlay();
    mountPrizeForPanel(winProgressPanelEl, { hidden: false });
    renderWinProgress();
    resetProgressStickers();

    if (winWordEl) winWordEl.textContent = ONBOARDING_ANSWER;
    if (winMessageEl) winMessageEl.textContent = ONBOARDING_RESULT_MESSAGE;

    setOnboardingBadgeDisplay();
    enableOnboardingPlayAgainButton();

    app?.classList.remove(
      "scenario-thematic-word",
      "scenario-word-not-guessed",
      "scenario-fifth-word"
    );
    app?.classList.add("scenario-onboarding-result");
    applyOnboardingTask1Title();
    syncOnboardingTrainingTask();
  }

  function clearOnboardingResultChrome() {
    const app = document.querySelector(".app");
    app?.classList.remove(
      "scenario-onboarding-result",
      "is-onboarding-tab-slide",
      "is-onboarding-tab-ready",
      "is-onboarding-tab-in",
      "is-onboarding-play-again",
      "is-onboarding-prizes-hint",
      "is-onboarding-owned-preview"
    );
    app?.style.removeProperty("--onboarding-result-slide");
    const dialog = onboardingEl?.querySelector(".onboarding-dialog");
    dialog?.style.removeProperty("height");
    onboardingEl?.classList.remove(
      "is-dialog-exiting",
      "is-result-handoff",
      "is-tab-handoff",
      "is-tab-handoff-in",
      "is-chrome-result"
    );
    const yellowText = document.querySelector(".win-block--yellow__text");
    const yellowEnergy = document.querySelector(".win-block--yellow__energy");
    if (yellowText) yellowText.textContent = DEFAULT_YELLOW_BUTTON_TEXT;
    if (yellowEnergy) yellowEnergy.hidden = false;
    document.querySelector(".tab-bar")?.classList.remove("is-entering", "is-visible");
    restoreOnboardingTask1Title();
  }

  function snapshotMainGameChrome() {
    mainGameChromeSnapshot = {
      coinBalance,
      badgeValues: Array.from(
        document.querySelectorAll(".app > .header .energy-badge__value")
      ).map((el) => el.textContent),
      winWord: winWordEl?.textContent ?? ANSWER,
      winMessage: winMessageEl?.innerHTML ?? "",
    };
  }

  function restoreMainGameChrome() {
    const snap = mainGameChromeSnapshot;
    mainGameChromeSnapshot = null;
    if (!snap) return;

    setCoinBalance(snap.coinBalance);
    document
      .querySelectorAll(".app > .header .energy-badge__value")
      .forEach((el, index) => {
        if (snap.badgeValues[index] != null) {
          el.textContent = snap.badgeValues[index];
        }
      });
    if (winWordEl) winWordEl.textContent = snap.winWord || ANSWER;
    if (winMessageEl) winMessageEl.innerHTML = snap.winMessage;
  }

  function isOnboardingSession() {
    if (onboardingActive) return true;
    return Boolean(
      document
        .querySelector(".app")
        ?.classList.contains("scenario-onboarding-result")
    );
  }

  async function finishOnboardingToResult(row) {
    if (!onboardingEl || onboardingClosing) return;

    onboardingDone = true;
    updateOnboardingActionKeys();

    await waitRaffleDelay(ONBOARDING_FLIP_TO_SCALE_MS);
    if (onboardingClosing) return;

    const app = document.querySelector(".app");
    const dialog = onboardingEl.querySelector(".onboarding-dialog");
    const tabBar = document.querySelector(".tab-bar");
    const gameGridArea = document.querySelector("#game-main .grid-area");

    syncOnboardingBoardToGame();
    prepareOnboardingResultContent();
    showAppScreen("game");
    activateTab("game");

    // Игра была opacity:0 — без этого выезд тапбара идёт в невидимом слое.
    app?.classList.remove("is-onboarding-leave", "is-onboarding-transition");
    app?.removeAttribute("aria-hidden");

    const cellW = onboardingGridAreaEl?.style.getPropertyValue("--cell-width");
    const cellH = onboardingGridAreaEl?.style.getPropertyValue("--cell-height");
    if (gameGridArea) {
      if (cellW) gameGridArea.style.setProperty("--cell-width", cellW);
      if (cellH) gameGridArea.style.setProperty("--cell-height", cellH);
    }

    app?.classList.add("is-onboarding-tab-slide");
    app?.classList.remove("is-onboarding-tab-ready", "is-onboarding-tab-in");
    onboardingEl.classList.add("is-result-handoff", "is-tab-handoff");
    onboardingEl.classList.remove("is-tab-handoff-in");
    if (dialog) dialog.style.height = `${dialog.offsetHeight}px`;

    void tabBar?.offsetHeight;
    void onboardingEl.offsetHeight;
    void dialog?.offsetHeight;
    await new Promise((resolve) => requestAnimationFrame(resolve));
    await new Promise((resolve) => requestAnimationFrame(resolve));
    if (onboardingClosing) return;

    app?.classList.add("is-onboarding-tab-ready");
    void tabBar?.offsetHeight;
    await new Promise((resolve) => requestAnimationFrame(resolve));

    const scalePromise = playOnboardingWinScaleAnimation(row);

    onboardingEl.classList.add("is-dialog-exiting", "is-tab-handoff-in");
    if (dialog) dialog.style.height = "0px";
    app?.classList.add("is-onboarding-tab-in");

    await Promise.all([
      scalePromise,
      waitRaffleDelay(ONBOARDING_TAB_BAR_MS),
    ]);
    if (onboardingClosing) return;
    if (dialog) dialog.style.removeProperty("height");

    onboardingEl.classList.remove(
      "is-open",
      "is-settled",
      "is-dialog-exiting",
      "is-chrome-result",
      "is-help-reveal",
      "is-result-handoff",
      "is-tab-handoff",
      "is-tab-handoff-in"
    );
    onboardingEl.hidden = true;
    onboardingEl.setAttribute("aria-hidden", "true");
    resetOnboardingIntroModal();

    app?.classList.remove(
      "is-onboarding-tab-slide",
      "is-onboarding-tab-ready",
      "is-onboarding-tab-in"
    );

    onboardingActive = false;
    if (startOnboardingBtnEl) startOnboardingBtnEl.disabled = false;

    await new Promise((resolve) => requestAnimationFrame(resolve));
    if (onboardingClosing) return;

    await playNormalWordAnimation();
    if (onboardingClosing) return;
    playOnboardingResultConfetti();
    await playWinHeroAnimation(ONBOARDING_ANSWER);
    updateActionKeys();
    await waitRaffleDelay(ONBOARDING_TASK_HINT_AFTER_RESULT_MS);
    if (onboardingClosing) return;
    prepareOnboardingTaskHint();
    revealOnboardingTaskTooltip();
  }

  async function onboardingSubmitRow() {
    if (
      !onboardingActive ||
      onboardingClosing ||
      onboardingDone ||
      onboardingAnimating ||
      onboardingCurCol < COLS
    ) {
      return;
    }

    const guess = onboardingBoard[onboardingCurRow].join("");
    const row = onboardingCurRow;

    if (onboardingStep === "debut") {
      if (guess !== ONBOARDING_WORD_DEBUT) {
        onboardingWrongCount += 1;
        shakeOnboardingRow(row);
        const tipText =
          onboardingWrongCount === 1
            ? "Введите слово из подсказки"
            : onboardingWrongCount === 2
              ? "Проверяете, что будет дальше? 🤓"
              : "И снова не то слово 🤔";
        void showOnboardingTooltip({
          text: tipText,
          row,
          mode: "unit-center",
        });
        return;
      }

      await revealOnboardingRow(row);
      onboardingSubmitted.push(guess);
      onboardingStep = "blesk";
      onboardingWrongCount = 0;
      onboardingCurRow += 1;
      onboardingCurCol = 0;
      updateOnboardingActionKeys();
      await showOnboardingCellSpotlight({
        text: ONBOARDING_PLAQUE_DEBUT_SPOT_HTML,
        row,
        cols: [2],
        basePlaqueText: ONBOARDING_PLAQUE_BLESK_HTML,
        html: true,
        basePlaqueHtml: true,
      });
      return;
    }

    if (onboardingStep === "blesk") {
      if (guess !== ONBOARDING_WORD_BLESK) {
        onboardingWrongCount += 1;
        shakeOnboardingRow(row);
        const tipText =
          onboardingWrongCount === 1
            ? "Почти!\nНо мы загадали другое слово"
            : "А вам нравится\nисследовать границы 👀";
        void showOnboardingTooltip({
          text: tipText,
          row,
          mode: "unit-center",
        });
        return;
      }

      await revealOnboardingRow(row);
      onboardingSubmitted.push(guess);
      onboardingStep = "free";
      onboardingWrongCount = 0;
      onboardingCurRow += 1;
      onboardingCurCol = 0;
      updateOnboardingActionKeys();
      await showOnboardingCellSpotlight({
        text: ONBOARDING_PLAQUE_BLESK_SPOT_HTML,
        row,
        cols: [0],
        basePlaqueText: "Теперь попробуйте сами угадать слово",
        html: true,
        basePlaqueHtml: false,
      });
      return;
    }

    if (onboardingStep === "free") {
      if (onboardingSubmitted.includes(guess)) {
        shakeOnboardingRow(row);
        showOnboardingRowError(row);
        window.setTimeout(() => clearOnboardingRowError(row), 600);
        if (row >= 2) {
          await waitRaffleDelay(600);
          void showOnboardingTooltip({
            text: "Это слово уже было 🤔",
            row,
            mode: "unit-center",
          });
        }
        return;
      }

      onboardingSubmitted.push(guess);

      const { won, status } = await revealOnboardingRow(row);

      const attemptPlaqueText =
        row === 2
          ? "Что же это за слово?"
          : row === 4
            ? ONBOARDING_PLAQUE_FREE_HINT_HTML
            : null;
      const attemptPlaqueHtml = row === 4;

      if (won) {
        onboardingDone = true;
        updateOnboardingActionKeys();
        await setOnboardingPlaqueText("Правильно!");
        await finishOnboardingToResult(row);
        return;
      }

      if (row === ROWS - 1) {
        onboardingDone = true;
        updateOnboardingActionKeys();
        await playOnboardingLastRowHelp(row);
        await finishOnboardingToResult(row);
        return;
      }

      onboardingCurRow += 1;
      onboardingCurCol = 0;
      updateOnboardingActionKeys();

      let showedAbsentTip = false;
      if (row >= 2 && !onboardingAbsentTipShown) {
        const absentCols = status
          .map((state, col) => (state === "absent" ? col : -1))
          .filter((col) => col >= 0);

        if (absentCols.length > 0) {
          onboardingAbsentTipShown = true;
          showedAbsentTip = true;
          const basePlaqueText =
            attemptPlaqueText ||
            onboardingDialogTextEl?.innerHTML ||
            "Теперь попробуйте сами угадать слово";
          await showOnboardingCellSpotlight({
            text:
              absentCols.length === 1
                ? "Этой буквы нет в слове"
                : "Этих букв нет в слове",
            row,
            cols: absentCols,
            basePlaqueText,
            basePlaqueHtml: Boolean(attemptPlaqueText)
              ? attemptPlaqueHtml
              : basePlaqueText.includes("<"),
          });
        }
      }

      if (attemptPlaqueText && !showedAbsentTip) {
        await setOnboardingPlaqueText(attemptPlaqueText, {
          html: attemptPlaqueHtml,
        });
      }
    }
  }

  function onboardingOnKey(ch) {
    if (
      !onboardingActive ||
      onboardingClosing ||
      onboardingIntroOpen ||
      onboardingDone ||
      onboardingAnimating ||
      onboardingSpotlightActive ||
      isOnboardingRulesSheetOpen() ||
      onboardingCurRow >= ROWS
    ) {
      return;
    }

    triggerHaptic(HAPTIC_KEY_MS);

    if (ch === "⌫") {
      if (onboardingCurCol > 0) {
        onboardingCurCol -= 1;
        onboardingBoard[onboardingCurRow][onboardingCurCol] = "";
        const cell = getOnboardingCell(onboardingCurRow, onboardingCurCol);
        const front = cell?.querySelector(".cell-front");
        if (front) front.textContent = "";
        cell?.classList.remove("filled", "error");
      }
      updateOnboardingActionKeys();
      return;
    }

    if (ch === "✓") {
      void onboardingSubmitRow();
      return;
    }

    if (onboardingCurCol < COLS && /^[А-ЯЁ]$/.test(ch)) {
      onboardingBoard[onboardingCurRow][onboardingCurCol] = ch;
      const cell = getOnboardingCell(onboardingCurRow, onboardingCurCol);
      const front = cell?.querySelector(".cell-front");
      if (front) front.textContent = ch;
      cell?.classList.add("filled");
      cell?.classList.remove("error");
      onboardingCurCol += 1;
      updateOnboardingActionKeys();
    }
  }

  function updateOnboardingLayout() {
    if (!onboardingGridAreaEl || !onboardingGridEl) return;

    const gap =
      parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--grid-gap")) || 6;
    const gridTopMargin = 8;
    const gridKbMargin = 24;

    let availW = onboardingGridAreaEl.clientWidth;
    let availH = onboardingGridAreaEl.clientHeight;

    if ((availW <= 0 || availH <= 0) && onboardingEl && onboardingKbEl) {
      const styles = getComputedStyle(document.documentElement);
      const sideMargin = parseFloat(styles.getPropertyValue("--side-margin")) || 20;
      const playEl = onboardingEl.querySelector(".onboarding__play");

      if (playEl) {
        availW = playEl.clientWidth - sideMargin * 2;
        availH =
          playEl.clientHeight -
          onboardingKbEl.offsetHeight -
          gridTopMargin -
          gridKbMargin -
          parseFloat(getComputedStyle(onboardingKbEl).paddingBottom || "0");
      }
    }

    let cellW = (availW - (COLS - 1) * gap) / COLS;
    let cellH = (availH - (ROWS - 1) * gap) / ROWS;

    if (cellW > cellH * 1.2) cellW = cellH * 1.2;
    if (cellH > cellW * 1.1) cellH = cellW * 1.1;
    if (cellW > cellH * 1.2) cellW = cellH * 1.2;

    cellW = Math.floor(cellW);
    cellH = Math.floor(cellH);

    onboardingGridAreaEl.style.setProperty("--cell-width", `${cellW}px`);
    onboardingGridAreaEl.style.setProperty("--cell-height", `${cellH}px`);

    const row1 = onboardingKbEl?.querySelector(".kb-row");
    if (row1 && onboardingKbEl) {
      const keyW = (row1.clientWidth - 11 * 3) / 12;
      onboardingKbEl.style.setProperty("--kb-mid-pad", `${(keyW + 3) / 2}px`);
    }
  }

  async function startOnboarding() {
    if (onboardingActive || onboardingClosing || !onboardingEl) return;

    const app = document.querySelector(".app");
    if (!app) return;

    onboardingActive = true;
    if (startOnboardingBtnEl) startOnboardingBtnEl.disabled = true;
    snapshotMainGameChrome();

    app.classList.add("is-onboarding-transition", "is-onboarding-leave");
    await waitRaffleDelay(ONBOARDING_LEAVE_MS);

    app.setAttribute("aria-hidden", "true");
    resetOnboardingPlayfield();

    onboardingEl.hidden = false;
    onboardingEl.setAttribute("aria-hidden", "false");
    setOnboardingBadgeDisplay();
    await new Promise((resolve) => requestAnimationFrame(resolve));
    onboardingEl.classList.add("is-open");
    openOnboardingIntroModal();
    await new Promise((resolve) => requestAnimationFrame(resolve));
    updateOnboardingLayout();
    fitOnboardingPlaqueText();
    await waitRaffleDelay(ONBOARDING_LEAVE_MS);
    // iOS keeps a low-res bitmap after opacity fade — force a crisp re-composite.
    onboardingEl.classList.add("is-settled");
  }

  async function closeOnboarding() {
    if (onboardingClosing || !onboardingEl) return;
    if (!isOnboardingSession() && onboardingEl.hidden) return;

    const app = document.querySelector(".app");
    if (!app) return;

    onboardingClosing = true;
    hideOnboardingTaskHint();
    hideOnboardingPrizesHint({ animate: false });
    closeOnboardingRulesSheet({ animateClose: false });
    onboardingPrizesFirstVisitDone = false;
    app.classList.remove("is-onboarding-owned-preview");
    setPrizesSegmentActive?.("available");

    const leavingResult = app.classList.contains("scenario-onboarding-result");
    if (leavingResult) {
      stopConfetti();
      if (winPanelEl) winPanelEl.hidden = true;
      app.classList.remove(
        "is-animating-normal-word",
        "is-animating-win-hero",
        "keyboard-detached"
      );
      resetGameState();
    } else {
      clearOnboardingResultChrome();
    }

    await closeOnboardingIntroModal();
    await hideOnboardingTooltip();
    await hideOnboardingCellSpotlight();

    onboardingEl.classList.remove("is-settled", "is-open");
    if (!onboardingEl.hidden) {
      await waitRaffleDelay(ONBOARDING_LEAVE_MS);
    }

    resetOnboardingPlayfield();
    onboardingEl.hidden = true;
    onboardingEl.setAttribute("aria-hidden", "true");

    activateTab("profile");
    showAppScreen("profile");
    app.removeAttribute("aria-hidden");
    app.classList.remove("is-onboarding-leave");
    await waitRaffleDelay(ONBOARDING_LEAVE_MS);
    app.classList.remove("is-onboarding-transition");

    onboardingActive = false;
    onboardingClosing = false;
    onboardingDone = false;
    restoreMainGameChrome();
    resetOnboardingTrainingTask();
    if (startOnboardingBtnEl) startOnboardingBtnEl.disabled = false;
    updateLayout({ force: true });
  }

  function waitRaffleTransition(element, propertyName, durationMs) {
    return new Promise((resolve) => {
      let done = false;
      const finish = (event) => {
        if (done) return;
        if (event && (event.target !== element || event.propertyName !== propertyName)) {
          return;
        }
        done = true;
        element.removeEventListener("transitionend", finish);
        resolve();
      };

      element.addEventListener("transitionend", finish);
      window.setTimeout(finish, durationMs + 60);
    });
  }

  function setRaffleScrollLocked(locked) {
    const track = raffleCarouselRefs?.track;
    if (!track) return;
    track.classList.toggle("raffle-cards-track--locked", locked);
  }

  function setRafflePageScrollLocked(locked) {
    rafflePageEl?.classList.toggle("raffle-page--scroll-locked", locked);
  }

  function setRaffleEntryTurnoverBack(cardEl, visible) {
    const back = cardEl.querySelector(".raffle-event-card__face--back");
    if (!back) return;
    back.classList.toggle("is-entry-turnover", visible);
  }

  function setRaffleTurnoverBack(cardEl, visible) {
    const back = cardEl.querySelector(".raffle-event-card__face--back");
    if (!back) return;
    back.classList.toggle("is-turnover", visible);
  }

  function setRaffleTurnoverBackToAll(cardIndex, visible) {
    document
      .querySelectorAll('.raffle-event-card[data-card-index="' + cardIndex + '"]')
      .forEach((cardEl) => {
        setRaffleTurnoverBack(cardEl, visible);
      });
  }

  function clearRaffleIntroSeen() {
    try {
      localStorage.removeItem(RAFFLE_INTRO_SEEN_KEY);
    } catch {
      /* ignore */
    }
  }

  function restoreRaffleCardDefaultContent(cardEl, cardIndex) {
    const data = RAFFLE_CARDS[cardIndex];
    if (!data || !cardEl) return;

    const front = cardEl.querySelector(".raffle-event-card__face--front");
    const back = cardEl.querySelector(".raffle-event-card__face--back");
    const flip = cardEl.querySelector(".raffle-event-card__flip");

    if (front) {
      const base = front.querySelector(".raffle-event-card__base");
      const subtitle = front.querySelector(".raffle-event-card__subtitle");
      const btn = front.querySelector(".raffle-event-card__btn");

      if (base) base.src = RAFFLE_CARD_SRC;
      if (subtitle) {
        subtitle.textContent = data.subtitle;
        subtitle.classList.remove("is-participated");
      }
      if (btn) {
        btn.classList.remove("is-participated", "is-insufficient");
        btn.disabled = false;
        btn.dataset.participateCost = String(data.buttonCost);
        btn.innerHTML = raffleParticipateButtonHtml(data);
      }
    }

    if (back) {
      const base = back.querySelector(".raffle-event-card__base");
      if (base) base.src = RAFFLE_CARD_SRC;
      back.classList.remove("is-entry-turnover", "is-turnover");
    }

    cardEl.classList.remove("is-participated");
    cardEl.querySelector(".raffle-participate-particles")?.remove();

    if (flip) {
      resetRaffleFlip(flip);
    }
  }

  function resetRaffleProgress() {
    skipRaffleParticipateAnimation();
    cancelRaffleIntro(false);
    taskExecuteStubRunning = false;
    hideTaskExecuteStub();
    resetTask2RewardReady();

    raffleParticipatedIndices.clear();
    raffleShareOwned = 0;
    raffleGarantOwned = false;
    rafflePartnerOwned = false;
    rafflePartnerRevealPending = false;
    partnerRevealToken += 1;
    partnerRevealFlipStarted = false;
    drawsPageEl?.classList.remove("is-partner-reveal");
    raffleDrawOwned = [0, 0, 0, 0];
    raffleDrawTickets = [[], [], [], []];
    rafflePartnerTickets = [];
    raffleDrawActivated = [false, false, false, false];
    raffleDrawActivatePending = false;
    raffleBuyDrawIndex = -1;
    closeRaffleTicketsSheet({ animateClose: false });
    document.getElementById("raffle-buy-sheet")?.classList.remove(
      "is-hero-bought",
      "is-garant-bought",
      "is-partner-bought",
      "is-draw",
      "is-draw-bought"
    );
    for (let drawIndex = 0; drawIndex < 4; drawIndex += 1) {
      updateRaffleDrawCard(drawIndex);
    }
    hidePartnerRaffleTooltip({ animate: false });
    setPrizesTabDot(false);
    setDrawsTabDot(false);
    raffleShareFlipPending = false;
    raffleShareFlipDone = false;
    raffleGarantFlipPending = false;
    raffleGarantFlipDone = false;
    raffleBuySpentOut = false;
    clearRaffleIntroSeen();

    if (raffleIntroLayerEl) {
      raffleIntroLayerEl.remove();
      raffleIntroLayerEl = null;
    }

    document.querySelectorAll(".raffle-event-card").forEach((cardEl) => {
      const cardIndex = Number(cardEl.dataset.cardIndex);
      if (Number.isNaN(cardIndex)) return;
      restoreRaffleCardDefaultContent(cardEl, cardIndex);
    });

    raffleCarouselRefs?.wraps?.forEach((wrap) => {
      delete wrap.dataset.participating;
      wrap.style.transition = "";
      wrap.style.transform = "";
      wrap.style.filter = "";
      wrap.style.zIndex = "";
    });

    document
      .querySelector(".raffle-cards-block")
      ?.classList.remove("is-participate-active", "is-intro-active");
    document.getElementById("raffle-cards-carousel")?.classList.remove("is-intro-hidden");
    clearRaffleIntroPaginationStyles();
    setRaffleScrollLocked(false);
    setRafflePageScrollLocked(false);
    raffleParticipateSession = null;
    raffleIntroRunning = false;

    raffleCarouselRefs?.scrollToSlide?.(0);
    raffleCarouselRefs?.updateCardTransforms?.();
    setCoinBalance(INITIAL_COIN_BALANCE);
  }

  function applyRaffleParticipatedContent(cardEl, cardIndex) {
    const data = RAFFLE_CARDS[cardIndex];
    if (!data || !cardEl) return;

    const front = cardEl.querySelector(".raffle-event-card__face--front");
    if (!front) return;

    const base = front.querySelector(".raffle-event-card__base");
    const subtitle = front.querySelector(".raffle-event-card__subtitle");
    const btn = front.querySelector(".raffle-event-card__btn");

    if (base) base.src = data.activeBaseSrc;
    if (subtitle) {
      subtitle.textContent = data.participatedSubtitle;
      subtitle.classList.add("is-participated");
    }
    if (btn) {
      btn.disabled = true;
      btn.classList.remove("is-insufficient");
      btn.classList.add("is-participated");
      btn.innerHTML =
        '<img class="raffle-event-card__btn-icon raffle-event-card__btn-icon--check" src="' +
        RAFFLE_CHECK_SRC +
        '" width="24" height="24" alt="" draggable="false" />' +
        '<span class="raffle-event-card__btn-text">Вы участвуете</span>';
    }

    cardEl.classList.add("is-participated");
  }

  function applyRaffleParticipatedBackBase(cardEl, cardIndex) {
    const data = RAFFLE_CARDS[cardIndex];
    if (!data || !cardEl) return;

    const back = cardEl.querySelector(".raffle-event-card__face--back");
    const base = back?.querySelector(".raffle-event-card__base");
    if (base) base.src = data.activeBaseSrc;
  }

  function applyRaffleParticipatedContentToAll(cardIndex) {
    document
      .querySelectorAll('.raffle-event-card[data-card-index="' + cardIndex + '"]')
      .forEach((cardEl) => {
        applyRaffleParticipatedContent(cardEl, cardIndex);
      });
  }

  function applyRaffleParticipatedBackBaseToAll(cardIndex) {
    document
      .querySelectorAll('.raffle-event-card[data-card-index="' + cardIndex + '"]')
      .forEach((cardEl) => {
        applyRaffleParticipatedBackBase(cardEl, cardIndex);
      });
  }

  function normalizeRaffleFlipRotation(flip) {
    const total = Number(flip.dataset.rotation || 0);
    const frontRotation = Math.round(total / 360) * 360;
    flip.style.transition = "none";
    flip.style.transform = "rotateY(" + frontRotation + "deg)";
    flip.dataset.rotation = String(frontRotation);
    flip.classList.remove("is-flipped");
    void flip.offsetWidth;
    flip.style.transition = "";
  }

  function spawnRaffleImpactSparks(wrap) {
    const card = wrap.querySelector(".raffle-event-card");
    if (!card) return;

    let stage = card.querySelector(".raffle-participate-particles");
    if (!stage) {
      stage = document.createElement("div");
      stage.className = "raffle-participate-particles";
      stage.setAttribute("aria-hidden", "true");
      card.appendChild(stage);
    }

    stage.replaceChildren();
    spawnPrizeParticles(stage, {
      particleScale: 4.05,
      sparkOnly: true,
      randomOrigin: true,
      originInsetX: 2,
      originSpanX: 118,
      originInsetY: 4,
      originSpanY: 116,
      distanceMin: 42,
      distanceRange: 120,
      angleSpread: Math.PI * 1.85,
    });
  }

  function skipRaffleParticipateAnimation() {
    if (!raffleParticipateSession) return;

    const { wrap, cardIndex, flip, centerRotate, flipStart = 0 } =
      raffleParticipateSession;

    applyRaffleParticipatedContentToAll(cardIndex);
    applyRaffleParticipatedBackBaseToAll(cardIndex);
    setRaffleTurnoverBackToAll(cardIndex, false);
    raffleParticipatedIndices.add(cardIndex);

    flip.dataset.rotation = String(flipStart + 360);
    normalizeRaffleFlipRotation(flip);
    wrap.style.transition = "";
    wrap.style.transform =
      "translateY(0px) rotate(" + centerRotate + "deg) scale(1)";
    wrap.style.filter = "none";
    delete wrap.dataset.participating;

    document.querySelector(".raffle-cards-block")?.classList.remove("is-participate-active");
    setRaffleScrollLocked(false);
    raffleParticipateSession = null;
    raffleCarouselRefs?.updateCardTransforms();
  }

  async function runRaffleParticipate(wrap, cardIndex) {
    const card = wrap.querySelector(".raffle-event-card");
    const flip = wrap.querySelector(".raffle-event-card__flip");
    const carousel = raffleCarouselRefs?.carousel;
    const participateCost = getRaffleCardButtonCost(cardIndex);

    if (
      !card ||
      !flip ||
      !carousel ||
      coinBalance < participateCost ||
      raffleParticipatedIndices.has(cardIndex) ||
      wrap.dataset.participating === "true" ||
      getRaffleWrapProgress(wrap, carousel) > 0.08
    ) {
      return;
    }

    const startBalance = coinBalance;
    const endBalance = startBalance - participateCost;

    wrap.dataset.participating = "true";

    const participateBtn = card.querySelector(".raffle-event-card__btn");
    if (participateBtn) {
      participateBtn.classList.remove("is-insufficient");
      participateBtn.disabled = true;
    }

    coinBalance = endBalance;
    void animateCoinBadgeValue(startBalance, endBalance);

    const centerRotate = RAFFLE_CENTER_ROTATIONS[cardIndex] ?? 0;
    const flipStart = Number(flip.dataset.rotation || 0);

    raffleParticipateSession = { wrap, card, flip, cardIndex, centerRotate, flipStart };
    setRaffleScrollLocked(true);
    document.querySelector(".raffle-cards-block")?.classList.add("is-participate-active");
    setRaffleTurnoverBackToAll(cardIndex, true);

    flip.style.transition = "none";
    flip.style.transform = "rotateY(" + flipStart + "deg)";
    void flip.offsetWidth;
    flip.style.transition = "";

    try {
      await waitRaffleDelay(RAFFLE_PARTICIPATE_SCALE_DELAY_MS);

      wrap.style.transition =
        "transform " +
        RAFFLE_PARTICIPATE_SCALE_MS +
        "ms cubic-bezier(0, 0, 0.4, 0.9), filter " +
        RAFFLE_PARTICIPATE_SCALE_MS +
        "ms ease";
      wrap.style.filter = "none";
      wrap.style.transform =
        "translateY(0px) rotate(0deg) scale(" + RAFFLE_PARTICIPATE_SCALE + ")";
      await waitRaffleTransition(wrap, "transform", RAFFLE_PARTICIPATE_SCALE_MS);

      flip.style.transition =
        "transform " +
        RAFFLE_PARTICIPATE_FLIP_SLOW_MS +
        "ms cubic-bezier(0.4, 0, 1, 1)";
      flip.dataset.flipAnimating = "true";
      armRaffleFlipMid(flip, RAFFLE_PARTICIPATE_FLIP_SLOW_MS, true);
      flip.style.transform = "rotateY(" + (flipStart + 180) + "deg)";
      await waitRaffleTransition(flip, "transform", RAFFLE_PARTICIPATE_FLIP_SLOW_MS);
      clearRaffleFlipMid(flip);
      delete flip.dataset.flipAnimating;

      applyRaffleParticipatedContentToAll(cardIndex);
      raffleParticipatedIndices.add(cardIndex);

      flip.style.transition =
        "transform " +
        RAFFLE_PARTICIPATE_FLIP_FAST_MS +
        "ms cubic-bezier(0.4, 0.1, 0.2, 1)";
      flip.dataset.flipAnimating = "true";
      armRaffleFlipMid(flip, RAFFLE_PARTICIPATE_FLIP_FAST_MS, false);
      flip.style.transform = "rotateY(" + (flipStart + 360) + "deg)";
      await waitRaffleTransition(flip, "transform", RAFFLE_PARTICIPATE_FLIP_FAST_MS);
      clearRaffleFlipMid(flip);
      delete flip.dataset.flipAnimating;

      flip.dataset.rotation = String(flipStart + 360);
      normalizeRaffleFlipRotation(flip);

      await waitRaffleDelay(RAFFLE_PARTICIPATE_PAUSE_MS);

      wrap.style.transition =
        "transform " +
        RAFFLE_PARTICIPATE_RETURN_MS +
        "ms cubic-bezier(0.45, 1.45, 0.48, 1)";
      wrap.style.transform =
        "translateY(0px) rotate(" + centerRotate + "deg) scale(1)";

      window.setTimeout(() => {
        spawnRaffleImpactSparks(wrap);
      }, RAFFLE_PARTICIPATE_SPARKS_AT_MS);

      await waitRaffleTransition(wrap, "transform", RAFFLE_PARTICIPATE_RETURN_MS);
      applyRaffleParticipatedBackBaseToAll(cardIndex);
      setRaffleTurnoverBackToAll(cardIndex, false);
    } finally {
      setRaffleTurnoverBackToAll(cardIndex, false);
      clearRaffleFlipMid(flip);
      delete flip.dataset.flipAnimating;
      wrap.style.transition = "";
      flip.style.transition = "";
      delete wrap.dataset.participating;
      document.querySelector(".raffle-cards-block")?.classList.remove("is-participate-active");
      setRaffleScrollLocked(false);
      raffleParticipateSession = null;
      raffleCarouselRefs?.updateCardTransforms();
    }
  }

  function toggleRaffleCardFlip(flip) {
    if (flip.dataset.flipAnimating === "true") return;

    const current = Number(flip.dataset.rotation || 0);
    const next = current + 180;

    const toBack = !flip.classList.contains("is-flipped");

    flip.dataset.flipAnimating = "true";
    armRaffleFlipMid(flip, FLIP_DURATION_MS, toBack);
    flip.style.transform = "rotateY(" + next + "deg)";
    flip.dataset.rotation = String(next);
    flip.classList.toggle("is-flipped", (next / 180) % 2 === 1);

    let done = false;
    const finish = (event) => {
      if (done) return;
      if (event && (event.target !== flip || event.propertyName !== "transform")) {
        return;
      }
      done = true;
      flip.removeEventListener("transitionend", finish);
      clearRaffleFlipMid(flip);
      delete flip.dataset.flipAnimating;
    };

    flip.addEventListener("transitionend", finish);
    window.setTimeout(() => finish(), FLIP_DURATION_MS + 60);
  }

  function initRaffleCardFlip(carousel, wraps) {
    wraps.forEach((wrap) => {
      const card = wrap.querySelector(".raffle-event-card");
      const flip = wrap.querySelector(".raffle-event-card__flip");
      if (!card || !flip) return;

      const faces = flip.querySelectorAll(".raffle-event-card__face");
      const buttons = flip.querySelectorAll(".raffle-event-card__btn");

      buttons.forEach((button) => {
        ["pointerdown", "pointerup", "touchstart", "touchend"].forEach((eventName) => {
          button.addEventListener(
            eventName,
            (event) => {
              event.stopPropagation();
            },
            { passive: eventName === "touchstart" }
          );
        });

        button.addEventListener("click", (event) => {
          event.stopPropagation();
          if (
            button.disabled ||
            button.classList.contains("is-participated") ||
            button.classList.contains("is-insufficient")
          ) {
            return;
          }
          if (getRaffleWrapProgress(wrap, carousel) > 0.08) return;
          const cardIndex = Number(card.dataset.cardIndex);
          openRaffleBuySheet(cardIndex);
        });
      });

      faces.forEach((face) => {
        face.addEventListener("click", (event) => {
          if (wrap.dataset.participating === "true") return;
          if (getRaffleWrapProgress(wrap, carousel) > 0.08) return;
          if (event.target.closest(".raffle-event-card__btn")) return;
          const cardIndex = Number(card.dataset.cardIndex);
          openRaffleBuySheet(cardIndex);
        });
      });
    });
  }

  let raffleBuyCount = 1;
  let raffleBuyCardIndex = 0;
  let raffleBuyDrawIndex = -1;
  let raffleBuySpentOut = false;
  let raffleShareOwned = 0;
  let raffleShareFlipPending = false;
  let raffleShareFlipDone = false;
  let raffleGarantOwned = false;
  let raffleGarantFlipPending = false;
  let raffleGarantFlipDone = false;
  let rafflePartnerOwned = false;
  let raffleDrawOwned = [0, 0, 0, 0];
  let raffleDrawTickets = [[], [], [], []];
  let rafflePartnerTickets = [];
  let raffleDrawActivated = [false, false, false, false];
  let raffleDrawActivatePending = false;

  const RAFFLE_DRAWS = [
    {
      sheetKind: "draw",
      buyUnit: 200,
      color: "#f59201",
      toastDate: "итоги 30 ноября",
      legal: "До 29 ноября",
      sheetTitle: "Розыгрыш 100 000 ₽",
      sheetHint: "Для участия купите билет",
      sheetDescHtml:
        "Разыграем 10 призов по 100 000 ₽.<br />Больше билетов – выше шансы",
      sheetImage: "assets/raffle-draw-100k-sheet.webp",
      sheetIcon: "assets/raffle-partner-coupon.svg?v=2",
    },
    {
      sheetKind: "draw",
      buyUnit: 500,
      color: "#07c2af",
      toastDate: "итоги 1 декабря",
      legal: "До 30 ноября",
      sheetTitle: "Розыгрыш 1 000 000 ₽",
      sheetHint: "Для участия купите билет",
      sheetDescHtml:
        "Разыграем 1 приз размером 1 000 000 ₽.<br />Больше билетов – выше шансы",
      sheetImage: "assets/raffle-draw-1m-sheet.webp",
      sheetIcon: "assets/raffle-partner-coupon.svg?v=2",
    },
    {
      sheetKind: "draw",
      buyUnit: 150,
      color: "#fe3360",
      toastDate: "итоги 2 декабря",
      legal: "До 1 декабря",
      sheetTitleHtml: "Розыгрыш 50 000 ₽<br />на покупку техники",
      sheetHint: "Для участия купите билет",
      sheetDescHtml:
        "Разыграем 10 призов по 50 000 ₽ на покупку техники.<br />Больше билетов – выше шансы",
      sheetImage: "assets/raffle-draw-tech-sheet.webp",
      sheetIcon: "assets/raffle-partner-coupon.svg?v=2",
    },
    {
      sheetKind: "draw",
      buyUnit: 150,
      color: "#62c366",
      toastDate: "итоги 11 декабря",
      legal: "До 10 декабря",
      sheetTitleHtml: "Розыгрыш кэшбэка<br />50% в «Пятёрочке»",
      sheetHint: "Для участия купите билет",
      sheetDescHtml:
        "Разыграем 1 000 кэшбэков размером в 50% на покупки в «Пятёрочке».<br />Больше билетов – выше шансы",
      sheetImage: "assets/raffle-draw-shop-sheet.webp",
      sheetIcon: "assets/raffle-partner-coupon.svg?v=2",
      confettiSprite: "assets/pyaterochka.svg",
    },
  ];

  function currentRaffleBuyCard() {
    if (raffleBuyDrawIndex >= 0) return RAFFLE_DRAWS[raffleBuyDrawIndex];
    return RAFFLE_CARDS[raffleBuyCardIndex];
  }

  function updateRaffleDrawCard(index) {
    const el = document.querySelector(
      '.raffle-draw-card[data-draw="' + index + '"]'
    );
    if (!el) return;
    el.classList.toggle("is-bought", Boolean(raffleDrawActivated[index]));
    const text = el.querySelector(".raffle-draw-card__tickets-text");
    if (text) text.textContent = "У вас " + (raffleDrawOwned[index] || 0);
  }

  function formatRaffleBuyNumber(value) {
    return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  }

  function raffleBuyUnitWord(count, one, few, many) {
    const mod10 = count % 10;
    const mod100 = count % 100;
    if (mod10 === 1 && mod100 !== 11) return one;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
    return many;
  }

  const RAFFLE_TICKET_MONTHS = [
    "января",
    "февраля",
    "марта",
    "апреля",
    "мая",
    "июня",
    "июля",
    "августа",
    "сентября",
    "октября",
    "ноября",
    "декабря",
  ];

  function createRaffleTicketRecord() {
    return {
      number: 1 + Math.floor(Math.random() * 99999999),
      purchasedAt: Date.now(),
    };
  }

  function raffleLegalDayMonth(legal) {
    const match = String(legal || "").match(/(\d{1,2})\s+([а-яё]+)/i);
    if (!match) return null;
    const monthIndex = RAFFLE_TICKET_MONTHS.indexOf(match[2].toLowerCase());
    if (monthIndex < 0) return null;
    return { day: Number(match[1]), monthIndex };
  }

  function raffleNextDayLabel(legal) {
    const parsed = raffleLegalDayMonth(legal);
    if (!parsed) return "";
    const date = new Date(2026, parsed.monthIndex, parsed.day);
    date.setDate(date.getDate() + 1);
    return date.getDate() + " " + RAFFLE_TICKET_MONTHS[date.getMonth()];
  }

  function formatRaffleTicketWhen(timestamp) {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Moscow",
      day: "numeric",
      month: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    }).formatToParts(new Date(timestamp));
    const value = (type) => parts.find((part) => part.type === type)?.value || "";
    const monthIndex = Number(value("month")) - 1;
    return (
      Number(value("day")) +
      " " +
      (RAFFLE_TICKET_MONTHS[monthIndex] || "") +
      " в " +
      value("hour") +
      ":" +
      value("minute") +
      " по мск"
    );
  }

  function renderRaffleTicketsSheet(tickets, legal) {
    const title = document.getElementById("raffle-tickets-sheet-title");
    const subtitle = document.getElementById("raffle-tickets-sheet-subtitle");
    const list = document.getElementById("raffle-tickets-sheet-list");
    const count = tickets.length;
    const parsed = raffleLegalDayMonth(legal);
    if (title) {
      title.textContent =
        "У вас " +
        count +
        " " +
        raffleBuyUnitWord(count, "билет", "билета", "билетов");
    }
    if (subtitle) {
      subtitle.replaceChildren(
        document.createTextNode(
          "Покупайте билеты до " +
            (parsed ? parsed.day + " " + RAFFLE_TICKET_MONTHS[parsed.monthIndex] : "") +
            "."
        ),
        document.createElement("br"),
        document.createTextNode("Розыгрыш пройдет " + raffleNextDayLabel(legal))
      );
    }
    if (!list) return;
    list.replaceChildren();
    tickets.forEach((ticket) => {
      const row = document.createElement("div");
      row.className = "raffle-tickets-sheet__ticket";

      const number = document.createElement("p");
      number.className = "raffle-tickets-sheet__number";
      number.textContent = "№ " + formatRaffleBuyNumber(ticket.number);

      const when = document.createElement("p");
      when.className = "raffle-tickets-sheet__when";
      when.textContent = formatRaffleTicketWhen(ticket.purchasedAt);

      const image = document.createElement("img");
      image.className = "raffle-tickets-sheet__image";
      image.src = "assets/raffle-ticket-card.webp";
      image.width = 84;
      image.height = 72;
      image.alt = "";
      image.draggable = false;

      row.append(number, when, image);
      list.appendChild(row);
    });
  }

  function openRaffleTicketsSheet(tickets, legal) {
    const sheet = document.getElementById("raffle-tickets-sheet");
    const panel = document.getElementById("raffle-tickets-sheet-panel");
    if (!sheet || !panel) return;
    if (sheet.classList.contains("is-open") || sheet.classList.contains("is-closing")) return;

    renderRaffleTicketsSheet(tickets, legal);
    const scroll = document.getElementById("raffle-tickets-sheet-scroll");
    if (scroll) scroll.scrollTop = 0;

    sheet.hidden = false;
    sheet.classList.remove("is-closing");
    sheet.setAttribute("aria-hidden", "false");
    requestAnimationFrame(() => {
      sheet.classList.add("is-open");
    });
  }

  function closeRaffleTicketsSheet(options = {}) {
    const sheet = document.getElementById("raffle-tickets-sheet");
    if (!sheet || sheet.hidden) return;
    if (!sheet.classList.contains("is-open") && !sheet.classList.contains("is-closing")) return;

    const animateClose = options.animateClose !== false;
    if (!animateClose) {
      sheet.classList.remove("is-open", "is-closing");
      sheet.hidden = true;
      sheet.setAttribute("aria-hidden", "true");
      return;
    }
    if (sheet.classList.contains("is-closing")) return;
    sheet.classList.add("is-closing");
    sheet.classList.remove("is-open");
    window.setTimeout(() => {
      if (!sheet.classList.contains("is-closing")) return;
      sheet.classList.remove("is-closing");
      sheet.hidden = true;
      sheet.setAttribute("aria-hidden", "true");
    }, RESULT_SHEET_CLOSE_MS);
  }

  function openRaffleTicketsFromHint() {
    const buySheet = document.getElementById("raffle-buy-sheet");
    if (!buySheet) return;
    if (
      buySheet.classList.contains("is-draw") &&
      buySheet.classList.contains("is-draw-bought")
    ) {
      const card = RAFFLE_DRAWS[raffleBuyDrawIndex];
      if (!card) return;
      openRaffleTicketsSheet(raffleDrawTickets[raffleBuyDrawIndex] || [], card.legal);
      return;
    }
    if (
      buySheet.classList.contains("is-partner") &&
      buySheet.classList.contains("is-partner-bought")
    ) {
      openRaffleTicketsSheet(rafflePartnerTickets, RAFFLE_CARDS[2]?.legal || "");
    }
  }

  function raffleBuyPriceText(card, count) {
    if (!card || card.buyUnit == null) {
      return "Купить за " + (card?.buyLabel || "");
    }
    return (
      "Купить за " +
      formatRaffleBuyNumber(card.buyUnit * count) +
      (card.buySuffix || "")
    );
  }

  function raffleShareOwnedPhrase(count) {
    return (
      "У вас " +
      count +
      " " +
      raffleBuyUnitWord(count, "доля", "доли", "долей")
    );
  }

  function setRaffleShareCardSubtitle(count) {
    const text =
      count > 0 ? raffleShareOwnedPhrase(count) : RAFFLE_CARDS[0]?.subtitle;
    if (!text) return;
    document
      .querySelectorAll(
        '.raffle-event-card[data-card-index="0"] .raffle-event-card__face--front .raffle-event-card__subtitle'
      )
      .forEach((subtitle) => {
        subtitle.textContent = text;
        subtitle.classList.toggle("is-participated", count > 0);
      });
  }

  function setRaffleShareCardBackground(face) {
    const faceSelector =
      face === "front" || face === "back"
        ? '.raffle-event-card__face--' + face + " "
        : "";
    document
      .querySelectorAll(
        '.raffle-event-card[data-card-index="0"] ' +
          faceSelector +
          ".raffle-event-card__base"
      )
      .forEach((base) => {
        base.src = RAFFLE_SHARE_BG_SRC;
      });
  }

  function setRaffleGarantCardSubtitle(owned) {
    const text = owned
      ? "У вас 1 приз"
      : RAFFLE_CARDS[1]?.subtitle;
    if (!text) return;
    document
      .querySelectorAll(
        '.raffle-event-card[data-card-index="1"] .raffle-event-card__face--front .raffle-event-card__subtitle'
      )
      .forEach((subtitle) => {
        subtitle.textContent = text;
        subtitle.classList.toggle("is-participated", Boolean(owned));
      });
  }

  function setRaffleGarantCardBackground(face) {
    const faceSelector =
      face === "front" || face === "back"
        ? '.raffle-event-card__face--' + face + " "
        : "";
    document
      .querySelectorAll(
        '.raffle-event-card[data-card-index="1"] ' +
          faceSelector +
          ".raffle-event-card__base"
      )
      .forEach((base) => {
        base.src = RAFFLE_GARANT_BG_SRC;
      });
  }

  function setRafflePartnerCardSubtitle(owned) {
    const text = owned ? "У вас 1 билет" : RAFFLE_CARDS[2]?.subtitle;
    if (!text) return;
    document
      .querySelectorAll(
        '.raffle-event-card[data-card-index="2"] .raffle-event-card__face--front .raffle-event-card__subtitle'
      )
      .forEach((subtitle) => {
        subtitle.textContent = text;
        subtitle.classList.toggle("is-participated", Boolean(owned));
      });
  }

  function setRafflePartnerCardBackground(face) {
    const faceSelector =
      face === "front" || face === "back"
        ? '.raffle-event-card__face--' + face + " "
        : "";
    document
      .querySelectorAll(
        '.raffle-event-card[data-card-index="2"] ' +
          faceSelector +
          ".raffle-event-card__base"
      )
      .forEach((base) => {
        base.src = RAFFLE_PARTNER_BG_SRC;
      });
  }

  function renderRaffleBuySheet() {
    const card = currentRaffleBuyCard();
    const sheet = document.getElementById("raffle-buy-sheet");
    const countEl = document.getElementById("raffle-buy-sheet-count");
    const textEl = document.getElementById("raffle-buy-sheet-buy-text");
    const iconEl = document.getElementById("raffle-buy-sheet-buy-icon");
    const minusEl = document.getElementById("raffle-buy-sheet-minus");
    const plusEl = document.getElementById("raffle-buy-sheet-plus");
    const counterEl = document.querySelector(".raffle-buy-sheet__counter");
    const buyEl = document.getElementById("raffle-buy-sheet-buy");
    const disabledBuyEl = document.getElementById("raffle-buy-sheet-disabled-buy");
    const disabledTextEl = document.getElementById("raffle-buy-sheet-disabled-text");
    const earnEl = document.getElementById("raffle-buy-sheet-earn");
    const titleEl = document.querySelector(".raffle-buy-sheet__title");
    const hintEl = document.querySelector(".raffle-buy-sheet__hint-text");
    const hintIconEl = document.querySelector(".raffle-buy-sheet__hint-icon");
    const descEl = document.querySelector(".raffle-buy-sheet__desc");
    const dateEl = document.querySelector(".raffle-buy-sheet__date");
    const heroEl = document.querySelector(".raffle-buy-sheet__hero-image");
    const isShare = card?.sheetKind === "share";
    const isGarant = card?.sheetKind === "garant";
    const isPartner = card?.sheetKind === "partner";
    const isDraw = card?.sheetKind === "draw";
    const drawOwned = isDraw ? raffleDrawOwned[raffleBuyDrawIndex] || 0 : 0;
    const canAffordUnit = card?.buyUnit != null && coinBalance >= card.buyUnit;
    const showBought = isGarant && raffleGarantOwned;
    const showBroke =
      ((isShare || isDraw) && !canAffordUnit && !raffleBuySpentOut) ||
      (isGarant && !showBought && !canAffordUnit);

    sheet?.classList.toggle("is-share", isShare);
    sheet?.classList.toggle("is-garant", isGarant);
    sheet?.classList.toggle("is-partner", isPartner);
    sheet?.classList.toggle("is-draw", isDraw);
    sheet?.classList.toggle("is-draw-bought", isDraw && drawOwned > 0);
    if (isDraw && card?.color) sheet?.style.setProperty("--draw-color", card.color);
    if (isShare) sheet?.classList.toggle("is-hero-bought", raffleShareOwned > 0);
    if (isGarant) sheet?.classList.toggle("is-garant-bought", raffleGarantOwned);
    if (isPartner) sheet?.classList.toggle("is-partner-bought", rafflePartnerOwned);
    sheet?.classList.toggle("is-broke", showBroke);

    if (titleEl) {
      if (card?.sheetTitleHtml) titleEl.innerHTML = card.sheetTitleHtml;
      else titleEl.textContent = card?.sheetTitle || "Розыгрыш 100 000 ₽";
    }
    if (descEl) {
      descEl.innerHTML =
        (showBought && card?.sheetBoughtDescHtml) ||
        card?.sheetDescHtml ||
        "Разыграем 10 призов по 100 000.<br />Больше билетов – выше шансы выиграть";
    }
    if (dateEl && card?.legal) dateEl.textContent = card.legal;
    if (dateEl && showBought && card?.sheetBoughtDate) {
      dateEl.textContent = card.sheetBoughtDate;
    }
    if (heroEl && card?.sheetImage) heroEl.src = card.sheetImage;
    else if (heroEl && !card?.sheetImage) heroEl.src = "assets/raffle-visual-money.webp";
    if (hintIconEl) {
      hintIconEl.src = card?.sheetIcon || "assets/coupon.svg?v=2";
    }
    if (hintEl) {
      hintEl.textContent =
        isDraw && drawOwned > 0
          ? "У вас " +
            drawOwned +
            " " +
            raffleBuyUnitWord(drawOwned, "билет", "билета", "билетов")
          : isPartner && rafflePartnerOwned
            ? card.sheetJoinedHint || "У вас 1 билет"
            : isShare && raffleShareOwned > 0
              ? raffleShareOwnedPhrase(raffleShareOwned)
              : showBought && card?.sheetBoughtHint
                ? card.sheetBoughtHint
                : card?.sheetHint || "Для участия купите билет";
    }

    if (countEl) {
      const word = isShare
        ? raffleBuyUnitWord(raffleBuyCount, "доля", "доли", "долей")
        : raffleBuyUnitWord(raffleBuyCount, "билет", "билета", "билетов");
      countEl.textContent = raffleBuyCount + " " + word;
    }
    if (textEl) {
      textEl.textContent = isPartner
        ? card.sheetActionLabel || "К заданиям"
        : raffleBuyPriceText(card, raffleBuyCount);
    }
    if (disabledTextEl) disabledTextEl.textContent = raffleBuyPriceText(card, 1);
    if (iconEl) {
      iconEl.hidden = card?.buttonCoin === false;
      iconEl.src = raffleBuySpentOut ? RAFFLE_TOKEN_INACTIVE_SRC : RAFFLE_TOKEN_SRC;
    }
    if (minusEl) minusEl.disabled = raffleBuySpentOut || raffleBuyCount <= 1;
    if (plusEl) {
      if (raffleBuySpentOut) {
        plusEl.disabled = true;
      } else if ((isShare || isDraw) && card?.buyUnit != null) {
        plusEl.disabled = coinBalance < card.buyUnit * (raffleBuyCount + 1);
      } else {
        plusEl.disabled = raffleBuyCount >= 99;
      }
    }
    if (counterEl) counterEl.hidden = showBroke || isGarant || isPartner;
    if (disabledBuyEl) disabledBuyEl.hidden = !showBroke;
    if (buyEl) {
      buyEl.hidden = showBroke || showBought;
      buyEl.disabled = Boolean(raffleBuySpentOut) && !isPartner;
    }
    if (earnEl) earnEl.hidden = !showBroke;
    if (!document.getElementById("raffle-buy-sheet")?.hidden) {
      syncRaffleBuySheetScrollFade();
    }
  }

  function syncRaffleBuySheetScrollFade() {
    const sheet = document.getElementById("raffle-buy-sheet");
    const panel = document.getElementById("raffle-buy-sheet-panel");
    const scroll = sheet?.querySelector(".raffle-buy-sheet__scroll");
    const fade = sheet?.querySelector(".raffle-buy-sheet__fade");
    if (!sheet || !panel || !scroll || !fade) return;

    scroll.style.paddingBottom = "";
    sheet.classList.remove("is-overflow");
    const buttons = [
      document.getElementById("raffle-buy-sheet-buy"),
      document.getElementById("raffle-buy-sheet-earn"),
      document.getElementById("raffle-buy-sheet-disabled-buy"),
    ].filter((el) => el && !el.hidden);
    const overflows = scroll.scrollHeight > scroll.clientHeight + 1;
    if (!overflows || buttons.length === 0) {
      fade.style.height = "";
      return;
    }

    sheet.classList.add("is-overflow");
    const panelRect = panel.getBoundingClientRect();
    const button = buttons.reduce((topmost, el) =>
      el.getBoundingClientRect().top < topmost.getBoundingClientRect().top ? el : topmost
    );
    const buttonRect = button.getBoundingClientRect();
    const fadeHeight = Math.max(0, Math.round(panelRect.bottom - buttonRect.top));
    const gap = Math.min(32, parseFloat(getComputedStyle(button).marginTop) || 0);
    fade.style.height = fadeHeight + "px";
    scroll.style.paddingBottom = fadeHeight + gap + "px";
  }

  function isRaffleBuySheetOpen() {
    const sheet = document.getElementById("raffle-buy-sheet");
    return Boolean(
      sheet?.classList.contains("is-open") || sheet?.classList.contains("is-closing")
    );
  }

  function finishRaffleBuySheetClose() {
    const sheet = document.getElementById("raffle-buy-sheet");
    const backdrop = document.getElementById("raffle-buy-sheet-backdrop");
    const panel = document.getElementById("raffle-buy-sheet-panel");
    sheet?.classList.remove("is-closing");
    backdrop?.classList.remove("is-closing");
    panel?.classList.remove("is-dragging");
    if (panel) panel.style.transform = "";
    if (sheet) {
      sheet.hidden = true;
      sheet.setAttribute("aria-hidden", "true");
    }
    if (backdrop) {
      backdrop.hidden = true;
      backdrop.setAttribute("aria-hidden", "true");
    }
  }

  function openRaffleBuySheet(cardIndex) {
    const sheet = document.getElementById("raffle-buy-sheet");
    const backdrop = document.getElementById("raffle-buy-sheet-backdrop");
    const panel = document.getElementById("raffle-buy-sheet-panel");
    if (!sheet || !backdrop || !panel || !RAFFLE_CARDS[cardIndex] || isRaffleBuySheetOpen()) {
      return;
    }

    raffleBuyDrawIndex = -1;
    raffleBuyCardIndex = cardIndex;
    raffleBuyCount = 1;
    raffleBuySpentOut = false;
    renderRaffleBuySheet();
    const scroll = sheet.querySelector(".raffle-buy-sheet__scroll");
    if (scroll) scroll.scrollTop = 0;

    sheet.hidden = false;
    backdrop.hidden = false;
    sheet.classList.remove("is-closing");
    backdrop.classList.remove("is-closing");
    panel.classList.remove("is-dragging");
    panel.style.transform = "";
    sheet.setAttribute("aria-hidden", "false");
    backdrop.setAttribute("aria-hidden", "false");
    drawsPageEl?.classList.add("raffle-buy-sheet-open");
    document.querySelector(".app")?.classList.add("is-raffle-sheet-open");
    setAppSheetChrome(true);

    requestAnimationFrame(() => {
      sheet.classList.add("is-open");
      backdrop.classList.add("is-visible");
      syncRaffleBuySheetScrollFade();
    });
  }

  function openRaffleDrawSheet(drawIndex) {
    const sheet = document.getElementById("raffle-buy-sheet");
    const backdrop = document.getElementById("raffle-buy-sheet-backdrop");
    const panel = document.getElementById("raffle-buy-sheet-panel");
    if (!sheet || !backdrop || !panel || !RAFFLE_DRAWS[drawIndex] || isRaffleBuySheetOpen()) {
      return;
    }

    raffleBuyDrawIndex = drawIndex;
    raffleBuyCount = 1;
    raffleBuySpentOut = false;
    renderRaffleBuySheet();
    const scroll = sheet.querySelector(".raffle-buy-sheet__scroll");
    if (scroll) scroll.scrollTop = 0;

    sheet.hidden = false;
    backdrop.hidden = false;
    sheet.classList.remove("is-closing");
    backdrop.classList.remove("is-closing");
    panel.classList.remove("is-dragging");
    panel.style.transform = "";
    sheet.setAttribute("aria-hidden", "false");
    backdrop.setAttribute("aria-hidden", "false");
    drawsPageEl?.classList.add("raffle-buy-sheet-open");
    document.querySelector(".app")?.classList.add("is-raffle-sheet-open");
    setAppSheetChrome(true);

    requestAnimationFrame(() => {
      sheet.classList.add("is-open");
      backdrop.classList.add("is-visible");
      syncRaffleBuySheetScrollFade();
    });
  }

  function closeRaffleBuySheet(options = {}) {
    const sheet = document.getElementById("raffle-buy-sheet");
    const backdrop = document.getElementById("raffle-buy-sheet-backdrop");
    const panel = document.getElementById("raffle-buy-sheet-panel");
    if (!sheet || !backdrop) return;
    if (!sheet.classList.contains("is-open") && !sheet.classList.contains("is-closing")) {
      return;
    }

    const animateClose = options.animateClose !== false;
    const shouldFlipShare = raffleShareFlipPending && sheet.classList.contains("is-open");
    const shouldFlipGarant = raffleGarantFlipPending && sheet.classList.contains("is-open");
    if (!options.keepToasts) dismissRaffleBuyToasts();
    drawsPageEl?.classList.remove("raffle-buy-sheet-open");
    document.querySelector(".app")?.classList.remove("is-raffle-sheet-open");
    backdrop.classList.remove("is-visible");
    setAppSheetChrome(false, animateClose);

    if (shouldFlipShare) {
      raffleShareFlipPending = false;
      raffleShareFlipDone = true;
      window.setTimeout(() => {
        void playRaffleSharePurchaseFlip();
      }, animateClose ? RESULT_SHEET_CLOSE_MS : 0);
    }

    if (shouldFlipGarant) {
      raffleGarantFlipPending = false;
      raffleGarantFlipDone = true;
      window.setTimeout(() => {
        void playRaffleGarantPurchaseFlip();
      }, animateClose ? RESULT_SHEET_CLOSE_MS : 0);
    }

    const shouldActivateDraw =
      raffleDrawActivatePending &&
      raffleBuyDrawIndex >= 0 &&
      sheet.classList.contains("is-open");
    if (shouldActivateDraw) {
      const drawIndex = raffleBuyDrawIndex;
      raffleDrawActivatePending = false;
      raffleDrawActivated[drawIndex] = true;
      window.setTimeout(() => {
        updateRaffleDrawCard(drawIndex);
      }, animateClose ? RESULT_SHEET_CLOSE_MS : 0);
    }

    if (animateClose) {
      sheet.classList.add("is-closing");
      sheet.classList.remove("is-open");
      backdrop.classList.add("is-closing");
      panel?.classList.remove("is-dragging");
      if (panel) panel.style.transform = "";
      window.setTimeout(finishRaffleBuySheetClose, RESULT_SHEET_CLOSE_MS);
      return;
    }

    sheet.classList.remove("is-open", "is-closing");
    backdrop.classList.remove("is-visible", "is-closing");
    finishRaffleBuySheetClose();
  }

  function playRaffleBuyEdgeConfetti(options = {}) {
    const container = document.getElementById("raffle-buy-confetti");
    if (!container) return;
    const burst = document.createElement("div");
    burst.className = "raffle-buy-confetti__burst";
    container.appendChild(burst);
    const spriteSrc = options.spriteSrc || "";
    playConfettiInContainer(burst, {
      spriteSrc,
      spriteSizeMin: spriteSrc ? 16 : 0,
      spriteSizeMax: spriteSrc ? 40 : 0,
      count: spriteSrc ? Math.round(CONFETTI_COUNT * 0.6) : undefined,
      spawnYShiftRatio: 0.3,
      onDone() {
        burst.remove();
      },
    });
    const spawned = spriteSrc
      ? burst.querySelector(".raffle-buy-confetti__logo")
      : burst.querySelector("canvas");
    if (!spawned) burst.remove();
  }

  const RAFFLE_BUY_TOAST_IN_MS = 500;
  const RAFFLE_BUY_TOAST_HOLD_MS = 3000;
  const RAFFLE_BUY_TOAST_OUT_MS = 300;
  let raffleBuyToastLayer = 0;

  function placeRaffleBuyToasts() {
    const app = document.querySelector(".app");
    const nav = document.querySelector(".app > .header .nav-row");
    const host = document.getElementById("raffle-buy-toasts");
    if (!app || !nav || !host) return;
    const top = nav.getBoundingClientRect().bottom - app.getBoundingClientRect().top;
    host.style.top = top + "px";
  }

  function dismissRaffleBuyToast(toast) {
    if (!toast || toast.classList.contains("is-out")) return;
    if (toast._holdTimer != null) {
      window.clearTimeout(toast._holdTimer);
      toast._holdTimer = null;
    }
    toast.classList.remove("is-in");
    toast.classList.add("is-out");
    window.setTimeout(() => {
      toast.remove();
    }, RAFFLE_BUY_TOAST_OUT_MS);
  }

  function dismissRaffleBuyToasts() {
    document.querySelectorAll(".raffle-buy-toast").forEach((toast) => {
      dismissRaffleBuyToast(toast);
    });
  }

  function showRaffleBuyToast(count, options = {}) {
    const host = document.getElementById("raffle-buy-toasts");
    if (!host) return;
    placeRaffleBuyToasts();
    host.querySelectorAll(".raffle-buy-toast:not(.is-out)").forEach((toast) => {
      dismissRaffleBuyToast(toast);
    });

    const toast = document.createElement("div");
    toast.className = "raffle-buy-toast is-in";
    raffleBuyToastLayer += 1;
    toast.style.zIndex = String(raffleBuyToastLayer);

    const icon = document.createElement("img");
    icon.className = "raffle-buy-toast__icon";
    icon.src = options.iconSrc || "assets/raffle-share-dolia.webp?v=1";
    icon.width = 40;
    icon.height = 40;
    icon.alt = "";
    icon.draggable = false;

    const text = document.createElement("p");
    text.className = "raffle-buy-toast__text";
    const word = raffleBuyUnitWord(count, "долю", "доли", "долей");
    text.append(
      document.createTextNode(
        options.line1 || "Купили " + count + " " + word + " от суммы,"
      ),
      document.createElement("br"),
      document.createTextNode(options.line2 || "итоги 29 ноября")
    );

    toast.append(icon, text);
    host.appendChild(toast);
    toast._holdTimer = window.setTimeout(() => {
      dismissRaffleBuyToast(toast);
    }, RAFFLE_BUY_TOAST_IN_MS + RAFFLE_BUY_TOAST_HOLD_MS);
  }

  async function playRaffleCardPurchaseFlip(cardIndex, setSubtitle, setBackground) {
    const card = document.querySelector(
      '#raffle-cards-track .raffle-event-card[data-card-index="' + cardIndex + '"]'
    );
    const wrap = card?.closest(".raffle-event-card-wrap");
    const flip = card?.querySelector(".raffle-event-card__flip");
    if (!card || !wrap || !flip || wrap.dataset.participating === "true") {
      setSubtitle();
      setBackground();
      return;
    }

    const centerRotate = RAFFLE_CENTER_ROTATIONS[cardIndex] ?? 0;
    const flipStart = Number(flip.dataset.rotation || 0);

    wrap.dataset.participating = "true";
    setRaffleScrollLocked(true);
    document.querySelector(".raffle-cards-block")?.classList.add("is-participate-active");
    setRaffleTurnoverBackToAll(cardIndex, true);

    flip.style.transition = "none";
    flip.style.transform = "rotateY(" + flipStart + "deg)";
    void flip.offsetWidth;
    flip.style.transition = "";

    try {
      await waitRaffleDelay(RAFFLE_PARTICIPATE_SCALE_DELAY_MS);

      wrap.style.transition =
        "transform " +
        RAFFLE_PARTICIPATE_SCALE_MS +
        "ms cubic-bezier(0, 0, 0.4, 0.9), filter " +
        RAFFLE_PARTICIPATE_SCALE_MS +
        "ms ease";
      wrap.style.filter = "none";
      wrap.style.transform =
        "translateY(0px) rotate(0deg) scale(" + RAFFLE_PARTICIPATE_SCALE + ")";
      await waitRaffleTransition(wrap, "transform", RAFFLE_PARTICIPATE_SCALE_MS);

      flip.style.transition =
        "transform " +
        RAFFLE_PARTICIPATE_FLIP_SLOW_MS +
        "ms cubic-bezier(0.4, 0, 1, 1)";
      flip.dataset.flipAnimating = "true";
      armRaffleFlipMid(flip, RAFFLE_PARTICIPATE_FLIP_SLOW_MS, true);
      flip.style.transform = "rotateY(" + (flipStart + 180) + "deg)";
      await waitRaffleTransition(flip, "transform", RAFFLE_PARTICIPATE_FLIP_SLOW_MS);
      clearRaffleFlipMid(flip);
      delete flip.dataset.flipAnimating;

      setSubtitle();
      setBackground("front");

      flip.style.transition =
        "transform " +
        RAFFLE_PARTICIPATE_FLIP_FAST_MS +
        "ms cubic-bezier(0.4, 0.1, 0.2, 1)";
      flip.dataset.flipAnimating = "true";
      armRaffleFlipMid(flip, RAFFLE_PARTICIPATE_FLIP_FAST_MS, false);
      flip.style.transform = "rotateY(" + (flipStart + 360) + "deg)";
      await waitRaffleTransition(flip, "transform", RAFFLE_PARTICIPATE_FLIP_FAST_MS);
      clearRaffleFlipMid(flip);
      delete flip.dataset.flipAnimating;

      flip.dataset.rotation = String(flipStart + 360);
      normalizeRaffleFlipRotation(flip);

      await waitRaffleDelay(RAFFLE_PARTICIPATE_PAUSE_MS);

      wrap.style.transition =
        "transform " +
        RAFFLE_PARTICIPATE_RETURN_MS +
        "ms cubic-bezier(0.45, 1.45, 0.48, 1)";
      wrap.style.transform =
        "translateY(0px) rotate(" + centerRotate + "deg) scale(1)";

      window.setTimeout(() => {
        spawnRaffleImpactSparks(wrap);
      }, RAFFLE_PARTICIPATE_SPARKS_AT_MS);

      await waitRaffleTransition(wrap, "transform", RAFFLE_PARTICIPATE_RETURN_MS);
      setBackground("back");
      setRaffleTurnoverBackToAll(cardIndex, false);
    } finally {
      setRaffleTurnoverBackToAll(cardIndex, false);
      clearRaffleFlipMid(flip);
      delete flip.dataset.flipAnimating;
      wrap.style.transition = "";
      flip.style.transition = "";
      delete wrap.dataset.participating;
      document.querySelector(".raffle-cards-block")?.classList.remove("is-participate-active");
      setRaffleScrollLocked(false);
      raffleCarouselRefs?.updateCardTransforms();
    }
  }

  function playRaffleSharePurchaseFlip() {
    return playRaffleCardPurchaseFlip(
      0,
      () => setRaffleShareCardSubtitle(raffleShareOwned),
      setRaffleShareCardBackground
    );
  }

  function playRaffleGarantPurchaseFlip() {
    return playRaffleCardPurchaseFlip(
      1,
      () => setRaffleGarantCardSubtitle(true),
      setRaffleGarantCardBackground
    );
  }

  function purchaseRaffleDraw() {
    const card = currentRaffleBuyCard();
    const drawIndex = raffleBuyDrawIndex;
    if (raffleBuySpentOut) return;
    if (!card || card.sheetKind !== "draw" || card.buyUnit == null) return;
    if (drawIndex < 0) return;
    const cost = card.buyUnit * raffleBuyCount;
    if (coinBalance < cost || isRaffleBuySheetOpen() === false) return;
    if (document.getElementById("raffle-buy-sheet")?.classList.contains("is-closing")) return;

    const startBalance = coinBalance;
    const endBalance = startBalance - cost;
    coinBalance = endBalance;
    void animateCoinBadgeValue(startBalance, endBalance);
    const boughtCount = raffleBuyCount;
    raffleDrawOwned[drawIndex] = (raffleDrawOwned[drawIndex] || 0) + boughtCount;
    for (let ticketIndex = 0; ticketIndex < boughtCount; ticketIndex += 1) {
      raffleDrawTickets[drawIndex].push(createRaffleTicketRecord());
    }
    if (!raffleDrawActivated[drawIndex]) raffleDrawActivatePending = true;
    updateRaffleDrawCard(drawIndex);
    raffleBuyCount = 1;
    raffleBuySpentOut = coinBalance < card.buyUnit;
    playRaffleBuyEdgeConfetti(
      card.confettiSprite ? { spriteSrc: card.confettiSprite } : undefined
    );
    showRaffleBuyToast(boughtCount, {
      iconSrc: "assets/raffle-draw-toast.webp",
      line1:
        "Купили " +
        boughtCount +
        " " +
        raffleBuyUnitWord(boughtCount, "билет", "билета", "билетов") +
        " на розыгрыш,",
      line2: card.toastDate,
    });
    renderRaffleBuySheet();
  }

  function purchaseRaffleShare() {
    const card = currentRaffleBuyCard();
    if (raffleBuySpentOut) return;
    if (!card || card.sheetKind !== "share" || card.buyUnit == null) return;
    const cost = card.buyUnit * raffleBuyCount;
    if (coinBalance < cost || isRaffleBuySheetOpen() === false) return;
    if (document.getElementById("raffle-buy-sheet")?.classList.contains("is-closing")) return;

    const startBalance = coinBalance;
    const endBalance = startBalance - cost;
    coinBalance = endBalance;
    void animateCoinBadgeValue(startBalance, endBalance);
    raffleShareOwned += raffleBuyCount;
    if (!raffleShareFlipDone) {
      raffleShareFlipPending = true;
    } else {
      setRaffleShareCardSubtitle(raffleShareOwned);
    }
    const boughtCount = raffleBuyCount;
    raffleBuyCount = 1;
    raffleBuySpentOut = coinBalance < card.buyUnit;
    playRaffleBuyEdgeConfetti();
    showRaffleBuyToast(boughtCount);
    renderRaffleBuySheet();
  }

  function purchaseRaffleGarant() {
    const card = currentRaffleBuyCard();
    if (!card || card.sheetKind !== "garant" || card.buyUnit == null) return;
    if (raffleGarantOwned) return;
    if (coinBalance < card.buyUnit || isRaffleBuySheetOpen() === false) return;
    if (document.getElementById("raffle-buy-sheet")?.classList.contains("is-closing")) {
      return;
    }

    const startBalance = coinBalance;
    const endBalance = startBalance - card.buyUnit;
    coinBalance = endBalance;
    void animateCoinBadgeValue(startBalance, endBalance);
    raffleGarantOwned = true;
    if (!raffleGarantFlipDone) raffleGarantFlipPending = true;
    const garantLegalLabel =
      raffleCardsPaginationLabelEl ??
      document.getElementById("raffle-cards-pagination-label");
    if (garantLegalLabel && card.sheetBoughtDate) {
      garantLegalLabel.textContent = card.sheetBoughtDate;
    }
    document.getElementById("raffle-buy-sheet")?.classList.add("is-garant-bought");
    playRaffleBuyEdgeConfetti();
    showRaffleBuyToast(1, {
      iconSrc: "assets/raffle-garant-dolia.webp?v=1",
      line1: "Купили 1 гарантированный приз,",
      line2: "итоги 1 декабря",
    });
    closeRaffleBuySheet({ animateClose: true, keepToasts: true });
  }

  function openRaffleTasksFromBuySheet() {
    activateTab("raffle");
    showAppScreen("raffle");
  }

  function initRaffleBuySheet() {
    const backdrop = document.getElementById("raffle-buy-sheet-backdrop");
    const panel = document.getElementById("raffle-buy-sheet-panel");
    const hero = document.getElementById("raffle-buy-sheet-hero");
    const closeEl = document.getElementById("raffle-buy-sheet-close");
    const minusEl = document.getElementById("raffle-buy-sheet-minus");
    const plusEl = document.getElementById("raffle-buy-sheet-plus");
    if (!panel) return;

    let dragStartY = 0;
    let isDragging = false;
    let pendingSheetDrag = false;
    let activePointerId = null;

    const finishDrag = (clientY) => {
      if (!isDragging) return;
      isDragging = false;
      activePointerId = null;
      panel.classList.remove("is-dragging");
      const delta = Math.max(0, clientY - dragStartY);
      if (delta > panel.offsetHeight * 0.25) {
        panel.style.transform = "";
        closeRaffleBuySheet({ animateClose: true });
        return;
      }
      panel.style.transform = "";
    };

    const raffleStepPressMs = 80;
    const raffleStepHoldGuardMs = 1000;
    const raffleStepRepeatStartMs = raffleStepPressMs * 3;
    const raffleStepRepeatMinMs = 50;
    let raffleStepPressLock = false;
    let raffleStepHoldTimer = null;
    let raffleStepHoldDelay = raffleStepRepeatStartMs;
    let raffleStepHolding = false;
    let raffleStepFromPointer = false;

    const raffleStepCanChange = (direction) => {
      if (raffleBuySpentOut || raffleStepPressLock) return false;
      if (direction === "minus") return raffleBuyCount > 1;
      const card = currentRaffleBuyCard();
      if (
        (card?.sheetKind === "share" || card?.sheetKind === "draw") &&
        card.buyUnit != null
      ) {
        return coinBalance >= card.buyUnit * (raffleBuyCount + 1);
      }
      return raffleBuyCount < 99;
    };

    const raffleStepPressDisables = (direction) => {
      if (!raffleStepCanChange(direction)) return false;
      if (direction === "minus") return raffleBuyCount === 2;
      const card = currentRaffleBuyCard();
      const nextCount = raffleBuyCount + 1;
      if (
        (card?.sheetKind === "share" || card?.sheetKind === "draw") &&
        card.buyUnit != null
      ) {
        return coinBalance < card.buyUnit * (nextCount + 1);
      }
      return nextCount >= 99;
    };

    const applyRaffleStep = (direction) => {
      if (direction === "minus") raffleBuyCount -= 1;
      else raffleBuyCount += 1;
      renderRaffleBuySheet();
    };

    const releaseRaffleStepPress = (button) => {
      if (!button) return;
      button.style.transition = "";
      button.style.transform = "";
      button.style.backgroundColor = "";
    };

    const stopRaffleStepHold = () => {
      raffleStepHolding = false;
      if (raffleStepHoldTimer != null) {
        window.clearTimeout(raffleStepHoldTimer);
        raffleStepHoldTimer = null;
      }
    };

    const playRaffleDisablingStepPress = (button, applyChange) => {
      if (!button || raffleStepPressLock) return;
      stopRaffleStepHold();
      raffleStepPressLock = true;
      button.style.transition = "none";
      button.style.transform = "scale(1)";
      button.style.backgroundColor = "";
      void button.offsetWidth;
      button.style.transition =
        "transform " + raffleStepPressMs + "ms, background-color " + raffleStepPressMs + "ms";
      button.style.transform = "scale(0.9)";
      button.style.backgroundColor = "rgba(255, 255, 255, 0.15)";
      window.setTimeout(() => {
        applyChange();
        renderRaffleBuySheet();
        button.style.backgroundColor = "";
        button.style.transform = "scale(1)";
        window.setTimeout(() => {
          releaseRaffleStepPress(button);
          raffleStepPressLock = false;
        }, raffleStepPressMs);
      }, raffleStepPressMs);
    };

    const finishRaffleStepHoldAtLimit = (button, direction) => {
      stopRaffleStepHold();
      applyRaffleStep(direction);
      releaseRaffleStepPress(button);
    };

    const scheduleRaffleStepHold = (button, direction) => {
      raffleStepHoldTimer = window.setTimeout(() => {
        raffleStepHoldTimer = null;
        if (!raffleStepHolding || button.disabled || raffleStepPressLock) return;
        if (!raffleStepCanChange(direction)) {
          stopRaffleStepHold();
          return;
        }
        if (raffleStepPressDisables(direction)) {
          finishRaffleStepHoldAtLimit(button, direction);
          return;
        }
        applyRaffleStep(direction);
        raffleStepHoldDelay = Math.max(
          raffleStepRepeatMinMs,
          Math.round(raffleStepHoldDelay * 0.94)
        );
        scheduleRaffleStepHold(button, direction);
      }, raffleStepHoldDelay);
    };

    const handleRaffleStepClick = (button, direction) => {
      if (raffleStepFromPointer) {
        raffleStepFromPointer = false;
        return;
      }
      if (!raffleStepCanChange(direction)) return;
      if (raffleStepPressDisables(direction)) {
        playRaffleDisablingStepPress(button, () => applyRaffleStep(direction));
        return;
      }
      applyRaffleStep(direction);
    };

    const armRaffleStepHold = (button, direction) => {
      if (!button) return;

      button.addEventListener("pointerdown", (event) => {
        if (event.button !== 0 || button.disabled || raffleStepPressLock) return;
        if (!raffleStepCanChange(direction)) return;
        raffleStepFromPointer = true;
        try {
          button.setPointerCapture(event.pointerId);
        } catch {
          /* ignore */
        }
        if (raffleStepPressDisables(direction)) {
          playRaffleDisablingStepPress(button, () => applyRaffleStep(direction));
          return;
        }
        applyRaffleStep(direction);
        raffleStepHolding = true;
        raffleStepHoldDelay = raffleStepRepeatStartMs;
        raffleStepHoldTimer = window.setTimeout(() => {
          raffleStepHoldTimer = null;
          if (!raffleStepHolding || button.disabled || raffleStepPressLock) return;
          if (!raffleStepCanChange(direction)) {
            stopRaffleStepHold();
            return;
          }
          if (raffleStepPressDisables(direction)) {
            finishRaffleStepHoldAtLimit(button, direction);
            return;
          }
          applyRaffleStep(direction);
          scheduleRaffleStepHold(button, direction);
        }, raffleStepHoldGuardMs);
      });

      const endHold = () => {
        stopRaffleStepHold();
      };
      button.addEventListener("pointerup", endHold);
      button.addEventListener("pointercancel", endHold);
      button.addEventListener("selectstart", (event) => {
        event.preventDefault();
      });
    };

    closeEl?.addEventListener("click", () => {
      closeRaffleBuySheet({ animateClose: true });
    });

    backdrop?.addEventListener("click", () => {
      closeRaffleBuySheet({ animateClose: true });
    });

    document.getElementById("raffle-buy-sheet-count")?.addEventListener("selectstart", (event) => {
      event.preventDefault();
    });

    minusEl?.addEventListener("click", () => {
      handleRaffleStepClick(minusEl, "minus");
    });

    plusEl?.addEventListener("click", () => {
      handleRaffleStepClick(plusEl, "plus");
    });

    armRaffleStepHold(minusEl, "minus");
    armRaffleStepHold(plusEl, "plus");

    document.getElementById("raffle-buy-sheet-buy")?.addEventListener("click", () => {
      const card = currentRaffleBuyCard();
      if (card?.sheetKind === "partner") openRaffleTasksFromBuySheet();
      else if (card?.sheetKind === "garant") purchaseRaffleGarant();
      else if (card?.sheetKind === "draw") purchaseRaffleDraw();
      else purchaseRaffleShare();
    });

    document.getElementById("raffle-buy-sheet-earn")?.addEventListener("click", () => {
      openRaffleTasksFromBuySheet();
    });

    const raffleSheetScroll = () => panel.querySelector(".raffle-buy-sheet__scroll");

    hero?.addEventListener("pointerdown", (event) => {
      if (!isRaffleBuySheetOpen() || event.target.closest(".raffle-buy-sheet__close")) return;
      dragStartY = event.clientY;
      activePointerId = event.pointerId;
      const scroll = raffleSheetScroll();
      const overflows = Boolean(scroll && scroll.scrollHeight > scroll.clientHeight + 1);
      if (overflows) {
        isDragging = false;
        pendingSheetDrag = true;
        return;
      }
      pendingSheetDrag = false;
      isDragging = true;
      panel.classList.add("is-dragging");
      hero.setPointerCapture(event.pointerId);
      event.preventDefault();
    });

    hero?.addEventListener("pointermove", (event) => {
      if (event.pointerId !== activePointerId) return;
      if (pendingSheetDrag && !isDragging) {
        const delta = event.clientY - dragStartY;
        if (Math.abs(delta) < 6) return;
        const scroll = raffleSheetScroll();
        const atTop = !scroll || scroll.scrollTop <= 0;
        if (delta > 0 && atTop) {
          pendingSheetDrag = false;
          isDragging = true;
          panel.classList.add("is-dragging");
          if (scroll) scroll.scrollTop = 0;
          hero.setPointerCapture(event.pointerId);
        } else {
          pendingSheetDrag = false;
          activePointerId = null;
          return;
        }
      }
      if (!isDragging) return;
      const offset = Math.max(0, event.clientY - dragStartY);
      panel.style.transform = "translateY(" + offset + "px)";
    });

    hero?.addEventListener("pointerup", (event) => {
      if (event.pointerId !== activePointerId) {
        pendingSheetDrag = false;
        return;
      }
      pendingSheetDrag = false;
      finishDrag(event.clientY);
    });

    hero?.addEventListener("pointercancel", (event) => {
      if (event.pointerId !== activePointerId) {
        pendingSheetDrag = false;
        return;
      }
      pendingSheetDrag = false;
      finishDrag(event.clientY);
    });

    window.addEventListener("resize", () => {
      if (!document.getElementById("raffle-buy-sheet")?.hidden) {
        syncRaffleBuySheetScrollFade();
      }
    });

    document.querySelector(".raffle-buy-sheet__hint")?.addEventListener("click", () => {
      openRaffleTicketsFromHint();
    });

    document.getElementById("raffle-tickets-sheet-close")?.addEventListener("click", () => {
      closeRaffleTicketsSheet({ animateClose: true });
    });

    document.querySelectorAll(".raffle-draw-card").forEach((card) => {
      card.addEventListener("click", () => {
        openRaffleDrawSheet(Number(card.dataset.draw));
      });
    });
  }

  function getTabBarTop() {
    const tabBar = document.querySelector(".tab-bar");
    return tabBar?.getBoundingClientRect().top ?? window.innerHeight - 84;
  }

  function hasSeenRaffleIntro() {
    try {
      return localStorage.getItem(RAFFLE_INTRO_SEEN_KEY) === "1";
    } catch {
      return true;
    }
  }

  function markRaffleIntroSeen() {
    try {
      localStorage.setItem(RAFFLE_INTRO_SEEN_KEY, "1");
    } catch {
      /* ignore */
    }
  }

  function clearRaffleIntroPaginationStyles() {
    const pagination = document.getElementById("raffle-cards-pagination");
    const label = raffleCardsPaginationLabelEl ?? document.getElementById("raffle-cards-pagination-label");

    [pagination, label].forEach((el) => {
      if (!el) return;
      el.style.transition = "";
      el.style.opacity = "";
      el.style.pointerEvents = "";
    });
  }

  function setRaffleIntroPaginationHidden(hidden) {
    const pagination = document.getElementById("raffle-cards-pagination");
    const label = raffleCardsPaginationLabelEl ?? document.getElementById("raffle-cards-pagination-label");

    [pagination, label].forEach((el) => {
      if (!el) return;
      el.style.transition = "none";
      el.style.opacity = hidden ? "0" : "1";
      el.style.pointerEvents = hidden ? "none" : "";
    });
  }

  function revealRaffleIntroPagination(stage2Ease) {
    const pagination = document.getElementById("raffle-cards-pagination");
    const label = raffleCardsPaginationLabelEl ?? document.getElementById("raffle-cards-pagination-label");
    const transition = "opacity " + RAFFLE_INTRO_STAGE2_MS + "ms " + stage2Ease;

    [pagination, label].forEach((el) => {
      if (!el) return;
      el.style.transition = "none";
      el.style.opacity = "0";
      el.style.pointerEvents = "none";
      void el.offsetWidth;
      el.style.transition = transition;
      el.style.opacity = "1";
    });
  }

  function setRaffleIntroVisualScale(slot, scale, transition) {
    const visual = slot.querySelector(".raffle-event-card__visual");
    if (!visual) return;
    visual.style.transition = transition || "none";
    visual.style.transform = "scale(" + scale + ")";
    if (!transition) {
      void visual.offsetWidth;
    }
  }

  function prepareRaffleIntroPresentation() {
    if (hasSeenRaffleIntro() || raffleIntroRunning) return;

    const block = document.querySelector(".raffle-cards-block");
    const carouselEl = document.getElementById("raffle-cards-carousel");
    const layer = ensureRaffleIntroLayer();
    if (!block || !carouselEl || !layer) return;

    block.classList.add("is-intro-active");
    carouselEl.classList.add("is-intro-hidden");
    setRaffleScrollLocked(true);
    setRafflePageScrollLocked(true);
    layer.hidden = false;

    setRaffleIntroPaginationHidden(true);

    const initial = getRaffleIntroInitialState();
    getRaffleIntroSlots(layer).forEach((slot, index) => {
      const card = slot.querySelector(".raffle-event-card");
      const flip = slot.querySelector(".raffle-event-card__flip");

      slot.style.transition = "none";
      slot.style.zIndex = String(RAFFLE_CARD_COUNT - index);
      setRaffleEntryTurnoverBack(card, index === 0);

      if (flip) {
        applyRaffleIntroFlip(flip, index === 0 ? 180 : 0, false);
      }

      applyRaffleIntroSlotStyle(slot, initial);
      setRaffleIntroVisualScale(slot, initial.visualScale, "");
    });

    updateRaffleParticipateButtonsState();
  }

  function cancelRaffleIntroPresentation() {
    if (raffleIntroRunning || hasSeenRaffleIntro()) return;

    const block = document.querySelector(".raffle-cards-block");
    const carouselEl = document.getElementById("raffle-cards-carousel");

    block?.classList.remove("is-intro-active");
    carouselEl?.classList.remove("is-intro-hidden");
    if (raffleIntroLayerEl) {
      raffleIntroLayerEl.hidden = true;
    }
    clearRaffleIntroPaginationStyles();
    setRaffleScrollLocked(false);
    setRafflePageScrollLocked(false);
  }

  function ensureRaffleIntroLayer() {
    if (raffleIntroLayerEl) return raffleIntroLayerEl;

    const block = document.querySelector(".raffle-cards-block");
    if (!block) return null;

    const layer = document.createElement("div");
    layer.id = "raffle-intro";
    layer.className = "raffle-intro";
    layer.hidden = true;
    layer.setAttribute("aria-hidden", "true");
    layer.innerHTML = Array.from({ length: RAFFLE_CARD_COUNT }, (_, cardIndex) => {
      return (
        '<div class="raffle-intro__slot" data-intro-card="' +
        cardIndex +
        '">' +
        '<div class="raffle-event-card-wrap raffle-intro__wrap">' +
        raffleCardMarkup(cardIndex) +
        "</div></div>"
      );
    }).join("");
    block.appendChild(layer);
    raffleIntroLayerEl = layer;
    updateRaffleParticipateButtonsState();
    return layer;
  }

  function getRaffleIntroSlots(layer) {
    return [...layer.querySelectorAll(".raffle-intro__slot")].sort(
      (a, b) => Number(a.dataset.introCard) - Number(b.dataset.introCard)
    );
  }

  function buildIntroSlotState(anchor, transform, opacity) {
    const scale = transform.scale ?? 1;
    return {
      centerX: anchor.centerX,
      centerY: anchor.centerY,
      translateY: transform.translateY ?? 0,
      rotate: transform.rotate ?? 0,
      scale,
      visualScale: scale,
      wrapOpacity: transform.opacity ?? 1,
      opacity: opacity ?? 1,
    };
  }

  function getSlideWrapAnchor(slide) {
    if (!slide) return null;
    const slideRect = slide.getBoundingClientRect();
    return {
      centerX: slideRect.left + slideRect.width / 2,
      centerY: slideRect.top + RAFFLE_CARD_HEIGHT / 2,
    };
  }

  function applyRaffleIntroSlotStyle(slot, state) {
    slot.style.left = state.centerX + "px";
    slot.style.top = state.centerY + "px";
    slot.style.transform = "translate(-50%, -50%)";
    slot.style.opacity = String(state.opacity);
    slot.style.filter = "none";

    const wrap = slot.querySelector(".raffle-intro__wrap");
    if (!wrap) return;

    wrap.style.transform =
      "translateY(" +
      (state.translateY || 0) +
      "px) rotate(" +
      state.rotate +
      "deg) scale(" +
      state.scale +
      ")";
    wrap.style.opacity = String(state.wrapOpacity ?? 1);
    wrap.style.filter = "none";
  }

  function setRaffleIntroSlotTransitions(slot, durationMs, easing, includePosition) {
    const wrap = slot.querySelector(".raffle-intro__wrap");
    const positionPart = includePosition ? "left " + durationMs + "ms " + easing + ", top " + durationMs + "ms " + easing + ", " : "";
    slot.style.transition =
      positionPart +
      "opacity " +
      durationMs +
      "ms " +
      easing;

    if (wrap) {
      wrap.style.transition =
        "transform " + durationMs + "ms " + easing + ", filter " + durationMs + "ms ease";
    }
  }

  function applyRaffleIntroFlip(flip, degrees, withTransition) {
    if (!withTransition) {
      flip.style.transition = "none";
    }
    flip.style.transform = "rotateY(" + degrees + "deg)";
    flip.classList.toggle("is-flipped", (degrees / 180) % 2 === 1);
    if (!withTransition) {
      void flip.offsetWidth;
    }
  }

  function getRaffleCarouselWrapTransform(cardIndex, offsetFromCenter) {
    const progress = Math.min(1, Math.abs(offsetFromCenter) / RAFFLE_SLIDE_STEP);
    const centerRotate = RAFFLE_CENTER_ROTATIONS[cardIndex] ?? 0;
    return {
      scale: 1 - progress * 0.1,
      rotate: centerRotate * (1 - progress) + (offsetFromCenter / RAFFLE_SLIDE_STEP) * 4,
      translateY: progress * 48,
      opacity: 1 - progress * 0.25,
    };
  }

  function measureRaffleIntroTargets() {
    const { carousel, slides, scrollToSlide, updateCardTransforms } =
      raffleCarouselRefs ?? {};
    if (!carousel || !slides?.length) return null;

    scrollToSlide(0);
    updateCardTransforms();

    const carouselRect = carousel.getBoundingClientRect();
    const carouselCenterX = carouselRect.left + carouselRect.width / 2;
    const centerAnchor = getSlideWrapAnchor(slides[0]);
    if (!centerAnchor) return null;

    const stage1Center = buildIntroSlotState(
      centerAnchor,
      { translateY: 0, rotate: 0, scale: 1, opacity: 1 },
      1
    );

    const stage2 = {};
    slides.forEach((slide, slideIndex) => {
      const anchor = getSlideWrapAnchor(slide);
      if (!anchor) return;

      const offset = anchor.centerX - carouselCenterX;
      const transform = getRaffleCarouselWrapTransform(slideIndex, offset);
      stage2[slideIndex] = buildIntroSlotState(anchor, transform);
    });

    return { stage1Center, stage2 };
  }

  function getRaffleIntroInitialState() {
    return {
      centerX: window.innerWidth / 2,
      centerY: getTabBarTop() + RAFFLE_CARD_HEIGHT / 2,
      translateY: 0,
      rotate: 0,
      scale: 0.8,
      visualScale: 0.8,
      blur: 0,
      opacity: 0,
    };
  }

  function getRaffleIntroStage2Start(cardIndex, stage1Center) {
    const base = {
      centerX: stage1Center.centerX,
      centerY: stage1Center.centerY,
      translateY: 0,
      rotate: 0,
      scale: 1,
      visualScale: 1,
      blur: 0,
    };

    if (cardIndex === 0) {
      return { ...base, opacity: 1 };
    }

    return { ...base, opacity: 0 };
  }

  function finishRaffleIntro(layer, block, carouselEl) {
    raffleCarouselRefs?.updateCardTransforms();
    layer.hidden = true;
    block?.classList.remove("is-intro-active");
    carouselEl?.classList.remove("is-intro-hidden");
    clearRaffleIntroPaginationStyles();
    setRaffleScrollLocked(false);
    setRafflePageScrollLocked(false);
    raffleIntroRunning = false;
  }

  function cancelRaffleIntro(markSeen = true) {
    if (!raffleIntroRunning) return;

    const layer = raffleIntroLayerEl;
    const block = document.querySelector(".raffle-cards-block");
    const carouselEl = document.getElementById("raffle-cards-carousel");

    if (layer) {
      getRaffleIntroSlots(layer).forEach((slot) => {
        const card = slot.querySelector(".raffle-event-card");
        const flip = slot.querySelector(".raffle-event-card__flip");
        setRaffleEntryTurnoverBack(card, false);
        if (flip) {
          applyRaffleIntroFlip(flip, 0, false);
        }
      });
    }

    if (markSeen) {
      markRaffleIntroSeen();
    }
    if (layer) {
      finishRaffleIntro(layer, block, carouselEl);
    } else {
      block?.classList.remove("is-intro-active");
      carouselEl?.classList.remove("is-intro-hidden");
      clearRaffleIntroPaginationStyles();
      setRaffleScrollLocked(false);
      setRafflePageScrollLocked(false);
      raffleIntroRunning = false;
    }
  }

  async function runRaffleIntroAnimation() {
    const layer = raffleIntroLayerEl ?? ensureRaffleIntroLayer();
    const block = document.querySelector(".raffle-cards-block");
    const carouselEl = document.getElementById("raffle-cards-carousel");
    const pagination = document.getElementById("raffle-cards-pagination");
    if (!layer || !block || !carouselEl || !raffleCarouselRefs) return;

    prepareRaffleIntroPresentation();
    raffleIntroRunning = true;

    await new Promise((resolve) => {
      requestAnimationFrame(() => requestAnimationFrame(resolve));
    });

    const targets = measureRaffleIntroTargets();
    if (!targets?.stage1Center || !targets.stage2) {
      finishRaffleIntro(layer, block, carouselEl);
      markRaffleIntroSeen();
      return;
    }

    const slots = getRaffleIntroSlots(layer);
    const stage1Ease = "cubic-bezier(0, 0, 0.4, 0.9)";
    const stage2Ease = "cubic-bezier(0.35, 1.3, 0.25, 1)";

    const stage1Promises = slots.map((slot, index) => {
      const endState =
        index === 0
          ? { ...targets.stage1Center, opacity: 1 }
          : { ...targets.stage1Center, opacity: 0 };

      setRaffleIntroSlotTransitions(slot, RAFFLE_INTRO_STAGE1_MS, stage1Ease, true);
      applyRaffleIntroSlotStyle(slot, endState);
      setRaffleIntroVisualScale(
        slot,
        1,
        "transform " + RAFFLE_INTRO_STAGE1_MS + "ms " + stage1Ease
      );

      if (index === 0) {
        const flip = slot.querySelector(".raffle-event-card__flip");
        if (flip) {
          flip.style.transition =
            "transform " + RAFFLE_INTRO_STAGE1_MS + "ms " + stage1Ease;
          applyRaffleIntroFlip(flip, 0, true);
        }
      }

      const wrap = slot.querySelector(".raffle-intro__wrap");
      return waitRaffleTransition(wrap, "transform", RAFFLE_INTRO_STAGE1_MS);
    });

    await Promise.all(stage1Promises);

    await waitRaffleDelay(RAFFLE_INTRO_PAUSE_MS);

    slots.forEach((slot) => {
      const card = slot.querySelector(".raffle-event-card");
      setRaffleEntryTurnoverBack(card, false);
    });

    slots.forEach((slot, index) => {
      const startState = getRaffleIntroStage2Start(index, targets.stage1Center);
      slot.style.transition = "none";
      applyRaffleIntroSlotStyle(slot, startState);
      setRaffleIntroVisualScale(slot, 1, "");
      void slot.offsetWidth;
    });

    revealRaffleIntroPagination(stage2Ease);

    const stage2Promises = slots.map((slot, index) => {
      const endState = targets.stage2[index];
      if (!endState) return Promise.resolve();

      setRaffleIntroSlotTransitions(slot, RAFFLE_INTRO_STAGE2_MS, stage2Ease, true);
      applyRaffleIntroSlotStyle(slot, endState);
      setRaffleIntroVisualScale(
        slot,
        endState.visualScale,
        "transform " + RAFFLE_INTRO_STAGE2_MS + "ms " + stage2Ease
      );

      const wrap = slot.querySelector(".raffle-intro__wrap");
      return waitRaffleTransition(wrap, "transform", RAFFLE_INTRO_STAGE2_MS);
    });

    await Promise.all(stage2Promises);

    if (pagination) {
      pagination.style.pointerEvents = "";
    }
    const label = raffleCardsPaginationLabelEl ?? document.getElementById("raffle-cards-pagination-label");
    if (label) {
      label.style.pointerEvents = "";
    }

    markRaffleIntroSeen();
    finishRaffleIntro(layer, block, carouselEl);
  }

  async function maybePlayRaffleIntro() {
    if (hasSeenRaffleIntro() || raffleIntroRunning || !raffleCarouselRefs) return;

    await new Promise((resolve) => {
      requestAnimationFrame(() => requestAnimationFrame(resolve));
    });

    if (hasSeenRaffleIntro() || raffleIntroRunning) return;

    await waitRaffleDelay(RAFFLE_INTRO_ENTRY_DELAY_MS);

    if (hasSeenRaffleIntro() || raffleIntroRunning) return;

    try {
      await runRaffleIntroAnimation();
    } catch {
      cancelRaffleIntro();
    }
  }

  function raffleSlideMarkup(slideIndex, cardIndex) {
    return (
      '<div class="raffle-cards-slide" data-slide-index="' +
      slideIndex +
      '">' +
      '<div class="raffle-event-card-wrap">' +
      raffleCardMarkup(cardIndex) +
      "</div></div>"
    );
  }

  const RAFFLE_CARD_PRESS_MS = 80;

  function releaseRaffleCardPress(card, token, startedAt) {
    const wait = Math.max(0, RAFFLE_CARD_PRESS_MS - (performance.now() - startedAt));
    window.setTimeout(() => {
      if (card._pressToken !== token) return;
      card.classList.remove("is-pressed");
    }, wait);
  }

  function armRaffleCardPress(card, pointerId) {
    const token = (card._pressToken || 0) + 1;
    card._pressToken = token;
    card.classList.add("is-pressed");
    const startedAt = performance.now();
    const finish = (event) => {
      if (event.pointerId !== pointerId) return;
      document.removeEventListener("pointerup", finish);
      document.removeEventListener("pointercancel", finish);
      releaseRaffleCardPress(card, token, startedAt);
    };
    document.addEventListener("pointerup", finish);
    document.addEventListener("pointercancel", finish);
  }

  let startWinSplashPatternFlip = null;
  let resetWinSplashPatternFlip = null;
  let winSplashPatternFadeTimer = 0;
  let winSplashPatternFadeToken = 0;

  function startWinSplashPatternAnimation() {
    resetWinSplashPatternFlip?.();
    startWinSplashPatternFlip?.();
  }

  function stopWinSplashPatternAnimation() {
    resetWinSplashPatternFlip?.();
  }

  function initGameHomePatternFlip() {
    document.querySelectorAll(".game-home__pattern").forEach((pattern) => {
      const cols = 5;
      const rows = 11;
      const origin = 12;
      const step = 72.6;
      const viewW = 375;
      const viewH = 811;
      const intervalMs = 4000;
      const inners = [];

      for (let row = 0; row < rows; row += 1) {
        for (let col = 0; col < cols; col += 1) {
          const cell = document.createElement("div");
          cell.className = "game-home__pattern-cell";
          cell.style.left = `${((origin + col * step) / viewW) * 100}%`;
          cell.style.top = `${((origin + row * step) / viewH) * 100}%`;

          const inner = document.createElement("div");
          inner.className = "game-home__pattern-inner";

          const front = document.createElement("div");
          front.className = "game-home__pattern-face game-home__pattern-face--front";
          const back = document.createElement("div");
          back.className = "game-home__pattern-face game-home__pattern-face--back";

          inner.append(front, back);
          cell.append(inner);
          pattern.append(cell);
          inners.push(inner);
        }
      }

      const fade = document.createElement("div");
      fade.className = "game-home__pattern-fade";
      pattern.append(fade);

      const isSplashPattern = pattern.classList.contains("win-splash__pattern");
      if (isSplashPattern) {
        inners.forEach((inner) => {
          inner.style.transition = "none";
          inner.classList.add("is-flipped");
        });
        void pattern.offsetWidth;
        inners.forEach((inner) => {
          inner.style.transition = "";
        });
      }

      const diagonalCount = rows + cols - 1;
      const staggerMs =
        diagonalCount > 1 ? (intervalMs - FLIP_DURATION_MS) / (diagonalCount - 1) : 0;
      let flipped = isSplashPattern;
      let flipTimeout = 0;
      let flipInterval = 0;
      let waveToken = 0;

      const runWave = () => {
        flipped = !flipped;
        const token = waveToken;
        inners.forEach((inner, index) => {
          const row = Math.floor(index / cols);
          const col = index % cols;
          window.setTimeout(() => {
            if (token !== waveToken) return;
            inner.classList.toggle("is-flipped", flipped);
          }, (row + col) * staggerMs);
        });
      };

      const stopFlip = () => {
        waveToken += 1;
        if (flipTimeout) {
          window.clearTimeout(flipTimeout);
          flipTimeout = 0;
        }
        if (flipInterval) {
          window.clearInterval(flipInterval);
          flipInterval = 0;
        }
      };

      const startFlip = () => {
        stopFlip();
        flipTimeout = window.setTimeout(() => {
          flipTimeout = 0;
          runWave();
          flipInterval = window.setInterval(runWave, intervalMs);
        }, isSplashPattern ? WIN_SPLASH_PATTERN_DELAY_MS : intervalMs);
      };

      if (isSplashPattern) {
        resetWinSplashPatternFlip = () => {
          stopFlip();
          flipped = true;
          inners.forEach((inner) => {
            inner.style.transition = "none";
            inner.classList.add("is-flipped");
          });
          void pattern.offsetWidth;
          inners.forEach((inner) => {
            inner.style.transition = "";
          });
        };
        startWinSplashPatternFlip = startFlip;
        return;
      }

      startFlip();
    });
  }

  function initGameHomeCardPress() {
    document.addEventListener("pointerdown", (event) => {
      if (event.button != null && event.button !== 0) return;
      const card = event.target.closest(".game-home-card");
      if (!card) return;
      triggerHaptic(HAPTIC_SELECTION_MS);
      armRaffleCardPress(card, event.pointerId);
    });
  }

  const DAY_PAGE_CLOSE_MS = RESULT_SHEET_CLOSE_MS;
  const DAY_PAGE_TODAY = 17;
  const DAY_PAGE_CALENDAR_MIN_HEIGHT = 274;
  const DAY_PAGE_CURRENT_MONTH = "november";
  const DAY_PAGE_PREV_MONTH = "october";
  const DAY_PAGE_MONTHS = {
    november: {
      title: "Ноябрь",
      genitive: "ноября",
      rewardsTitle: "Награды ноября",
      guessedWord: "слов",
      days: 30,
      today: 17,
      missed: [1, 2, 7, 10, 11, 12, 15],
      thematic: [3, 9],
      leadingOutside: [30, 31],
      trailingOutside: [1, 2, 3],
    },
    october: {
      title: "Октябрь",
      genitive: "октября",
      rewardsTitle: "Награды октября",
      guessedWord: "слова",
      days: 31,
      today: null,
      missed: [1, 2, 16, 17, 19, 29, 30, 31],
      thematic: [21],
      leadingOutside: [29, 30],
      trailingOutside: [1, 2],
    },
  };
  const dayPageEl = document.getElementById("day-page");
  const dayPageGridEl = document.getElementById("day-page-grid");
  const dayPageCalendarEl = document.getElementById("day-page-calendar");
  const dayPageStageEl = document.getElementById("day-page-stage");
  const dayPageFooterEl = document.getElementById("day-page-footer");
  const dayPageCtaEl = document.getElementById("day-page-cta");
  const dayPageCtaInnerEl = document.getElementById("day-page-cta-inner");
  const dayPageSubtitleEl = document.getElementById("day-page-subtitle");
  const dayPageSubtitleDateEl = document.getElementById("day-page-subtitle-date");
  const dayPageSubtitleStatusEl = document.getElementById("day-page-subtitle-status");
  const dayBackBtnEl = document.getElementById("day-back-btn");
  const dayPageMonthPrevEl = document.getElementById("day-page-month-prev");
  const dayPageMonthNextEl = document.getElementById("day-page-month-next");
  const dayPageTitleEl = document.getElementById("day-page-title");
  const dayPageRewardsTitleEl = document.querySelector(".day-page__rewards-title");
  const gameHomeDayEl = document.getElementById("game-home-day");
  let dayPageCloseTimer = 0;
  let dayPageSelectedCell = null;
  let dayPageCtaState = "today";
  let dayPageCtaFlipped = false;
  let dayPageCtaFlipTimer = 0;
  let dayPageCtaPendingState = null;
  let dayPageSubtitleTimer = 0;
  let dayPageTitleTimer = 0;
  let dayPageMonthId = DAY_PAGE_CURRENT_MONTH;
  const DAY_WORD_RETRY_COST = 200;
  const gameHomeEl = document.getElementById("game-home");
  let todayWordResult = "open";
  let todayWordRetry = false;
  let todayWordDateKey = "";
  let todayWordHistory = null;
  let dayWordSessionActive = false;
  let dayWordInProgress = false;
  let homeDaySubtitleTimer = 0;
  const dayHistorySheetEl = document.getElementById("day-history-sheet");
  const dayHistorySheetBackdropEl = document.getElementById("day-history-sheet-backdrop");
  const dayHistorySheetPanelEl = document.getElementById("day-history-sheet-panel");
  const dayHistorySheetBarEl = document.getElementById("day-history-sheet-bar");
  const dayHistorySheetTitleEl = document.getElementById("day-history-sheet-title");
  const dayHistorySheetSubtitleEl = document.getElementById("day-history-sheet-subtitle");
  const dayHistorySheetGridEl = document.getElementById("day-history-sheet-grid");
  const dayHistorySheetGridAreaEl = document.getElementById(
    "day-history-sheet-grid-area"
  );
  const dayHistorySheetLearnEl = document.getElementById("day-history-sheet-learn");
  const dayHistorySheetShareEl = document.getElementById("day-history-sheet-share");
  let dayHistorySheetMonthId = DAY_PAGE_CURRENT_MONTH;
  let dayHistorySheetDay = DAY_PAGE_TODAY;
  let historySheetKind = "day";
  const DAY_HISTORY_DEMO_GUESSES = ["СЛОВО", "ПАЛКА", "ВЕТЕР", "ВКЛАД"];
  const dayGameEl = document.getElementById("day-game");
  const dayGameGridEl = document.getElementById("day-game-grid");
  const dayGameGridAreaEl = document.getElementById("day-game-grid-area");
  const dayGameKbEl = document.getElementById("day-game-keyboard");
  const dayGameCheckEl = document.getElementById("day-game-check");
  const dayGameBackEl = document.getElementById("day-game-back");
  const dayGameDateEl = document.getElementById("day-game-date");
  let dayGameCloseTimer = 0;
  let dayGameBoardFlipTimers = [];
  let dayGameBoardFlipWaitTimer = 0;
  let dayGameBoardFlipping = false;
  let dayGameClosePending = false;
  let dayGameCurRow = 0;
  let dayGameCurCol = 0;
  let dayGameOver = false;
  let dayGameAnimating = false;
  let dayGameBoard = Array.from({ length: ROWS }, () => Array(COLS).fill(""));
  const dayGameSubmitted = [];
  const dayGameKeyStates = {};
  let dayGameSnapshot = null;
  let dayGamePlayMonthId = DAY_PAGE_CURRENT_MONTH;
  let dayGamePlayDay = DAY_PAGE_TODAY;
  const pastDayWordStates = {};
  let dayWordResultSplashActive = false;
  let dayProgressHeldCount = null;
  let dayProgressHeldMonth = DAY_PAGE_CURRENT_MONTH;
  let dayCellFlipHold = null;
  let dayChestRewardFlyFrom = null;
  let dayChestRewardFlyPromise = null;
  let dayChestKeepClosedMark = null;

  function getDayPageMonth(monthId) {
    return DAY_PAGE_MONTHS[monthId] || DAY_PAGE_MONTHS[DAY_PAGE_CURRENT_MONTH];
  }

  function getTodayWordDateKey() {
    return new Date().toDateString();
  }

  function syncTodayWordDay() {
    const key = getTodayWordDateKey();
    if (!todayWordDateKey) {
      todayWordDateKey = key;
      return;
    }
    if (key === todayWordDateKey) return;
    todayWordDateKey = key;
    todayWordResult = "open";
    todayWordRetry = false;
    dayWordInProgress = false;
    dayGameSnapshot = null;
    todayWordHistory = null;
  }

  function isTodayWordPlayable() {
    syncTodayWordDay();
    return todayWordResult === "open" || (todayWordResult === "lost" && todayWordRetry);
  }

  function formatHomeDayCountdown() {
    const now = new Date();
    const nextDay = new Date(now);
    nextDay.setHours(24, 0, 0, 0);
    let totalSeconds = Math.max(0, Math.floor((nextDay.getTime() - now.getTime()) / 1000));
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const pad = (value) => String(value).padStart(2, "0");
    return pad(hours) + ":" + pad(minutes) + ":" + pad(seconds);
  }

  function updateHomeDaySubtitle() {
    const subtitleEl = document.querySelector("#game-home-day .game-home-day__subtitle");
    if (!subtitleEl) return;
    syncTodayWordDay();
    subtitleEl.textContent = isTodayWordPlayable()
      ? "Можно отгадывать"
      : "Новое слово через: " + formatHomeDayCountdown();
  }

  function setTodayWordResult(result) {
    syncTodayWordDay();
    todayWordResult = result;
    todayWordRetry = false;
    dayWordInProgress = false;
    dayGameSnapshot = null;
    updateHomeDaySubtitle();
    updateDayProgressBars();
  }

  function isTodayDayWord(monthId, day) {
    return monthId === DAY_PAGE_CURRENT_MONTH && day === DAY_PAGE_TODAY;
  }

  function getPastDayWordState(monthId, day) {
    const key = monthId + "-" + day;
    if (!pastDayWordStates[key]) {
      pastDayWordStates[key] = {
        result: "lost",
        retry: false,
        inProgress: false,
        snapshot: null,
        history: null,
      };
    }
    return pastDayWordStates[key];
  }

  function isDayWordPlayable(monthId, day) {
    if (isTodayDayWord(monthId, day)) return isTodayWordPlayable();
    const month = getDayPageMonth(monthId);
    if (month.missed.indexOf(day) === -1) return false;
    const state = getPastDayWordState(monthId, day);
    return state.retry && state.result !== "won";
  }

  function isDayWordInProgress(monthId, day) {
    if (isTodayDayWord(monthId, day)) return dayWordInProgress;
    return getPastDayWordState(monthId, day).inProgress;
  }

  function getActiveDayWordSnapshot() {
    if (isTodayDayWord(dayGamePlayMonthId, dayGamePlayDay)) return dayGameSnapshot;
    return getPastDayWordState(dayGamePlayMonthId, dayGamePlayDay).snapshot;
  }

  function setActiveDayWordSnapshot(snapshot) {
    if (isTodayDayWord(dayGamePlayMonthId, dayGamePlayDay)) {
      dayGameSnapshot = snapshot;
      return;
    }
    getPastDayWordState(dayGamePlayMonthId, dayGamePlayDay).snapshot = snapshot;
  }

  function setActiveDayWordInProgress(inProgress) {
    if (isTodayDayWord(dayGamePlayMonthId, dayGamePlayDay)) {
      dayWordInProgress = inProgress;
      return;
    }
    getPastDayWordState(dayGamePlayMonthId, dayGamePlayDay).inProgress = inProgress;
  }

  function isPlayedDayWordWon() {
    if (isTodayDayWord(dayGamePlayMonthId, dayGamePlayDay)) {
      return todayWordResult === "won";
    }
    return getPastDayWordState(dayGamePlayMonthId, dayGamePlayDay).result === "won";
  }

  function setPlayedDayWordResult(result) {
    dayCellFlipHold = {
      monthId: dayGamePlayMonthId,
      day: dayGamePlayDay,
    };
    if (isTodayDayWord(dayGamePlayMonthId, dayGamePlayDay)) {
      setTodayWordResult(result);
      return;
    }
    const state = getPastDayWordState(dayGamePlayMonthId, dayGamePlayDay);
    state.result = result;
    state.retry = false;
    state.inProgress = false;
    state.snapshot = null;
    updateDayProgressBars();
  }

  function refreshDayPageDay(day) {
    if (!dayPageEl || dayPageEl.hidden) return;
    renderDayPageCalendar();
    const cell = dayPageGridEl?.querySelector(
      '.day-page__cell[data-day="' + day + '"]'
    );
    if (cell && cell.tagName === "BUTTON") {
      dayPageSelectedCell?.classList.remove("is-selected");
      cell.classList.add("is-selected");
      dayPageSelectedCell = cell;
      updateDayPageDetails(cell, true);
    }
    layoutDayPageCalendar();
  }

  function refreshDayPageToday() {
    refreshDayPageDay(DAY_PAGE_TODAY);
  }

  function dayPageCheckHtml(day, monthId) {
    if (!isDayPageThematicGuessed(day, monthId)) return "";
    return (
      '<img class="day-page__check" src="assets/crown-circle.svg" alt="" draggable="false" />'
    );
  }

  async function flipHeldDayPageCell() {
    if (!dayCellFlipHold) return;
    const { monthId, day } = dayCellFlipHold;
    dayCellFlipHold = null;
    if (!dayPageEl || dayPageEl.hidden || dayPageMonthId !== monthId) return;

    const actualState = dayPageCellState(day, false, monthId);
    if (actualState !== "guessed" && actualState !== "missed") return;

    const cell = dayPageGridEl?.querySelector(
      '.day-page__cell[data-day="' + day + '"]'
    );
    if (!cell) return;

    const check = actualState === "guessed" ? dayPageCheckHtml(day, monthId) : "";
    cell.classList.add("is-flipping");
    cell.dataset.state = actualState;
    cell.innerHTML =
      '<span class="day-page__cell-flip">' +
      '<span class="day-page__cell-face day-page__cell-face--front day-page__cell--today">' +
      '<span class="day-page__day">' +
      day +
      "</span></span>" +
      '<span class="day-page__cell-face day-page__cell-face--back day-page__cell--' +
      actualState +
      '"><span class="day-page__day">' +
      day +
      "</span>" +
      check +
      "</span></span>";

    dayPageCalendarEl?.classList.add("is-cell-flipping");
    const flipEl = cell.querySelector(".day-page__cell-flip");
    void flipEl?.offsetWidth;
    flipEl?.classList.add("is-flipped");
    updateDayPageDetails(cell, true);
    await waitMs(FLIP_DURATION_MS);
    dayPageCalendarEl?.classList.remove("is-cell-flipping");
    refreshDayPageDay(day);
  }

  function buyTodayWordRetry() {
    syncTodayWordDay();
    if (todayWordResult !== "lost" || todayWordRetry) return false;
    if (coinBalance < DAY_WORD_RETRY_COST) return false;
    setCoinBalance(coinBalance - DAY_WORD_RETRY_COST);
    todayWordRetry = true;
    dayWordInProgress = false;
    dayGameSnapshot = null;
    updateHomeDaySubtitle();
    refreshDayPageToday();
    return true;
  }

  function buyDayWordRetry(monthId, day) {
    if (isTodayDayWord(monthId, day)) return buyTodayWordRetry();
    const month = getDayPageMonth(monthId);
    if (month.missed.indexOf(day) === -1) return false;
    const state = getPastDayWordState(monthId, day);
    if (state.result === "won" || state.retry) return false;
    if (coinBalance < DAY_WORD_RETRY_COST) return false;
    setCoinBalance(coinBalance - DAY_WORD_RETRY_COST);
    state.retry = true;
    state.inProgress = false;
    state.snapshot = null;
    refreshDayPageDay(day);
    return true;
  }

  function handleDayPageCtaClick() {
    const day = Number(dayPageSelectedCell?.dataset.day || 0);
    const state = dayPageSelectedCell?.dataset.state || "";
    if (!day) return;
    if (state === "missed") {
      if (buyDayWordRetry(dayPageMonthId, day)) {
        dayGamePlayMonthId = dayPageMonthId;
        dayGamePlayDay = day;
        openDayGame();
      }
      return;
    }
    if (getDayPageCtaState(state) === "history") {
      openDayHistorySheet(dayPageMonthId, day);
      return;
    }
    if (state === "today" && isDayWordPlayable(dayPageMonthId, day)) {
      dayGamePlayMonthId = dayPageMonthId;
      dayGamePlayDay = day;
      openDayGame();
    }
  }

  function dayPageCellState(day, outside, monthId) {
    const resolvedMonthId = monthId || dayPageMonthId;
    const month = getDayPageMonth(resolvedMonthId);
    if (outside) return "outside";
    if (resolvedMonthId === DAY_PAGE_CURRENT_MONTH && day === month.today) {
      syncTodayWordDay();
      if (todayWordResult === "won") return "guessed";
      if (todayWordResult === "lost" && !todayWordRetry) return "missed";
      return "today";
    }
    if (month.missed.indexOf(day) !== -1) {
      const pastState = getPastDayWordState(resolvedMonthId, day);
      if (pastState.result === "won") return "guessed";
      if (pastState.retry) return "today";
      return "missed";
    }
    if (day === month.today) return "today";
    if (resolvedMonthId === DAY_PAGE_PREV_MONTH || day < month.today) return "guessed";
    return "future";
  }

  function isDayPageThematicGuessed(day, monthId) {
    const resolvedMonthId = monthId || dayPageMonthId;
    const month = getDayPageMonth(resolvedMonthId);
    if (dayPageCellState(day, false, resolvedMonthId) !== "guessed") return false;
    if ((month.thematic || []).indexOf(day) !== -1) return true;
    return (
      resolvedMonthId === DAY_PAGE_CURRENT_MONTH &&
      day === month.today &&
      isThematicWordEnabled()
    );
  }

  const DAY_PROGRESS_MARKS = [0, 5, 10, 20, 30];

  function getDayGuessedCount(monthId) {
    const month = getDayPageMonth(monthId);
    let count = 0;
    for (let day = 1; day <= month.days; day += 1) {
      if (dayPageCellState(day, false, monthId) === "guessed") count += 1;
    }
    return count;
  }

  function setDayProgressCount(progressEl, count) {
    const countEl = progressEl.querySelector(".game-home-day__count");
    if (!countEl) return;
    countEl.childNodes.forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) node.textContent = String(count);
    });
    countEl.querySelectorAll("text").forEach((node) => {
      node.textContent = String(count);
    });
  }

  function getDayProgressFillWidth(progressEl, guessed, max) {
    const track = progressEl.querySelector(".game-home-day__track");
    const steps = [...progressEl.querySelectorAll(".game-home-day__step")];
    if (!track || steps.length < DAY_PROGRESS_MARKS.length) return 0;

    const trackRect = track.getBoundingClientRect();
    if (trackRect.width <= 0) return 0;

    const layoutWidth = track.offsetWidth || trackRect.width;
    const scale = layoutWidth > 0 ? trackRect.width / layoutWidth : 1;

    const marks = steps.map((step) => {
      const rect = step.getBoundingClientRect();
      return {
        left: rect.left,
        right: rect.right,
        center: (rect.left + rect.right) / 2,
      };
    });

    const clamped = Math.max(0, Math.min(max, guessed));
    let fillRight = trackRect.left;

    if (clamped > 0) {
      let markIndex = 0;
      for (let index = 1; index < DAY_PROGRESS_MARKS.length; index += 1) {
        if (clamped >= DAY_PROGRESS_MARKS[index]) markIndex = index;
      }

      if (clamped === DAY_PROGRESS_MARKS[markIndex]) {
        fillRight = marks[markIndex].center;
      } else {
        const fromMark = DAY_PROGRESS_MARKS[markIndex];
        const toMark = DAY_PROGRESS_MARKS[markIndex + 1];
        const exitDay = fromMark + 1;
        const arriveDay = toMark - 1;
        if (clamped <= exitDay) {
          fillRight = marks[markIndex].right;
        } else {
          const span = arriveDay - exitDay;
          const t = span > 0 ? (clamped - exitDay) / span : 1;
          fillRight =
            marks[markIndex].right +
            (marks[markIndex + 1].left - marks[markIndex].right) * t;
        }
      }
    }

    return Math.max(0, Math.min(layoutWidth, (fillRight - trackRect.left) / (scale || 1)));
  }

  function updateDayProgressEl(progressEl, guessed, max) {
    if (!progressEl) return;
    setDayProgressCount(progressEl, guessed);
    const fill = progressEl.querySelector(".game-home-day__fill");
    if (!fill) return;
    fill.style.width = getDayProgressFillWidth(progressEl, guessed, max) + "px";
  }

  function updateDayPageChests(progressEl, guessed) {
    if (!progressEl) return;
    const steps = [...progressEl.querySelectorAll(".game-home-day__step:not(.game-home-day__step--start)")];
    steps.forEach((step, index) => {
      const mark = DAY_PROGRESS_MARKS[index + 1];
      const img = step.querySelector("img");
      if (!img || !mark) return;
      const opened =
        guessed >= mark && dayChestKeepClosedMark !== mark;
      img.src = opened
        ? "assets/home-chest-open.png?v=2"
        : "assets/home-chest-closed.png?v=4";
    });
  }

  const DAY_PROGRESS_SPARK_SWEEP_MS = 700;

  function dayProgressPoint(progressRect, rect) {
    return {
      left: rect.left - progressRect.left,
      top: rect.top - progressRect.top,
      right: rect.right - progressRect.left,
      bottom: rect.bottom - progressRect.top,
    };
  }

  function pushDayProgressArc(points, cx, cy, radius, startAngle, endAngle) {
    const steps = 6;
    for (let i = 0; i <= steps; i += 1) {
      const angle = startAngle + ((endAngle - startAngle) * i) / steps;
      points.push({
        x: cx + Math.cos(angle) * radius,
        y: cy + Math.sin(angle) * radius,
      });
    }
  }

  function appendDayProgressStartContour(points, box, barY, side) {
    const pad = 3;
    const left = box.left - pad;
    const right = box.right + pad;
    const top = box.top - pad;
    const bottom = box.bottom + pad;
    const shoulder = box.left + (box.right - box.left) * 0.55;

    points.push({ x: left, y: barY });
    if (side === "top") {
      points.push({ x: left, y: box.top + 12 });
      pushDayProgressArc(points, box.left + 12, box.top + 12, 12 + pad, Math.PI, Math.PI * 1.5);
      points.push({ x: shoulder, y: top });
      points.push({ x: right, y: barY });
    } else {
      points.push({ x: left, y: box.bottom - 12 });
      pushDayProgressArc(points, box.left + 12, box.bottom - 12, 12 + pad, Math.PI, Math.PI * 0.5);
      points.push({ x: shoulder, y: bottom });
      points.push({ x: right, y: barY });
    }
  }

  function buildDayProgressSparkPaths(progressEl) {
    const fill = progressEl.querySelector(".game-home-day__fill");
    const startImg = progressEl.querySelector(".game-home-day__step--start img");
    if (!fill || !startImg) return [];

    const progressRect = progressEl.getBoundingClientRect();
    const fillRect = fill.getBoundingClientRect();
    const fillRight = fillRect.right - progressRect.left;
    if (fillRect.width <= 0) return [];

    const barY = fillRect.top + fillRect.height / 2 - progressRect.top;
    const startBox = dayProgressPoint(progressRect, startImg.getBoundingClientRect());

    return ["top", "bottom"].map((side) => {
      const points = [];
      appendDayProgressStartContour(points, startBox, barY, side);
      const endX = Math.max(points[points.length - 1].x, fillRight);
      if (endX > points[points.length - 1].x) {
        points.push({ x: endX, y: barY });
      }
      return points;
    });
  }

  function dayProgressPathLength(points) {
    let length = 0;
    for (let i = 1; i < points.length; i += 1) {
      length += Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y);
    }
    return length;
  }

  function dayProgressPointOnPath(points, distance) {
    let remaining = distance;
    for (let i = 1; i < points.length; i += 1) {
      const dx = points[i].x - points[i - 1].x;
      const dy = points[i].y - points[i - 1].y;
      const segment = Math.hypot(dx, dy);
      if (remaining <= segment || i === points.length - 1) {
        const t = segment === 0 ? 0 : Math.min(1, remaining / segment);
        return {
          x: points[i - 1].x + dx * t,
          y: points[i - 1].y + dy * t,
          tx: segment === 0 ? 1 : dx / segment,
          ty: segment === 0 ? 0 : dy / segment,
        };
      }
      remaining -= segment;
    }
    const last = points[points.length - 1];
    return { x: last.x, y: last.y, tx: 1, ty: 0 };
  }

  function spawnDayProgressDirectedSparks(progressEl, point, opts = {}) {
    if (!progressEl) return;

    const count = opts.count ?? 2;
    const distanceMin = opts.distanceMin ?? 8;
    const distanceMax = opts.distanceMax ?? 18;

    for (let i = 0; i < count; i += 1) {
      const particle = document.createElement("span");
      particle.className = "game-home-day__spark";
      particle.setAttribute("aria-hidden", "true");

      const spread = (Math.random() - 0.5) * 0.7;
      const angle = Math.atan2(point.ty, point.tx) + spread;
      const distance = distanceMin + Math.random() * (distanceMax - distanceMin);
      const size = 2 + Math.random() * 2.5;

      particle.style.left = `${point.x}px`;
      particle.style.top = `${point.y}px`;
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.margin = `${-size / 2}px 0 0 ${-size / 2}px`;
      particle.style.setProperty("--tx", `${Math.cos(angle) * distance}px`);
      particle.style.setProperty("--ty", `${Math.sin(angle) * distance}px`);
      particle.style.animationDuration = `${0.56 + Math.random() * 0.42}s`;

      progressEl.appendChild(particle);
      particle.addEventListener(
        "animationend",
        () => {
          particle.remove();
        },
        { once: true }
      );
    }
  }

  function runDayProgressSparks(progressEl) {
    if (!progressEl) return;

    const paths = buildDayProgressSparkPaths(progressEl);
    if (!paths.length) return;

    progressEl
      .querySelectorAll(".game-home-day__sweep")
      .forEach((node) => node.remove());

    paths.forEach((points) => {
      const length = dayProgressPathLength(points);
      if (length <= 0) return;

      const spark = document.createElement("span");
      spark.className = "game-home-day__sweep";
      spark.setAttribute("aria-hidden", "true");
      progressEl.appendChild(spark);

      const start = performance.now();
      let lastBurstAt = 0;
      let finished = false;

      const finish = () => {
        if (finished) return;
        finished = true;
        spark.remove();
      };

      const tick = (now) => {
        if (finished) return;

        const t = Math.min(1, (now - start) / DAY_PROGRESS_SPARK_SWEEP_MS);
        const point = dayProgressPointOnPath(points, length * t);
        spark.style.left = `${point.x}px`;
        spark.style.top = `${point.y}px`;

        if (now - lastBurstAt >= 56) {
          lastBurstAt = now;
          spawnDayProgressDirectedSparks(progressEl, point, {
            count: 2 + Math.floor(Math.random() * 2),
            distanceMin: 8,
            distanceMax: 20,
          });
        }

        if (t < 1) {
          requestAnimationFrame(tick);
        } else {
          spawnDayProgressDirectedSparks(progressEl, point, {
            count: 3,
            distanceMin: 10,
            distanceMax: 22,
          });
          finish();
        }
      };

      requestAnimationFrame(tick);
    });
  }

  function updateDayProgressBars() {
    const homeMonth = getDayPageMonth(DAY_PAGE_CURRENT_MONTH);
    const homeGuessed =
      dayProgressHeldCount != null && dayProgressHeldMonth === DAY_PAGE_CURRENT_MONTH
        ? dayProgressHeldCount
        : getDayGuessedCount(DAY_PAGE_CURRENT_MONTH);
    const homeProgressEl = document.querySelector(
      "#game-home-day .game-home-day__progress"
    );
    updateDayProgressEl(homeProgressEl, homeGuessed, homeMonth.days);
    updateDayPageChests(homeProgressEl, homeGuessed);

    const viewedMonth = getDayPageMonth(dayPageMonthId);
    const viewedGuessed =
      dayProgressHeldCount != null && dayPageMonthId === dayProgressHeldMonth
        ? dayProgressHeldCount
        : getDayGuessedCount(dayPageMonthId);
    const dayProgressEl = document.querySelector("#day-page .game-home-day__progress");
    updateDayProgressEl(dayProgressEl, viewedGuessed, viewedMonth.days);
    updateDayPageChests(dayProgressEl, viewedGuessed);

    const subtitle = document.querySelector("#day-page .day-page__rewards-subtitle");
    if (subtitle) {
      subtitle.textContent =
        viewedGuessed +
        " из " +
        viewedMonth.days +
        " " +
        viewedMonth.guessedWord +
        " дня отгадано";
    }
  }

  function syncDayPageMonthChrome() {
    const month = getDayPageMonth(dayPageMonthId);
    const isCurrent = dayPageMonthId === DAY_PAGE_CURRENT_MONTH;
    if (dayPageRewardsTitleEl) dayPageRewardsTitleEl.textContent = month.rewardsTitle;
    if (dayPageMonthPrevEl) dayPageMonthPrevEl.disabled = !isCurrent;
    if (dayPageMonthNextEl) dayPageMonthNextEl.disabled = isCurrent;
  }

  function renderDayPageCalendar() {
    if (!dayPageGridEl) return;

    const month = getDayPageMonth(dayPageMonthId);
    const cells = [];
    const leadingCount =
      month.leadingEmpty || (month.leadingOutside || []).length;
    for (let index = 0; index < leadingCount; index += 1) {
      cells.push({ empty: true });
    }
    for (let day = 1; day <= month.days; day += 1) {
      cells.push({ day, outside: false });
    }
    const trailingCount =
      month.trailingEmpty || (month.trailingOutside || []).length;
    for (let index = 0; index < trailingCount; index += 1) {
      cells.push({ empty: true });
    }

    dayPageGridEl.innerHTML = cells
      .map((cell) => {
        if (cell.empty) {
          return '<div class="day-page__cell day-page__cell--empty"></div>';
        }
        const { day, outside } = cell;
        const actualState = dayPageCellState(day, outside, dayPageMonthId);
        const state =
          dayCellFlipHold &&
          !outside &&
          dayPageMonthId === dayCellFlipHold.monthId &&
          day === dayCellFlipHold.day
            ? "today"
            : actualState;
        const interactive = state === "missed" || state === "guessed" || state === "today";
        const tag = interactive ? "button" : "div";
        const typeAttr = interactive ? ' type="button"' : "";
        const check = state === "guessed" ? dayPageCheckHtml(day, dayPageMonthId) : "";
        return (
          "<" +
          tag +
          ' class="day-page__cell day-page__cell--' +
          state +
          '"' +
          typeAttr +
          ' data-day="' +
          day +
          '" data-state="' +
          state +
          '"><span class="day-page__day">' +
          day +
          "</span>" +
          check +
          "</" +
          tag +
          ">"
        );
      })
      .join("");
  }

  function setDayPageHeader(open) {
    document.querySelector(".app")?.classList.toggle("is-day-page-open", open);
  }

  function updateDayPageDetails(cell, animateCta, forceSubtitle) {
    const day = Number(cell?.dataset.day || DAY_PAGE_TODAY);
    const state = cell?.dataset.state || "today";

    setDayPageTitle(day, Boolean(animateCta));
    setDayPageSubtitle(day, state, Boolean(animateCta), Boolean(forceSubtitle));

    setDayPageCtaState(getDayPageCtaState(state), Boolean(animateCta));
  }

  function setDayPageTitle(day, animate) {
    if (!dayPageTitleEl) return;

    const nextText = day + " " + getDayPageMonth(dayPageMonthId).genitive;
    const current = dayPageTitleEl.querySelector(".day-page__title-line:not(.is-leaving)");
    const currentText = current?.textContent || "";

    window.clearTimeout(dayPageTitleTimer);
    dayPageTitleEl.querySelectorAll(".day-page__title-line.is-leaving").forEach((line) => {
      line.remove();
    });

    if (!animate || !current || nextText === currentText) {
      if (current) {
        current.classList.remove("is-entering", "is-in", "is-leaving");
        current.style.transition = "none";
        current.style.transform = "";
        current.textContent = nextText;
        void current.offsetWidth;
        current.style.transition = "";
      }
      return;
    }

    const leaving = current;
    leaving.classList.remove("is-entering", "is-in");
    leaving.classList.add("is-leaving");

    const entering = document.createElement("span");
    entering.className = "day-page__title-line is-entering";
    entering.textContent = nextText;
    dayPageTitleEl.appendChild(entering);
    void entering.offsetWidth;
    entering.classList.add("is-in");

    dayPageTitleTimer = window.setTimeout(() => {
      leaving.remove();
      entering.classList.remove("is-entering", "is-in");
    }, 300);
  }

  function getDayPageSubtitleParts(day, state) {
    if (state === "guessed") {
      return { status: "Отгадали", statusClass: "is-guessed" };
    }
    if (state === "missed") {
      return { status: "Не отгадали", statusClass: "is-missed" };
    }
    return { status: "Можно отгадывать", statusClass: "" };
  }

  function fillDayPageSubtitleLine(line, parts, withIds) {
    if (!line) return;
    const statusEl = line.querySelector(".day-page__subtitle-status");
    if (statusEl) {
      statusEl.textContent = parts.status;
      statusEl.classList.remove("is-guessed", "is-missed");
      if (parts.statusClass) statusEl.classList.add(parts.statusClass);
      if (withIds) statusEl.id = "day-page-subtitle-status";
      else statusEl.removeAttribute("id");
    }
  }

  function createDayPageSubtitleLine(parts) {
    const line = document.createElement("span");
    line.className = "day-page__subtitle-line";
    const statusEl = document.createElement("span");
    statusEl.className = "day-page__subtitle-status";
    line.append(statusEl);
    fillDayPageSubtitleLine(line, parts, false);
    return line;
  }

  function setDayPageSubtitle(day, state, animate, force) {
    if (!dayPageSubtitleEl) return;

    const parts = getDayPageSubtitleParts(day, state);
    const current = dayPageSubtitleEl.querySelector(".day-page__subtitle-line:not(.is-leaving)");
    const nextKey = parts.status;
    const currentKey = current
      ? current.querySelector(".day-page__subtitle-status")?.textContent || ""
      : "";

    window.clearTimeout(dayPageSubtitleTimer);
    dayPageSubtitleEl.querySelectorAll(".day-page__subtitle-line.is-leaving").forEach((line) => {
      line.remove();
    });

    if (!animate || !current || (!force && nextKey === currentKey)) {
      if (current) {
        current.classList.remove("is-entering", "is-in", "is-leaving");
        current.style.transition = "none";
        current.style.transform = "";
        fillDayPageSubtitleLine(current, parts, true);
        void current.offsetWidth;
        current.style.transition = "";
      }
      return;
    }

    const leaving = current;
    leaving.classList.remove("is-entering", "is-in");
    leaving.classList.add("is-leaving");
    fillDayPageSubtitleLine(leaving, {
      status: leaving.querySelector(".day-page__subtitle-status")?.textContent || "",
      statusClass: leaving.querySelector(".day-page__subtitle-status")?.classList.contains("is-guessed")
        ? "is-guessed"
        : leaving.querySelector(".day-page__subtitle-status")?.classList.contains("is-missed")
          ? "is-missed"
          : "",
    }, false);

    const entering = createDayPageSubtitleLine(parts);
    fillDayPageSubtitleLine(entering, parts, true);
    entering.classList.add("is-entering");
    dayPageSubtitleEl.appendChild(entering);
    void entering.offsetWidth;
    entering.classList.add("is-in");

    dayPageSubtitleTimer = window.setTimeout(() => {
      leaving.remove();
      entering.classList.remove("is-entering", "is-in");
    }, 300);
  }

  function renderDayPageCtaFace(face, state) {
    if (!face) return;
    face.classList.toggle("is-history", state === "history");
    if (state === "missed") {
      face.innerHTML =
        '<span class="day-page__cta-text">Отгадать за 200</span>' +
        '<img class="day-page__cta-icon" src="' +
        RAFFLE_TOKEN_SRC +
        '" width="24" height="24" alt="" draggable="false" />';
      return;
    }

    face.innerHTML =
      '<span class="day-page__cta-text">' +
      (state === "history"
        ? "История игры"
        : state === "continue"
          ? "Продолжить игру"
          : "Отгадать слово дня") +
      "</span>";
  }

  function getDayPageCtaState(cellState) {
    if (cellState === "guessed") return "history";
    if (cellState === "missed") return "missed";
    const selectedDay = Number(dayPageSelectedCell?.dataset.day || 0);
    if (
      cellState === "today" &&
      isDayWordInProgress(dayPageMonthId, selectedDay)
    ) {
      return "continue";
    }
    return "today";
  }

  function setDayPageCtaState(nextState, animate) {
    const front = dayPageCtaInnerEl?.querySelector(".day-page__cta-front");
    const back = dayPageCtaInnerEl?.querySelector(".day-page__cta-back");
    if (!dayPageCtaInnerEl || !front || !back) return;

    if (!animate) {
      window.clearTimeout(dayPageCtaFlipTimer);
      dayPageCtaInnerEl.classList.remove("is-flipped");
      dayPageCtaInnerEl.dataset.flipping = "false";
      dayPageCtaFlipped = false;
      dayPageCtaPendingState = null;
      dayPageCtaState = nextState;
      renderDayPageCtaFace(front, nextState);
      renderDayPageCtaFace(back, nextState);
      return;
    }

    if (nextState === dayPageCtaState) return;

    if (dayPageCtaInnerEl.dataset.flipping === "true") {
      dayPageCtaPendingState = nextState;
      return;
    }

    renderDayPageCtaFace(dayPageCtaFlipped ? front : back, nextState);
    dayPageCtaState = nextState;
    dayPageCtaFlipped = !dayPageCtaFlipped;
    dayPageCtaInnerEl.dataset.flipping = "true";
    dayPageCtaInnerEl.classList.toggle("is-flipped", dayPageCtaFlipped);
    window.clearTimeout(dayPageCtaFlipTimer);
    dayPageCtaFlipTimer = window.setTimeout(() => {
      dayPageCtaInnerEl.dataset.flipping = "false";
      const pending = dayPageCtaPendingState;
      dayPageCtaPendingState = null;
      if (pending && pending !== dayPageCtaState) {
        setDayPageCtaState(pending, true);
      }
    }, FLIP_DURATION_MS);
  }

  function selectLastAvailableDayPageCell(animate) {
    const available = [
      ...(dayPageGridEl?.querySelectorAll(".day-page__cell") || []),
    ].filter((cell) => cell.tagName === "BUTTON");
    const cell = available[available.length - 1] || null;

    dayPageSelectedCell?.classList.remove("is-selected");
    if (cell) cell.classList.add("is-selected");
    dayPageSelectedCell = cell;
    updateDayPageDetails(cell, Boolean(animate), Boolean(animate));
  }

  function layoutDayPageCalendar() {
    if (!dayPageEl || dayPageEl.hidden || !dayPageStageEl || !dayPageFooterEl) return;

    const available = dayPageStageEl.clientHeight - dayPageFooterEl.offsetHeight;
    const overlay = available < DAY_PAGE_CALENDAR_MIN_HEIGHT;
    dayPageEl.classList.toggle("is-calendar-min", overlay);
    dayPageEl.style.setProperty(
      "--day-page-footer-overlap",
      overlay ? Math.max(0, DAY_PAGE_CALENDAR_MIN_HEIGHT - available) + "px" : "0px"
    );
  }

  function finishDayPageClose() {
    if (!dayPageEl) return;
    dayPageEl.classList.remove("is-open", "is-closing", "is-calendar-min");
    dayPageEl.hidden = true;
    dayPageEl.setAttribute("aria-hidden", "true");
    setDayPageHeader(false);
    dayPageSelectedCell = null;
    dayPageMonthId = DAY_PAGE_CURRENT_MONTH;
    dayPageGridEl?.querySelectorAll(".day-page__cell.is-selected, .day-page__cell.is-pressed").forEach((cell) => {
      cell.classList.remove("is-selected", "is-pressed");
    });
    updateDayPageDetails(null);
  }

  function setDayPageMonth(monthId) {
    if (monthId === dayPageMonthId) return;
    dayPageMonthId = monthId;
    syncDayPageMonthChrome();
    renderDayPageCalendar();
    selectLastAvailableDayPageCell(true);
    if (dayPageCalendarEl) dayPageCalendarEl.scrollTop = 0;
    layoutDayPageCalendar();
    updateDayProgressBars();
  }

  function openDayPage() {
    if (!dayPageEl || dayPageEl.classList.contains("is-open")) return;

    window.clearTimeout(dayPageCloseTimer);
    dayPageMonthId = DAY_PAGE_CURRENT_MONTH;
    syncDayPageMonthChrome();
    renderDayPageCalendar();
    selectLastAvailableDayPageCell();
    if (dayPageCalendarEl) dayPageCalendarEl.scrollTop = 0;
    dayPageEl.hidden = false;
    dayPageEl.classList.remove("is-closing");
    dayPageEl.setAttribute("aria-hidden", "false");
    setDayPageHeader(true);
    layoutDayPageCalendar();
    updateDayProgressBars();

    requestAnimationFrame(() => {
      dayPageEl.classList.add("is-open");
      layoutDayPageCalendar();
      updateDayProgressBars();
    });
  }

  function closeDayPage() {
    if (!dayPageEl || (!dayPageEl.classList.contains("is-open") && !dayPageEl.classList.contains("is-closing"))) {
      return;
    }

    closeDayHistorySheet({ animateClose: false });

    dayPageEl.classList.add("is-closing");
    dayPageEl.classList.remove("is-open");
    window.clearTimeout(dayPageCloseTimer);
    dayPageCloseTimer = window.setTimeout(finishDayPageClose, DAY_PAGE_CLOSE_MS);
  }

  function isDayHistorySheetOpen() {
    return (
      dayHistorySheetEl?.classList.contains("is-open") ||
      dayHistorySheetEl?.classList.contains("is-closing") ||
      false
    );
  }

  function captureDayGameHistory() {
    return {
      submitted: dayGameSubmitted.map((item) => ({
        guess: item.guess,
        status: item.status.slice(),
      })),
    };
  }

  function saveDayWordHistory() {
    const history = captureDayGameHistory();
    if (isTodayDayWord(dayGamePlayMonthId, dayGamePlayDay)) {
      todayWordHistory = history;
      return;
    }
    getPastDayWordState(dayGamePlayMonthId, dayGamePlayDay).history = history;
  }

  function buildDemoDayWordHistory() {
    return {
      submitted: DAY_HISTORY_DEMO_GUESSES.map((guess) => ({
        guess: guess,
        status: evaluateGuess(guess),
      })),
    };
  }

  function getDayWordHistory(monthId, day) {
    if (isTodayDayWord(monthId, day)) {
      return todayWordHistory || buildDemoDayWordHistory();
    }
    return getPastDayWordState(monthId, day).history || buildDemoDayWordHistory();
  }

  function getDayHistorySubtitle(history) {
    const attempts = history?.submitted?.length || 0;
    const lastGuess = history?.submitted?.[attempts - 1]?.guess || "";
    if (lastGuess !== ANSWER) return "Не смогли отгадать";

    const subtitles = {
      1: "Отгадали с 1 попытки",
      2: "Отгадали со 2 попытки",
      3: "Отгадали с 3 попытки",
      4: "Отгадали с 4 попытки",
      5: "Отгадали с 5 попытки",
      6: "Отгадали с 6 попытки",
    };

    return subtitles[attempts] ?? "Не смогли отгадать";
  }

  function renderDayHistorySheetGrid(history, rows, cols) {
    if (!dayHistorySheetGridEl) return;

    const gridRows = rows || ROWS;
    const gridCols = cols || COLS;
    dayHistorySheetGridEl.innerHTML = "";
    const submitted = history?.submitted || [];

    for (let row = 0; row < gridRows; row += 1) {
      const rowEl = document.createElement("div");
      rowEl.className = "grid-row";
      rowEl.dataset.row = String(row);
      const item = submitted[row];

      for (let col = 0; col < gridCols; col += 1) {
        const cell = document.createElement("div");
        cell.className = "cell";
        cell.dataset.row = String(row);
        cell.dataset.col = String(col);

        if (item) {
          const letter = item.guess[col] || "";
          const status = item.status[col] || "absent";
          cell.classList.add("filled");
          cell.innerHTML =
            '<div class="cell-inner flipped"><div class="cell-front">' +
            letter +
            '</div><div class="cell-back ' +
            status +
            '">' +
            letter +
            "</div></div>";
        } else {
          cell.innerHTML =
            '<div class="cell-inner"><div class="cell-front"></div><div class="cell-back"></div></div>';
        }

        rowEl.appendChild(cell);
      }

      dayHistorySheetGridEl.appendChild(rowEl);
    }
  }

  function resetDayHistorySheetGridSize() {
    dayHistorySheetEl?.classList.remove("is-pass-history");
    if (dayHistorySheetGridAreaEl) {
      dayHistorySheetGridAreaEl.style.width = "";
      dayHistorySheetGridAreaEl.style.height = "";
    }
    if (dayHistorySheetGridEl) {
      dayHistorySheetGridEl.style.width = "";
      dayHistorySheetGridEl.style.height = "";
      dayHistorySheetGridEl.style.removeProperty("--cell-width");
      dayHistorySheetGridEl.style.removeProperty("--cell-height");
    }
  }

  function updateDayHistorySheetContent() {
    if (historySheetKind === "pass") {
      updatePassHistorySheetContent();
      return;
    }
    resetDayHistorySheetGridSize();
    const history = getDayWordHistory(dayHistorySheetMonthId, dayHistorySheetDay);
    const isThematicWord = isDayPageThematicGuessed(
      dayHistorySheetDay,
      dayHistorySheetMonthId
    );
    const guessedWord =
      history?.submitted?.[history.submitted.length - 1]?.guess || ANSWER;

    if (dayHistorySheetTitleEl) {
      dayHistorySheetTitleEl.textContent = guessedWord.toUpperCase();
    }
    if (dayHistorySheetSubtitleEl) {
      dayHistorySheetSubtitleEl.textContent = getDayHistorySubtitle(history);
    }
    if (dayHistorySheetLearnEl) {
      dayHistorySheetLearnEl.hidden = !isThematicWord;
    }
    renderDayHistorySheetGrid(history);
  }

  function finishDayHistorySheetClose() {
    dayHistorySheetEl?.classList.remove("is-closing");
    dayHistorySheetBackdropEl?.classList.remove("is-closing");
    dayHistorySheetPanelEl?.classList.remove("is-dragging");
    if (dayHistorySheetPanelEl) {
      dayHistorySheetPanelEl.style.transform = "";
    }
    if (dayHistorySheetEl) {
      dayHistorySheetEl.hidden = true;
      dayHistorySheetEl.setAttribute("aria-hidden", "true");
    }
    if (dayHistorySheetBackdropEl) {
      dayHistorySheetBackdropEl.hidden = true;
      dayHistorySheetBackdropEl.setAttribute("aria-hidden", "true");
    }
  }

  function openDayHistorySheet(monthId, day) {
    if (
      !dayHistorySheetEl ||
      !dayHistorySheetBackdropEl ||
      !dayHistorySheetPanelEl ||
      isDayHistorySheetOpen()
    ) {
      return;
    }

    historySheetKind = "day";
    dayHistorySheetMonthId = monthId;
    dayHistorySheetDay = day;
    updateDayHistorySheetContent();

    dayHistorySheetEl.hidden = false;
    dayHistorySheetBackdropEl.hidden = false;
    dayHistorySheetEl.classList.remove("is-closing");
    dayHistorySheetBackdropEl.classList.remove("is-closing");
    dayHistorySheetPanelEl.classList.remove("is-dragging");
    dayHistorySheetPanelEl.style.transform = "";
    dayHistorySheetEl.setAttribute("aria-hidden", "false");
    dayHistorySheetBackdropEl.setAttribute("aria-hidden", "false");
    setAppSheetChrome(true);

    requestAnimationFrame(() => {
      dayHistorySheetEl.classList.add("is-open");
      dayHistorySheetBackdropEl.classList.add("is-visible");
    });
  }

  function closeDayHistorySheet(options = {}) {
    if (!dayHistorySheetEl || !dayHistorySheetBackdropEl) return;
    if (
      !dayHistorySheetEl.classList.contains("is-open") &&
      !dayHistorySheetEl.classList.contains("is-closing")
    ) {
      return;
    }

    const animateClose = options.animateClose !== false;

    dayHistorySheetBackdropEl.classList.remove("is-visible");
    setAppSheetChrome(false, animateClose);

    if (animateClose) {
      dayHistorySheetEl.classList.add("is-closing");
      dayHistorySheetEl.classList.remove("is-open");
      dayHistorySheetBackdropEl.classList.add("is-closing");
      dayHistorySheetPanelEl?.classList.remove("is-dragging");
      if (dayHistorySheetPanelEl) {
        dayHistorySheetPanelEl.style.transform = "";
      }
      window.setTimeout(finishDayHistorySheetClose, RESULT_SHEET_CLOSE_MS);
      return;
    }

    dayHistorySheetEl.classList.remove("is-open", "is-closing");
    dayHistorySheetBackdropEl.classList.remove("is-visible", "is-closing");
    finishDayHistorySheetClose();
  }

  function initDayHistorySheet() {
    let dragStartY = 0;
    let isDragging = false;
    let activePointerId = null;

    const finishDrag = (clientY) => {
      if (!isDragging || !dayHistorySheetPanelEl) return;
      isDragging = false;
      activePointerId = null;
      dayHistorySheetPanelEl.classList.remove("is-dragging");

      const delta = Math.max(0, clientY - dragStartY);
      if (delta > dayHistorySheetPanelEl.offsetHeight * 0.25) {
        dayHistorySheetPanelEl.style.transform = "";
        closeDayHistorySheet({ animateClose: true });
        return;
      }

      dayHistorySheetPanelEl.style.transform = "";
    };

    dayHistorySheetBackdropEl?.addEventListener("click", () => {
      closeDayHistorySheet({ animateClose: true });
    });

    dayHistorySheetEl?.addEventListener("click", (event) => {
      if (event.target === dayHistorySheetEl) {
        closeDayHistorySheet({ animateClose: true });
      }
    });

    dayHistorySheetBarEl?.addEventListener("pointerdown", (event) => {
      if (!isDayHistorySheetOpen() || !dayHistorySheetPanelEl) return;
      isDragging = true;
      activePointerId = event.pointerId;
      dragStartY = event.clientY;
      dayHistorySheetPanelEl.classList.add("is-dragging");
      dayHistorySheetBarEl.setPointerCapture(event.pointerId);
      event.preventDefault();
    });

    dayHistorySheetBarEl?.addEventListener("pointermove", (event) => {
      if (!isDragging || event.pointerId !== activePointerId || !dayHistorySheetPanelEl) {
        return;
      }
      const offset = Math.max(0, event.clientY - dragStartY);
      dayHistorySheetPanelEl.style.transform = "translateY(" + offset + "px)";
    });

    dayHistorySheetBarEl?.addEventListener("pointerup", (event) => {
      if (event.pointerId !== activePointerId) return;
      finishDrag(event.clientY);
    });

    dayHistorySheetBarEl?.addEventListener("pointercancel", (event) => {
      if (event.pointerId !== activePointerId) return;
      finishDrag(event.clientY);
    });

    dayHistorySheetShareEl?.addEventListener("click", (event) => {
      event.preventDefault();
    });

    dayHistorySheetLearnEl?.addEventListener("click", (event) => {
      event.preventDefault();
    });
  }

  function initDayPage() {
    if (!dayPageEl || !dayPageGridEl) return;

    syncDayPageMonthChrome();
    renderDayPageCalendar();
    updateDayPageDetails(null);

    gameHomeDayEl?.addEventListener("click", () => {
      openDayPage();
    });

    dayBackBtnEl?.addEventListener("click", () => {
      closeDayPage();
    });

    dayPageCtaEl?.addEventListener("pointerdown", (event) => {
      if (event.button != null && event.button !== 0) return;
      dayPageCtaEl.classList.add("is-pressed");
    });

    const clearCtaPressed = () => {
      dayPageCtaEl?.classList.remove("is-pressed");
    };

    dayPageCtaEl?.addEventListener("pointerup", clearCtaPressed);
    dayPageCtaEl?.addEventListener("pointercancel", clearCtaPressed);
    dayPageCtaEl?.addEventListener("pointerleave", clearCtaPressed);
    dayPageCtaEl?.addEventListener("click", handleDayPageCtaClick);

    dayPageGridEl.addEventListener("pointerdown", (event) => {
      if (event.button != null && event.button !== 0) return;
      const cell = event.target.closest(".day-page__cell");
      if (!cell || cell.tagName !== "BUTTON") return;
      cell.classList.add("is-pressed");
      triggerHaptic(HAPTIC_SELECTION_MS);
    });

    const clearPressed = () => {
      dayPageGridEl.querySelectorAll(".day-page__cell.is-pressed").forEach((cell) => {
        cell.classList.remove("is-pressed");
      });
    };

    dayPageGridEl.addEventListener("pointerup", clearPressed);
    dayPageGridEl.addEventListener("pointercancel", clearPressed);
    dayPageGridEl.addEventListener("pointerleave", clearPressed);

    dayPageGridEl.addEventListener("click", (event) => {
      const cell = event.target.closest(".day-page__cell");
      if (!cell || cell.tagName !== "BUTTON") return;
      dayPageSelectedCell?.classList.remove("is-selected");
      cell.classList.add("is-selected");
      dayPageSelectedCell = cell;
      updateDayPageDetails(cell, true);
    });

    window.addEventListener("resize", layoutDayPageCalendar);
  }

  function dayGameGetRowEl(row) {
    return dayGameGridEl?.querySelector('.grid-row[data-row="' + row + '"]') ?? null;
  }

  function dayGameGetCell(row, col) {
    return dayGameGetRowEl(row)?.children[col] ?? null;
  }

  function buildDayGameGrid() {
    if (!dayGameGridEl || dayGameGridEl.children.length > 0) return;

    for (let r = 0; r < ROWS; r++) {
      const rowEl = document.createElement("div");
      rowEl.className = "grid-row";
      rowEl.dataset.row = String(r);

      for (let c = 0; c < COLS; c++) {
        const cell = document.createElement("div");
        cell.className = "cell";
        cell.dataset.row = String(r);
        cell.dataset.col = String(c);
        cell.innerHTML =
          '<div class="cell-board-flip"><div class="cell-board-face cell-board-face--from"></div><div class="cell-board-face cell-board-face--to"><div class="cell-inner"><div class="cell-front"></div><div class="cell-back"></div></div></div></div>';
        rowEl.appendChild(cell);
      }

      dayGameGridEl.appendChild(rowEl);
    }
  }

  function buildDayGameKeyboard() {
    if (!dayGameKbEl || dayGameKbEl.children.length > 0) return;

    const dayGameKbRows = ["ЙЦУКЕНГШЩЗХ", "ФЫВАПРОЛДЖЭ", "ЯЧСМИТЬЪБЮ"];

    dayGameKbRows.forEach((row, index) => {
      const rowEl = document.createElement("div");
      rowEl.className = "kb-row";

      for (const ch of row) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "key";
        btn.textContent = ch;
        btn.dataset.key = ch;
        btn.addEventListener("click", () => dayGameOnKey(ch));
        rowEl.appendChild(btn);
      }

      if (index === 2) {
        const backspace = document.createElement("button");
        backspace.type = "button";
        backspace.className = "key key--action key--backspace is-disabled";
        backspace.dataset.key = "⌫";
        backspace.innerHTML =
          '<img src="' + ACTION_ICONS.backspace + '" alt="" width="24" height="24" />';
        backspace.addEventListener("click", () => dayGameOnKey("⌫"));
        rowEl.appendChild(backspace);
      }

      dayGameKbEl.appendChild(rowEl);
    });
  }

  function layoutDayGame() {
    if (!dayGameEl || dayGameEl.hidden || !dayGameGridAreaEl) return;

    const gap =
      parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--grid-gap")) || 6;
    const availW = dayGameGridAreaEl.clientWidth;
    const availH = dayGameGridAreaEl.clientHeight;
    if (availW <= 0 || availH <= 0) return;

    let cellW = (availW - (COLS - 1) * gap) / COLS;
    let cellH = (availH - (ROWS - 1) * gap) / ROWS;

    if (cellW > cellH * 1.2) cellW = cellH * 1.2;
    if (cellH > cellW * 1.1) cellH = cellW * 1.1;
    if (cellW > cellH * 1.2) cellW = cellH * 1.2;

    cellW = Math.floor(cellW);
    cellH = Math.floor(cellH);

    dayGameGridAreaEl.style.setProperty("--cell-width", cellW + "px");
    dayGameGridAreaEl.style.setProperty("--cell-height", cellH + "px");
  }

  function updateDayGameActionKeys() {
    const backspaceKey = dayGameKbEl?.querySelector(".key--backspace");
    const canCheck =
      dayGameCurCol >= COLS && !dayGameOver && !dayGameAnimating && !dayGameBoardFlipping;
    const canDelete =
      dayGameCurCol > 0 && !dayGameOver && !dayGameAnimating && !dayGameBoardFlipping;

    if (dayGameCheckEl) {
      dayGameCheckEl.disabled = !canCheck;
      dayGameCheckEl.classList.toggle("is-enabled", canCheck);
      dayGameCheckEl.classList.toggle("is-disabled", !canCheck);
    }

    if (backspaceKey) {
      backspaceKey.classList.toggle("is-enabled", canDelete);
      backspaceKey.classList.toggle("is-disabled", !canDelete);
    }
  }

  function updateDayGameKeyboardKey(letter, state) {
    const key = dayGameKbEl?.querySelector('[data-key="' + letter + '"]');
    if (!key || key.classList.contains("key--action")) return;

    const rank = { absent: 0, present: 1, correct: 2 };
    const current = key.classList.contains("correct")
      ? "correct"
      : key.classList.contains("present")
        ? "present"
        : key.classList.contains("absent")
          ? "absent"
          : null;

    if (!current || rank[state] > rank[current]) {
      key.classList.remove("absent", "present", "correct");
      key.classList.add(state);
      dayGameKeyStates[letter] = state;
    }
  }

  function resetDayGameBoard() {
    dayGameCurRow = 0;
    dayGameCurCol = 0;
    dayGameOver = false;
    dayGameAnimating = false;
    dayGameBoard = Array.from({ length: ROWS }, () => Array(COLS).fill(""));
    dayGameSubmitted.length = 0;
    Object.keys(dayGameKeyStates).forEach((letter) => {
      delete dayGameKeyStates[letter];
    });

    for (let row = 0; row < ROWS; row += 1) {
      for (let col = 0; col < COLS; col += 1) {
        const cell = dayGameGetCell(row, col);
        if (!cell) continue;
        cell.classList.remove("filled", "error", "win-scale");
        cell.style.removeProperty("--win-col");
        const front = cell.querySelector(".cell-front");
        const back = cell.querySelector(".cell-back");
        const inner = cell.querySelector(".cell-inner");
        if (front) front.textContent = "";
        if (back) {
          back.textContent = "";
          back.className = "cell-back";
        }
        inner?.classList.remove("flipped");
      }
    }

    resetDayGameKeyboard();
    updateDayGameActionKeys();
  }

  function resetDayGameKeyboard() {
    Object.keys(dayGameKeyStates).forEach((letter) => {
      delete dayGameKeyStates[letter];
    });

    dayGameKbEl?.querySelectorAll(".key").forEach((key) => {
      if (!key.classList.contains("key--action")) {
        key.classList.remove("absent", "present", "correct");
      }
    });
  }

  function saveDayGameSnapshot() {
    if (dayGameOver) {
      setActiveDayWordSnapshot(null);
      setActiveDayWordInProgress(false);
      return;
    }

    setActiveDayWordSnapshot({
      board: dayGameBoard.map((row) => row.slice()),
      curRow: dayGameCurRow,
      curCol: dayGameCurCol,
      submitted: dayGameSubmitted.map((item) => ({
        guess: item.guess,
        status: item.status.slice(),
      })),
      keyStates: { ...dayGameKeyStates },
    });
    setActiveDayWordInProgress(dayGameSubmitted.length > 0);
  }

  function restoreDayGameSnapshot() {
    resetDayGameBoard();
    const snapshot = getActiveDayWordSnapshot();
    if (!snapshot) return;

    dayGameBoard = snapshot.board.map((row) => row.slice());
    dayGameCurRow = snapshot.curRow;
    dayGameCurCol = snapshot.curCol;
    dayGameSubmitted.length = 0;

    snapshot.submitted.forEach((item, row) => {
      dayGameSubmitted.push({ guess: item.guess, status: item.status.slice() });
      for (let col = 0; col < COLS; col += 1) {
        const cell = dayGameGetCell(row, col);
        const front = cell?.querySelector(".cell-front");
        const back = cell?.querySelector(".cell-back");
        const inner = cell?.querySelector(".cell-inner");
        if (front) front.textContent = item.guess[col];
        if (back) {
          back.textContent = item.guess[col];
          back.className = "cell-back " + item.status[col];
        }
        inner?.classList.add("flipped");
        cell?.classList.add("filled");
      }
    });

    Object.keys(snapshot.keyStates).forEach((letter) => {
      const state = snapshot.keyStates[letter];
      const key = dayGameKbEl?.querySelector('[data-key="' + letter + '"]');
      if (!key || !state) return;
      key.classList.remove("absent", "present", "correct");
      key.classList.add(state);
      dayGameKeyStates[letter] = state;
    });

    for (let col = 0; col < dayGameCurCol; col += 1) {
      const letter = dayGameBoard[dayGameCurRow][col];
      const cell = dayGameGetCell(dayGameCurRow, col);
      const front = cell?.querySelector(".cell-front");
      if (front) front.textContent = letter;
      if (letter) cell?.classList.add("filled");
    }

    updateDayGameActionKeys();
  }

  function shakeDayGameRow(row) {
    const rowEl = dayGameGetRowEl(row);
    if (!rowEl) return;
    rowEl.classList.remove("shake");
    void rowEl.offsetWidth;
    rowEl.classList.add("shake");
    rowEl.addEventListener(
      "animationend",
      () => rowEl.classList.remove("shake"),
      { once: true }
    );
  }

  function revealDayGameRow(row) {
    const guess = dayGameBoard[row].join("");
    const status = evaluateGuess(guess);
    dayGameAnimating = true;
    updateDayGameActionKeys();

    return new Promise((resolve) => {
      let completed = 0;

      status.forEach((state, col) => {
        const cell = dayGameGetCell(row, col);
        if (!cell) return;

        const back = cell.querySelector(".cell-back");
        const inner = cell.querySelector(".cell-inner");
        if (back) {
          back.textContent = guess[col];
          back.className = "cell-back " + state;
        }

        window.setTimeout(() => {
          inner?.classList.add("flipped");
          window.setTimeout(() => {
            completed += 1;
            if (completed === COLS) {
              for (let c = 0; c < COLS; c++) {
                updateDayGameKeyboardKey(guess[c], status[c]);
              }
              window.setTimeout(() => {
                dayGameAnimating = false;
                updateDayGameActionKeys();
                resolve({ won: guess === ANSWER, status: status });
              }, 120);
            }
          }, FLIP_DURATION_MS);
        }, col * FLIP_STAGGER_MS);
      });
    });
  }

  function playDayGameWinScale(row) {
    return new Promise((resolve) => {
      dayGameAnimating = true;
      updateDayGameActionKeys();

      for (let col = 0; col < COLS; col++) {
        const cell = dayGameGetCell(row, col);
        if (!cell) continue;
        cell.style.setProperty("--win-col", String(col));
        cell.classList.add("win-scale");
      }

      const totalMs = (COLS - 1) * 100 + 1000;
      window.setTimeout(() => {
        dayGameGridEl?.querySelectorAll(".cell.win-scale").forEach((cell) => {
          cell.classList.remove("win-scale");
        });
        dayGameAnimating = false;
        updateDayGameActionKeys();
        resolve();
      }, totalMs);
    });
  }

  async function submitDayGameRow() {
    if (dayGameCurCol < COLS || dayGameOver || dayGameAnimating || dayGameBoardFlipping) return;

    const guess = dayGameBoard[dayGameCurRow].join("");
    if (dayGameSubmitted.some((item) => item.guess === guess)) {
      shakeDayGameRow(dayGameCurRow);
      for (let c = 0; c < COLS; c++) {
        dayGameGetCell(dayGameCurRow, c)?.classList.add("error");
      }
      window.setTimeout(() => {
        for (let c = 0; c < COLS; c++) {
          dayGameGetCell(dayGameCurRow, c)?.classList.remove("error");
        }
      }, 600);
      return;
    }

    const result = await revealDayGameRow(dayGameCurRow);
    dayGameSubmitted.push({ guess: guess, status: result.status });
    setActiveDayWordInProgress(true);

    if (result.won) {
      dayGameOver = true;
      setActiveDayWordInProgress(false);
      saveDayWordHistory();
      setActiveDayWordSnapshot(null);
      lastResultAttempts = dayGameCurRow + 1;
      dayProgressHeldMonth = dayGamePlayMonthId;
      dayProgressHeldCount = getDayGuessedCount(dayGamePlayMonthId);
      setPlayedDayWordResult("won");
      await playDayGameWinScale(dayGameCurRow);
      await playDayWordResultSplash(true);
      return;
    }

    dayGameCurRow += 1;
    dayGameCurCol = 0;

    if (dayGameCurRow >= ROWS) {
      dayGameOver = true;
      setActiveDayWordInProgress(false);
      setActiveDayWordSnapshot(null);
      lastResultAttempts = null;
      setPlayedDayWordResult("lost");
      updateDayGameActionKeys();
      await playDayWordResultSplash(false);
      return;
    }

    updateDayGameActionKeys();
  }

  function clearDayGameBoardFlipTimers() {
    dayGameBoardFlipTimers.forEach((timer) => window.clearTimeout(timer));
    dayGameBoardFlipTimers = [];
    window.clearTimeout(dayGameBoardFlipWaitTimer);
    dayGameBoardFlipWaitTimer = 0;
  }

  function dayGameSnapshotHasEnteredLetters(snapshot) {
    if (!snapshot) return false;
    if (snapshot.submitted.length > 0) return true;
    return snapshot.board.some((row) => row.some(Boolean));
  }

  function prepareDayGameOpenFromEmpty() {
    if (!dayGameGridEl) return;
    dayGameGridEl.classList.add("is-open-from-empty", "is-board-face-flat");
  }

  function freezeDayGameCellTransitions() {
    if (!dayGameGridEl) return;
    dayGameGridEl.classList.add("is-cell-transition-frozen");
    void dayGameGridEl.offsetWidth;
  }

  function unfreezeDayGameCellTransitions() {
    if (!dayGameGridEl) return;
    void dayGameGridEl.offsetWidth;
    dayGameGridEl.classList.remove("is-cell-transition-frozen");
  }

  function clearDayGameOpenFromEmpty() {
    if (!dayGameGridEl) return;
    freezeDayGameCellTransitions();
    dayGameGridEl.classList.remove("is-open-from-empty", "is-board-face-flat");
    unfreezeDayGameCellTransitions();
  }

  function setDayGameBoardRevealed(revealed, instant) {
    if (!dayGameGridEl) return;
    if (instant) dayGameGridEl.classList.add("is-board-flip-instant");
    for (let row = 0; row < ROWS; row += 1) {
      for (let col = 0; col < COLS; col += 1) {
        dayGameGetCell(row, col)
          ?.querySelector(".cell-board-flip")
          ?.classList.toggle("is-revealed", revealed);
      }
    }
    if (instant) {
      void dayGameGridEl.offsetWidth;
      dayGameGridEl.classList.remove("is-board-flip-instant");
    }
  }

  function playDayGameBoardFlip(toRevealed) {
    clearDayGameBoardFlipTimers();
    const diagonalCount = ROWS + COLS - 1;
    dayGameBoardFlipping = true;
    updateDayGameActionKeys();

    for (let step = 0; step < diagonalCount; step += 1) {
      const diagonal = toRevealed ? step : diagonalCount - 1 - step;
      const timer = window.setTimeout(() => {
        for (let row = 0; row < ROWS; row += 1) {
          const col = diagonal - row;
          if (col < 0 || col >= COLS) continue;
          dayGameGetCell(row, col)
            ?.querySelector(".cell-board-flip")
            ?.classList.toggle("is-revealed", toRevealed);
        }
      }, step * DAY_GAME_BOARD_FLIP_STAGGER_MS);
      dayGameBoardFlipTimers.push(timer);
    }

    const totalMs =
      (diagonalCount - 1) * DAY_GAME_BOARD_FLIP_STAGGER_MS + DAY_GAME_BOARD_FLIP_MS;
    return new Promise((resolve) => {
      dayGameBoardFlipWaitTimer = window.setTimeout(() => {
        dayGameBoardFlipWaitTimer = 0;
        dayGameBoardFlipping = false;
        if (toRevealed) clearDayGameOpenFromEmpty();
        updateDayGameActionKeys();
        resolve();
      }, totalMs);
    });
  }

  async function playDayGameRetryClearFlip() {
    if (!dayGameGridEl) return;

    dayGameGridEl.classList.add("is-retry-clear", "is-board-face-flat");
    resetDayGameKeyboard();
    clearDayGameBoardFlipTimers();

    const diagonalCount = ROWS + COLS - 1;
    dayGameBoardFlipping = true;
    updateDayGameActionKeys();

    for (let step = 0; step < diagonalCount; step += 1) {
      const timer = window.setTimeout(() => {
        for (let row = 0; row < ROWS; row += 1) {
          const col = step - row;
          if (col < 0 || col >= COLS) continue;
          dayGameGetCell(row, col)
            ?.querySelector(".cell-board-flip")
            ?.classList.remove("is-revealed");
        }
      }, step * DAY_GAME_BOARD_FLIP_STAGGER_MS);
      dayGameBoardFlipTimers.push(timer);
    }

    const totalMs =
      (diagonalCount - 1) * DAY_GAME_BOARD_FLIP_STAGGER_MS + DAY_GAME_BOARD_FLIP_MS;
    await new Promise((resolve) => {
      dayGameBoardFlipWaitTimer = window.setTimeout(() => {
        dayGameBoardFlipWaitTimer = 0;
        resolve();
      }, totalMs);
    });

    freezeDayGameCellTransitions();
    resetDayGameBoard();
    setDayGameBoardRevealed(true, true);
    dayGameGridEl.classList.remove("is-retry-clear", "is-board-face-flat");
    unfreezeDayGameCellTransitions();
    dayGameBoardFlipping = false;
    updateDayGameActionKeys();
  }

  function dayGameOnKey(ch) {
    if (!dayGameEl || dayGameEl.hidden || !dayGameEl.classList.contains("is-open")) return;
    if (dayGameOver || dayGameAnimating || dayGameBoardFlipping || dayGameCurRow >= ROWS) return;

    triggerHaptic(HAPTIC_KEY_MS);

    if (ch === "⌫") {
      if (dayGameCurCol > 0) {
        dayGameCurCol -= 1;
        dayGameBoard[dayGameCurRow][dayGameCurCol] = "";
        const cell = dayGameGetCell(dayGameCurRow, dayGameCurCol);
        const front = cell?.querySelector(".cell-front");
        if (front) front.textContent = "";
        cell?.classList.remove("filled", "error");
      }
      updateDayGameActionKeys();
      return;
    }

    if (ch === "✓") {
      void submitDayGameRow();
      return;
    }

    if (dayGameCurCol < COLS && /^[А-ЯЁ]$/.test(ch)) {
      dayGameBoard[dayGameCurRow][dayGameCurCol] = ch;
      const cell = dayGameGetCell(dayGameCurRow, dayGameCurCol);
      const front = cell?.querySelector(".cell-front");
      if (front) front.textContent = ch;
      cell?.classList.add("filled");
      cell?.classList.remove("error");
      dayGameCurCol += 1;
      updateDayGameActionKeys();
    }
  }

  async function playDayWordResultSplash(won) {
    commitProfileSettingsIfNeeded();
    dayWordResultSplashActive = true;
    dayGameAnimating = true;
    updateDayGameActionKeys();

    if (won && winSplashImageEl) {
      winSplashImageEl.src = "assets/day-win-splash.png";
      winSplashImageEl.width = 260;
      winSplashImageEl.height = 200;
    }

    let retried = false;
    try {
      if (won) await playWinSplashAnimation();
      else retried = await playDayWordLoseSplashAnimation();
      await waitMs(Math.round(WIN_SPLASH_FADE_MS * (1 - WIN_SPLASH_RESULT_AT)));
    } finally {
      dayWordResultSplashActive = false;
      dayGameAnimating = false;
      isAnimating = false;
      if (winSplashImageEl) {
        winSplashImageEl.src = "assets/Verh.png";
        winSplashImageEl.width = 260;
        winSplashImageEl.height = 200;
      }
      if (winSplashEl) {
        winSplashEl.classList.remove("is-day-word-result");
        winSplashEl.style.removeProperty("--win-splash-top");
      }
    }

    if (retried) {
      return;
    }

    hideDayGameNow();
  }

  function hideDayGameNow() {
    if (!dayGameEl) return;
    window.clearTimeout(dayGameCloseTimer);
    clearDayGameBoardFlipTimers();
    dayGameBoardFlipping = false;
    dayGameClosePending = false;
    dayGameEl.classList.remove("is-open", "is-closing");
    document.querySelector(".app")?.classList.remove("is-day-game-open");
    finishDayGameClose();
  }

  function finishDayGameClose() {
    if (!dayGameEl) return;
    clearDayGameBoardFlipTimers();
    dayGameBoardFlipping = false;
    dayGameClosePending = false;
    setDayGameBoardRevealed(false, true);
    clearDayGameOpenFromEmpty();
    dayGameEl.classList.remove("is-open", "is-closing");
    dayGameEl.hidden = true;
    dayGameEl.setAttribute("aria-hidden", "true");
    refreshDayPageDay(dayGamePlayDay);
    updateHomeDaySubtitle();
    updateDayProgressBars();
  }

  function openDayGame() {
    if (!dayGameEl || dayGameEl.classList.contains("is-open")) return;

    window.clearTimeout(dayGameCloseTimer);
    dayGameClosePending = false;
    if (dayGameDateEl) {
      dayGameDateEl.textContent =
        dayGamePlayDay + " " + getDayPageMonth(dayGamePlayMonthId).genitive;
    }

    const snapshot = getActiveDayWordSnapshot();
    if (snapshot) restoreDayGameSnapshot();
    else resetDayGameBoard();

    if (dayGameSnapshotHasEnteredLetters(snapshot)) prepareDayGameOpenFromEmpty();
    else clearDayGameOpenFromEmpty();

    setDayGameBoardRevealed(false, true);
    dayGameEl.hidden = false;
    dayGameEl.classList.remove("is-closing");
    dayGameEl.setAttribute("aria-hidden", "false");
    document.querySelector(".app")?.classList.add("is-day-game-open");
    layoutDayGame();

    requestAnimationFrame(() => {
      dayGameEl.classList.add("is-open");
      layoutDayGame();
      void playDayGameBoardFlip(true);
    });
  }

  function closeDayGame() {
    if (
      !dayGameEl ||
      (!dayGameEl.classList.contains("is-open") && !dayGameEl.classList.contains("is-closing"))
    ) {
      return;
    }
    if (dayGameAnimating || dayGameClosePending) return;

    saveDayGameSnapshot();
    window.clearTimeout(dayGameCloseTimer);
    dayGameClosePending = true;
    clearDayGameOpenFromEmpty();
    void playDayGameBoardFlip(false);
    dayGameEl.classList.add("is-closing");
    dayGameEl.classList.remove("is-open");
    document.querySelector(".app")?.classList.remove("is-day-game-open");
    const boardFlipMs =
      (ROWS + COLS - 2) * DAY_GAME_BOARD_FLIP_STAGGER_MS + DAY_GAME_BOARD_FLIP_MS;
    dayGameCloseTimer = window.setTimeout(
      finishDayGameClose,
      Math.max(DAY_PAGE_CLOSE_MS, boardFlipMs)
    );
  }

  function initDayGame() {
    if (!dayGameEl || !dayGameGridEl || !dayGameKbEl) return;

    buildDayGameGrid();
    buildDayGameKeyboard();
    updateDayGameActionKeys();

    dayGameBackEl?.addEventListener("click", () => {
      closeDayGame();
    });

    dayGameCheckEl?.addEventListener("pointerdown", (event) => {
      if (event.button != null && event.button !== 0) return;
      if (dayGameCheckEl.disabled) return;
      dayGameCheckEl.classList.add("is-pressed");
    });

    const clearCheckPressed = () => {
      dayGameCheckEl?.classList.remove("is-pressed");
    };
    dayGameCheckEl?.addEventListener("pointerup", clearCheckPressed);
    dayGameCheckEl?.addEventListener("pointercancel", clearCheckPressed);
    dayGameCheckEl?.addEventListener("pointerleave", clearCheckPressed);
    dayGameCheckEl?.addEventListener("click", () => {
      dayGameOnKey("✓");
    });

    window.addEventListener("resize", layoutDayGame);
  }

  function initRaffleCardPress() {
    document.addEventListener("pointerdown", (event) => {
      if (event.button != null && event.button !== 0) return;
      const drawCard = event.target.closest(".raffle-draw-card");
      const eventCard = event.target.closest(".raffle-event-card-wrap")
        ?.querySelector(".raffle-event-card");
      const card = drawCard || eventCard;
      if (!card) return;
      armRaffleCardPress(card, event.pointerId);
    });
  }

  function initRaffleCarousel() {
    const track = document.getElementById("raffle-cards-track");
    const carousel = document.getElementById("raffle-cards-carousel");
    const pagination = document.getElementById("raffle-cards-pagination");
    if (!track || !carousel || !pagination) return;

    track.innerHTML = RAFFLE_SLIDE_INDICES.map((cardIndex, slideIndex) =>
      raffleSlideMarkup(slideIndex, cardIndex)
    ).join("");

    pagination.innerHTML = Array.from({ length: RAFFLE_CARD_COUNT }, (_, index) => {
      const activeClass = index === 0 ? " is-active" : "";
      return (
        '<span class="raffle-cards-dot' +
        activeClass +
        '" data-dot-index="' +
        index +
        '"></span>'
      );
    }).join("");

    const slides = [...track.querySelectorAll(".raffle-cards-slide")];
    const wraps = [...track.querySelectorAll(".raffle-event-card-wrap")];
    const dots = [...pagination.querySelectorAll(".raffle-cards-dot")];
    let rafId = null;
    let scrollEndTimer = null;
    let lastHapticSlideIndex = null;

    function scrollToSlide(slideIndex, behavior = "auto") {
      const maxIndex = Math.max(0, slides.length - 1);
      const clamped = Math.max(0, Math.min(maxIndex, slideIndex));
      track.scrollTo({ left: clamped * RAFFLE_SLIDE_STEP, behavior });
    }

    function getNearestSlideIndex() {
      return Math.round(track.scrollLeft / RAFFLE_SLIDE_STEP);
    }

    function updateDots(realIndex) {
      dots.forEach((dot, index) => {
        dot.classList.toggle("is-active", index === realIndex);
      });
    }

    function updateCardTransforms() {
      const carouselRect = carousel.getBoundingClientRect();
      const centerX = carouselRect.left + carouselRect.width / 2;
      const slideStep = RAFFLE_SLIDE_STEP;

      wraps.forEach((wrap) => {
        if (wrap.dataset.participating === "true") return;

        const cardRect = wrap.getBoundingClientRect();
        const cardCenterX = cardRect.left + cardRect.width / 2;
        const offset = cardCenterX - centerX;
        const progress = Math.min(1, Math.abs(offset) / slideStep);
        const cardIndex = Number(
          wrap.querySelector(".raffle-event-card")?.dataset.cardIndex ?? 2
        );
        const centerRotate = RAFFLE_CENTER_ROTATIONS[cardIndex] ?? 0;
        const scale = 1 - progress * 0.1;
        const rotateDeg =
          centerRotate * (1 - progress) + (offset / slideStep) * 4;
        const translateY = progress * 48;
        const opacity = 1 - progress * 0.25;

        wrap.style.transform =
          "translateY(" +
          translateY +
          "px) rotate(" +
          rotateDeg +
          "deg) scale(" +
          scale +
          ")";
        wrap.style.opacity = String(opacity);
        wrap.style.filter = "none";
        wrap.style.zIndex = String(10 - Math.round(progress * 10));

        const visual = wrap.querySelector(".raffle-event-card__visual");
        if (visual) {
          const visualScale = 1 - progress * 0.1;
          visual.style.transform = "scale(" + visualScale + ")";
        }
      });

      const nearest = Math.max(0, Math.min(slides.length - 1, getNearestSlideIndex()));
      if (
        lastHapticSlideIndex !== null &&
        nearest !== lastHapticSlideIndex &&
        !raffleIntroRunning &&
        !raffleParticipateSession
      ) {
        triggerHaptic(HAPTIC_SELECTION_MS);
      }
      lastHapticSlideIndex = nearest;
      updateDots(nearest);
      updateRafflePaginationLabelOpacity();
    }

    function updateRafflePaginationLabelOpacity() {
      const label =
        raffleCardsPaginationLabelEl ?? document.getElementById("raffle-cards-pagination-label");
      if (!label) return;

      const block = document.querySelector(".raffle-cards-block");
      if (raffleIntroRunning || block?.classList.contains("is-intro-active")) {
        return;
      }

      const scrollProgress = track.scrollLeft / RAFFLE_SLIDE_STEP;
      const nearest = Math.max(
        0,
        Math.min(RAFFLE_SLIDE_INDICES.length - 1, Math.round(scrollProgress))
      );
      const legalCard = RAFFLE_CARDS[RAFFLE_SLIDE_INDICES[nearest]];
      const legal =
        legalCard?.sheetKind === "garant" && raffleGarantOwned
          ? legalCard.sheetBoughtDate
          : legalCard?.legal;
      if (legal) label.textContent = legal;

      const distanceFromSnap = Math.abs(scrollProgress - Math.round(scrollProgress));
      const opacity = 1 - Math.min(1, distanceFromSnap * 2);

      label.style.opacity = String(opacity);
    }

    function scheduleTransformUpdate() {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        updateCardTransforms();
      });
    }

    function handleScrollEnd() {
      updateCardTransforms();
    }

    function layoutRaffleCarousel() {
      slides.forEach((slide) => {
        slide.style.flexBasis = RAFFLE_SLIDE_STEP + "px";
        slide.style.width = RAFFLE_SLIDE_STEP + "px";
      });

      const currentSlide = getNearestSlideIndex();
      const targetSlide = Math.max(0, Math.min(slides.length - 1, currentSlide));
      scrollToSlide(targetSlide);
      updateCardTransforms();
    }

    track.addEventListener(
      "scroll",
      () => {
        if (raffleParticipateSession) return;
        unflipRaffleCardsOnScroll(carousel, wraps);
        scheduleTransformUpdate();
        clearTimeout(scrollEndTimer);
        scrollEndTimer = window.setTimeout(handleScrollEnd, 120);
      },
      { passive: true }
    );
    track.addEventListener("scrollend", handleScrollEnd);

    initRaffleCardFlip(carousel, wraps);

    raffleCarouselRefs = {
      carousel,
      track,
      slides,
      wraps,
      scrollToSlide,
      updateCardTransforms,
    };

    requestAnimationFrame(() => {
      layoutRaffleCarousel();
      scrollToSlide(0);
      updateCardTransforms();
    });
    window.addEventListener("resize", layoutRaffleCarousel);
  }

  function spawnPrizeParticles(stage, options = {}) {
    const opts = typeof options === "number" ? { particleScale: options } : options;
    const particleScale = opts.particleScale ?? 1;
    const sparkOnly = opts.sparkOnly ?? false;
    const randomOrigin = opts.randomOrigin ?? false;
    const originInsetX = opts.originInsetX ?? 12;
    const originSpanX = opts.originSpanX ?? 76;
    const originInsetY = opts.originInsetY ?? 18;
    const originSpanY = opts.originSpanY ?? 64;
    const distanceMin = opts.distanceMin ?? 28;
    const distanceRange = opts.distanceRange ?? 34;
    const angleSpread = opts.angleSpread ?? Math.PI * 1.25;
    const count = Math.floor((12 + Math.floor(Math.random() * 6)) * particleScale);

    for (let i = 0; i < count; i += 1) {
      const particle = document.createElement("span");
      const isSpark = sparkOnly || Math.random() > 0.55;
      particle.className = isSpark
        ? "win-progress__prize-particle win-progress__prize-particle--spark"
        : "win-progress__prize-particle";
      particle.setAttribute("aria-hidden", "true");

      const angle = -Math.PI / 2 + (Math.random() - 0.5) * angleSpread;
      const distance = distanceMin + Math.random() * distanceRange;
      const size = isSpark ? 4 + Math.random() * 4 : 6 + Math.random() * 5;

      if (randomOrigin) {
        particle.style.left = originInsetX + Math.random() * originSpanX + "%";
        particle.style.top = originInsetY + Math.random() * originSpanY + "%";
      }

      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.margin = `${-size / 2}px 0 0 ${-size / 2}px`;
      particle.style.background =
        PRIZE_PARTICLE_COLORS[Math.floor(Math.random() * PRIZE_PARTICLE_COLORS.length)];
      particle.style.setProperty("--tx", `${Math.cos(angle) * distance}px`);
      particle.style.setProperty("--ty", `${Math.sin(angle) * distance}px`);
      particle.style.animationDuration = `${0.7 + Math.random() * 0.45}s`;

      stage.appendChild(particle);
      particle.addEventListener(
        "animationend",
        () => {
          particle.remove();
        },
        { once: true }
      );
    }
  }

  function wigglePrize() {
    if (!isPrizeWiggleAllowed() || !isResultPageVisible()) return;

    const prize = getActivePrizeEl();
    const bottomWrap = getActivePrizeBottomWrap();
    const particlesEl = getActivePrizeParticlesEl();
    if (!prize || !particlesEl) return;

    prize.classList.remove("is-wiggling");
    void prize.offsetWidth;
    prize.classList.add("is-wiggling");
    spawnPrizeParticles(particlesEl);

    prize.addEventListener(
      "animationend",
      () => {
        prize.classList.remove("is-wiggling");
      },
      { once: true }
    );

    if (!bottomWrap) return;

    bottomWrap.classList.remove("is-wiggling");
    void bottomWrap.offsetWidth;
    bottomWrap.classList.add("is-wiggling");
    bottomWrap.addEventListener(
      "animationend",
      () => {
        bottomWrap.classList.remove("is-wiggling");
      },
      { once: true }
    );
  }

  function startPrizeIdleAnimation() {
    if (!isPrizeWiggleAllowed() || !isResultPageVisible()) return;
    if (prizeAnimTimer || prizeAnimStartTimer) return;

    prizeAnimStartTimer = window.setTimeout(() => {
      prizeAnimStartTimer = null;
      wigglePrize();
      prizeAnimTimer = window.setInterval(wigglePrize, PRIZE_WIGGLE_INTERVAL_MS);
    }, PRIZE_WIGGLE_INTERVAL_MS);
  }

  function clearPrizeParticles() {
    getActivePrizeParticlesEl()
      ?.querySelectorAll(".win-progress__prize-particle")
      .forEach((el) => {
        el.remove();
      });
  }

  function stopPrizeIdleAnimation() {
    if (prizeAnimStartTimer) {
      window.clearTimeout(prizeAnimStartTimer);
      prizeAnimStartTimer = null;
    }
    if (prizeAnimTimer) {
      window.clearInterval(prizeAnimTimer);
      prizeAnimTimer = null;
    }
    getActivePrizeEl()?.classList.remove("is-wiggling");
    getActivePrizeBottomWrap()?.classList.remove("is-wiggling");
    clearPrizeParticles();
  }

  function isPrizeProgressTooltipReady() {
    const progressEl = getActiveWinProgress();
    if (!progressEl || !isResultPageVisible()) return false;
    return !progressEl.classList.contains("win-progress--animating");
  }

  function getPrizeProgressTooltipText() {
    const app = document.querySelector(".app");
    if (app?.classList.contains("scenario-onboarding-result")) {
      return "Ещё 1 слово до приза";
    }
    if (isWordNotGuessedScenario()) {
      return "Ещё 4 слова до приза";
    }
    if (isFifthWordScenario()) {
      return "Ещё 5 слов до приза";
    }
    return "Ещё 3 слова до приза";
  }

  function clearPrizeProgressTooltipTimers() {
    if (prizeProgressTooltipTimer) {
      window.clearTimeout(prizeProgressTooltipTimer);
      prizeProgressTooltipTimer = null;
    }
    if (prizeProgressTooltipArmed) {
      document.removeEventListener(
        "pointerdown",
        handlePrizeProgressTooltipDismiss,
        true
      );
      prizeProgressTooltipArmed = false;
    }
  }

  function handlePrizeProgressTooltipDismiss(event) {
    if (!prizeProgressTooltipArmed) return;
    const col = getActiveWinProgress()?.querySelector(
      ".win-progress__col--prize"
    );
    if (col && col.contains(event.target)) return;
    void hidePrizeProgressTooltip();
  }

  function layoutPrizeProgressTooltip() {
    const tooltip = prizeProgressTooltipEl;
    const tail = prizeProgressTooltipTailEl;
    const body = prizeProgressTooltipBodyEl;
    const col = getActiveWinProgress()?.querySelector(
      ".win-progress__col--prize"
    );
    if (!tooltip || !tail || !body || !col || !frameEl || tooltip.hidden) {
      return;
    }

    const frameRect = frameEl.getBoundingClientRect();
    const colRect = col.getBoundingClientRect();
    const tailLeft =
      colRect.left +
      (colRect.width - PRIZE_TOOLTIP_TAIL_WIDTH_PX) / 2 -
      frameRect.left;
    const tailTop =
      colRect.top -
      PRIZE_TOOLTIP_GAP_PX -
      PRIZE_TOOLTIP_TAIL_HEIGHT_PX -
      frameRect.top;

    tail.style.left = `${tailLeft}px`;
    tail.style.top = `${tailTop}px`;

    const bodyWidth = body.offsetWidth;
    const bodyHeight = body.offsetHeight;
    const bodyLeft =
      tailLeft +
      PRIZE_TOOLTIP_TAIL_WIDTH_PX +
      PRIZE_TOOLTIP_BODY_TAIL_RIGHT_PX -
      bodyWidth;
    const bodyTop = tailTop - bodyHeight;

    body.style.left = `${bodyLeft}px`;
    body.style.top = `${bodyTop}px`;
  }

  function isPrizeProgressTooltipOpen() {
    return Boolean(
      prizeProgressTooltipEl &&
        !prizeProgressTooltipEl.hidden &&
        prizeProgressTooltipEl.classList.contains("is-visible")
    );
  }

  async function hidePrizeProgressTooltip() {
    prizeProgressTooltipToken += 1;
    clearPrizeProgressTooltipTimers();
    if (!prizeProgressTooltipEl || prizeProgressTooltipEl.hidden) return;

    prizeProgressTooltipEl.classList.remove("is-visible");
    prizeProgressTooltipEl.classList.add("is-hiding");
    const token = prizeProgressTooltipToken;
    await waitRaffleDelay(ONBOARDING_TOOLTIP_OUT_MS);
    if (token !== prizeProgressTooltipToken || !prizeProgressTooltipEl) return;
    prizeProgressTooltipEl.classList.remove("is-hiding");
    prizeProgressTooltipEl.hidden = true;
    prizeProgressTooltipEl.setAttribute("aria-hidden", "true");
    if (prizeProgressTooltipTextEl) prizeProgressTooltipTextEl.textContent = "";
    if (prizeProgressTooltipTailEl) {
      prizeProgressTooltipTailEl.style.left = "";
      prizeProgressTooltipTailEl.style.top = "";
    }
    if (prizeProgressTooltipBodyEl) {
      prizeProgressTooltipBodyEl.style.left = "";
      prizeProgressTooltipBodyEl.style.top = "";
    }
  }

  async function showPrizeProgressTooltip() {
    if (!prizeProgressTooltipEl || !prizeProgressTooltipTextEl) return;
    if (!isPrizeProgressTooltipReady()) return;

    await hidePrizeProgressTooltip();
    if (!isPrizeProgressTooltipReady()) return;
    const token = prizeProgressTooltipToken;

    prizeProgressTooltipTextEl.textContent = getPrizeProgressTooltipText();
    prizeProgressTooltipEl.hidden = false;
    prizeProgressTooltipEl.setAttribute("aria-hidden", "false");
    prizeProgressTooltipEl.classList.remove("is-hiding", "is-visible");
    layoutPrizeProgressTooltip();

    await new Promise((resolve) => requestAnimationFrame(resolve));
    if (token !== prizeProgressTooltipToken) return;
    if (!isPrizeProgressTooltipReady() || prizeProgressTooltipEl.hidden) return;

    layoutPrizeProgressTooltip();
    prizeProgressTooltipEl.classList.add("is-visible");

    prizeProgressTooltipTimer = window.setTimeout(() => {
      void hidePrizeProgressTooltip();
    }, ONBOARDING_TOOLTIP_MS);

    window.setTimeout(() => {
      if (!prizeProgressTooltipEl || prizeProgressTooltipEl.hidden) return;
      prizeProgressTooltipArmed = true;
      document.addEventListener(
        "pointerdown",
        handlePrizeProgressTooltipDismiss,
        true
      );
    }, 40);
  }

  function handlePrizeColumnClick(event) {
    const col = event.target.closest(".win-progress__col--prize");
    if (!col || !winProgressStageEl?.contains(col)) return;
    if (!isPrizeProgressTooltipReady()) return;
    if (isPrizeProgressTooltipOpen()) {
      void hidePrizeProgressTooltip();
      return;
    }
    void showPrizeProgressTooltip();
  }

  function scrollMainToTop(durationMs) {
    if (!mainEl || mainEl.scrollTop <= 0) return;

    const start = mainEl.scrollTop;
    const startTime = performance.now();

    function step(now) {
      const t = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      mainEl.scrollTop = Math.round(start * (1 - eased));
      if (t < 1) {
        requestAnimationFrame(step);
      } else {
        mainEl.scrollTop = 0;
        updateMainScrollFade();
      }
    }

    requestAnimationFrame(step);
  }

  function clearKeyboardHighlights() {
    kbEl?.querySelectorAll(".key").forEach((key) => {
      if (!key.classList.contains("key--action")) {
        key.classList.remove("absent", "present", "correct");
      }
    });
  }

  function resetWinProgress() {
    resetProgressStageToDefault();
    clearProgressAnimTimers();

    if (isFifthWordScenario()) {
      for (let i = 0; i < WIN_PROGRESS_WORDS.length; i += 1) {
        WIN_PROGRESS_WORDS[i] = FIFTH_WORD_PROGRESS_WORDS[i];
      }
    } else {
      WIN_PROGRESS_WORDS[0] = "АРТЕМ";
      for (let i = 1; i < WIN_PROGRESS_WORDS.length; i += 1) {
        WIN_PROGRESS_WORDS[i] = null;
      }
    }

    const progressEl = getActiveWinProgress();
    if (progressEl) {
      delete progressEl.dataset.fifthToPrize;
      progressEl.classList.remove("win-progress--animating");
      progressEl
        .querySelectorAll(
          ".win-progress__line-fill, .win-progress__badge-fill, .win-progress__badge-text, .win-progress__prize-anchor-fill"
        )
        .forEach((el) => {
          el.classList.remove("is-transitioning", "is-transitioning--slow");
        });
    }

    renderWinProgress();
    resetProgressStickers();
  }

  function unflipAllCells() {
    clearKeyboardHighlights();

    if (gridEl) {
      gridEl.style.setProperty("--mini-unflip-ms", MINI_UNFLIP_FLIP_MS + "ms");
    }

    for (let d = 0; d < MINI_UNFLIP_WAVE_COUNT; d += 1) {
      const delay = Math.round(d * MINI_UNFLIP_WAVE_STAGGER_MS);

      for (let row = 0; row < ROWS; row += 1) {
        const col = d - row;
        if (col < 0 || col >= COLS) continue;

        const cell = getCell(row, col);
        const inner = cell?.querySelector(".cell-inner");
        if (!inner?.classList.contains("flipped")) continue;

        window.setTimeout(() => {
          const front = cell.querySelector(".cell-front");
          const back = cell.querySelector(".cell-back");

          if (front) front.textContent = "";
          if (back) back.textContent = "";

          inner.classList.remove("flipped");

          window.setTimeout(() => {
            if (back) back.className = "cell-back";
            cell.classList.remove("filled", "error", "win-scale");
            cell.style.removeProperty("--win-col");
          }, MINI_UNFLIP_FLIP_MS);
        }, delay);
      }
    }
  }

  function stopConfetti() {
    if (confettiRafId !== null) {
      cancelAnimationFrame(confettiRafId);
      confettiRafId = null;
    }
    if (confettiEl) {
      confettiEl.classList.remove("is-playing");
      confettiEl.innerHTML = "";
    }
  }

  function stopSplashConfetti() {
    if (splashConfettiRafId !== null) {
      cancelAnimationFrame(splashConfettiRafId);
      splashConfettiRafId = null;
    }
    if (winSplashConfettiEl) {
      winSplashConfettiEl.innerHTML = "";
    }
  }

  function playConfettiInContainer(containerEl, options = {}) {
    if (!containerEl) return;

    const width = containerEl.clientWidth;
    const height = containerEl.clientHeight;
    if (!width || !height) return;

    const containerRect = containerEl.getBoundingClientRect();
    const topRect = options.topEl?.getBoundingClientRect();
    const bottomRect = options.bottomEl?.getBoundingClientRect();
    const radialBurst = options.mode === "radial";

    let spawnYMin = height * 0.12;
    let spawnYMax = height * 0.42;

    if (topRect && bottomRect) {
      spawnYMin = Math.max(0, topRect.bottom - containerRect.top - 16);
      spawnYMax = Math.min(
        height,
        bottomRect.top - containerRect.top + bottomRect.height * 0.6
      );
      if (spawnYMax <= spawnYMin) {
        spawnYMax = spawnYMin + 80;
      }
    }

    if (options.spawnYShiftRatio) {
      const shift = height * options.spawnYShiftRatio;
      spawnYMin = Math.min(height, spawnYMin + shift);
      spawnYMax = Math.min(height, spawnYMax + shift);
      if (spawnYMax <= spawnYMin) {
        spawnYMax = Math.min(height, spawnYMin + 80);
      }
    }

    let burstX = width / 2;
    let burstY = height * 0.35;
    if (radialBurst && options.originEl) {
      const originRect = options.originEl.getBoundingClientRect();
      burstX = originRect.left + originRect.width / 2 - containerRect.left;
      burstY = originRect.top + originRect.height / 2 - containerRect.top;
    }

    const spriteSrc = options.spriteSrc || "";
    const canvas = spriteSrc ? null : document.createElement("canvas");
    if (canvas) {
      canvas.width = width;
      canvas.height = height;
      containerEl.appendChild(canvas);
    }

    const ctx = canvas ? canvas.getContext("2d") : null;
    const particles = [];
    let lastFrameTime = performance.now();
    let localRafId = null;

    function setRaf(id) {
      localRafId = id;
      if (options.onRaf) options.onRaf(id);
    }

    function attachConfettiSprite(particle) {
      if (!spriteSrc) return;
      const size =
        options.spriteSizeMin +
        Math.random() * (options.spriteSizeMax - options.spriteSizeMin);
      particle.w = size;
      particle.h = size;
      const img = document.createElement("img");
      img.className = "raffle-buy-confetti__logo";
      img.src = spriteSrc;
      img.alt = "";
      img.draggable = false;
      img.style.width = size + "px";
      img.style.height = size + "px";
      containerEl.appendChild(img);
      particle.node = img;
    }

    function spawnParticle(side) {
      if (radialBurst) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (11 + Math.random() * 9) / 1.5;
        const particle = {
          x: burstX,
          y: burstY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          gravity: 0.08 + Math.random() * 0.05,
          drag: 0.94 + Math.random() * 0.03,
          rotation: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.5,
          w: 3 + Math.random() * 5,
          h: 5 + Math.random() * 9,
          color:
            CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
          life: 1,
          decay: 0.003 + Math.random() * 0.0025,
        };
        attachConfettiSprite(particle);
        particles.push(particle);
        return;
      }

      const y = spawnYMin + Math.random() * (spawnYMax - spawnYMin);
      const fromLeft = side === "left";
      const x = fromLeft ? 0 : width;
      const angle = fromLeft
        ? -Math.PI / 2 + Math.random() * (Math.PI / 3.5)
        : -Math.PI / 2 - Math.random() * (Math.PI / 3.5);
      const speed = CONFETTI_SPEED_MIN + Math.random() * CONFETTI_SPEED_RANGE;

      const particle = {
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        gravity: CONFETTI_GRAVITY_MIN + Math.random() * CONFETTI_GRAVITY_RANGE,
        drag: 1,
        rotation: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.4,
        w: 3 + Math.random() * 5,
        h: 5 + Math.random() * 9,
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        life: 1,
        decay: CONFETTI_DECAY_MIN + Math.random() * CONFETTI_DECAY_RANGE,
      };
      attachConfettiSprite(particle);
      particles.push(particle);
    }

    const particleCount = options.count ?? CONFETTI_COUNT;
    for (let i = 0; i < particleCount; i += 1) {
      spawnParticle(i % 2 === 0 ? "left" : "right");
    }

    function drawParticle(p) {
      if (p.node) {
        p.node.style.transform =
          "translate3d(" +
          (p.x - p.w / 2) +
          "px," +
          (p.y - p.h / 2) +
          "px,0) rotate(" +
          p.rotation +
          "rad)";
        p.node.style.opacity = String(Math.min(1, p.life * 1.4));
        return;
      }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = Math.min(1, p.life * 1.4);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }

    function tick(now) {
      const dt = Math.min((now - lastFrameTime) / (1000 / 60), 2.5);
      lastFrameTime = now;

      if (ctx) ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        if (p.drag < 1) {
          const dragFactor = Math.pow(p.drag, dt);
          p.vx *= dragFactor;
          p.vy *= dragFactor;
        }
        p.vy += p.gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rotation += p.spin * dt;
        p.life -= p.decay * dt;

        const edge = p.node ? p.w : 24;
        if (p.life <= 0 || p.y > height + edge || p.x < -edge || p.x > width + edge) {
          p.node?.remove();
          particles.splice(i, 1);
          continue;
        }

        drawParticle(p);
      }

      if (particles.length > 0) {
        setRaf(requestAnimationFrame(tick));
      } else if (options.onDone) {
        options.onDone();
      }
    }

    setRaf(requestAnimationFrame(tick));
  }

  function playConfetti() {
    const main = document.querySelector(".main");
    const gridArea = document.querySelector(".grid-area");
    const heroSlot = document.querySelector(".win-hero-slot");
    if (!confettiEl || !main) return;

    stopConfetti();
    confettiEl.classList.add("is-playing");
    playConfettiInContainer(confettiEl, {
      topEl: gridArea,
      bottomEl: heroSlot,
      onRaf(id) {
        confettiRafId = id;
      },
      onDone() {
        stopConfetti();
      },
    });
  }

  function playSplashConfetti() {
    stopSplashConfetti();
    playConfettiInContainer(winSplashConfettiEl, {
      mode: "radial",
      originEl: winSplashImageEl || winSplashImageAreaEl,
      onRaf(id) {
        splashConfettiRafId = id;
      },
      onDone() {
        stopSplashConfetti();
      },
    });
  }

  function playOnboardingResultConfetti() {
    if (!confettiEl) return;
    const gridArea = document.querySelector("#game-main .grid-area");
    const heroSlot = document.querySelector(".win-hero-slot");
    stopConfetti();
    confettiEl.classList.add("is-playing");
    playConfettiInContainer(confettiEl, {
      topEl: gridArea,
      bottomEl: heroSlot,
      spawnYShiftRatio: 0.2,
      onRaf(id) {
        confettiRafId = id;
      },
      onDone() {
        stopConfetti();
      },
    });
  }

  function waitMs(ms) {
    return new Promise((resolve) => {
      window.setTimeout(resolve, ms);
    });
  }

  function createSkipGate() {
    let resolveFn = null;
    let skipped = false;
    const promise = new Promise((resolve) => {
      resolveFn = resolve;
    });
    return {
      promise,
      get skipped() {
        return skipped;
      },
      trigger() {
        if (skipped) return;
        skipped = true;
        resolveFn("skip");
      },
    };
  }

  function getSplashTitleHtml(attempts) {
    const line2 = {
      1: "с 1 попытки",
      2: "со 2 попытки",
      3: "с 3 попытки",
      4: "с 4 попытки",
      5: "с 5 попытки",
      6: "с 6 попытки",
    }[attempts];

    return `Отгадали<br />${line2 || "с 1 попытки"}`;
  }

  function getSplashSubtitleText(attempts) {
    const ranges = {
      1: [85, 99],
      2: [75, 84],
      3: [60, 74],
      4: [40, 59],
      5: [25, 39],
      6: [40, 60],
    };
    const range = ranges[attempts] || ranges[4];
    const value = range[0] + Math.floor(Math.random() * (range[1] - range[0] + 1));

    if (attempts === 6) {
      return `Всего ${value}% игроков смогли отгадать это слово`;
    }

    return `Быстрее ${value}% игроков`;
  }

  function positionWinSplash() {
    if (!winSplashEl) return;
    if (dayWordResultSplashActive || passResultSplashActive) {
      winSplashEl.style.setProperty("--win-splash-top", "0px");
      winSplashEl.classList.add("is-day-word-result");
      return;
    }
    winSplashEl.classList.remove("is-day-word-result");
    const app = document.querySelector(".app");
    const navRow = document.querySelector(".nav-row");
    if (!app || !navRow) return;

    const appRect = app.getBoundingClientRect();
    const navRect = navRow.getBoundingClientRect();
    const top = Math.max(0, Math.round(navRect.top - appRect.top));
    winSplashEl.style.setProperty("--win-splash-top", `${top}px`);
  }

  function resetWinSplashClasses() {
    if (!winSplashEl) return;
    winSplashEl.classList.remove(
      "is-open",
      "is-fading-in",
      "is-fading-out",
      "is-content-in",
      "is-content-out",
      "is-title-in",
      "is-day-word-result",
      "win-splash--win",
      "win-splash--lose",
      "win-splash--day-lose",
      "win-splash--pass-lose",
      "win-splash--thematic",
      "win-splash--notify",
      "win-splash--tasks",
      "win-splash--day-chest",
      "win-splash--day-claim",
      "is-progress-tick",
      "is-claim-in",
      "is-claim-cta-out",
      "is-day-rewards",
      "is-day-rewards-in"
    );
    winSplashEl.style.removeProperty("--win-splash-title-gap");
    winSplashEl.style.removeProperty("--win-splash-subtitle-gap");
    clearWinSplashPatternFade();
  }

  function splashModeShowsPattern(mode) {
    return (
      mode === "win" ||
      mode === "day-lose" ||
      mode === "pass-lose" ||
      mode === "day-chest" ||
      mode === "day-claim"
    );
  }

  function winSplashShowsPattern() {
    return (
      Boolean(winSplashEl?.classList.contains("win-splash--win")) ||
      Boolean(winSplashEl?.classList.contains("win-splash--day-lose")) ||
      Boolean(winSplashEl?.classList.contains("win-splash--pass-lose")) ||
      Boolean(winSplashEl?.classList.contains("win-splash--day-chest")) ||
      Boolean(winSplashEl?.classList.contains("win-splash--day-claim"))
    );
  }

  function clearWinSplashPatternFade() {
    winSplashPatternFadeToken += 1;
    if (winSplashPatternFadeTimer) {
      window.clearTimeout(winSplashPatternFadeTimer);
      winSplashPatternFadeTimer = 0;
    }
    winSplashEl?.classList.remove("is-pattern-leaving", "is-pattern-out");
  }

  function fadeWinSplashPatternOut() {
    if (!winSplashEl) return;
    clearWinSplashPatternFade();
    const token = winSplashPatternFadeToken;
    winSplashEl.classList.add("is-pattern-leaving");
    winSplashEl.classList.remove("is-pattern-out");
    void winSplashEl.offsetWidth;
    winSplashEl.classList.add("is-pattern-out");
    winSplashPatternFadeTimer = window.setTimeout(() => {
      if (token !== winSplashPatternFadeToken) return;
      winSplashPatternFadeTimer = 0;
      winSplashEl?.classList.remove("is-pattern-leaving", "is-pattern-out");
    }, WIN_SPLASH_PATTERN_FADE_MS);
  }

  function setWinSplashMode(mode) {
    if (!winSplashEl) return;
    const patternWasVisible = winSplashShowsPattern();
    const patternWillShow = splashModeShowsPattern(mode);
    if (patternWasVisible && !patternWillShow) {
      winSplashEl.classList.add("is-pattern-leaving");
    } else if (patternWillShow) {
      clearWinSplashPatternFade();
    }
    winSplashEl.classList.toggle("win-splash--win", mode === "win");
    winSplashEl.classList.toggle("win-splash--lose", mode === "lose");
    winSplashEl.classList.toggle("win-splash--day-lose", mode === "day-lose");
    winSplashEl.classList.toggle("win-splash--pass-lose", mode === "pass-lose");
    winSplashEl.classList.toggle("win-splash--thematic", mode === "thematic");
    winSplashEl.classList.toggle("win-splash--notify", mode === "notify");
    winSplashEl.classList.toggle("win-splash--tasks", mode === "tasks");
    winSplashEl.classList.toggle("win-splash--day-chest", mode === "day-chest");
    winSplashEl.classList.toggle("win-splash--day-claim", mode === "day-claim");
    if (winSplashBodyWinEl) winSplashBodyWinEl.hidden = mode !== "win";
    if (winSplashBodyLoseEl) winSplashBodyLoseEl.hidden = mode !== "lose";
    if (winSplashBodyDayLoseEl) winSplashBodyDayLoseEl.hidden = mode !== "day-lose";
    if (winSplashBodyPassLoseEl) winSplashBodyPassLoseEl.hidden = mode !== "pass-lose";
    if (winSplashBodyThematicEl) {
      winSplashBodyThematicEl.hidden = mode !== "thematic";
    }
    if (winSplashBodyNotifyEl) {
      winSplashBodyNotifyEl.hidden = mode !== "notify";
    }
    if (winSplashBodyTasksEl) {
      winSplashBodyTasksEl.hidden = mode !== "tasks";
    }
    if (winSplashBodyDayChestEl) {
      winSplashBodyDayChestEl.hidden = mode !== "day-chest";
    }
    if (winSplashBodyDayClaimEl) {
      winSplashBodyDayClaimEl.hidden = mode !== "day-claim";
    }
    if (patternWasVisible && !patternWillShow) {
      fadeWinSplashPatternOut();
    }
  }

  function buildLoseAnswerCells() {
    if (!winSplashAnswerRowEl) return;

    winSplashAnswerRowEl.innerHTML = "";
    for (let col = 0; col < COLS; col += 1) {
      const cell = document.createElement("div");
      cell.className = "cell";
      cell.innerHTML =
        '<div class="cell-inner"><div class="cell-front"></div><div class="cell-back correct">' +
        (ANSWER[col] || "") +
        "</div></div>";
      winSplashAnswerRowEl.appendChild(cell);
    }
  }

  function layoutLoseAnswerRow() {
    if (!winSplashAnswerRowEl) return;

    const gap = 6;
    const availW = winSplashAnswerRowEl.clientWidth;
    if (availW <= 0) return;

    const cellSize = Math.max(
      1,
      Math.floor((availW - gap * (COLS - 1)) / COLS)
    );
    winSplashAnswerRowEl.style.setProperty("--cell-width", `${cellSize}px`);
    winSplashAnswerRowEl.style.setProperty("--cell-height", `${cellSize}px`);
  }

  function flipLoseAnswerCells() {
    if (!winSplashAnswerRowEl) {
      return Promise.resolve();
    }

    const inners = [
      ...winSplashAnswerRowEl.querySelectorAll(".cell-inner"),
    ];
    if (inners.length === 0) {
      return Promise.resolve();
    }

    return new Promise((resolve) => {
      let completed = 0;
      inners.forEach((inner, col) => {
        window.setTimeout(() => {
          inner.classList.add("flipped");
          window.setTimeout(() => {
            completed += 1;
            if (completed === inners.length) {
              resolve();
            }
          }, FLIP_DURATION_MS);
        }, col * FLIP_STAGGER_MS);
      });
    });
  }

  function hideWinSplash() {
    stopSplashConfetti();
    resetWinSplashClasses();
    if (winSplashEl) {
      winSplashEl.hidden = true;
      winSplashEl.setAttribute("aria-hidden", "true");
    }
    if (winSplashAnswerRowEl) {
      winSplashAnswerRowEl.innerHTML = "";
      winSplashAnswerRowEl.style.removeProperty("--cell-width");
      winSplashAnswerRowEl.style.removeProperty("--cell-height");
    }
    if (winSplashBodyWinEl) winSplashBodyWinEl.hidden = false;
    if (winSplashBodyLoseEl) winSplashBodyLoseEl.hidden = true;
    if (winSplashBodyDayLoseEl) winSplashBodyDayLoseEl.hidden = true;
    if (winSplashBodyThematicEl) winSplashBodyThematicEl.hidden = true;
    if (winSplashBodyNotifyEl) winSplashBodyNotifyEl.hidden = true;
    if (winSplashBodyTasksEl) winSplashBodyTasksEl.hidden = true;
    if (winSplashBodyDayChestEl) winSplashBodyDayChestEl.hidden = true;
    if (winSplashBodyDayClaimEl) winSplashBodyDayClaimEl.hidden = true;
    stopWinSplashPatternAnimation();
  }

  function fadeWinSplashIn() {
    return new Promise((resolve) => {
      if (!winSplashEl) {
        resolve();
        return;
      }

      winSplashEl.classList.remove("is-fading-out");
      winSplashEl.classList.add("is-open");
      void winSplashEl.offsetWidth;
      winSplashEl.classList.add("is-fading-in");
      startWinSplashPatternAnimation();

      window.setTimeout(resolve, WIN_SPLASH_FADE_MS);
    });
  }

  function fadeWinSplashOut() {
    return new Promise((resolve) => {
      if (!winSplashEl) {
        resolve();
        return;
      }

      winSplashEl.classList.remove("is-fading-in");
      winSplashEl.classList.add("is-fading-out");
      winSplashEl.classList.remove("is-open");

      const resultAtMs = Math.round(WIN_SPLASH_FADE_MS * WIN_SPLASH_RESULT_AT);
      window.setTimeout(resolve, resultAtMs);
      window.setTimeout(() => {
        hideWinSplash();
      }, WIN_SPLASH_FADE_MS);
    });
  }

  async function playThematicSplashAnimation(options = {}) {
    if (!winSplashEl) return;

    const { towardNext = false } = options;
    const skipGate = createSkipGate();
    const onSkip = (event) => {
      event.preventDefault();
      event.stopPropagation();
      skipGate.trigger();
    };

    setWinSplashMode("thematic");
    winSplashEl.classList.remove(
      "is-content-in",
      "is-content-out",
      "is-title-in",
      "is-progress-tick",
      "is-claim-in"
    );

    winSplashThematicSkipEl?.addEventListener("click", onSkip);

    try {
      requestAnimationFrame(() => {
        winSplashEl.classList.add("is-content-in");
      });

      await skipGate.promise;

      winSplashEl.classList.add("is-content-out");
      await waitMs(getSplashContentOutWaitMs(towardNext));
    } finally {
      winSplashThematicSkipEl?.removeEventListener("click", onSkip);
    }
  }

  function syncWinSplashNotifySubtitle(enabled, animate) {
    if (!winSplashNotifySubtitleEl) return;

    const html = enabled
      ? NOTIFY_SPLASH_SUBTITLE_ON
      : NOTIFY_SPLASH_SUBTITLE_OFF;

    if (!animate) {
      winSplashNotifySubtitleEl.classList.remove("is-swapping");
      winSplashNotifySubtitleEl.innerHTML = html;
      winSplashNotifyImageEl?.classList.remove("is-tilting");
      return;
    }

    if (winSplashNotifySubtitleEl._subtitleSwapToken) {
      winSplashNotifySubtitleEl._subtitleSwapToken += 1;
    } else {
      winSplashNotifySubtitleEl._subtitleSwapToken = 1;
    }
    const token = winSplashNotifySubtitleEl._subtitleSwapToken;

    if (winSplashNotifyImageEl) {
      winSplashNotifyImageEl.classList.remove("is-tilting");
      void winSplashNotifyImageEl.offsetWidth;
      winSplashNotifyImageEl.classList.add("is-tilting");
    }

    winSplashNotifySubtitleEl.classList.add("is-swapping");
    window.setTimeout(() => {
      if (winSplashNotifySubtitleEl._subtitleSwapToken !== token) return;
      winSplashNotifySubtitleEl.innerHTML = html;
      void winSplashNotifySubtitleEl.offsetWidth;
      winSplashNotifySubtitleEl.classList.remove("is-swapping");
    }, NOTIFY_SPLASH_SUBTITLE_SWAP_MS);
  }

  async function playNotifySplashAnimation(options = {}) {
    if (!winSplashEl) return;

    const { towardNext = false } = options;
    let toggleLocked = false;
    const skipGate = createSkipGate();
    const onContinue = (event) => {
      event.preventDefault();
      event.stopPropagation();
      skipGate.trigger();
    };
    const unlockNotifyToggle = () => {
      toggleLocked = false;
      if (winSplashNotifySwitchEl) {
        winSplashNotifySwitchEl.disabled = false;
      }
      winSplashNotifyImageEl?.classList.remove("is-tilting");
    };
    const onNotifyToggle = () => {
      if (toggleLocked) return;
      toggleLocked = true;
      if (winSplashNotifySwitchEl) {
        winSplashNotifySwitchEl.disabled = true;
      }
      syncWinSplashNotifySubtitle(
        Boolean(winSplashNotifySwitchEl?.checked),
        true
      );
      window.setTimeout(unlockNotifyToggle, NOTIFY_SPLASH_TILT_MS);
    };

    setWinSplashMode("notify");
    winSplashEl.classList.remove(
      "is-content-in",
      "is-content-out",
      "is-title-in",
      "is-progress-tick",
      "is-claim-in"
    );

    if (winSplashNotifySwitchEl) {
      winSplashNotifySwitchEl.checked = false;
      winSplashNotifySwitchEl.disabled = false;
    }
    toggleLocked = false;
    syncWinSplashNotifySubtitle(false, false);

    winSplashNotifyCtaEl?.addEventListener("click", onContinue);
    winSplashNotifySwitchEl?.addEventListener("change", onNotifyToggle);

    try {
      requestAnimationFrame(() => {
        winSplashEl.classList.add("is-content-in");
      });

      await skipGate.promise;

      winSplashEl.classList.add("is-content-out");
      await waitMs(getSplashContentOutWaitMs(towardNext));
    } finally {
      winSplashNotifyCtaEl?.removeEventListener("click", onContinue);
      winSplashNotifySwitchEl?.removeEventListener("change", onNotifyToggle);
      if (winSplashNotifySwitchEl) {
        winSplashNotifySwitchEl.disabled = false;
      }
      winSplashNotifyImageEl?.classList.remove("is-tilting");
    }
  }

  function cubicBezierEase(t, x1, y1, x2, y2) {
    const epsilon = 1e-6;

    function sampleCurveX(aT) {
      return (
        3 * x1 * (1 - aT) * (1 - aT) * aT +
        3 * x2 * (1 - aT) * aT * aT +
        aT * aT * aT
      );
    }

    function sampleCurveY(aT) {
      return (
        3 * y1 * (1 - aT) * (1 - aT) * aT +
        3 * y2 * (1 - aT) * aT * aT +
        aT * aT * aT
      );
    }

    function sampleCurveDerivativeX(aT) {
      return (
        3 * x1 * (1 - aT) * (1 - aT) +
        6 * (x2 - x1) * (1 - aT) * aT +
        3 * (1 - x2) * aT * aT
      );
    }

    let aT = t;
    for (let i = 0; i < 8; i += 1) {
      const x = sampleCurveX(aT) - t;
      if (Math.abs(x) < epsilon) break;
      const d = sampleCurveDerivativeX(aT);
      if (Math.abs(d) < epsilon) break;
      aT -= x / d;
    }

    return sampleCurveY(Math.min(1, Math.max(0, aT)));
  }

  function syncTasksSplashBadges() {
    if (winSplashTasksEnergyValueEl && energyBadgeValueEl) {
      winSplashTasksEnergyValueEl.textContent = energyBadgeValueEl.textContent;
    }
    if (winSplashTasksCoinValueEl) {
      winSplashTasksCoinValueEl.textContent = formatCoinBadgeValue(coinBalance);
    }
  }

  function resetTasksSplashCards() {
    if (!winSplashTasksListEl) return;

    winSplashTasksListEl.querySelectorAll(".tasks-splash-card").forEach((card) => {
      card.classList.remove("is-complete", "is-shimmer-ready");
      card.style.removeProperty("--tasks-shimmer-every");
      if (card._tasksShimmerTimer) {
        window.clearTimeout(card._tasksShimmerTimer);
        card._tasksShimmerTimer = 0;
      }
      const fill = card.querySelector(".tasks-splash-card__progress-fill");
      const left = card.querySelector(".tasks-splash-card__progress-left");
      const right = card.querySelector(".tasks-splash-card__progress-right");

      if (fill?.dataset.progressFrom) {
        fill.style.width = `${fill.dataset.progressFrom}%`;
      }

      if (left) {
        left.textContent = left.dataset.leftFrom || left.textContent;
        delete left.dataset.rollReady;
      }

      if (right) {
        if (right.dataset.countFrom && right.dataset.countTotal) {
          right.textContent = `${right.dataset.countFrom} / ${right.dataset.countTotal}`;
        }
        delete right.dataset.rollReady;
      }
    });
  }

  function ensureTasksRollHost(el, initialText) {
    if (!el) return null;
    if (el.dataset.rollReady === "1") {
      return el.querySelector(".tasks-splash-card__roll-track");
    }

    el.textContent = "";
    el.dataset.rollReady = "1";
    const track = document.createElement("span");
    track.className = "tasks-splash-card__roll-track";
    const item = document.createElement("span");
    item.className = "tasks-splash-card__roll-item";
    item.textContent = initialText;
    track.appendChild(item);
    el.appendChild(track);
    return track;
  }

  function rollTasksSplashText(el, nextText) {
    return new Promise((resolve) => {
      if (!el) {
        resolve();
        return;
      }

      const track = ensureTasksRollHost(el, el.textContent.trim() || nextText);
      if (!track) {
        resolve();
        return;
      }

      let current = track.querySelector(".tasks-splash-card__roll-item:last-child");
      if (!current) {
        current = document.createElement("span");
        current.className = "tasks-splash-card__roll-item";
        current.textContent = nextText;
        track.appendChild(current);
      }

      if (current.textContent === nextText) {
        resolve();
        return;
      }

      if (track.children.length > 1) {
        track.style.transition = "none";
        track.classList.remove("is-rolling");
        track.replaceChildren(current);
        void track.offsetWidth;
        track.style.transition = "";
      }

      const next = document.createElement("span");
      next.className = "tasks-splash-card__roll-item";
      next.textContent = nextText;
      track.appendChild(next);

      requestAnimationFrame(() => {
        track.classList.add("is-rolling");
      });

      const onEnd = (event) => {
        if (event.target !== track || event.propertyName !== "transform") return;
        track.removeEventListener("transitionend", onEnd);
        track.style.transition = "none";
        track.classList.remove("is-rolling");
        track.replaceChildren(next);
        void track.offsetWidth;
        track.style.transition = "";
        resolve();
      };

      track.addEventListener("transitionend", onEnd);
    });
  }

  function spawnTasksProgressTipSparks(fill) {
    const progress = fill?.closest(".tasks-splash-card__progress");
    if (!progress || !fill) return;

    const fillRect = fill.getBoundingClientRect();
    const hostRect = progress.getBoundingClientRect();
    if (!fillRect.width || !hostRect.width) return;

    const tipX = fillRect.right - hostRect.left;
    const tipY = fillRect.top + fillRect.height / 2 - hostRect.top;
    spawnTasksProgressOutwardSparks(progress, tipX, tipY, {
      count: 1 + Math.floor(Math.random() * 2),
      distanceMin: 6,
      distanceMax: 16,
    });
  }

  function spawnTasksProgressOutwardSparks(progress, x, y, opts = {}) {
    if (!progress) return;

    const count = opts.count ?? 2;
    const distanceMin = opts.distanceMin ?? 8;
    const distanceMax = opts.distanceMax ?? 18;

    for (let i = 0; i < count; i += 1) {
      const particle = document.createElement("span");
      particle.className =
        "win-progress__prize-particle win-progress__prize-particle--spark";
      particle.setAttribute("aria-hidden", "true");

      const side = Math.random() < 0.5 ? -1 : 1;
      const angle =
        side * (Math.PI / 2) + (Math.random() - 0.5) * (Math.PI * 0.7);
      const distance = distanceMin + Math.random() * (distanceMax - distanceMin);
      const size = 2 + Math.random() * 2.5;

      particle.style.left = `${x}px`;
      particle.style.top = `${y}px`;
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.margin = `${-size / 2}px 0 0 ${-size / 2}px`;
      particle.style.background =
        PRIZE_PARTICLE_COLORS[Math.floor(Math.random() * PRIZE_PARTICLE_COLORS.length)];
      particle.style.setProperty("--tx", `${Math.cos(angle) * distance}px`);
      particle.style.setProperty("--ty", `${Math.sin(angle) * distance}px`);
      particle.style.animationDuration = `${0.4 + Math.random() * 0.3}s`;

      progress.appendChild(particle);
      particle.addEventListener(
        "animationend",
        () => {
          particle.remove();
        },
        { once: true }
      );
    }
  }

  function runTasksSplashProgressSweep() {
    return new Promise((resolve) => {
      if (!winSplashTasksListEl) {
        resolve();
        return;
      }

      const progresses = [
        ...winSplashTasksListEl.querySelectorAll(".tasks-splash-card__progress"),
      ];
      if (!progresses.length) {
        resolve();
        return;
      }

      let remaining = progresses.length;
      const doneOne = () => {
        remaining -= 1;
        if (remaining <= 0) resolve();
      };

      progresses.forEach((progress) => {
        const fill = progress.querySelector(".tasks-splash-card__progress-fill");
        if (!fill) {
          doneOne();
          return;
        }

        const travelX = fill.offsetWidth;
        if (travelX <= 0) {
          doneOne();
          return;
        }

        progress
          .querySelectorAll(".tasks-splash-card__progress-sweep")
          .forEach((node) => node.remove());
        fill
          .querySelectorAll(".tasks-splash-card__progress-sweep")
          .forEach((node) => node.remove());

        const startX = fill.offsetLeft;
        const endX = startX + travelX;
        const sparkY = fill.offsetTop + fill.offsetHeight / 2;

        const spark = document.createElement("span");
        spark.className = "tasks-splash-card__progress-sweep is-running";
        spark.setAttribute("aria-hidden", "true");
        spark.style.left = `${startX}px`;
        spark.style.top = `${sparkY}px`;
        progress.appendChild(spark);

        const start = performance.now();
        let lastBurstAt = 0;
        let finished = false;

        const finish = () => {
          if (finished) return;
          finished = true;
          spark.remove();
          doneOne();
        };

        const tick = (now) => {
          if (finished) return;

          const t = Math.min(1, (now - start) / WIN_SPLASH_TASKS_SWEEP_MS);
          const x = startX + (endX - startX) * t;
          spark.style.left = `${x}px`;

          if (now - lastBurstAt >= 40) {
            lastBurstAt = now;
            spawnTasksProgressOutwardSparks(progress, x, sparkY, {
              count: 2 + Math.floor(Math.random() * 2),
              distanceMin: 8,
              distanceMax: 20,
            });
          }

          if (t < 1) {
            requestAnimationFrame(tick);
          } else {
            spawnTasksProgressOutwardSparks(progress, endX, sparkY, {
              count: 3,
              distanceMin: 10,
              distanceMax: 22,
            });
            finish();
          }
        };

        requestAnimationFrame(tick);
      });
    });
  }

  function runTasksSplashProgressTick() {
    return new Promise((resolve) => {
      if (!winSplashEl || !winSplashTasksListEl) {
        resolve();
        return;
      }

      const cards = [
        ...winSplashTasksListEl.querySelectorAll(".tasks-splash-card"),
      ];
      const animating = cards
        .map((card) => {
          const fill = card.querySelector(".tasks-splash-card__progress-fill");
          const left = card.querySelector(".tasks-splash-card__progress-left");
          const right = card.querySelector(".tasks-splash-card__progress-right");
          if (!fill?.dataset.progressTo) return null;
          return {
            card,
            fill,
            left,
            right,
            from: Number(fill.dataset.progressFrom) || 0,
            to: Number(fill.dataset.progressTo) || 0,
            countFrom: Number(right?.dataset.countFrom),
            countTo: Number(right?.dataset.countTo),
            countTotal: right?.dataset.countTotal || "",
            leftFrom: left?.dataset.leftFrom || "",
            leftTo: left?.dataset.leftTo || "",
            complete: card.dataset.tasksCard === "2",
          };
        })
        .filter(Boolean);

      winSplashEl.classList.add("is-progress-tick");

      animating.forEach((item) => {
        const rightStart =
          Number.isFinite(item.countFrom) && item.countTotal
            ? `${item.countFrom} / ${item.countTotal}`
            : item.right?.textContent?.trim() || "";
        const leftStart = item.leftFrom || item.left?.textContent?.trim() || "";

        if (item.right) {
          ensureTasksRollHost(item.right, rightStart);
          item.lastCount = item.countFrom;
        }
        if (item.left) {
          ensureTasksRollHost(item.left, leftStart);
          item.leftRolled = false;
        }

        item.fill.style.width = `${item.to}%`;
        if (item.complete) {
          item.rewardReady = false;
        }
      });

      const start = performance.now();
      const x1 = 0.45;
      const y1 = 1.45;
      const x2 = 0.8;
      const y2 = 1;
      let lastTipSparkAt = 0;

      function markRewardReady(item) {
        if (!item.complete || item.rewardReady) return;
        item.rewardReady = true;
        item.card.classList.add("is-complete");
        const sparksHost = item.card.querySelector("[data-tasks-sparks]");
        if (sparksHost) {
          spawnPrizeParticles(sparksHost, {
            sparkOnly: true,
            particleScale: 1,
            randomOrigin: true,
            originInsetX: 10,
            originSpanX: 80,
            originInsetY: 15,
            originSpanY: 70,
          });
        }

        if (item.card._tasksShimmerTimer) {
          window.clearTimeout(item.card._tasksShimmerTimer);
        }
        item.card.style.setProperty(
          "--tasks-shimmer-every",
          `${WIN_SPLASH_TASKS_SHIMMER_EVERY_MS}ms`
        );
        item.card._tasksShimmerTimer = window.setTimeout(() => {
          item.card.classList.add("is-shimmer-ready");
          item.card._tasksShimmerTimer = 0;
        }, WIN_SPLASH_TASKS_SHIMMER_DELAY_MS);
      }

      function tick(now) {
        const t = Math.min(1, (now - start) / WIN_SPLASH_TASKS_PROGRESS_MS);
        const eased = cubicBezierEase(t, x1, y1, x2, y2);

        if (now - lastTipSparkAt >= 55) {
          lastTipSparkAt = now;
          animating.forEach((item) => {
            spawnTasksProgressTipSparks(item.fill);
          });
        }

        animating.forEach((item) => {
          const progressPct = item.from + (item.to - item.from) * eased;

          if (
            item.right &&
            Number.isFinite(item.countFrom) &&
            Number.isFinite(item.countTo)
          ) {
            const value = Math.round(
              item.countFrom + (item.countTo - item.countFrom) * eased
            );
            if (value !== item.lastCount) {
              item.lastCount = value;
              void rollTasksSplashText(
                item.right,
                `${value} / ${item.countTotal}`
              );
            }
          }

          if (
            item.complete &&
            item.left &&
            item.leftTo &&
            !item.leftRolled &&
            eased >= 0.45
          ) {
            item.leftRolled = true;
            void rollTasksSplashText(item.left, item.leftTo);
          }

          if (item.complete && progressPct >= item.to) {
            markRewardReady(item);
          }
        });

        if (t < 1) {
          requestAnimationFrame(tick);
        } else {
          animating.forEach((item) => {
            markRewardReady(item);
          });
          Promise.all(
            animating.map(async (item) => {
              if (
                item.right &&
                Number.isFinite(item.countTo) &&
                item.countTotal
              ) {
                await rollTasksSplashText(
                  item.right,
                  `${item.countTo} / ${item.countTotal}`
                );
              }
              if (item.complete && item.left && item.leftTo && !item.leftRolled) {
                item.leftRolled = true;
                await rollTasksSplashText(item.left, item.leftTo);
              }
            })
          ).then(resolve);
        }
      }

      requestAnimationFrame(tick);
    });
  }

  async function playTasksProgressSplashAnimation() {
    if (!winSplashEl) return;

    const skipGate = createSkipGate();
    let claiming = false;

    const onClaim = async (event) => {
      event.preventDefault();
      event.stopPropagation();
      if (claiming || skipGate.skipped) return;
      claiming = true;
      winSplashEl.classList.add("is-claim-cta-out");

      const splashCoinIcon = winSplashTasksCoinBadgeEl?.querySelector(
        ".energy-badge__icon"
      );
      const coinFly = winSplashTasksClaimIconEl
        ? runCoinsToBadgeAnimation(winSplashTasksClaimIconEl, {
            targetIcon: splashCoinIcon,
          })
        : null;

      await (coinFly?.halfway ?? Promise.resolve());
      await (coinFly?.firstArrival ?? Promise.resolve()).then(() =>
        animateCoinBadgeCounter(TASK_REWARD_COIN_AMOUNT)
      );
      skipGate.trigger();
    };

    setWinSplashMode("tasks");
    winSplashEl.classList.remove(
      "is-content-in",
      "is-content-out",
      "is-title-in",
      "is-progress-tick",
      "is-claim-in",
      "is-claim-cta-out"
    );
    resetTasksSplashCards();
    syncTasksSplashBadges();

    winSplashTasksCtaEl?.addEventListener("click", onClaim);

    try {
      await new Promise((resolve) => {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            winSplashEl?.classList.add("is-content-in");
            resolve();
          });
        });
      });

      const progressAtMs = Math.round(
        WIN_SPLASH_TASKS_CONTENT_MS * WIN_SPLASH_TASKS_PROGRESS_AT
      );
      const buttonAtMs =
        WIN_SPLASH_TASKS_CONTENT_MS + WIN_SPLASH_TASKS_PROGRESS_DELAY_MS;

      await waitMs(progressAtMs);
      await runTasksSplashProgressSweep();
      const progressPromise = runTasksSplashProgressTick();

      await waitMs(
        Math.max(0, buttonAtMs - progressAtMs - WIN_SPLASH_TASKS_SWEEP_MS)
      );
      winSplashEl.classList.add("is-claim-in");

      await Promise.all([
        progressPromise,
        waitMs(WIN_SPLASH_TASKS_PROGRESS_MS),
      ]);

      await skipGate.promise;

      winSplashEl.classList.add("is-content-out");
      await waitMs(getSplashContentOutWaitMs(false));
    } finally {
      winSplashTasksCtaEl?.removeEventListener("click", onClaim);
    }
  }

  function willShowSecondarySplash() {
    if (!dayWordResultSplashActive) return false;
    return (
      isThematicWordEnabled() ||
      (isNotifySplashEnabled() &&
        Boolean(winSplashEl?.classList.contains("win-splash--win")))
    );
  }

  function willShowTasksProgressSplash() {
    if (dayWordResultSplashActive) return false;
    if (passResultSplashActive) {
      return passResultWon && isTasksProgressSplashEnabled();
    }
    return isTasksProgressSplashEnabled();
  }

  function willShowFollowUpSplash() {
    return willShowSecondarySplash() || willShowTasksProgressSplash();
  }

  function getSplashContentOutWaitMs(towardSecondary) {
    if (towardSecondary) {
      return Math.round(WIN_SPLASH_CONTENT_OUT_MS * WIN_SPLASH_SECONDARY_AT);
    }
    return Math.round(WIN_SPLASH_CONTENT_OUT_MS * WIN_SPLASH_RESULT_AT);
  }

  function shouldShowDayChestSplash() {
    if (!isPlayedDayWordWon()) return false;
    const guessed = getDayGuessedCount(dayGamePlayMonthId);
    return DAY_CHEST_MARKS.indexOf(guessed) !== -1;
  }

  function animateDayProgressCount(progressEl, subtitleEl, fromCount, toCount, month) {
    return new Promise((resolve) => {
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - start) / DAY_PROGRESS_COUNT_MS);
        const eased = 1 - Math.pow(1 - t, 3);
        const current = Math.round(fromCount + (toCount - fromCount) * eased);
        setDayProgressCount(progressEl, current);
        if (subtitleEl && month && subtitleEl.dataset.keepCount !== "1") {
          subtitleEl.textContent =
            current +
            " из " +
            month.days +
            " " +
            month.guessedWord +
            " дня отгадано";
        }
        if (t < 1) requestAnimationFrame(tick);
        else {
          setDayProgressCount(progressEl, toCount);
          resolve();
        }
      };
      requestAnimationFrame(tick);
    });
  }

  function animateDayProgressBar(progressEl, fromCount, toCount, max, subtitleEl, month) {
    if (!progressEl) return Promise.resolve();
    const fill = progressEl.querySelector(".game-home-day__fill");
    updateDayProgressEl(progressEl, fromCount, max);
    updateDayPageChests(progressEl, fromCount);
    if (!fill) {
      updateDayProgressEl(progressEl, toCount, max);
      updateDayPageChests(progressEl, toCount);
      return Promise.resolve();
    }

    fill.classList.add("is-animating");
    void fill.offsetWidth;
    fill.style.width = getDayProgressFillWidth(progressEl, toCount, max) + "px";

    const countPromise = animateDayProgressCount(
      progressEl,
      subtitleEl,
      fromCount,
      toCount,
      month
    );

    return Promise.all([
      countPromise,
      waitMs(WIN_SPLASH_TASKS_PROGRESS_MS),
    ]).then(() => {
      fill.classList.remove("is-animating");
      updateDayProgressEl(progressEl, toCount, max);
      updateDayPageChests(progressEl, toCount);
    });
  }

  function mountDayChestProgressBlock(fromCount, toCount) {
    if (!dayChestSplashProgressEl) return null;
    const source = document.querySelector("#day-page .day-page__rewards");
    if (!source) return null;
    dayChestSplashProgressEl.innerHTML = "";
    const clone = source.cloneNode(true);
    dayChestSplashProgressEl.appendChild(clone);
    const progressEl = clone.querySelector(".game-home-day__progress");
    const month = getDayPageMonth(dayGamePlayMonthId);
    updateDayProgressEl(progressEl, fromCount, month.days);
    updateDayPageChests(progressEl, fromCount);
    const subtitle = clone.querySelector(".day-page__rewards-subtitle");
    if (subtitle) {
      subtitle.dataset.keepCount = "1";
      subtitle.textContent =
        toCount +
        " из " +
        month.days +
        " " +
        month.guessedWord +
        " дня отгадано";
    }
    return { progressEl, subtitle, month };
  }

  function runDayProgressIncreaseSparks(progressEl, durationMs) {
    if (!progressEl) return Promise.resolve();
    const fill = progressEl.querySelector(".game-home-day__fill");
    if (!fill) return Promise.resolve();

    progressEl
      .querySelectorAll(".game-home-day__sweep")
      .forEach((node) => node.remove());

    const spark = document.createElement("span");
    spark.className = "game-home-day__sweep";
    spark.setAttribute("aria-hidden", "true");
    progressEl.appendChild(spark);

    return new Promise((resolve) => {
      const start = performance.now();
      let lastBurstAt = 0;
      let finished = false;

      const finish = () => {
        if (finished) return;
        finished = true;
        spark.remove();
        resolve();
      };

      const tick = (now) => {
        if (finished) return;
        const progressRect = progressEl.getBoundingClientRect();
        const fillRect = fill.getBoundingClientRect();
        const point = {
          x: fillRect.right - progressRect.left,
          y: fillRect.top + fillRect.height / 2 - progressRect.top,
          tx: 1,
          ty: 0,
        };
        spark.style.left = `${point.x}px`;
        spark.style.top = `${point.y}px`;

        if (now - lastBurstAt >= 56) {
          lastBurstAt = now;
          spawnDayProgressDirectedSparks(progressEl, point, {
            count: 2 + Math.floor(Math.random() * 2),
            distanceMin: 8,
            distanceMax: 20,
          });
        }

        if (now - start < durationMs) {
          requestAnimationFrame(tick);
        } else {
          spawnDayProgressDirectedSparks(progressEl, point, {
            count: 3,
            distanceMin: 10,
            distanceMax: 22,
          });
          finish();
        }
      };

      requestAnimationFrame(tick);
    });
  }

  function readDayClaimRewardsScale() {
    const rewards = document.querySelector(".day-claim-splash__rewards");
    if (!rewards) return 0.1;
    const transform = getComputedStyle(rewards).transform;
    if (!transform || transform === "none") return 1;
    return Number.parseFloat(transform.split("(")[1]) || 0.1;
  }

  let dayChestAppearPoint = null;

  function captureDayChestAppearPoint() {
    if (!dayChestSplashChestEl) return null;
    const rect = dayChestSplashChestEl.getBoundingClientRect();
    dayChestAppearPoint = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2 - 30,
    };
    return dayChestAppearPoint;
  }

  function applyDayChestStarAppearOrigin() {
    const point = captureDayChestAppearPoint();
    if (!point || !dayChestSplashStarEl) return;
    const rect = dayChestSplashStarEl.getBoundingClientRect();
    dayChestSplashStarEl.style.setProperty(
      "--day-chest-star-appear-x",
      point.x - (rect.left + rect.width / 2) + "px"
    );
    dayChestSplashStarEl.style.setProperty(
      "--day-chest-star-appear-y",
      point.y - (rect.top + rect.height / 2) + "px"
    );
  }

  function applyDayClaimRewardsAppearOrigin() {
    const rewards = document.querySelector(".day-claim-splash__rewards");
    const splash = rewards?.parentElement;
    const starRect = dayChestSplashStarEl?.getBoundingClientRect();
    const point = starRect
      ? {
          x: starRect.left + starRect.width / 2,
          y: starRect.top + starRect.height / 2,
        }
      : dayChestAppearPoint || captureDayChestAppearPoint();
    if (!point || !rewards || !splash) return;
    const splashRect = splash.getBoundingClientRect();
    rewards.style.transformOrigin =
      point.x -
      splashRect.left -
      rewards.offsetLeft +
      "px " +
      (point.y - splashRect.top - rewards.offsetTop) +
      "px";
  }

  function resetDayChestSplashVisuals() {
    dayChestAppearPoint = null;
    dayChestSplashStarEl?.style.removeProperty("--day-chest-star-appear-x");
    dayChestSplashStarEl?.style.removeProperty("--day-chest-star-appear-y");
    const rewardsEl = document.querySelector(".day-claim-splash__rewards");
    rewardsEl?.style.removeProperty("transform-origin");
    rewardsEl?.style.removeProperty("animation");
    rewardsEl?.style.removeProperty("transform");
    rewardsEl?.style.removeProperty("opacity");
    document.querySelectorAll(".day-claim-splash__value").forEach((valueEl) => {
      valueEl.style.removeProperty("opacity");
      valueEl.style.removeProperty("transform");
      valueEl.style.removeProperty("transition");
    });
    winSplashEl?.classList.remove("is-claim-cta-out", "is-claim-exit");
    dayChestSplashChestEl?.classList.remove("is-shaking", "is-opening");
    dayChestSplashStarEl?.classList.remove("is-in");
    if (dayChestSplashChestEl) {
      dayChestSplashChestEl.src = "assets/home-chest-closed.png?v=4";
    }
    if (winSplashDayClaimEnergyValueEl && energyBadgeValueEl) {
      winSplashDayClaimEnergyValueEl.textContent = energyBadgeValueEl.textContent;
    }
    if (winSplashDayClaimCoinValueEl) {
      winSplashDayClaimCoinValueEl.textContent = formatCoinBadgeValue(coinBalance);
    }
  }

  function dayChestSpringProgress(timeSec, stiffness, damping, mass) {
    const omega = Math.sqrt(stiffness / mass);
    const zeta = damping / (2 * Math.sqrt(stiffness * mass));
    if (zeta < 1) {
      const omegaD = omega * Math.sqrt(1 - zeta * zeta);
      return (
        1 -
        Math.exp(-zeta * omega * timeSec) *
          (Math.cos(omegaD * timeSec) +
            ((zeta * omega) / omegaD) * Math.sin(omegaD * timeSec))
      );
    }
    if (zeta === 1) {
      return 1 - Math.exp(-omega * timeSec) * (1 + omega * timeSec);
    }
    const root = Math.sqrt(zeta * zeta - 1);
    const r1 = -omega * (zeta - root);
    const r2 = -omega * (zeta + root);
    return 1 - (r2 * Math.exp(r1 * timeSec) - r1 * Math.exp(r2 * timeSec)) / (r2 - r1);
  }

  function animateDayClaimValuesOut() {
    const values = [...document.querySelectorAll(".day-claim-splash__value")];
    if (!values.length) return Promise.resolve();
    values.forEach((valueEl) => {
      valueEl.style.transition = "none";
    });
    const start = performance.now();
    return new Promise((resolve) => {
      const tick = (now) => {
        const elapsed = Math.min(DAY_CHEST_VALUE_OUT_MS, now - start);
        const progress = dayChestSpringProgress(
          elapsed / 1000,
          DAY_CHEST_VALUE_OUT_STIFFNESS,
          DAY_CHEST_VALUE_OUT_DAMPING,
          DAY_CHEST_VALUE_OUT_MASS
        );
        const opacity = Math.max(0, 1 - progress);
        const scale = 1 + (0.4 - 1) * progress;
        values.forEach((valueEl) => {
          valueEl.style.opacity = String(opacity);
          valueEl.style.transform = `scale(${scale})`;
        });
        if (elapsed < DAY_CHEST_VALUE_OUT_MS) {
          requestAnimationFrame(tick);
          return;
        }
        values.forEach((valueEl) => {
          valueEl.style.opacity = "0";
          valueEl.style.transform = "scale(0.4)";
        });
        resolve();
      };
      requestAnimationFrame(tick);
    });
  }

  function shakeDayChestPrize() {
    if (!dayChestSplashChestEl) return;
    if (dayChestSplashChestEl.classList.contains("is-shaking")) return;
    dayChestSplashChestEl.classList.add("is-shaking");
    window.setTimeout(() => {
      dayChestSplashChestEl.classList.remove("is-shaking");
    }, DAY_CHEST_SHAKE_MS);
  }

  function flyDayRewardFromPoint(startX, startY, targetIcon, src, count) {
    const ghost = document.createElement("img");
    ghost.src = src;
    ghost.alt = "";
    ghost.style.position = "fixed";
    ghost.style.left = startX + "px";
    ghost.style.top = startY + "px";
    ghost.style.width = "24px";
    ghost.style.height = "24px";
    ghost.style.opacity = "0";
    ghost.style.pointerEvents = "none";
    document.body.appendChild(ghost);
    return runCoinsToBadgeAnimation(ghost, {
      targetIcon,
      src,
      size: 24,
      count,
    }).firstArrival.finally(() => {
      ghost.remove();
    });
  }

  async function playDayChestRewardFlow() {
    if (!winSplashEl) return;

    const fromCount =
      dayProgressHeldCount != null
        ? dayProgressHeldCount
        : Math.max(0, getDayGuessedCount(dayGamePlayMonthId) - 1);
    const toCount = getDayGuessedCount(dayGamePlayMonthId);
    let openEnabled = false;
    let idleShakeTimer = 0;
    const openGate = createSkipGate();

    const scheduleIdleShake = (delayMs) => {
      window.clearTimeout(idleShakeTimer);
      idleShakeTimer = window.setTimeout(() => {
        if (!openEnabled) return;
        shakeDayChestPrize();
        scheduleIdleShake(DAY_CHEST_IDLE_SHAKE_MS);
      }, delayMs);
    };

    const onOpen = (event) => {
      if (!openEnabled) return;
      event.preventDefault();
      openGate.trigger();
    };

    resetDayChestSplashVisuals();
    const mounted = mountDayChestProgressBlock(fromCount, toCount);

    if (
      winSplashEl.classList.contains("is-content-in") &&
      !winSplashEl.classList.contains("is-content-out")
    ) {
      winSplashEl.classList.add("is-content-out");
      await waitMs(getSplashContentOutWaitMs(true));
    }

    setWinSplashMode("day-chest");
    winSplashEl.classList.remove(
      "is-content-in",
      "is-content-out",
      "is-title-in",
      "is-progress-tick",
      "is-claim-in",
      "is-day-rewards",
      "is-day-rewards-in"
    );

    dayChestKeepClosedMark = toCount;
    requestAnimationFrame(() => {
      winSplashEl.classList.add("is-content-in");
      if (mounted) {
        updateDayProgressEl(
          mounted.progressEl,
          fromCount,
          mounted.month.days
        );
        updateDayPageChests(mounted.progressEl, fromCount);
      }
    });
    await waitMs(WIN_SPLASH_CONTENT_MS);
    openEnabled = true;
    dayChestSplashOpenEl?.addEventListener("click", onOpen);
    scheduleIdleShake(DAY_CHEST_FIRST_SHAKE_MS);
    if (mounted) {
      runDayProgressSparks(mounted.progressEl);
      animateDayProgressBar(
        mounted.progressEl,
        fromCount,
        toCount,
        mounted.month.days,
        mounted.subtitle,
        mounted.month
      );
    }

    try {
      await openGate.promise;
    } finally {
      openEnabled = false;
      dayChestSplashOpenEl?.removeEventListener("click", onOpen);
      window.clearTimeout(idleShakeTimer);
    }

    dayChestKeepClosedMark = null;
    if (mounted) {
      updateDayPageChests(
        mounted.progressEl,
        getDayGuessedCount(dayGamePlayMonthId)
      );
    }
    if (dayChestSplashChestEl) {
      dayChestSplashChestEl.src = "assets/home-chest-open.png?v=2";
      dayChestSplashChestEl.classList.remove("is-opening", "is-shaking");
      void dayChestSplashChestEl.offsetWidth;
      dayChestSplashChestEl.classList.add("is-opening");
      window.setTimeout(() => {
        dayChestSplashChestEl.classList.remove("is-opening");
      }, DAY_CHEST_OPEN_MS);
    }
    applyDayChestStarAppearOrigin();
    if (dayChestSplashStarEl) void dayChestSplashStarEl.offsetWidth;
    dayChestSplashStarEl?.classList.add("is-in");
    await waitMs(DAY_CHEST_REWARDS_DELAY_MS);
    if (winSplashBodyDayClaimEl) winSplashBodyDayClaimEl.hidden = false;
    winSplashEl.classList.add("is-day-rewards");
    requestAnimationFrame(() => {
      applyDayClaimRewardsAppearOrigin();
      winSplashEl.classList.add("is-day-rewards-in");
    });

    await new Promise((resolve) => {
      const tick = () => {
        if (readDayClaimRewardsScale() >= 0.8) resolve();
        else requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });

    winSplashEl.classList.add("is-content-out");
    await waitMs(getSplashContentOutWaitMs(true));
    if (winSplashBodyDayChestEl) winSplashBodyDayChestEl.hidden = true;
    winSplashEl.classList.remove("is-content-out");
    winSplashEl.classList.add("win-splash--day-claim");
    winSplashEl.classList.remove("win-splash--day-chest");

    await new Promise((resolve) => {
      const rewards = document.querySelector(".day-claim-splash__rewards");
      let settled = false;
      const finish = () => {
        if (settled) return;
        settled = true;
        rewards?.removeEventListener("animationend", onEnd);
        resolve();
      };
      const onEnd = (event) => {
        if (event.target !== rewards) return;
        if (event.animationName !== "day-claim-splash-rewards-in") return;
        finish();
      };
      rewards?.addEventListener("animationend", onEnd);
      window.setTimeout(finish, DAY_CHEST_REWARDS_MS);
    });

    winSplashEl.classList.add("is-claim-in");
    await waitMs(WIN_SPLASH_TASKS_CONTENT_MS);

    await new Promise((resolve) => {
      const onClaim = (event) => {
        event.preventDefault();
        winSplashDayClaimCtaEl?.removeEventListener("click", onClaim);
        resolve();
      };
      winSplashDayClaimCtaEl?.addEventListener("click", onClaim);
    });

    winSplashEl.classList.add("is-claim-cta-out");
    animateDayClaimValuesOut();
    await waitMs(Math.round(DAY_CHEST_VALUE_OUT_MS * 0.5));

    dayProgressHeldCount = null;
    updateDayProgressBars();
    dayChestRewardFlyPromise = flyDayChestRewards();

    const flyTotalMs = TASK_COIN_BURST_MS + PRIZE_TO_TAB_MS;
    await waitMs(Math.round(flyTotalMs * DAY_CHEST_FLY_EXIT_AT));

    const rewardsEl = document.querySelector(".day-claim-splash__rewards");
    if (rewardsEl) {
      rewardsEl.style.animation = "none";
      rewardsEl.style.transform = "none";
      rewardsEl.style.opacity = "1";
      rewardsEl.style.transformOrigin = "center center";
      void rewardsEl.offsetWidth;
      rewardsEl.style.removeProperty("transform");
      rewardsEl.style.removeProperty("opacity");
    }
    winSplashEl.classList.add("is-claim-exit");
    await waitMs(DAY_CHEST_REWARD_EXIT_MS);
  }

  async function flyDayChestRewards() {
    const energyTarget =
      winSplashDayClaimEnergyBadgeEl?.querySelector(".energy-badge__icon") ||
      energyBadgeEl?.querySelector(".energy-badge__icon");
    const coinTarget =
      winSplashDayClaimCoinBadgeEl?.querySelector(".energy-badge__icon") ||
      coinBadgeEl?.querySelector(".energy-badge__icon");
    const energyStart =
      Number.parseInt(energyBadgeValueEl?.textContent || "0", 10) || 0;
    const flyJobs = [];

    if (dayClaimSplashEnergyEl) {
      flyJobs.push(
        runCoinsToBadgeAnimation(dayClaimSplashEnergyEl, {
          targetIcon: energyTarget,
          src: ENERGY_FLY_SRC,
          count: DAY_CHEST_REWARD_ENERGY,
        }).firstArrival.then(() =>
          animateEnergyBadgeTo(energyStart + DAY_CHEST_REWARD_ENERGY)
        )
      );
    }
    if (dayClaimSplashCoinsEl) {
      flyJobs.push(
        runCoinsToBadgeAnimation(dayClaimSplashCoinsEl, {
          targetIcon: coinTarget,
          src: COIN_FLY_SRC,
        }).firstArrival.then(() => animateCoinBadgeCounter(DAY_CHEST_REWARD_COINS))
      );
    }

    await Promise.all(flyJobs);
  }

  async function finishDayProgressAfterSplash() {
    if (dayProgressHeldCount == null) return;
    const fromCount = dayProgressHeldCount;
    const toCount = getDayGuessedCount(dayProgressHeldMonth);
    const month = getDayPageMonth(dayProgressHeldMonth);
    const progressEl = document.querySelector("#day-page .game-home-day__progress");
    const subtitle = document.querySelector("#day-page .day-page__rewards-subtitle");

    if (fromCount !== toCount && !shouldShowDayChestSplash()) {
      await animateDayProgressBar(
        progressEl,
        fromCount,
        toCount,
        month.days,
        subtitle,
        month
      );
    }

    dayProgressHeldCount = null;
    updateDayProgressBars();
  }

  async function finishSplashTowardResult(normalWordPromise, options = {}) {
    const { contentAlreadyOut = false } = options;

    stopSplashConfetti();

    const showSecondarySplash = willShowSecondarySplash();
    const showTasksSplash = willShowTasksProgressSplash();
    const showFollowUp = showSecondarySplash || showTasksSplash;

    if (showFollowUp) {
      if (
        !contentAlreadyOut &&
        winSplashEl?.classList.contains("is-content-in") &&
        !winSplashEl.classList.contains("is-content-out")
      ) {
        winSplashEl.classList.add("is-content-out");
        await waitMs(getSplashContentOutWaitMs(true));
      }

      if (showSecondarySplash && isThematicWordEnabled()) {
        await playThematicSplashAnimation({ towardNext: showTasksSplash });
      } else if (showSecondarySplash) {
        await playNotifySplashAnimation({ towardNext: showTasksSplash });
      }

      if (showTasksSplash) {
        await playTasksProgressSplashAnimation();
      }
    }

    if (dayWordResultSplashActive) {
      hideDayGameNow();
      if (shouldShowDayChestSplash()) {
        await playDayChestRewardFlow();
      }
    }

    if (passResultSplashActive) {
      hidePassGameNow();
    }

    const dayChestFlyPromise = dayChestRewardFlyPromise;
    dayChestRewardFlyPromise = null;

    if (dayWordResultSplashActive && shouldShowDayChestSplash()) {
      dayProgressHeldCount = null;
      dayChestKeepClosedMark = null;
      updateDayProgressBars();
    }

    await fadeWinSplashOut();

    if (dayWordResultSplashActive) {
      await waitMs(
        WIN_SPLASH_FADE_MS -
          Math.round(WIN_SPLASH_FADE_MS * WIN_SPLASH_RESULT_AT)
      );
      await flipHeldDayPageCell();
      if (dayChestFlyPromise) await dayChestFlyPromise;
      dayChestKeepClosedMark = null;
      updateDayProgressBars();
      await finishDayProgressAfterSplash();
      return;
    }

    if (passResultSplashActive) {
      await waitMs(
        WIN_SPLASH_FADE_MS -
          Math.round(WIN_SPLASH_FADE_MS * WIN_SPLASH_RESULT_AT)
      );
      if (passResultWon) animatePassHeading();
      return;
    }

    if (normalWordPromise) {
      await normalWordPromise;
    } else {
      await playNormalWordAnimation();
    }
  }

  async function playWinSplashAnimation() {
    if (!winSplashEl) return;

    const attempts = lastResultAttempts || 1;
    const skipGate = createSkipGate();
    const onSkip = () => skipGate.trigger();
    const detachSkip = () => {
      winSplashSkipEl?.removeEventListener("click", onSkip);
    };

    isAnimating = true;
    updateActionKeys();

    positionWinSplash();
    if (winSplashTitleEl) {
      winSplashTitleEl.innerHTML = getSplashTitleHtml(attempts);
    }
    if (winSplashSubtitleEl) {
      winSplashSubtitleEl.textContent = getSplashSubtitleText(attempts);
    }

    resetWinSplashClasses();
    positionWinSplash();
    setWinSplashMode("win");
    winSplashEl.hidden = false;
    winSplashEl.setAttribute("aria-hidden", "false");

    winSplashSkipEl?.addEventListener("click", onSkip);

    const raceSkip = async (ms) => {
      const result = await Promise.race([
        waitMs(ms).then(() => "done"),
        skipGate.promise,
      ]);
      return result === "skip";
    };

    const finishEarly = async (normalWordPromise) => {
      detachSkip();
      await finishSplashTowardResult(normalWordPromise);
    };

    try {
      const fadeInPromise = fadeWinSplashIn();
      if (
        (await Promise.race([
          fadeInPromise.then(() => "done"),
          skipGate.promise,
        ])) === "skip"
      ) {
        await finishEarly(null);
        return;
      }

      if (await raceSkip(WIN_SPLASH_CONTENT_DELAY_MS)) {
        await finishEarly(null);
        return;
      }

      const normalWordPromise =
        dayWordResultSplashActive || passResultSplashActive
          ? null
          : playNormalWordAnimation();

      requestAnimationFrame(() => {
        winSplashEl.classList.add("is-content-in");
      });

      const titleAtMs = Math.round(WIN_SPLASH_CONTENT_MS * WIN_SPLASH_TITLE_AT);
      const confettiAtMs = Math.round(
        WIN_SPLASH_CONTENT_MS * WIN_SPLASH_CONFETTI_AT
      );

      if (await raceSkip(confettiAtMs)) {
        await finishEarly(normalWordPromise);
        return;
      }

      playSplashConfetti();

      if (await raceSkip(Math.max(0, titleAtMs - confettiAtMs))) {
        await finishEarly(normalWordPromise);
        return;
      }

      winSplashEl.classList.add("is-title-in");

      if (await raceSkip(WIN_SPLASH_TITLE_MS)) {
        await finishEarly(normalWordPromise);
        return;
      }

      await skipGate.promise;
      detachSkip();

      winSplashEl.classList.add("is-content-out");
      stopSplashConfetti();
      await waitMs(getSplashContentOutWaitMs(willShowFollowUpSplash()));

      await finishSplashTowardResult(normalWordPromise, {
        contentAlreadyOut: true,
      });
    } finally {
      detachSkip();
    }
  }

  async function playLoseSplashAnimation() {
    if (!winSplashEl) return;

    const skipGate = createSkipGate();
    const onSkip = () => skipGate.trigger();
    const detachSkip = () => {
      winSplashEl.removeEventListener("click", onSkip);
    };
    const flipTotalMs =
      (COLS - 1) * FLIP_STAGGER_MS + FLIP_DURATION_MS;

    isAnimating = true;
    updateActionKeys();

    resetWinSplashClasses();
    positionWinSplash();
    setWinSplashMode("lose");
    buildLoseAnswerCells();

    winSplashEl.hidden = false;
    winSplashEl.setAttribute("aria-hidden", "false");
    layoutLoseAnswerRow();

    winSplashEl.addEventListener("click", onSkip);

    const raceSkip = async (ms) => {
      const result = await Promise.race([
        waitMs(ms).then(() => "done"),
        skipGate.promise,
      ]);
      return result === "skip";
    };

    const finishEarly = async (normalWordPromise) => {
      detachSkip();
      await finishSplashTowardResult(normalWordPromise);
    };

    try {
      const fadeInPromise = fadeWinSplashIn();
      if (
        (await Promise.race([
          fadeInPromise.then(() => "done"),
          skipGate.promise,
        ])) === "skip"
      ) {
        await finishEarly(null);
        return;
      }

      if (await raceSkip(WIN_SPLASH_CONTENT_DELAY_MS)) {
        await finishEarly(null);
        return;
      }

      const normalWordPromise = dayWordResultSplashActive
        ? null
        : playNormalWordAnimation();

      requestAnimationFrame(() => {
        layoutLoseAnswerRow();
        winSplashEl.classList.add("is-content-in");
      });

      if (await raceSkip(WIN_SPLASH_CONTENT_MS)) {
        await finishEarly(normalWordPromise);
        return;
      }

      if (await raceSkip(LOSE_SPLASH_FLIP_DELAY_MS)) {
        await finishEarly(normalWordPromise);
        return;
      }

      flipLoseAnswerCells();

      if (await raceSkip(flipTotalMs)) {
        await finishEarly(normalWordPromise);
        return;
      }

      await skipGate.promise;
      detachSkip();

      winSplashEl.classList.add("is-content-out");
      await waitMs(getSplashContentOutWaitMs(willShowFollowUpSplash()));

      await finishSplashTowardResult(normalWordPromise, {
        contentAlreadyOut: true,
      });
    } finally {
      detachSkip();
    }
  }

  async function playDayWordLoseSplashAnimation() {
    if (!winSplashEl) return false;

    let retried = false;
    const choiceGate = createSkipGate();
    const onRetry = () => {
      if (!buyDayWordRetry(dayGamePlayMonthId, dayGamePlayDay)) return;
      retried = true;
      dayCellFlipHold = null;
      choiceGate.trigger();
    };
    const onSkip = () => choiceGate.trigger();
    const detach = () => {
      winSplashDayLoseRetryEl?.removeEventListener("click", onRetry);
      winSplashDayLoseSkipEl?.removeEventListener("click", onSkip);
    };

    isAnimating = true;
    updateActionKeys();

    resetWinSplashClasses();
    positionWinSplash();
    setWinSplashMode("day-lose");
    syncCoinBadgeValue();
    winSplashEl.hidden = false;
    winSplashEl.setAttribute("aria-hidden", "false");

    winSplashDayLoseRetryEl?.addEventListener("click", onRetry);
    winSplashDayLoseSkipEl?.addEventListener("click", onSkip);

    const raceChoice = async (ms) => {
      const result = await Promise.race([
        waitMs(ms).then(() => "done"),
        choiceGate.promise,
      ]);
      return result === "skip";
    };

    try {
      const fadeInPromise = fadeWinSplashIn();
      if (
        (await Promise.race([
          fadeInPromise.then(() => "done"),
          choiceGate.promise,
        ])) === "skip"
      ) {
        detach();
        if (retried) {
          await closeDayWordLoseSplashForRetry();
          return true;
        }
        await finishSplashTowardResult(null);
        return false;
      }

      if (await raceChoice(WIN_SPLASH_CONTENT_DELAY_MS)) {
        detach();
        if (retried) {
          await closeDayWordLoseSplashForRetry();
          return true;
        }
        await finishSplashTowardResult(null);
        return false;
      }

      requestAnimationFrame(() => {
        winSplashEl.classList.add("is-content-in");
      });

      const titleAtMs = Math.round(WIN_SPLASH_CONTENT_MS * WIN_SPLASH_TITLE_AT);

      if (await raceChoice(titleAtMs)) {
        detach();
        if (retried) {
          await closeDayWordLoseSplashForRetry();
          return true;
        }
        await finishSplashTowardResult(null);
        return false;
      }

      winSplashEl.classList.add("is-title-in");

      if (await raceChoice(WIN_SPLASH_TITLE_MS)) {
        detach();
        if (retried) {
          await closeDayWordLoseSplashForRetry();
          return true;
        }
        await finishSplashTowardResult(null);
        return false;
      }

      await choiceGate.promise;
      detach();

      if (retried) {
        await closeDayWordLoseSplashForRetry();
        return true;
      }

      winSplashEl.classList.add("is-content-out");
      await waitMs(getSplashContentOutWaitMs(willShowFollowUpSplash()));
      await finishSplashTowardResult(null, {
        contentAlreadyOut: true,
      });
      return false;
    } finally {
      detach();
    }
  }

  async function closeDayWordLoseSplashForRetry() {
    if (!winSplashEl) return;
    if (
      winSplashEl.classList.contains("is-content-in") &&
      !winSplashEl.classList.contains("is-content-out")
    ) {
      winSplashEl.classList.add("is-content-out");
      await waitMs(getSplashContentOutWaitMs(false));
    }
    void fadeWinSplashOut();
    await waitMs(WIN_SPLASH_FADE_MS);
    await waitMs(DAY_GAME_RETRY_CLEAR_DELAY_MS);
    await playDayGameRetryClearFlip();
  }

  function playWinHeroAnimation(word) {
    return new Promise((resolve) => {
      const app = document.querySelector(".app");
      if (!app) {
        resolve();
        return;
      }

      isAnimating = true;
      updateActionKeys();

      if (word) {
        if (isFifthWordScenario()) {
          animateFifthWordProgress();
        } else {
          animateWinProgress(word);
        }
      }

      app.classList.add("is-animating-win-hero");

      requestAnimationFrame(() => {
        app.classList.add("scenario-win-hero");
      });

      window.setTimeout(() => {
        app.classList.remove("is-animating-win-hero");
        isAnimating = false;
        updateActionKeys();
        resolve();
      }, WIN_HERO_MS);
    });
  }

  function getGridVisualRect() {
    if (!gridEl) return null;
    const firstCell = gridEl.querySelector(".cell");
    const lastCell = gridEl.querySelector(".grid-row:last-child .cell:last-child");
    if (!firstCell || !lastCell) return null;
    const firstRect = firstCell.getBoundingClientRect();
    const lastRect = lastCell.getBoundingClientRect();
    return {
      top: firstRect.top,
      left: firstRect.left,
      width: lastRect.right - firstRect.left,
      height: lastRect.bottom - firstRect.top,
    };
  }

  function clearGridFlipTransform() {
    if (!gridEl) return;
    gridEl.style.removeProperty("transition");
    gridEl.style.removeProperty("transform");
  }

  function playNormalWordAnimation() {
    return new Promise((resolve) => {
      const app = document.querySelector(".app");
      const main = document.querySelector(".main");
      if (!app || !kbEl || !main) {
        resolve();
        return;
      }

      isAnimating = true;
      updateActionKeys();

      const gridArea =
        document.querySelector("#game-main .grid-area") ??
        document.querySelector(".grid-area");
      if (gridArea) {
        savedGameCellWidth = gridArea.style.getPropertyValue("--cell-width");
        savedGameCellHeight = gridArea.style.getPropertyValue("--cell-height");
      }

      const mainRect = main.getBoundingClientRect();
      const kbRect = kbEl.getBoundingClientRect();
      const frameRect = frameEl?.getBoundingClientRect();
      const firstGridRect = getGridVisualRect();
      const kbBottom = mainRect.bottom - kbRect.bottom;
      const kbHide = frameRect
        ? frameRect.bottom - kbRect.top + kbEl.offsetHeight
        : kbEl.offsetHeight + 200;

      app.style.setProperty("--kb-bottom", `${kbBottom}px`);
      app.style.setProperty("--kb-hide-y", `${kbHide}px`);
      app.classList.add("keyboard-detached");

      if (winPanelEl) {
        winPanelEl.hidden = false;
        syncActivePrizePosition();
        if (!isFifthWordScenario()) {
          startPrizeIdleAnimation();
        }
        requestAnimationFrame(() => {
          syncActivePrizePosition();
        });
        const panelOffset = winPanelEl.offsetHeight;
        app.style.setProperty("--win-panel-offset", `${panelOffset}px`);
      }

      void kbEl.offsetHeight;
      layoutMiniGrid();

      const lastGridRect = getGridVisualRect();
      if (gridEl && firstGridRect && lastGridRect) {
        const dx = firstGridRect.left - lastGridRect.left;
        const dy = firstGridRect.top - lastGridRect.top;
        gridEl.style.transition = "none";
        gridEl.style.transform = `translate(${dx}px, ${dy}px)`;
        void gridEl.offsetWidth;
      }

      app.classList.add("is-animating-normal-word");
      if (app.classList.contains("scenario-onboarding-result")) {
        setOnboardingBadgeDisplay();
      }

      requestAnimationFrame(() => {
        if (gridEl) {
          gridEl.style.removeProperty("transition");
          gridEl.style.transform = "none";
        }
        app.classList.add("scenario-normal-word");
      });

      window.setTimeout(() => {
        app.classList.remove("is-animating-normal-word");
        clearGridFlipTransform();
        isAnimating = false;
        updateActionKeys();
        layoutMiniGrid();
        updateMainScrollFade();
        resolve();
      }, NORMAL_WORD_MS);
    });
  }

  function playReverseWinHeroAnimation() {
    return new Promise((resolve) => {
      const app = document.querySelector(".app");
      if (!app) {
        resolve();
        return;
      }

      isAnimating = true;
      updateActionKeys();
      stopConfetti();
      stopPrizeIdleAnimation();
      void hidePrizeProgressTooltip();
      scrollMainToTop(WIN_HERO_MS);

      board = Array.from({ length: ROWS }, () => Array(COLS).fill(""));
      submittedWords.length = 0;
      curRow = 0;
      curCol = 0;

      unflipAllCells();

      app.classList.add("is-animating-reverse-win-hero");

      requestAnimationFrame(() => {
        app.classList.remove("scenario-win-hero");
      });

      window.setTimeout(() => {
        app.classList.remove("is-animating-reverse-win-hero");
        isAnimating = false;
        updateActionKeys();
        resolve();
      }, WIN_HERO_MS);
    });
  }

  function playReverseNormalWordAnimation() {
    return new Promise((resolve) => {
      closeResultSheet({ animateClose: false });
      void hidePrizeProgressTooltip();
      const app = document.querySelector(".app");
      if (!app || !kbEl) {
        resolve();
        return;
      }

      const gridArea = document.querySelector(".grid-area");
      if (gridArea) {
        if (savedGameCellWidth && savedGameCellHeight) {
          gridArea.style.setProperty("--cell-width", savedGameCellWidth);
          gridArea.style.setProperty("--cell-height", savedGameCellHeight);
        } else {
          updateLayout({ force: true, gameMode: true });
        }
      }

      const firstGridRect = getGridVisualRect();

      app.style.setProperty("--reverse-kb-reserve", `${kbEl.offsetHeight}px`);
      if (gridEl) {
        gridEl.style.transition = "none";
      }
      app.classList.add("is-animating-reverse-normal-word");

      const lastGridRect = getGridVisualRect();
      if (gridEl && firstGridRect && lastGridRect) {
        const dx = firstGridRect.left - lastGridRect.left;
        const dy = firstGridRect.top - lastGridRect.top;
        gridEl.style.transform = `translate(${dx}px, ${dy}px)`;
        void gridEl.offsetWidth;
      }

      requestAnimationFrame(() => {
        if (gridEl) {
          gridEl.style.removeProperty("transition");
          gridEl.style.transform = "none";
        }
        app.classList.add("is-returning-to-game");
      });

      window.setTimeout(() => {
        app.classList.remove(
          "is-animating-reverse-normal-word",
          "is-returning-to-game",
          "scenario-normal-word"
        );
        app.style.removeProperty("--reverse-kb-reserve");
        clearGridFlipTransform();

        if (winPanelEl) {
          winPanelEl.hidden = true;
        }

        setMainScrollable(false);
        resolve();
      }, REVERSE_NORMAL_WORD_MS);
    });
  }

  function resetGameState() {
    closeResultSheet({ animateClose: false });
    const app = document.querySelector(".app");
    app?.classList.remove(
      "scenario-normal-word",
      "scenario-win-hero",
      "scenario-thematic-word",
      "scenario-word-not-guessed",
      "scenario-onboarding-result",
      "keyboard-detached",
      "is-animating-reverse-win-hero",
      "is-animating-reverse-normal-word",
      "is-returning-to-game"
    );
    app?.style.removeProperty("--kb-bottom");
    app?.style.removeProperty("--kb-hide-y");
    app?.style.removeProperty("--win-panel-offset");
    app?.style.removeProperty("--reverse-kb-reserve");

    curRow = 0;
    curCol = 0;
    gameOver = false;
    isWordNotGuessedActive = false;
    lastResultAttempts = null;
    board = Array.from({ length: ROWS }, () => Array(COLS).fill(""));
    submittedWords.length = 0;

    for (let row = 0; row < ROWS; row += 1) {
      for (let col = 0; col < COLS; col += 1) {
        const cell = getCell(row, col);
        if (!cell) continue;

        cell.classList.remove("filled", "error", "win-scale");
        cell.style.removeProperty("--win-col");

        const front = cell.querySelector(".cell-front");
        const back = cell.querySelector(".cell-back");
        const inner = cell.querySelector(".cell-inner");

        if (front) front.textContent = "";
        if (back) {
          back.textContent = "";
          back.className = "cell-back";
        }
        inner?.classList.remove("flipped");
      }
    }

    kbEl?.querySelectorAll(".key").forEach((key) => {
      if (!key.classList.contains("key--action")) {
        key.classList.remove("absent", "present", "correct");
      }
    });

    stopPrizeIdleAnimation();
    void hidePrizeProgressTooltip();
    clearOnboardingResultChrome();
    resetWinProgress();
    applyWinResultContent();
    isAnimating = false;
    updateLayout();
    updateActionKeys();
    updateMainScrollFade();
  }

  async function playAgain() {
    const app = document.querySelector(".app");
    if (app?.classList.contains("scenario-onboarding-result")) {
      void closeOnboarding();
      return;
    }
    if (isAnimating || !app?.classList.contains("scenario-normal-word")) return;

    await playReverseWinHeroAnimation();
    await playReverseNormalWordAnimation();
    resetGameState();
  }

  function revealRow(row) {
    const guess = board[row].join("");
    const status = evaluateGuess(guess);
    isAnimating = true;
    updateActionKeys();

    return new Promise((resolve) => {
      let completed = 0;

      status.forEach((state, col) => {
        const cell = getCell(row, col);
        if (!cell) return;

        const back = cell.querySelector(".cell-back");
        const inner = cell.querySelector(".cell-inner");

        if (back) {
          back.textContent = guess[col];
          back.className = `cell-back ${state}`;
        }

        window.setTimeout(() => {
          inner?.classList.add("flipped");

          window.setTimeout(() => {
            completed += 1;
            if (completed === COLS) {
              for (let c = 0; c < COLS; c++) {
                updateKeyboardKey(guess[c], status[c]);
              }
              window.setTimeout(() => {
                isAnimating = false;
                updateActionKeys();
                resolve(guess === ANSWER);
              }, 120);
            }
          }, FLIP_DURATION_MS);
        }, col * FLIP_STAGGER_MS);
      });
    });
  }

  async function submitRow() {
    if (curCol < COLS || gameOver || isAnimating) return;

    const guess = board[curRow].join("");

    if (submittedWords.includes(guess)) {
      shakeRow(curRow);
      showRowError(curRow);
      window.setTimeout(() => clearRowError(curRow), 600);
      return;
    }

    commitProfileSettingsIfNeeded();

    submittedWords.push(guess);
    const won = await revealRow(curRow);

    if (won) {
      gameOver = true;
      lastResultAttempts = curRow + 1;
      if (dayWordSessionActive) setTodayWordResult("won");
      applyWinResultContent();
      await playWinScaleAnimation(curRow);
      await playWinSplashAnimation();
      await playWinHeroAnimation(guess);
      updateActionKeys();
      return;
    }

    curRow += 1;
    curCol = 0;

    if (curRow >= ROWS) {
      gameOver = true;
      isWordNotGuessedActive = true;
      lastResultAttempts = null;
      if (dayWordSessionActive) setTodayWordResult("lost");
      prepareWordNotGuessedProgress();
      applyWinResultContent();
      await playLoseSplashAnimation();
      await playWinHeroAnimation(null);
      updateActionKeys();
      return;
    }

    updateActionKeys();
  }

  function onKey(ch) {
    if (onboardingActive) return;
    if (gameOver || isAnimating || curRow >= ROWS) return;

    triggerHaptic(HAPTIC_KEY_MS);

    if (ch === "⌫") {
      if (curCol > 0) {
        curCol -= 1;
        board[curRow][curCol] = "";
        const cell = getCell(curRow, curCol);
        const front = cell?.querySelector(".cell-front");
        if (front) front.textContent = "";
        cell?.classList.remove("filled", "error");
      }
      updateActionKeys();
      return;
    }

    if (ch === "✓") {
      submitRow();
      return;
    }

    if (curCol < COLS && /^[А-ЯЁ]$/.test(ch)) {
      board[curRow][curCol] = ch;
      const cell = getCell(curRow, curCol);
      const front = cell?.querySelector(".cell-front");
      if (front) front.textContent = ch;
      cell?.classList.add("filled");
      cell?.classList.remove("error");
      curCol += 1;
      updateActionKeys();
    }
  }

  const PASS_PLAY_COST = 3;
  const PASS_START_LEVEL = 120;
  const PASS_PREVIOUS_LEVEL = 119;
  const PASS_HARD_WORD = "ВЕРА";
  const PASS_ORDINARY_WORD = "ВКЛАД";
  const PASS_DEMO_GUESSES = ["СЛОВО", "ПАЛКА", "ВЕТЕР", "ВКЛАД"];
  const passPageEl = document.getElementById("pass-page");
  const passBackBtnEl = document.getElementById("pass-back-btn");
  const passPageTitleEl = document.getElementById("pass-page-title");
  const passPageSubtitleEl = document.getElementById("pass-page-subtitle");
  const passPageCtaEl = document.getElementById("pass-page-cta");
  const passPageCtaTextEl = document.getElementById("pass-page-cta-text");
  const passPageHistorySubtitleEl = document.getElementById(
    "pass-page-history-subtitle"
  );
  const passPageMoreEl = document.getElementById("pass-page-more");
  const passPageMiniEl = document.getElementById("pass-page-mini");
  const passPageHistoryEl = document.querySelector(".pass-page__history");
  const gameHomePassEl = document.getElementById("game-home-pass");
  const gameHomePassLevelEl = document.getElementById("game-home-pass-level");
  const passGameEl = document.getElementById("pass-game");
  const passGameGridEl = document.getElementById("pass-game-grid");
  const passGameGridAreaEl = document.getElementById("pass-game-grid-area");
  const passGameKbEl = document.getElementById("pass-game-keyboard");
  const passGameCheckEl = document.getElementById("pass-game-check");
  const passGameBackEl = document.getElementById("pass-game-back");
  const passGameLevelEl = document.getElementById("pass-game-level");
  let passPageCloseTimer = 0;
  let passPageTitleTimer = 0;
  let passPageSubtitleTimer = 0;
  let passPageHeroTimer = 0;
  let passLevel = PASS_START_LEVEL;
  let passPaid = false;
  let passSnapshot = null;
  let passHistory = null;
  let passResultSplashActive = false;
  let passResultWon = false;
  let passGameCloseTimer = 0;
  let passGameBoardFlipTimers = [];
  let passGameBoardFlipWaitTimer = 0;
  let passGameBoardFlipping = false;
  let passGameClosePending = false;
  let passGameCurRow = 0;
  let passGameCurCol = 0;
  let passGameOver = false;
  let passGameAnimating = false;
  let passRows = 5;
  let passCols = 4;
  let passAnswer = PASS_HARD_WORD;
  let passGameBoard = Array.from({ length: passRows }, () =>
    Array(passCols).fill("")
  );
  const passGameSubmitted = [];
  const passGameKeyStates = {};
  let passGridBuiltRows = 0;
  let passGridBuiltCols = 0;

  function evaluateGuessAgainst(guess, answer) {
    const answerArr = answer.split("");
    const status = Array(guess.length).fill("absent");

    for (let i = 0; i < guess.length; i += 1) {
      if (guess[i] === answerArr[i]) {
        status[i] = "correct";
        answerArr[i] = null;
      }
    }

    for (let i = 0; i < guess.length; i += 1) {
      if (status[i] === "correct") continue;
      const idx = answerArr.indexOf(guess[i]);
      if (idx !== -1) {
        status[i] = "present";
        answerArr[idx] = null;
      }
    }

    return status;
  }

  function getPassLevelConfig(level) {
    if (level % 5 === 0) {
      return {
        hard: true,
        label: "Сложный",
        word: PASS_HARD_WORD,
        cols: 4,
        rows: 5,
      };
    }
    return {
      hard: false,
      label: "Обычный",
      word: PASS_ORDINARY_WORD,
      cols: 5,
      rows: 6,
    };
  }

  function getPassHeroSrc(config) {
    return config.hard ? "assets/pass-hero-hard.png" : "assets/pass-hero.png";
  }

  function setPassPageHero(config) {
    const image = passPageEl?.querySelector(
      ".pass-page__hero-image:not(.is-leaving)"
    );
    if (image) image.src = getPassHeroSrc(config);
  }

  function passLettersPhrase(count) {
    if (count === 1) return "1 буква";
    if (count >= 2 && count <= 4) return count + " буквы";
    return count + " букв";
  }

  function passAttemptsWord(count) {
    const mod10 = count % 10;
    const mod100 = count % 100;
    if (mod10 === 1 && mod100 !== 11) return "попытку";
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
      return "попытки";
    }
    return "попыток";
  }

  function passParamsText(config) {
    return (
      passLettersPhrase(config.cols) +
      ", " +
      config.rows +
      " " +
      passAttemptsWord(config.rows)
    );
  }

  function getPassHistory() {
    if (passHistory) return passHistory;
    return {
      level: PASS_PREVIOUS_LEVEL,
      word: PASS_ORDINARY_WORD,
      rows: 6,
      cols: 5,
      submitted: PASS_DEMO_GUESSES.map((guess) => ({
        guess: guess,
        status: evaluateGuessAgainst(guess, PASS_ORDINARY_WORD),
      })),
    };
  }

  function getEnergyBalance() {
    return Number.parseInt(energyBadgeValueEl?.textContent || "0", 10) || 0;
  }

  function setEnergyBalance(value) {
    const text = String(Math.max(0, value));
    if (energyBadgeValueEl) energyBadgeValueEl.textContent = text;
    if (winSplashPassLoseEnergyValueEl) {
      winSplashPassLoseEnergyValueEl.textContent = text;
    }
  }

  function spendPassEnergy() {
    const current = getEnergyBalance();
    if (current < PASS_PLAY_COST) return false;
    setEnergyBalance(current - PASS_PLAY_COST);
    return true;
  }

  function updateHomePassLevel() {
    if (gameHomePassLevelEl) {
      gameHomePassLevelEl.textContent = passLevel + " уровень";
    }
  }

  function fillPassSubtitleLine(line, config) {
    if (!line) return;
    const difficulty = line.querySelector(".pass-page__difficulty");
    const params = line.querySelector(".pass-page__params");
    if (difficulty) {
      difficulty.textContent = config.label;
      difficulty.classList.toggle("is-hard", config.hard);
    }
    if (params) params.textContent = passParamsText(config);
  }

  function createPassSubtitleLine(config) {
    const line = document.createElement("span");
    line.className = "pass-page__subtitle-line";
    const difficulty = document.createElement("span");
    difficulty.className = "pass-page__difficulty";
    const params = document.createElement("span");
    params.className = "pass-page__params";
    line.append(difficulty, params);
    fillPassSubtitleLine(line, config);
    return line;
  }

  function setPassPageTitle(text, animate) {
    if (!passPageTitleEl) return;
    const current = passPageTitleEl.querySelector(
      ".pass-page__title-line:not(.is-leaving)"
    );
    const currentText = current?.textContent || "";

    window.clearTimeout(passPageTitleTimer);
    passPageTitleEl
      .querySelectorAll(".pass-page__title-line.is-leaving")
      .forEach((line) => line.remove());

    if (!animate || !current || text === currentText) {
      if (current) {
        current.classList.remove("is-entering", "is-in", "is-leaving");
        current.style.transition = "none";
        current.style.transform = "";
        current.textContent = text;
        void current.offsetWidth;
        current.style.transition = "";
      }
      return;
    }

    const leaving = current;
    leaving.classList.remove("is-entering", "is-in");
    leaving.classList.add("is-leaving");

    const entering = document.createElement("span");
    entering.className = "pass-page__title-line is-entering";
    entering.textContent = text;
    passPageTitleEl.appendChild(entering);
    void entering.offsetWidth;
    entering.classList.add("is-in");

    passPageTitleTimer = window.setTimeout(() => {
      leaving.remove();
      entering.classList.remove("is-entering", "is-in");
    }, 300);
  }

  function setPassPageSubtitle(config, animate) {
    if (!passPageSubtitleEl) return;
    const current = passPageSubtitleEl.querySelector(
      ".pass-page__subtitle-line:not(.is-leaving)"
    );
    const nextText = config.label + "|" + passParamsText(config);
    const currentText = current
      ? (current.querySelector(".pass-page__difficulty")?.textContent || "") +
        "|" +
        (current.querySelector(".pass-page__params")?.textContent || "")
      : "";

    window.clearTimeout(passPageSubtitleTimer);
    passPageSubtitleEl
      .querySelectorAll(".pass-page__subtitle-line.is-leaving")
      .forEach((line) => line.remove());

    if (!animate || !current || nextText === currentText) {
      if (current) {
        current.classList.remove("is-entering", "is-in", "is-leaving");
        current.style.transition = "none";
        current.style.transform = "";
        fillPassSubtitleLine(current, config);
        void current.offsetWidth;
        current.style.transition = "";
      }
      return;
    }

    const leaving = current;
    leaving.classList.remove("is-entering", "is-in");
    leaving.classList.add("is-leaving");

    const entering = createPassSubtitleLine(config);
    entering.classList.add("is-entering");
    passPageSubtitleEl.appendChild(entering);
    void entering.offsetWidth;
    entering.classList.add("is-in");

    passPageSubtitleTimer = window.setTimeout(() => {
      leaving.remove();
      entering.classList.remove("is-entering", "is-in");
    }, 300);
  }

  function animatePassHero() {
    const heroEl = passPageEl?.querySelector(".pass-page__hero");
    const current = heroEl?.querySelector(
      ".pass-page__hero-image:not(.is-leaving)"
    );
    if (!heroEl || !current) return;

    window.clearTimeout(passPageHeroTimer);
    heroEl
      .querySelectorAll(".pass-page__hero-image.is-leaving")
      .forEach((image) => image.remove());

    const leaving = current;
    leaving.classList.remove("is-entering", "is-in");
    leaving.classList.add("is-leaving");
    leaving.style.transition = "none";
    leaving.style.opacity = "1";
    leaving.style.transform = "translate(-50%, -50%) scale(1)";
    void leaving.offsetWidth;
    leaving.style.transition = "";
    leaving.style.opacity = "";
    leaving.style.transform = "";

    const entering = leaving.cloneNode(true);
    entering.classList.remove("is-leaving");
    entering.classList.add("is-entering");
    entering.src = getPassHeroSrc(getPassLevelConfig(passLevel));
    heroEl.appendChild(entering);
    void entering.offsetWidth;
    entering.classList.add("is-in");

    passPageHeroTimer = window.setTimeout(() => {
      leaving.remove();
      entering.classList.remove("is-entering", "is-in");
    }, 800);
  }

  function animatePassHeading() {
    const config = getPassLevelConfig(passLevel);
    setPassPageTitle(passLevel + " уровень", true);
    setPassPageSubtitle(config, true);
    animatePassHero();
  }

  function renderPassCta() {
    if (!passPageCtaEl || !passPageCtaTextEl) return;
    const continuing = passPaid;
    passPageCtaEl.classList.toggle("is-continue", continuing);
    passPageCtaTextEl.textContent = continuing
      ? "Продолжить игру"
      : "Играть за 3";
  }

  function renderPassHistory() {
    const history = getPassHistory();
    if (passPageHistorySubtitleEl) {
      const attempts = history.submitted.length;
      passPageHistorySubtitleEl.textContent =
        "Прошли за " + attempts + " " + passAttemptsWord(attempts);
    }
    layoutPassMini();
  }

  function layoutPassMini() {
    if (!passPageMiniEl || !passPageEl || passPageEl.hidden) return;
    const history = getPassHistory();
    const rows = history.rows;
    const cols = history.cols;
    const height = passPageMiniEl.clientHeight || 104;
    if (height <= 0) return;

    const gap = 2;
    const cell = (height - (rows - 1) * gap) / rows;
    const width = cols * cell + (cols - 1) * gap;
    passPageMiniEl.style.width = width + "px";
    passPageHistoryEl?.style.setProperty("--pass-mini-width", width + "px");
    passPageMiniEl.innerHTML = "";

    for (let row = 0; row < rows; row += 1) {
      const rowEl = document.createElement("div");
      rowEl.className = "pass-page__mini-row";
      const item = history.submitted[row];
      for (let col = 0; col < cols; col += 1) {
        const cellEl = document.createElement("span");
        cellEl.className = "pass-page__mini-cell";
        cellEl.style.width = cell + "px";
        cellEl.style.height = cell + "px";
        if (item) {
          const status = item.status[col] || "absent";
          cellEl.classList.add("is-" + status);
        }
        rowEl.appendChild(cellEl);
      }
      passPageMiniEl.appendChild(rowEl);
    }
  }

  function renderPassPage(animateHeading) {
    const config = getPassLevelConfig(passLevel);
    setPassPageTitle(passLevel + " уровень", Boolean(animateHeading));
    setPassPageSubtitle(config, Boolean(animateHeading));
    if (!animateHeading) setPassPageHero(config);
    renderPassHistory();
    renderPassCta();
    updateHomePassLevel();
  }

  function getPassHistorySheetSubtitle(history) {
    const attempts = history?.submitted?.length || 0;
    const lastGuess = history?.submitted?.[attempts - 1]?.guess || "";
    if (lastGuess !== history.word) return "Не смогли отгадать";
    const subtitles = {
      1: "Отгадали с 1 попытки",
      2: "Отгадали со 2 попытки",
      3: "Отгадали с 3 попытки",
      4: "Отгадали с 4 попытки",
      5: "Отгадали с 5 попытки",
      6: "Отгадали с 6 попытки",
    };
    return subtitles[attempts] ?? "Не смогли отгадать";
  }

  function updatePassHistorySheetContent() {
    const history = getPassHistory();
    dayHistorySheetEl?.classList.add("is-pass-history");
    if (dayHistorySheetTitleEl) {
      dayHistorySheetTitleEl.textContent = history.word.toUpperCase();
    }
    if (dayHistorySheetSubtitleEl) {
      dayHistorySheetSubtitleEl.textContent =
        getPassHistorySheetSubtitle(history);
    }
    if (dayHistorySheetLearnEl) dayHistorySheetLearnEl.hidden = true;

    const cell = 40;
    const gap = 3;
    const width = history.cols * cell + (history.cols - 1) * gap;
    const height = history.rows * cell + (history.rows - 1) * gap;
    if (dayHistorySheetGridAreaEl) {
      dayHistorySheetGridAreaEl.style.width = width + "px";
      dayHistorySheetGridAreaEl.style.height = height + "px";
    }
    if (dayHistorySheetGridEl) {
      dayHistorySheetGridEl.style.width = width + "px";
      dayHistorySheetGridEl.style.height = height + "px";
      dayHistorySheetGridEl.style.setProperty("--cell-width", cell + "px");
      dayHistorySheetGridEl.style.setProperty("--cell-height", cell + "px");
    }
    renderDayHistorySheetGrid(history, history.rows, history.cols);
  }

  function openPassHistorySheet() {
    if (
      !dayHistorySheetEl ||
      !dayHistorySheetBackdropEl ||
      !dayHistorySheetPanelEl ||
      isDayHistorySheetOpen()
    ) {
      return;
    }

    historySheetKind = "pass";
    updateDayHistorySheetContent();

    dayHistorySheetEl.hidden = false;
    dayHistorySheetBackdropEl.hidden = false;
    dayHistorySheetEl.classList.remove("is-closing");
    dayHistorySheetBackdropEl.classList.remove("is-closing");
    dayHistorySheetPanelEl.classList.remove("is-dragging");
    dayHistorySheetPanelEl.style.transform = "";
    dayHistorySheetEl.setAttribute("aria-hidden", "false");
    dayHistorySheetBackdropEl.setAttribute("aria-hidden", "false");
    setAppSheetChrome(true);

    requestAnimationFrame(() => {
      dayHistorySheetEl.classList.add("is-open");
      dayHistorySheetBackdropEl.classList.add("is-visible");
    });
  }

  function finishPassPageClose() {
    if (!passPageEl) return;
    passPageEl.classList.remove("is-open", "is-closing");
    passPageEl.hidden = true;
    passPageEl.setAttribute("aria-hidden", "true");
    document.querySelector(".app")?.classList.remove("is-pass-page-open");
  }

  function openPassPage() {
    if (!passPageEl || passPageEl.classList.contains("is-open")) return;

    window.clearTimeout(passPageCloseTimer);
    renderPassPage(false);
    passPageEl.hidden = false;
    passPageEl.classList.remove("is-closing");
    passPageEl.setAttribute("aria-hidden", "false");
    document.querySelector(".app")?.classList.add("is-pass-page-open");

    requestAnimationFrame(() => {
      passPageEl.classList.add("is-open");
      layoutPassMini();
    });
  }

  function closePassPage() {
    if (
      !passPageEl ||
      (!passPageEl.classList.contains("is-open") &&
        !passPageEl.classList.contains("is-closing"))
    ) {
      return;
    }

    closeDayHistorySheet({ animateClose: false });
    passPageEl.classList.add("is-closing");
    passPageEl.classList.remove("is-open");
    window.clearTimeout(passPageCloseTimer);
    passPageCloseTimer = window.setTimeout(finishPassPageClose, DAY_PAGE_CLOSE_MS);
  }

  function handlePassPageCtaClick() {
    if (passPaid) {
      openPassGame();
      return;
    }
    if (!spendPassEnergy()) return;
    passPaid = true;
    passSnapshot = null;
    renderPassCta();
    openPassGame();
  }

  function passGameGetRowEl(row) {
    return (
      passGameGridEl?.querySelector('.grid-row[data-row="' + row + '"]') ?? null
    );
  }

  function passGameGetCell(row, col) {
    return passGameGetRowEl(row)?.children[col] ?? null;
  }

  function buildPassGameGrid() {
    if (!passGameGridEl) return;
    passGameGridEl.innerHTML = "";
    for (let r = 0; r < passRows; r += 1) {
      const rowEl = document.createElement("div");
      rowEl.className = "grid-row";
      rowEl.dataset.row = String(r);
      for (let c = 0; c < passCols; c += 1) {
        const cell = document.createElement("div");
        cell.className = "cell";
        cell.dataset.row = String(r);
        cell.dataset.col = String(c);
        cell.innerHTML =
          '<div class="cell-board-flip"><div class="cell-board-face cell-board-face--from"></div><div class="cell-board-face cell-board-face--to"><div class="cell-inner"><div class="cell-front"></div><div class="cell-back"></div></div></div></div>';
        rowEl.appendChild(cell);
      }
      passGameGridEl.appendChild(rowEl);
    }
    passGridBuiltRows = passRows;
    passGridBuiltCols = passCols;
  }

  function buildPassGameKeyboard() {
    if (!passGameKbEl || passGameKbEl.children.length > 0) return;
    const rows = ["ЙЦУКЕНГШЩЗХ", "ФЫВАПРОЛДЖЭ", "ЯЧСМИТЬЪБЮ"];
    rows.forEach((row, index) => {
      const rowEl = document.createElement("div");
      rowEl.className = "kb-row";
      for (const ch of row) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "key";
        btn.textContent = ch;
        btn.dataset.key = ch;
        btn.addEventListener("click", () => passGameOnKey(ch));
        rowEl.appendChild(btn);
      }
      if (index === 2) {
        const backspace = document.createElement("button");
        backspace.type = "button";
        backspace.className = "key key--action key--backspace is-disabled";
        backspace.dataset.key = "⌫";
        backspace.innerHTML =
          '<img src="' +
          ACTION_ICONS.backspace +
          '" alt="" width="24" height="24" />';
        backspace.addEventListener("click", () => passGameOnKey("⌫"));
        rowEl.appendChild(backspace);
      }
      passGameKbEl.appendChild(rowEl);
    });
  }

  function layoutPassGame() {
    if (!passGameEl || passGameEl.hidden || !passGameGridAreaEl) return;
    const gap =
      parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue("--grid-gap")
      ) || 6;
    const availW = passGameGridAreaEl.clientWidth;
    const availH = passGameGridAreaEl.clientHeight;
    if (availW <= 0 || availH <= 0) return;

    let cellW = (availW - (passCols - 1) * gap) / passCols;
    let cellH = (availH - (passRows - 1) * gap) / passRows;
    if (cellW > cellH * 1.2) cellW = cellH * 1.2;
    if (cellH > cellW * 1.1) cellH = cellW * 1.1;
    if (cellW > cellH * 1.2) cellW = cellH * 1.2;
    cellW = Math.floor(cellW);
    cellH = Math.floor(cellH);
    passGameGridAreaEl.style.setProperty("--cell-width", cellW + "px");
    passGameGridAreaEl.style.setProperty("--cell-height", cellH + "px");
  }

  function updatePassGameActionKeys() {
    const backspaceKey = passGameKbEl?.querySelector(".key--backspace");
    const canCheck =
      passGameCurCol >= passCols &&
      !passGameOver &&
      !passGameAnimating &&
      !passGameBoardFlipping;
    const canDelete =
      passGameCurCol > 0 &&
      !passGameOver &&
      !passGameAnimating &&
      !passGameBoardFlipping;

    if (passGameCheckEl) {
      passGameCheckEl.disabled = !canCheck;
      passGameCheckEl.classList.toggle("is-enabled", canCheck);
      passGameCheckEl.classList.toggle("is-disabled", !canCheck);
    }
    if (backspaceKey) {
      backspaceKey.classList.toggle("is-enabled", canDelete);
      backspaceKey.classList.toggle("is-disabled", !canDelete);
    }
  }

  function updatePassGameKeyboardKey(letter, state) {
    const key = passGameKbEl?.querySelector('[data-key="' + letter + '"]');
    if (!key || key.classList.contains("key--action")) return;
    const rank = { absent: 0, present: 1, correct: 2 };
    const current = key.classList.contains("correct")
      ? "correct"
      : key.classList.contains("present")
        ? "present"
        : key.classList.contains("absent")
          ? "absent"
          : null;
    if (!current || rank[state] > rank[current]) {
      key.classList.remove("absent", "present", "correct");
      key.classList.add(state);
      passGameKeyStates[letter] = state;
    }
  }

  function resetPassGameKeyboard() {
    Object.keys(passGameKeyStates).forEach((letter) => {
      delete passGameKeyStates[letter];
    });
    passGameKbEl?.querySelectorAll(".key").forEach((key) => {
      if (!key.classList.contains("key--action")) {
        key.classList.remove("absent", "present", "correct");
      }
    });
  }

  function resetPassGameBoard() {
    passGameCurRow = 0;
    passGameCurCol = 0;
    passGameOver = false;
    passGameAnimating = false;
    passGameBoard = Array.from({ length: passRows }, () =>
      Array(passCols).fill("")
    );
    passGameSubmitted.length = 0;
    resetPassGameKeyboard();

    for (let row = 0; row < passRows; row += 1) {
      for (let col = 0; col < passCols; col += 1) {
        const cell = passGameGetCell(row, col);
        if (!cell) continue;
        cell.classList.remove("filled", "error", "win-scale");
        cell.style.removeProperty("--win-col");
        const front = cell.querySelector(".cell-front");
        const back = cell.querySelector(".cell-back");
        const inner = cell.querySelector(".cell-inner");
        if (front) front.textContent = "";
        if (back) {
          back.textContent = "";
          back.className = "cell-back";
        }
        inner?.classList.remove("flipped");
      }
    }
    updatePassGameActionKeys();
  }

  function savePassGameSnapshot() {
    if (passGameOver) {
      passSnapshot = null;
      return;
    }
    passSnapshot = {
      board: passGameBoard.map((row) => row.slice()),
      curRow: passGameCurRow,
      curCol: passGameCurCol,
      submitted: passGameSubmitted.map((item) => ({
        guess: item.guess,
        status: item.status.slice(),
      })),
      keyStates: { ...passGameKeyStates },
      rows: passRows,
      cols: passCols,
    };
    passPaid = true;
  }

  function restorePassGameSnapshot() {
    resetPassGameBoard();
    if (!passSnapshot) return;
    passGameBoard = passSnapshot.board.map((row) => row.slice());
    passGameCurRow = passSnapshot.curRow;
    passGameCurCol = passSnapshot.curCol;
    passGameSubmitted.length = 0;

    passSnapshot.submitted.forEach((item, row) => {
      passGameSubmitted.push({ guess: item.guess, status: item.status.slice() });
      for (let col = 0; col < passCols; col += 1) {
        const cell = passGameGetCell(row, col);
        const front = cell?.querySelector(".cell-front");
        const back = cell?.querySelector(".cell-back");
        const inner = cell?.querySelector(".cell-inner");
        if (front) front.textContent = item.guess[col];
        if (back) {
          back.textContent = item.guess[col];
          back.className = "cell-back " + item.status[col];
        }
        inner?.classList.add("flipped");
        cell?.classList.add("filled");
      }
    });

    Object.keys(passSnapshot.keyStates).forEach((letter) => {
      const state = passSnapshot.keyStates[letter];
      const key = passGameKbEl?.querySelector('[data-key="' + letter + '"]');
      if (!key || !state) return;
      key.classList.remove("absent", "present", "correct");
      key.classList.add(state);
      passGameKeyStates[letter] = state;
    });

    for (let col = 0; col < passGameCurCol; col += 1) {
      const letter = passGameBoard[passGameCurRow][col];
      const cell = passGameGetCell(passGameCurRow, col);
      const front = cell?.querySelector(".cell-front");
      if (front) front.textContent = letter;
      if (letter) cell?.classList.add("filled");
    }
    updatePassGameActionKeys();
  }

  function shakePassGameRow(row) {
    const rowEl = passGameGetRowEl(row);
    if (!rowEl) return;
    rowEl.classList.remove("shake");
    void rowEl.offsetWidth;
    rowEl.classList.add("shake");
    rowEl.addEventListener(
      "animationend",
      () => rowEl.classList.remove("shake"),
      { once: true }
    );
  }

  function revealPassGameRow(row) {
    const guess = passGameBoard[row].join("");
    const status = evaluateGuessAgainst(guess, passAnswer);
    passGameAnimating = true;
    updatePassGameActionKeys();

    return new Promise((resolve) => {
      let completed = 0;
      status.forEach((state, col) => {
        const cell = passGameGetCell(row, col);
        if (!cell) return;
        const back = cell.querySelector(".cell-back");
        const inner = cell.querySelector(".cell-inner");
        if (back) {
          back.textContent = guess[col];
          back.className = "cell-back " + state;
        }
        window.setTimeout(() => {
          inner?.classList.add("flipped");
          window.setTimeout(() => {
            completed += 1;
            if (completed === passCols) {
              for (let c = 0; c < passCols; c += 1) {
                updatePassGameKeyboardKey(guess[c], status[c]);
              }
              window.setTimeout(() => {
                passGameAnimating = false;
                updatePassGameActionKeys();
                resolve({ won: guess === passAnswer, status: status });
              }, 120);
            }
          }, FLIP_DURATION_MS);
        }, col * FLIP_STAGGER_MS);
      });
    });
  }

  function playPassGameWinScale(row) {
    return new Promise((resolve) => {
      passGameAnimating = true;
      updatePassGameActionKeys();
      for (let col = 0; col < passCols; col += 1) {
        const cell = passGameGetCell(row, col);
        if (!cell) continue;
        cell.style.setProperty("--win-col", String(col));
        cell.classList.add("win-scale");
      }
      const totalMs = (passCols - 1) * 100 + 1000;
      window.setTimeout(() => {
        passGameGridEl?.querySelectorAll(".cell.win-scale").forEach((cell) => {
          cell.classList.remove("win-scale");
        });
        passGameAnimating = false;
        updatePassGameActionKeys();
        resolve();
      }, totalMs);
    });
  }

  function capturePassGameHistory() {
    const config = getPassLevelConfig(passLevel);
    return {
      level: passLevel,
      word: passAnswer,
      rows: config.rows,
      cols: config.cols,
      submitted: passGameSubmitted.map((item) => ({
        guess: item.guess,
        status: item.status.slice(),
      })),
    };
  }

  async function submitPassGameRow() {
    if (
      passGameCurCol < passCols ||
      passGameOver ||
      passGameAnimating ||
      passGameBoardFlipping
    ) {
      return;
    }

    const guess = passGameBoard[passGameCurRow].join("");
    if (passGameSubmitted.some((item) => item.guess === guess)) {
      shakePassGameRow(passGameCurRow);
      for (let c = 0; c < passCols; c += 1) {
        passGameGetCell(passGameCurRow, c)?.classList.add("error");
      }
      window.setTimeout(() => {
        for (let c = 0; c < passCols; c += 1) {
          passGameGetCell(passGameCurRow, c)?.classList.remove("error");
        }
      }, 600);
      return;
    }

    const result = await revealPassGameRow(passGameCurRow);
    passGameSubmitted.push({ guess: guess, status: result.status });

    if (result.won) {
      passGameOver = true;
      passSnapshot = null;
      passPaid = false;
      passHistory = capturePassGameHistory();
      passLevel += 1;
      lastResultAttempts = passGameCurRow + 1;
      renderPassHistory();
      renderPassCta();
      updateHomePassLevel();
      await playPassGameWinScale(passGameCurRow);
      await playPassResultSplash(true);
      return;
    }

    passGameCurRow += 1;
    passGameCurCol = 0;

    if (passGameCurRow >= passRows) {
      passGameOver = true;
      passSnapshot = null;
      passPaid = false;
      lastResultAttempts = null;
      updatePassGameActionKeys();
      await playPassResultSplash(false);
      return;
    }

    updatePassGameActionKeys();
  }

  function clearPassGameBoardFlipTimers() {
    passGameBoardFlipTimers.forEach((timer) => window.clearTimeout(timer));
    passGameBoardFlipTimers = [];
    window.clearTimeout(passGameBoardFlipWaitTimer);
    passGameBoardFlipWaitTimer = 0;
  }

  function passGameSnapshotHasEnteredLetters(snapshot) {
    if (!snapshot) return false;
    if (snapshot.submitted.length > 0) return true;
    return snapshot.board.some((row) => row.some(Boolean));
  }

  function preparePassGameOpenFromEmpty() {
    if (!passGameGridEl) return;
    passGameGridEl.classList.add("is-open-from-empty", "is-board-face-flat");
  }

  function freezePassGameCellTransitions() {
    if (!passGameGridEl) return;
    passGameGridEl.classList.add("is-cell-transition-frozen");
    void passGameGridEl.offsetWidth;
  }

  function unfreezePassGameCellTransitions() {
    if (!passGameGridEl) return;
    void passGameGridEl.offsetWidth;
    passGameGridEl.classList.remove("is-cell-transition-frozen");
  }

  function clearPassGameOpenFromEmpty() {
    if (!passGameGridEl) return;
    freezePassGameCellTransitions();
    passGameGridEl.classList.remove("is-open-from-empty", "is-board-face-flat");
    unfreezePassGameCellTransitions();
  }

  function setPassGameBoardRevealed(revealed, instant) {
    if (!passGameGridEl) return;
    if (instant) passGameGridEl.classList.add("is-board-flip-instant");
    for (let row = 0; row < passRows; row += 1) {
      for (let col = 0; col < passCols; col += 1) {
        passGameGetCell(row, col)
          ?.querySelector(".cell-board-flip")
          ?.classList.toggle("is-revealed", revealed);
      }
    }
    if (instant) {
      void passGameGridEl.offsetWidth;
      passGameGridEl.classList.remove("is-board-flip-instant");
    }
  }

  function playPassGameBoardFlip(toRevealed) {
    clearPassGameBoardFlipTimers();
    const diagonalCount = passRows + passCols - 1;
    passGameBoardFlipping = true;
    updatePassGameActionKeys();

    for (let step = 0; step < diagonalCount; step += 1) {
      const diagonal = toRevealed ? step : diagonalCount - 1 - step;
      const timer = window.setTimeout(() => {
        for (let row = 0; row < passRows; row += 1) {
          const col = diagonal - row;
          if (col < 0 || col >= passCols) continue;
          passGameGetCell(row, col)
            ?.querySelector(".cell-board-flip")
            ?.classList.toggle("is-revealed", toRevealed);
        }
      }, step * DAY_GAME_BOARD_FLIP_STAGGER_MS);
      passGameBoardFlipTimers.push(timer);
    }

    const totalMs =
      (diagonalCount - 1) * DAY_GAME_BOARD_FLIP_STAGGER_MS +
      DAY_GAME_BOARD_FLIP_MS;
    return new Promise((resolve) => {
      passGameBoardFlipWaitTimer = window.setTimeout(() => {
        passGameBoardFlipWaitTimer = 0;
        passGameBoardFlipping = false;
        if (toRevealed) clearPassGameOpenFromEmpty();
        updatePassGameActionKeys();
        resolve();
      }, totalMs);
    });
  }

  async function playPassGameRetryClearFlip() {
    if (!passGameGridEl) return;

    passGameGridEl.classList.add("is-retry-clear", "is-board-face-flat");
    resetPassGameKeyboard();
    clearPassGameBoardFlipTimers();

    const diagonalCount = passRows + passCols - 1;
    passGameBoardFlipping = true;
    updatePassGameActionKeys();

    for (let step = 0; step < diagonalCount; step += 1) {
      const timer = window.setTimeout(() => {
        for (let row = 0; row < passRows; row += 1) {
          const col = step - row;
          if (col < 0 || col >= passCols) continue;
          passGameGetCell(row, col)
            ?.querySelector(".cell-board-flip")
            ?.classList.remove("is-revealed");
        }
      }, step * DAY_GAME_BOARD_FLIP_STAGGER_MS);
      passGameBoardFlipTimers.push(timer);
    }

    const totalMs =
      (diagonalCount - 1) * DAY_GAME_BOARD_FLIP_STAGGER_MS +
      DAY_GAME_BOARD_FLIP_MS;
    await new Promise((resolve) => {
      passGameBoardFlipWaitTimer = window.setTimeout(() => {
        passGameBoardFlipWaitTimer = 0;
        resolve();
      }, totalMs);
    });

    freezePassGameCellTransitions();
    resetPassGameBoard();
    setPassGameBoardRevealed(true, true);
    passGameGridEl.classList.remove("is-retry-clear", "is-board-face-flat");
    unfreezePassGameCellTransitions();
    passGameBoardFlipping = false;
    updatePassGameActionKeys();
  }

  function passGameOnKey(ch) {
    if (
      !passGameEl ||
      passGameEl.hidden ||
      !passGameEl.classList.contains("is-open")
    ) {
      return;
    }
    if (
      passGameOver ||
      passGameAnimating ||
      passGameBoardFlipping ||
      passGameCurRow >= passRows
    ) {
      return;
    }

    triggerHaptic(HAPTIC_KEY_MS);

    if (ch === "⌫") {
      if (passGameCurCol > 0) {
        passGameCurCol -= 1;
        passGameBoard[passGameCurRow][passGameCurCol] = "";
        const cell = passGameGetCell(passGameCurRow, passGameCurCol);
        const front = cell?.querySelector(".cell-front");
        if (front) front.textContent = "";
        cell?.classList.remove("filled", "error");
      }
      updatePassGameActionKeys();
      return;
    }

    if (ch === "✓") {
      void submitPassGameRow();
      return;
    }

    if (passGameCurCol < passCols && /^[А-ЯЁ]$/.test(ch)) {
      passGameBoard[passGameCurRow][passGameCurCol] = ch;
      const cell = passGameGetCell(passGameCurRow, passGameCurCol);
      const front = cell?.querySelector(".cell-front");
      if (front) front.textContent = ch;
      cell?.classList.add("filled");
      cell?.classList.remove("error");
      passGameCurCol += 1;
      updatePassGameActionKeys();
    }
  }

  async function playPassResultSplash(won) {
    commitProfileSettingsIfNeeded();
    passResultSplashActive = true;
    passResultWon = won;
    passGameAnimating = true;
    updatePassGameActionKeys();

    if (won && winSplashImageEl) {
      winSplashImageEl.src = "assets/day-win-splash.png";
      winSplashImageEl.width = 260;
      winSplashImageEl.height = 200;
    }

    let retried = false;
    try {
      if (won) await playWinSplashAnimation();
      else retried = await playPassLoseSplashAnimation();
      await waitMs(Math.round(WIN_SPLASH_FADE_MS * (1 - WIN_SPLASH_RESULT_AT)));
    } finally {
      passResultSplashActive = false;
      passResultWon = false;
      passGameAnimating = false;
      isAnimating = false;
      if (winSplashImageEl) {
        winSplashImageEl.src = "assets/Verh.png";
        winSplashImageEl.width = 260;
        winSplashImageEl.height = 200;
      }
      if (winSplashEl) {
        winSplashEl.classList.remove("is-day-word-result");
        winSplashEl.style.removeProperty("--win-splash-top");
      }
    }

    if (retried) return;
    hidePassGameNow();
  }

  function hidePassGameNow() {
    if (!passGameEl) return;
    window.clearTimeout(passGameCloseTimer);
    clearPassGameBoardFlipTimers();
    passGameBoardFlipping = false;
    passGameClosePending = false;
    passGameEl.classList.remove("is-open", "is-closing");
    document.querySelector(".app")?.classList.remove("is-pass-game-open");
    finishPassGameClose();
  }

  function finishPassGameClose() {
    if (!passGameEl) return;
    clearPassGameBoardFlipTimers();
    passGameBoardFlipping = false;
    passGameClosePending = false;
    setPassGameBoardRevealed(false, true);
    clearPassGameOpenFromEmpty();
    passGameEl.classList.remove("is-open", "is-closing");
    passGameEl.hidden = true;
    passGameEl.setAttribute("aria-hidden", "true");
    renderPassCta();
    renderPassHistory();
  }

  function applyPassLevelToGame() {
    const config = getPassLevelConfig(passLevel);
    passRows = config.rows;
    passCols = config.cols;
    passAnswer = config.word;
    if (passGridBuiltRows !== passRows || passGridBuiltCols !== passCols) {
      buildPassGameGrid();
    }
    if (passGameLevelEl) {
      passGameLevelEl.textContent = "Уровень " + passLevel;
    }
  }

  function openPassGame() {
    if (!passGameEl || passGameEl.classList.contains("is-open")) return;

    window.clearTimeout(passGameCloseTimer);
    passGameClosePending = false;
    applyPassLevelToGame();

    if (passSnapshot) restorePassGameSnapshot();
    else resetPassGameBoard();

    if (passGameSnapshotHasEnteredLetters(passSnapshot)) {
      preparePassGameOpenFromEmpty();
    } else {
      clearPassGameOpenFromEmpty();
    }

    setPassGameBoardRevealed(false, true);
    passGameEl.hidden = false;
    passGameEl.classList.remove("is-closing");
    passGameEl.setAttribute("aria-hidden", "false");
    document.querySelector(".app")?.classList.add("is-pass-game-open");
    layoutPassGame();

    requestAnimationFrame(() => {
      passGameEl.classList.add("is-open");
      layoutPassGame();
      void playPassGameBoardFlip(true);
    });
  }

  function closePassGame() {
    if (
      !passGameEl ||
      (!passGameEl.classList.contains("is-open") &&
        !passGameEl.classList.contains("is-closing"))
    ) {
      return;
    }
    if (passGameAnimating || passGameClosePending) return;

    savePassGameSnapshot();
    window.clearTimeout(passGameCloseTimer);
    passGameClosePending = true;
    clearPassGameOpenFromEmpty();
    void playPassGameBoardFlip(false);
    passGameEl.classList.add("is-closing");
    passGameEl.classList.remove("is-open");
    document.querySelector(".app")?.classList.remove("is-pass-game-open");
    const boardFlipMs =
      (passRows + passCols - 2) * DAY_GAME_BOARD_FLIP_STAGGER_MS +
      DAY_GAME_BOARD_FLIP_MS;
    passGameCloseTimer = window.setTimeout(
      finishPassGameClose,
      Math.max(DAY_PAGE_CLOSE_MS, boardFlipMs)
    );
  }

  async function closePassLoseSplashForRetry() {
    if (!winSplashEl) return;
    if (
      winSplashEl.classList.contains("is-content-in") &&
      !winSplashEl.classList.contains("is-content-out")
    ) {
      winSplashEl.classList.add("is-content-out");
      await waitMs(getSplashContentOutWaitMs(false));
    }
    void fadeWinSplashOut();
    await waitMs(WIN_SPLASH_FADE_MS);
    await waitMs(DAY_GAME_RETRY_CLEAR_DELAY_MS);
    await playPassGameRetryClearFlip();
  }

  async function playPassLoseSplashAnimation() {
    if (!winSplashEl) return false;

    let retried = false;
    const choiceGate = createSkipGate();
    const onRetry = () => {
      if (!spendPassEnergy()) return;
      retried = true;
      passPaid = true;
      passGameOver = false;
      choiceGate.trigger();
    };
    const onSkip = () => choiceGate.trigger();
    const detach = () => {
      winSplashPassLoseRetryEl?.removeEventListener("click", onRetry);
      winSplashPassLoseSkipEl?.removeEventListener("click", onSkip);
    };

    isAnimating = true;
    updateActionKeys();

    resetWinSplashClasses();
    positionWinSplash();
    setWinSplashMode("pass-lose");
    setEnergyBalance(getEnergyBalance());
    winSplashEl.hidden = false;
    winSplashEl.setAttribute("aria-hidden", "false");

    winSplashPassLoseRetryEl?.addEventListener("click", onRetry);
    winSplashPassLoseSkipEl?.addEventListener("click", onSkip);

    const raceChoice = async (ms) => {
      const result = await Promise.race([
        waitMs(ms).then(() => "done"),
        choiceGate.promise,
      ]);
      return result === "skip";
    };

    try {
      const fadeInPromise = fadeWinSplashIn();
      if (
        (await Promise.race([
          fadeInPromise.then(() => "done"),
          choiceGate.promise,
        ])) === "skip"
      ) {
        detach();
        if (retried) {
          await closePassLoseSplashForRetry();
          return true;
        }
        await finishSplashTowardResult(null);
        return false;
      }

      if (await raceChoice(WIN_SPLASH_CONTENT_DELAY_MS)) {
        detach();
        if (retried) {
          await closePassLoseSplashForRetry();
          return true;
        }
        await finishSplashTowardResult(null);
        return false;
      }

      requestAnimationFrame(() => {
        winSplashEl.classList.add("is-content-in");
      });

      const titleAtMs = Math.round(WIN_SPLASH_CONTENT_MS * WIN_SPLASH_TITLE_AT);

      if (await raceChoice(titleAtMs)) {
        detach();
        if (retried) {
          await closePassLoseSplashForRetry();
          return true;
        }
        await finishSplashTowardResult(null);
        return false;
      }

      winSplashEl.classList.add("is-title-in");

      if (await raceChoice(WIN_SPLASH_TITLE_MS)) {
        detach();
        if (retried) {
          await closePassLoseSplashForRetry();
          return true;
        }
        await finishSplashTowardResult(null);
        return false;
      }

      await choiceGate.promise;
      detach();

      if (retried) {
        await closePassLoseSplashForRetry();
        return true;
      }

      winSplashEl.classList.add("is-content-out");
      await waitMs(getSplashContentOutWaitMs(willShowFollowUpSplash()));
      await finishSplashTowardResult(null, {
        contentAlreadyOut: true,
      });
      return false;
    } finally {
      detach();
    }
  }

  function initPassMode() {
    if (!passPageEl || !passGameEl) return;

    buildPassGameKeyboard();
    updateHomePassLevel();
    renderPassCta();

    gameHomePassEl?.addEventListener("click", () => {
      openPassPage();
    });
    passBackBtnEl?.addEventListener("click", () => {
      closePassPage();
    });
    passPageMoreEl?.addEventListener("click", () => {
      openPassHistorySheet();
    });

    passPageCtaEl?.addEventListener("pointerdown", (event) => {
      if (event.button != null && event.button !== 0) return;
      passPageCtaEl.classList.add("is-pressed");
    });
    const clearCtaPressed = () => {
      passPageCtaEl?.classList.remove("is-pressed");
    };
    passPageCtaEl?.addEventListener("pointerup", clearCtaPressed);
    passPageCtaEl?.addEventListener("pointercancel", clearCtaPressed);
    passPageCtaEl?.addEventListener("pointerleave", clearCtaPressed);
    passPageCtaEl?.addEventListener("click", handlePassPageCtaClick);

    passPageMoreEl?.addEventListener("pointerdown", (event) => {
      if (event.button != null && event.button !== 0) return;
      passPageMoreEl.classList.add("is-pressed");
    });
    const clearMorePressed = () => {
      passPageMoreEl?.classList.remove("is-pressed");
    };
    passPageMoreEl?.addEventListener("pointerup", clearMorePressed);
    passPageMoreEl?.addEventListener("pointercancel", clearMorePressed);
    passPageMoreEl?.addEventListener("pointerleave", clearMorePressed);

    passGameBackEl?.addEventListener("click", () => {
      closePassGame();
    });
    passGameCheckEl?.addEventListener("pointerdown", (event) => {
      if (event.button != null && event.button !== 0) return;
      if (passGameCheckEl.disabled) return;
      passGameCheckEl.classList.add("is-pressed");
    });
    const clearCheckPressed = () => {
      passGameCheckEl?.classList.remove("is-pressed");
    };
    passGameCheckEl?.addEventListener("pointerup", clearCheckPressed);
    passGameCheckEl?.addEventListener("pointercancel", clearCheckPressed);
    passGameCheckEl?.addEventListener("pointerleave", clearCheckPressed);
    passGameCheckEl?.addEventListener("click", () => {
      passGameOnKey("✓");
    });

    window.addEventListener("resize", () => {
      layoutPassGame();
      layoutPassMini();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;

    const key = event.key.toUpperCase();
    if (onboardingActive) {
      if (key === "ENTER") onboardingOnKey("✓");
      else if (key === "BACKSPACE") onboardingOnKey("⌫");
      else if (/^[А-ЯЁ]$/.test(key)) onboardingOnKey(key);
      return;
    }

    if (passGameEl && !passGameEl.hidden && passGameEl.classList.contains("is-open")) {
      if (key === "ENTER") passGameOnKey("✓");
      else if (key === "BACKSPACE") passGameOnKey("⌫");
      else if (/^[А-ЯЁ]$/.test(key)) passGameOnKey(key);
      return;
    }

    if (dayGameEl && !dayGameEl.hidden && dayGameEl.classList.contains("is-open")) {
      if (key === "ENTER") dayGameOnKey("✓");
      else if (key === "BACKSPACE") dayGameOnKey("⌫");
      else if (/^[А-ЯЁ]$/.test(key)) dayGameOnKey(key);
      return;
    }

    if (document.getElementById("game-main")?.hidden) return;

    if (key === "ENTER") onKey("✓");
    else if (key === "BACKSPACE") onKey("⌫");
    else if (/^[А-ЯЁ]$/.test(key)) onKey(key);
  });

  scenarioSelectEl?.addEventListener("change", markProfileSettingsDirty);
  thematicWordSwitchEl?.addEventListener("change", () => {
    if (thematicWordSwitchEl.checked && notifySplashSwitchEl?.checked) {
      notifySplashSwitchEl.checked = false;
    }
    markProfileSettingsDirty();
  });
  notifySplashSwitchEl?.addEventListener("change", () => {
    if (notifySplashSwitchEl.checked && thematicWordSwitchEl?.checked) {
      thematicWordSwitchEl.checked = false;
    }
    markProfileSettingsDirty();
  });
  tasksProgressSplashSwitchEl?.addEventListener(
    "change",
    markProfileSettingsDirty
  );
  raffleSectionSwitchEl?.addEventListener("change", () => {
    const preservedCoins = coinBalance;
    resetRaffleProgress();
    setCoinBalance(preservedCoins);
    applyRaffleSectionVisibility();
  });
  raffleResetProgressBtnEl?.addEventListener("click", resetRaffleProgress);
  raffleAddCoinsBtnEl?.addEventListener("click", () => {
    setCoinBalance(coinBalance + 5000);
  });
  raffleRemoveCoinsBtnEl?.addEventListener("click", () => {
    setCoinBalance(Math.max(0, coinBalance - 5000));
  });
  startOnboardingBtnEl?.addEventListener("click", () => {
    void startOnboarding();
  });
  onboardingCloseBtnEl?.addEventListener("click", () => {
    void closeOnboarding();
  });
  document.querySelector(".app > .header .close-btn")?.addEventListener("click", () => {
    if (!isOnboardingSession()) return;
    void closeOnboarding();
  });
  onboardingIntroActionEl?.addEventListener("click", () => {
    void handleOnboardingIntroAction();
  });
  onboardingIntroBackEl?.addEventListener("click", () => {
    void goOnboardingIntroStep(0);
  });
  onboardingInfoBtnEl?.addEventListener("click", (event) => {
    event.preventDefault();
    openOnboardingRulesSheet();
  });
  winSplashShareEl?.addEventListener("click", (event) => {
    event.preventDefault();
  });
  winSplashThematicCtaEl?.addEventListener("click", (event) => {
    event.preventDefault();
  });

  buildGrid();
  buildKeyboard();
  buildOnboardingGrid();
  buildOnboardingKeyboard();
  updateOnboardingActionKeys();
  initTabBar();
  initPrizesSegment();
  applyRaffleSectionVisibility();
  preventMobileZoomGestures();
  applyWinResultContent();
  syncFrameViewportHeight();
  updateLayout();
  updateActionKeys();
  renderWinProgress();
  mountPrizeForPanel(winProgressPanelEl, { hidden: false });
  syncActivePrizePosition();
  initRaffleCarousel();
  initRaffleCardPress();
  initGameHomePatternFlip();
  initGameHomeCardPress();
  initDayPage();
  initDayGame();
  initPassMode();
  updateDayProgressBars();
  updateHomeDaySubtitle();
  window.clearInterval(homeDaySubtitleTimer);
  homeDaySubtitleTimer = window.setInterval(updateHomeDaySubtitle, 1000);
  window.addEventListener("resize", updateDayProgressBars);
  initResultSheet();
  initDayHistorySheet();
  initTaskSheet();
  initRaffleBuySheet();
  initOnboardingRulesSheet();
  winProgressStageEl?.addEventListener("click", handlePrizeColumnClick);
  frameEl?.addEventListener("pointerdown", handlePrizesHintPointerDown, true);
  resetRaffleProgress();
  updateMainScrollFade();
  updateRaffleScrollFade();

  mainEl?.addEventListener(
    "scroll",
    () => {
      updateMainScrollFade();
      layoutPrizeProgressTooltip();
    },
    { passive: true }
  );
  rafflePageEl?.addEventListener("scroll", updateRaffleScrollFade, { passive: true });
  prizesPageEl?.addEventListener("scroll", updatePrizesScrollFade, {
    passive: true,
  });
  drawsPageEl?.addEventListener("scroll", updateDrawsScrollFade, {
    passive: true,
  });
  updatePrizesScrollFade();
  updateDrawsScrollFade();
  document.querySelector(".win-block--yellow")?.addEventListener("click", playAgain);
  window.addEventListener("resize", handleViewportChange);
  window.visualViewport?.addEventListener("resize", handleViewportChange);
  window.visualViewport?.addEventListener("scroll", handleViewportChange);
  window.addEventListener("orientationchange", () => {
    window.setTimeout(handleViewportChange, 100);
  });
  if (document.fonts?.ready) {
    document.fonts.ready.then(handleViewportChange);
  }
})();
