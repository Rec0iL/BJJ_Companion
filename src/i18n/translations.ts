import { BeltLevel, LinkType, Perspective, Proficiency } from '../types/graph';

export type Language = 'en' | 'de';

export interface Translations {
  app: {
    loading: string;
    searchPlaceholder: string;
    all: string;
    gi: string;
    nogi: string;
    aGame: string;
    noLegLocks: string;
    legendAndFilters: string;
    focus: string;
    hop: string;
    hops: string;
    fullMap: string;
    route: string;
    drill: string;
    toggleLabels: string;
    resetCamera: string;
    addNewNode: string;
    settingsAria: string;
    languageAria: string;
    legend: string;
    heatmap: string;
    byType: string;
    sequences: string;
    matLog: string;
    view2D: string;
    view3D: string;
    ibjjfPill: string;
  };
  ruleset: {
    title: string;
    hint: string;
    all: string;
    white: string;
    blue: string;
    purple: string;
    brown: string;
    black: string;
  };
  sequences: {
    title: string;
    subtitle: string;
    newBtn: string;
    empty: string;
    templatesTitle: string;
    play3D: string;
    play2D: string;
    deleteBtn: string;
    saveFromRoute: string;
    namePlaceholder: string;
    descPlaceholder: string;
    stepsLabel: string;
    addStepPlaceholder: string;
    saveBtn: string;
    cancel: string;
    savedToast: (name: string) => string;
    deletedToast: string;
    stepCount: (count: number) => string;
    playingBanner: (name: string) => string;
  };
  sessions: {
    title: string;
    subtitle: string;
    logNewBtn: string;
    empty: string;
    dateLabel: string;
    titlePlaceholder: string;
    notesPlaceholder: string;
    drilledLabel: string;
    hitLabel: string;
    caughtLabel: string;
    addMovePlaceholder: string;
    saveSessionBtn: string;
    cancel: string;
    viewEscapes: string;
    jumpToNode: string;
    recentWeakSpots: string;
    savedToast: string;
    deletedToast: string;
    totalSessions: (count: number) => string;
  };
  focus2D: {
    title: string;
    backTo3D: string;
    pickNodeHint: string;
    incomingHeader: (count: number) => string;
    outgoingHeader: (count: number) => string;
    openDetails: string;
    activeChainTitle: (steps: number) => string;
    noIncoming: string;
    noOutgoing: string;
    saveChain: string;
  };
  update: {
    readyTitle: string;
    readyDesc: string;
    refreshBtn: string;
    laterBtn: string;
    checkBtn: string;
    checkingBtn: string;
    upToDate: string;
    offlineMsg: string;
    updateFound: string;
  };
  legendCard: {
    title: string;
    heatmapTitle: string;
    subtitle: string;
    heatmapSubtitle: string;
    aGameRingTitle: string;
    aGameRingDesc: string;
    linksTitle: string;
    tapToToggle: string;
    colorByType: string;
    colorByMastery: string;
  };
  toast: {
    addedAndLinked: (name: string) => string;
    saved: (name: string) => string;
    deleted: (name: string) => string;
    linkCreated: string;
    linkRemoved: string;
    sharedSystem: (count: number) => string;
    exportedSystem: (count: number) => string;
    imported: (nodes: number, edges: number) => string;
    merged: (nodes: number, edges: number) => string;
    restoredHidden: (count: number) => string;
    resetDone: string;
  };
  search: {
    placeholder: string;
    close: string;
    clearAria: string;
    noResults: (query: string) => string;
    aka: string;
  };
  nodeSheet: {
    peekGraph: string;
    expandSheet: string;
    closeAria: string;
    hiddenBadge: string;
    linkedMove: string;
    linkExisting: string;
    edit: string;
    shareSystem: string;
    hide: string;
    unhide: string;
    delete: string;
    confirmDelete: string;
    tabFlow: (count: number) => string;
    tabDetails: string;
    tabMedia: (count: number) => string;
    outgoingTitle: (count: number) => string;
    outgoingEmpty: string;
    incomingTitle: (count: number) => string;
    incomingEmpty: string;
    triggerPrefix: string;
    toggleAGameLink: string;
    deleteLink: string;
    personalNotes: string;
    editNotes: string;
    noNotes: string;
    keyCues: string;
    commonMistakes: string;
    videosTitle: string;
    addLink: string;
    videoTitlePlaceholder: string;
    videoUrlPlaceholder: string;
    cancel: string;
    saveVideo: string;
    noVideos: string;
    playHere: string;
    openYouTube: string;
    photosTitle: string;
    addPhoto: string;
    saving: string;
    noPhotos: string;
    deleteImageAria: string;
    youtubeDefaultTitle: string;
    linkDefaultTitle: string;
    beltSuffix: string;
  };
  editor: {
    editTitle: string;
    addLinkedTitle: string;
    createTitle: string;
    newNodePlaceholderName: string;
    connectionSettings: string;
    outgoing: string;
    incoming: string;
    linkLabelPlaceholder: string;
    linkConditionPlaceholder: string;
    nameLabel: string;
    namePlaceholder: string;
    aliasesLabel: string;
    aliasesPlaceholder: string;
    nodeTypeLabel: string;
    perspectiveLabel: string;
    modalityLabel: string;
    bothModality: string;
    giOnly: string;
    nogiOnly: string;
    beltLabel: string;
    beltOption: (beltName: string) => string;
    masteryLabel: string;
    descriptionLabel: string;
    descriptionPlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    cuesLabel: string;
    cuesPlaceholder: string;
    mistakesLabel: string;
    mistakesPlaceholder: string;
    tagsLabel: string;
    tagsPlaceholder: string;
    cancel: string;
    saveChanges: string;
    createNode: string;
    defaultCustomDesc: string;
  };
  linkModal: {
    title: string;
    fromToTarget: (name: string) => string;
    sourceToAnchor: (name: string) => string;
    selectTarget: string;
    selectSource: string;
    searchPlaceholder: string;
    linkCategory: string;
    actionLabel: string;
    actionPlaceholder: string;
    triggerLabel: string;
    triggerPlaceholder: string;
    markAGame: string;
    cancel: string;
    createLink: string;
  };
  filterSheet: {
    title: string;
    reset: string;
    nodeTypesTitle: string;
    perspectiveTitle: string;
    allPerspectives: string;
    focusDepthTitle: string;
    focusDepthValue: (depth: 1 | 2) => string;
    hiddenNodesTitle: string;
    showingHidden: string;
    hiddenExcluded: string;
    linkLegendTitle: string;
    aGameRouteLegend: string;
  };
  pathFinder: {
    title: string;
    clearRoute: string;
    start: string;
    goal: string;
    pickStart: string;
    pickGoal: string;
    searchStart: string;
    searchGoal: string;
    noPath: string;
    routeTab: (index: number, steps: number) => string;
    lightUp3D: string;
    prev: string;
    next: string;
    stepOf: (step: number, total: number, name: string) => string;
    nextAction: (label: string) => string;
    presets: {
      sideToBack: string;
      mountToHeelHook: string;
      standingToRnc: string;
      dlrToMount: string;
    };
  };
  drill: {
    title: string;
    drilledBadge: (count: number) => string;
    positionsAndGuards: string;
    myAGame: string;
    notEnoughNodes: string;
    reactionBadge: string;
    recallBadge: string;
    viewIn3D: string;
    opponentReaction: string;
    revealBtn: string;
    targetTransitions: (count: number) => string;
    positionCues: string;
    updateMastery: (name: string) => string;
    nextRandomDrill: string;
    scenarioReaction: (nodeName: string, condition: string) => string;
    scenarioAllOptions: (nodeName: string, count: number) => string;
  };
  settings: {
    title: string;
    languageSection: string;
    languageHint: string;
    nodesLocal: string;
    transitions: string;
    aGame: string;
    installTitle: string;
    installNow: string;
    installIosLabel: string;
    installIosText: string;
    installAndroidLabel: string;
    installAndroidText: string;
    installOfflineNote: string;
    backupTitle: string;
    fullBackupBtn: string;
    shareAGameBtn: string;
    importTitle: string;
    merge: string;
    replaceAll: string;
    chooseJsonBtn: string;
    customTypesTitle: string;
    customTypePlaceholder: string;
    shapePrefix: string;
    addTypeBtn: string;
    encyclopediaTitle: string;
    mergeDefaultsBtn: string;
    unhideAllBtn: (count: number) => string;
    resetAllBtn: string;
    cancel: string;
    confirmResetBtn: string;
    statusExportedFull: string;
    statusExportedAGame: string;
    statusImported: (name: string, mode: 'merge' | 'replace') => string;
    statusParseError: string;
    statusCustomTypeAdded: (name: string) => string;
    statusMergedDefaults: string;
    statusRestoredHidden: (count: number) => string;
    statusReset: string;
    customTypeDefaultDesc: string;
  };
  mediaViewer: {
    referenceImage: string;
    openYouTube: string;
  };
  taxonomy: {
    nodeTypes: Record<string, { label: string; shortLabel: string; description: string }>;
    linkTypes: Record<LinkType, { label: string; shortLabel: string }>;
    proficiency: Record<Proficiency, string>;
    perspective: Record<Perspective, { label: string; badge: string }>;
    belts: Record<BeltLevel, string>;
    shapes: Record<string, string>;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    app: {
      loading: 'Loading MATGRAPH 3D...',
      searchPlaceholder: 'Search moves, guards, aliases (411, SLX)...',
      all: 'All',
      gi: 'Gi',
      nogi: 'No-Gi',
      aGame: 'A-Game',
      noLegLocks: 'No Leg Locks',
      legendAndFilters: 'Legend & Filters',
      focus: 'Focus:',
      hop: '1-Hop',
      hops: '2-Hop',
      fullMap: 'Full Map',
      route: 'Route',
      drill: 'Drill',
      toggleLabels: 'Toggle all 3D labels',
      resetCamera: 'Reset 3D camera',
      addNewNode: 'Add new node',
      settingsAria: 'Settings and backup',
      languageAria: 'Switch language',
      legend: 'Legend',
      heatmap: 'Heatmap',
      byType: 'By Type',
      sequences: 'Flows',
      matLog: 'Log',
      view2D: '2D',
      view3D: '3D',
      ibjjfPill: 'Rules:',
    },
    ruleset: {
      title: 'IBJJF Belt Ruleset Filter',
      hint: 'Hides techniques illegal at the selected IBJJF adult competition belt.',
      all: 'All / Sub-Only',
      white: 'IBJJF White',
      blue: 'IBJJF Blue',
      purple: 'IBJJF Purple',
      brown: 'IBJJF Brown',
      black: 'IBJJF Black',
    },
    sequences: {
      title: 'Saved Gameplans & Flows',
      subtitle: 'Store your competition chains and play them step-by-step in 3D or 2D.',
      newBtn: 'New Flow',
      empty: 'No saved flows yet. Build one below or save directly from the Route Finder!',
      templatesTitle: 'Starter Templates (Tap to Play or Clone)',
      play3D: 'Play 3D',
      play2D: 'View 2D',
      deleteBtn: 'Delete',
      saveFromRoute: 'Save Flow',
      namePlaceholder: 'Flow name (e.g., My Comp Half Guard A-Game)',
      descPlaceholder: 'Short tactical note (optional)',
      stepsLabel: 'Sequence Steps (in order)',
      addStepPlaceholder: 'Search node to append to sequence...',
      saveBtn: 'Save Gameplan',
      cancel: 'Cancel',
      savedToast: (name) => `Saved flow "${name}"`,
      deletedToast: 'Gameplan removed',
      stepCount: (count) => `${count} steps`,
      playingBanner: (name) => `Flow: ${name}`,
    },
    sessions: {
      title: 'Mat Session Log',
      subtitle: 'Log class & sparring rounds to track what you drilled, hit, or got caught in.',
      logNewBtn: 'Log Session',
      empty: 'No mat sessions logged yet. Record your next class or open mat!',
      dateLabel: 'Date',
      titlePlaceholder: 'Session title (e.g., Tuesday No-Gi Open Mat)',
      notesPlaceholder: 'Key takeaways, coach tips, cardio/pacing notes...',
      drilledLabel: 'Drilled in Class',
      hitLabel: 'Hit in Sparring',
      caughtLabel: 'Got Caught / Stuck In',
      addMovePlaceholder: 'Search move or position to tag...',
      saveSessionBtn: 'Save Session',
      cancel: 'Cancel',
      viewEscapes: 'Escapes →',
      jumpToNode: 'Open',
      recentWeakSpots: 'Recent Trouble Spots (Tap to Study Escapes)',
      savedToast: 'Mat session logged',
      deletedToast: 'Session deleted',
      totalSessions: (count) => `${count} session${count === 1 ? '' : 's'}`,
    },
    focus2D: {
      title: '2D Mat-Side Flowchart',
      backTo3D: 'Back to 3D',
      pickNodeHint: 'Tap any position or move from Search, Route, or 3D to view its 2D tree.',
      incomingHeader: (count) => `Entries Into Here (${count})`,
      outgoingHeader: (count) => `Next Transitions & Attacks (${count})`,
      openDetails: 'Notes & Video',
      activeChainTitle: (steps) => `Step-by-Step Chain (${steps} steps)`,
      noIncoming: 'No direct entries under current filters.',
      noOutgoing: 'Terminal finish or no outgoing transitions yet.',
      saveChain: 'Save Flow',
    },
    update: {
      readyTitle: 'New version available',
      readyDesc: 'Tap to reload and apply the latest MATGRAPH update.',
      refreshBtn: 'Refresh',
      laterBtn: 'Later',
      checkBtn: 'Check for App Updates',
      checkingBtn: 'Checking...',
      upToDate: 'App is already up to date.',
      offlineMsg: 'You are offline — connect to check for updates.',
      updateFound: 'Update found! Tap Refresh in the banner to apply.',
    },
    legendCard: {
      title: '3D Node Legend',
      heatmapTitle: 'Mastery Heatmap',
      subtitle: 'Tap any type to toggle visibility',
      heatmapSubtitle: 'Nodes colored by your personal proficiency',
      aGameRingTitle: 'Gold Halo Ring',
      aGameRingDesc: 'Moves marked as part of your personal A-Game.',
      linksTitle: 'Flow Link Colors',
      tapToToggle: 'Tap to filter',
      colorByType: 'Node Type',
      colorByMastery: 'Mastery',
    },
    toast: {
      addedAndLinked: (name) => `Added & linked "${name}"`,
      saved: (name) => `Saved "${name}"`,
      deleted: (name) => `Deleted "${name}"`,
      linkCreated: 'Transition link created',
      linkRemoved: 'Link removed',
      sharedSystem: (count) => `Shared ${count}-node system`,
      exportedSystem: (count) => `Exported ${count}-node system JSON`,
      imported: (nodes, edges) => `Imported ${nodes} nodes & ${edges} links`,
      merged: (nodes, edges) => `Merged ${nodes} nodes & ${edges} links`,
      restoredHidden: (count) => `Restored ${count} hidden node(s)`,
      resetDone: 'Reset to default BJJ encyclopedia',
    },
    search: {
      placeholder: 'Search moves, aliases (411, SLX, Upa, Bolo)...',
      close: 'Close',
      clearAria: 'Clear search',
      noResults: (q) => `No matching positions or moves found for "${q}".`,
      aka: 'aka',
    },
    nodeSheet: {
      peekGraph: 'Peek 3D Graph',
      expandSheet: 'Expand Sheet',
      closeAria: 'Close inspector',
      hiddenBadge: 'Hidden',
      linkedMove: 'Linked Move',
      linkExisting: 'Link Existing',
      edit: 'Edit',
      shareSystem: 'Share System',
      hide: 'Hide',
      unhide: 'Unhide',
      delete: 'Delete',
      confirmDelete: 'Confirm Delete',
      tabFlow: (count) => `Flow (${count})`,
      tabDetails: 'Details & Notes',
      tabMedia: (count) => `Media (${count})`,
      outgoingTitle: (count) => `Outgoing Transitions (${count})`,
      outgoingEmpty: 'No outgoing links yet. Tap "+ Linked Move" to build your chain.',
      incomingTitle: (count) => `Incoming Entries (${count})`,
      incomingEmpty: 'No incoming entries.',
      triggerPrefix: 'Trigger:',
      toggleAGameLink: 'Toggle A-Game link',
      deleteLink: 'Delete link',
      personalNotes: 'Personal Notes',
      editNotes: 'Edit Notes',
      noNotes: 'No personal annotations yet. Tap "Edit Notes" to record coach details or sparring cues.',
      keyCues: 'Key Execution Cues',
      commonMistakes: 'Common Mistakes',
      videosTitle: 'YouTube & Video Links',
      addLink: 'Add Link',
      videoTitlePlaceholder: 'Title (e.g., Lachlan Giles K-Guard entry)',
      videoUrlPlaceholder: 'Paste YouTube URL (supports ?t=90 timestamps)',
      cancel: 'Cancel',
      saveVideo: 'Save Video',
      noVideos: 'No video links yet. Paste any YouTube link (including timestamps) to play inline or open in YouTube.',
      playHere: 'Play Here',
      openYouTube: 'Open YouTube',
      photosTitle: 'Offline Photos & Diagrams (Saved on Device)',
      addPhoto: 'Add Photo',
      saving: 'Saving...',
      noPhotos: 'Snap whiteboard notes or attach diagrams—compressed and stored offline right on your phone.',
      deleteImageAria: 'Delete image',
      youtubeDefaultTitle: 'YouTube Reference',
      linkDefaultTitle: 'Reference Link',
      beltSuffix: 'Belt',
    },
    editor: {
      editTitle: 'Edit Node',
      addLinkedTitle: 'Add Linked Move / State',
      createTitle: 'Create New Node',
      newNodePlaceholderName: 'New Node',
      connectionSettings: 'Connection Settings',
      outgoing: 'Outgoing',
      incoming: 'Incoming',
      linkLabelPlaceholder: 'Link label (optional)',
      linkConditionPlaceholder: 'Trigger / defense cue',
      nameLabel: 'Move / State Name *',
      namePlaceholder: 'e.g., Coyote Knee Tap, Tripod Sweep, Half-Butterfly...',
      aliasesLabel: 'Aliases / Synonyms (comma-separated)',
      aliasesPlaceholder: 'e.g., 411, Honey Hole, Inside Sankaku',
      nodeTypeLabel: 'Node Type',
      perspectiveLabel: 'Perspective',
      modalityLabel: 'Gi / No-Gi',
      bothModality: 'Both (Gi & No-Gi)',
      giOnly: 'Gi Only',
      nogiOnly: 'No-Gi Only',
      beltLabel: 'Belt Level',
      beltOption: (b) => `${b} Belt`,
      masteryLabel: 'Personal Mastery',
      descriptionLabel: 'Overview / Summary',
      descriptionPlaceholder: 'Brief tactical description...',
      notesLabel: 'Personal Notes (Coach tips, body-type tweaks)',
      notesPlaceholder: 'Write your own annotations, spar observations, or reminders...',
      cuesLabel: 'Key Cues (one per line)',
      cuesPlaceholder: 'Keep elbows tight\nCut a 90-degree angle',
      mistakesLabel: 'Common Mistakes (one per line)',
      mistakesPlaceholder: 'Lying flat on spine\nIgnoring far underhook',
      tagsLabel: 'Tags (comma-separated)',
      tagsPlaceholder: 'e.g., half-guard, modern, leg-locks',
      cancel: 'Cancel',
      saveChanges: 'Save Changes',
      createNode: 'Create Node',
      defaultCustomDesc: 'Custom user entry.',
    },
    linkModal: {
      title: 'Link to Existing Node',
      fromToTarget: (name) => `From ${name} → Target`,
      sourceToAnchor: (name) => `Source → To ${name}`,
      selectTarget: 'Select Target Node',
      selectSource: 'Select Source Node',
      searchPlaceholder: 'Search node name or alias...',
      linkCategory: 'Link Category',
      actionLabel: 'Action Label',
      actionPlaceholder: 'e.g., Shoot Triangle',
      triggerLabel: 'Trigger / Reaction (for Drills)',
      triggerPlaceholder: 'e.g., Opponent posts far hand',
      markAGame: 'Mark as A-Game Link',
      cancel: 'Cancel',
      createLink: 'Create Link',
    },
    filterSheet: {
      title: 'Filters & 3D Legend',
      reset: 'Reset',
      nodeTypesTitle: 'Node Types (Tap to Toggle Visibility)',
      perspectiveTitle: 'Perspective',
      allPerspectives: 'All Perspectives',
      focusDepthTitle: 'Focus Depth',
      focusDepthValue: (depth) => `${depth}-Hop Neighborhood`,
      hiddenNodesTitle: 'Hidden Nodes',
      showingHidden: 'Showing Hidden',
      hiddenExcluded: 'Hidden Excluded',
      linkLegendTitle: '3D Link Flow Legend',
      aGameRouteLegend: 'A-Game / Active Route',
    },
    pathFinder: {
      title: 'Route / Path Finder',
      clearRoute: 'Clear 3D Route',
      start: 'Start',
      goal: 'Goal',
      pickStart: 'Pick start...',
      pickGoal: 'Pick goal...',
      searchStart: 'Search start position or move...',
      searchGoal: 'Search goal position or move...',
      noPath: 'No directed path found under the current Gi/No-Gi filters. Try switching modality to "All".',
      routeTab: (idx, steps) => `Route ${idx} (${steps} steps)`,
      lightUp3D: 'Light Up 3D',
      prev: 'Prev',
      next: 'Next',
      stepOf: (step, total, name) => `Step ${step}/${total}: ${name}`,
      nextAction: (label) => `Next: ${label}`,
      presets: {
        sideToBack: 'Side Bottom → Back',
        mountToHeelHook: 'Mounted → Heel Hook',
        standingToRnc: 'Standing → RNC',
        dlrToMount: 'DLR → Mount',
      },
    },
    drill: {
      title: 'Mat Drill / Quiz Prompt',
      drilledBadge: (count) => `${count} Drilled`,
      positionsAndGuards: 'Positions & Guards',
      myAGame: 'My A-Game',
      notEnoughNodes: 'Not enough matching nodes with transitions for this filter. Try disabling "My A-Game" or switching Gi/No-Gi filters.',
      reactionBadge: 'Reaction Counter',
      recallBadge: 'Positional Recall',
      viewIn3D: 'View in 3D',
      opponentReaction: 'Opponent reaction:',
      revealBtn: 'Reveal Transitions & Key Cues',
      targetTransitions: (count) => `Target Transitions (${count})`,
      positionCues: 'Position Cues',
      updateMastery: (name) => `Update Mastery for ${name}`,
      nextRandomDrill: 'Next Random Drill',
      scenarioReaction: (name, cond) =>
        `You are in ${name}. Trigger: "${cond}". What is your next transition or counter?`,
      scenarioAllOptions: (name, count) =>
        `You are in ${name}. Name at least ${count} high-percentage transitions, attacks, or escapes from here.`,
    },
    settings: {
      title: 'Data, Language & Install',
      languageSection: 'Language / Sprache',
      languageHint: 'Switches UI, taxonomy labels, search aliases, and built-in BJJ catalog.',
      nodesLocal: 'Nodes Local',
      transitions: 'Transitions',
      aGame: 'A-Game',
      installTitle: 'Install on Phone (Offline App)',
      installNow: 'Install Now',
      installIosLabel: 'iOS Safari:',
      installIosText: 'Tap Share → Add to Home Screen.',
      installAndroidLabel: 'Android Chrome:',
      installAndroidText: 'Tap browser menu → Install App.',
      installOfflineNote: 'All edits, notes, and photos stay saved offline on your device.',
      backupTitle: 'Backup, Restore & Share Systems',
      fullBackupBtn: 'Full Backup JSON',
      shareAGameBtn: 'Share My A-Game',
      importTitle: 'Import JSON File',
      merge: 'Merge',
      replaceAll: 'Replace All',
      chooseJsonBtn: 'Choose MATGRAPH .json File',
      customTypesTitle: 'Custom Node Types',
      customTypePlaceholder: 'e.g., Grip, Concept, Dilemma',
      shapePrefix: 'Shape:',
      addTypeBtn: 'Add Type',
      encyclopediaTitle: 'Default BJJ Encyclopedia Maintenance',
      mergeDefaultsBtn: 'Merge New Default Moves (Safe)',
      unhideAllBtn: (count) => `Unhide All Hidden Nodes (${count})`,
      resetAllBtn: 'Reset Entire Graph to Defaults',
      cancel: 'Cancel',
      confirmResetBtn: 'Yes, Wipe & Reset',
      statusExportedFull: 'Full JSON backup exported.',
      statusExportedAGame: 'A-Game system exported.',
      statusImported: (name, mode) =>
        `Imported "${name}" (${mode === 'merge' ? 'merged cleanly' : 'replaced graph'}).`,
      statusParseError: 'Failed to parse JSON file.',
      statusCustomTypeAdded: (name) => `Added custom node type "${name}".`,
      statusMergedDefaults: 'Checked & merged any new default moves without overwriting your edits.',
      statusRestoredHidden: (count) => `Restored ${count} hidden node(s).`,
      statusReset: 'Graph reset to fresh default BJJ encyclopedia.',
      customTypeDefaultDesc: 'User-defined custom node type.',
    },
    mediaViewer: {
      referenceImage: 'Reference Image',
      openYouTube: 'Open YouTube',
    },
    taxonomy: {
      nodeTypes: {
        position: {
          label: 'Position / Pin',
          shortLabel: 'Position',
          description: 'Core positional hubs & pins (Mount, Back, Side Control, Standing).',
        },
        guard: {
          label: 'Guard',
          shortLabel: 'Guard',
          description: 'Bottom leg-frame systems (Closed, Half, DLR, SLX, Butterfly, K-Guard).',
        },
        control: {
          label: 'Control / Entanglement',
          shortLabel: 'Control',
          description: 'Specialized control hubs (Saddle/411, Front Headlock, Kimura Trap, HQ).',
        },
        takedown: {
          label: 'Takedown / Entry',
          shortLabel: 'Takedown',
          description: 'Standing entries, wrestling shots, judo throws & guard pulls.',
        },
        pass: {
          label: 'Guard Pass',
          shortLabel: 'Pass',
          description: 'Techniques to clear the opponent’s legs into dominant top pins.',
        },
        sweep: {
          label: 'Sweep / Reversal',
          shortLabel: 'Sweep',
          description: 'Off-balances & reversals transitioning from bottom to top.',
        },
        escape: {
          label: 'Escape / Recovery',
          shortLabel: 'Escape',
          description: 'Pin escapes, submission defenses & guard retention recoveries.',
        },
        submission: {
          label: 'Submission',
          shortLabel: 'Sub',
          description: 'Terminal finishes: chokes, arm/shoulder locks, leg locks & slicers.',
        },
      },
      linkTypes: {
        transition: { label: 'Transition / Attack', shortLabel: 'Transition' },
        counter: { label: 'If Defended / Counter', shortLabel: 'Counter' },
        chain: { label: 'Chain / Follow-up', shortLabel: 'Chain' },
        setup: { label: 'Threat / Setup', shortLabel: 'Setup' },
        escape: { label: 'Escape / Recovery', shortLabel: 'Escape' },
      },
      proficiency: {
        unseen: 'Unseen',
        learning: 'Studying',
        drilling: 'Drilling',
        sparring: 'Sparring',
        'a-game': 'A-Game',
      },
      perspective: {
        top: { label: 'Top', badge: 'TOP' },
        bottom: { label: 'Bottom', badge: 'BTM' },
        neutral: { label: 'Neutral', badge: 'NTR' },
        offense: { label: 'Offense', badge: 'OFF' },
        defense: { label: 'Defense', badge: 'DEF' },
      },
      belts: {
        white: 'White',
        blue: 'Blue',
        purple: 'Purple',
        brown: 'Brown',
        black: 'Black',
      },
      shapes: {
        sphere: 'Sphere',
        icosahedron: 'Polyhedron',
        dodecahedron: 'Dodecahedron',
        octahedron: 'Diamond',
        box: 'Cube',
        cone: 'Pyramid',
        tetrahedron: 'Tetrahedron',
        torus: 'Ring',
      },
    },
  },

  de: {
    app: {
      loading: 'Lade MATGRAPH 3D...',
      searchPlaceholder: 'Techniken, Guards, Aliase suchen (411, SLX)...',
      all: 'Alle',
      gi: 'Gi',
      nogi: 'No-Gi',
      aGame: 'A-Game',
      noLegLocks: 'Ohne Beinhebel',
      legendAndFilters: 'Legende & Filter',
      focus: 'Fokus:',
      hop: '1-Sprung',
      hops: '2-Sprünge',
      fullMap: 'Gesamtansicht',
      route: 'Route',
      drill: 'Drill',
      toggleLabels: 'Alle 3D-Beschriftungen umschalten',
      resetCamera: '3D-Kamera zurücksetzen',
      addNewNode: 'Neuen Knoten hinzufügen',
      settingsAria: 'Einstellungen und Backup',
      languageAria: 'Sprache wechseln',
      legend: 'Legende',
      heatmap: 'Heatmap',
      byType: 'Nach Typ',
      sequences: 'Flows',
      matLog: 'Log',
      view2D: '2D',
      view3D: '3D',
      ibjjfPill: 'Regeln:',
    },
    ruleset: {
      title: 'IBJJF-Gürtel-Regelwerk',
      hint: 'Blendet Techniken aus, die auf der gewählten IBJJF-Wettkampfstufe verboten sind.',
      all: 'Alle / Sub-Only',
      white: 'IBJJF Weiß',
      blue: 'IBJJF Blau',
      purple: 'IBJJF Lila',
      brown: 'IBJJF Braun',
      black: 'IBJJF Schwarz',
    },
    sequences: {
      title: 'Gespeicherte Gameplans & Flows',
      subtitle: 'Speichere deine Wettkampf-Ketten und spiele sie Schritt für Schritt in 3D oder 2D ab.',
      newBtn: 'Neuer Flow',
      empty: 'Noch keine Flows gespeichert. Erstelle unten einen oder speichere direkt aus dem Routenfinder!',
      templatesTitle: 'Starter-Vorlagen (Abspielen oder übernehmen)',
      play3D: 'In 3D zeigen',
      play2D: '2D-Ansicht',
      deleteBtn: 'Löschen',
      saveFromRoute: 'Flow speichern',
      namePlaceholder: 'Name (z. B. Mein Wettkampf Half-Guard A-Game)',
      descPlaceholder: 'Kurze taktische Notiz (optional)',
      stepsLabel: 'Sequenz-Schritte (in Reihenfolge)',
      addStepPlaceholder: 'Position oder Technik suchen & anfügen...',
      saveBtn: 'Gameplan speichern',
      cancel: 'Abbrechen',
      savedToast: (name) => `Flow „${name}“ gespeichert`,
      deletedToast: 'Gameplan gelöscht',
      stepCount: (count) => `${count} Schritte`,
      playingBanner: (name) => `Flow: ${name}`,
    },
    sessions: {
      title: 'Trainings- & Matten-Log',
      subtitle: 'Halte fest, was du gedrillt, im Sparring getroffen oder worin du gefangen warst.',
      logNewBtn: 'Training loggen',
      empty: 'Noch keine Einheiten eingetragen. Logge dein nächstes Training oder Open Mat!',
      dateLabel: 'Datum',
      titlePlaceholder: 'Titel (z. B. Dienstag No-Gi Open Mat)',
      notesPlaceholder: 'Wichtige Erkenntnisse, Coach-Tipps, Sparring-Eindrücke...',
      drilledLabel: 'Im Training gedrillt',
      hitLabel: 'Im Sparring getroffen',
      caughtLabel: 'Gefangen / Festgesteckt in',
      addMovePlaceholder: 'Technik oder Position zum Taggen suchen...',
      saveSessionBtn: 'Einheit speichern',
      cancel: 'Abbrechen',
      viewEscapes: 'Befreiungen →',
      jumpToNode: 'Öffnen',
      recentWeakSpots: 'Aktuelle Baustellen (Tippen für Befreiungen)',
      savedToast: 'Trainingseinheit gespeichert',
      deletedToast: 'Einheit gelöscht',
      totalSessions: (count) => `${count} ${count === 1 ? 'Einheit' : 'Einheiten'}`,
    },
    focus2D: {
      title: '2D-Matten-Flowchart',
      backTo3D: 'Zurück zu 3D',
      pickNodeHint: 'Wähle eine Position über Suche, Route oder 3D aus, um den 2D-Baum anzuzeigen.',
      incomingHeader: (count) => `Einstiege hierher (${count})`,
      outgoingHeader: (count) => `Nächste Übergänge & Angriffe (${count})`,
      openDetails: 'Notizen & Video',
      activeChainTitle: (steps) => `Schritt-für-Schritt-Kette (${steps} Schritte)`,
      noIncoming: 'Keine direkten Einstiege unter den aktuellen Filtern.',
      noOutgoing: 'Abschlussgriff oder noch keine ausgehenden Übergänge.',
      saveChain: 'Flow speichern',
    },
    update: {
      readyTitle: 'Neue Version verfügbar',
      readyDesc: 'Tippe zum Neuladen, um das neueste MATGRAPH-Update zu aktivieren.',
      refreshBtn: 'Aktualisieren',
      laterBtn: 'Später',
      checkBtn: 'Nach App-Updates suchen',
      checkingBtn: 'Prüfe...',
      upToDate: 'Die App ist bereits auf dem neuesten Stand.',
      offlineMsg: 'Du bist offline – verbinde dich, um nach Updates zu suchen.',
      updateFound: 'Update gefunden! Tippe oben auf „Aktualisieren“.',
    },
    legendCard: {
      title: '3D-Knoten-Legende',
      heatmapTitle: 'Mastery-Heatmap',
      subtitle: 'Tippe auf einen Typ zum Ein-/Ausblenden',
      heatmapSubtitle: 'Knoten nach deinem persönlichen Level eingefärbt',
      aGameRingTitle: 'Goldener Ring',
      aGameRingDesc: 'Techniken, die als dein persönliches A-Game markiert sind.',
      linksTitle: 'Farben der Übergänge',
      tapToToggle: 'Tippen zum Filtern',
      colorByType: 'Knotentyp',
      colorByMastery: 'Level',
    },
    toast: {
      addedAndLinked: (name) => `"${name}" hinzugefügt & verknüpft`,
      saved: (name) => `"${name}" gespeichert`,
      deleted: (name) => `"${name}" gelöscht`,
      linkCreated: 'Übergang erstellt',
      linkRemoved: 'Verknüpfung entfernt',
      sharedSystem: (count) => `System mit ${count} Knoten geteilt`,
      exportedSystem: (count) => `System-JSON mit ${count} Knoten exportiert`,
      imported: (nodes, edges) => `${nodes} Knoten & ${edges} Übergänge importiert`,
      merged: (nodes, edges) => `${nodes} Knoten & ${edges} Übergänge ergänzt`,
      restoredHidden: (count) => `${count} ausgeblendete Knoten wiederhergestellt`,
      resetDone: 'Auf Standard-BJJ-Enzyklopädie zurückgesetzt',
    },
    search: {
      placeholder: 'Suche nach Techniken, Guards, Aliasen (411, SLX, Upa)...',
      close: 'Schließen',
      clearAria: 'Suche leeren',
      noResults: (q) => `Keine passenden Positionen oder Techniken für „${q}“ gefunden.`,
      aka: 'auch',
    },
    nodeSheet: {
      peekGraph: '3D-Graph zeigen',
      expandSheet: 'Aufklappen',
      closeAria: 'Detailansicht schließen',
      hiddenBadge: 'Ausgeblendet',
      linkedMove: 'Verknüpfte Technik',
      linkExisting: 'Verknüpfen',
      edit: 'Bearbeiten',
      shareSystem: 'System teilen',
      hide: 'Ausblenden',
      unhide: 'Einblenden',
      delete: 'Löschen',
      confirmDelete: 'Wirklich löschen?',
      tabFlow: (count) => `Übergänge (${count})`,
      tabDetails: 'Details & Notizen',
      tabMedia: (count) => `Medien (${count})`,
      outgoingTitle: (count) => `Mögliche Übergänge (${count})`,
      outgoingEmpty: 'Noch keine Übergänge. Tippe auf „+ Verknüpfte Technik“, um deine Kette aufzubauen.',
      incomingTitle: (count) => `Einstiege hierher (${count})`,
      incomingEmpty: 'Keine bekannten Einstiege.',
      triggerPrefix: 'Auslöser:',
      toggleAGameLink: 'Als A-Game-Übergang markieren',
      deleteLink: 'Verknüpfung löschen',
      personalNotes: 'Persönliche Notizen',
      editNotes: 'Notizen bearbeiten',
      noNotes: 'Noch keine eigenen Notizen. Tippe auf „Notizen bearbeiten“, um Coach-Tipps oder Sparring-Details festzuhalten.',
      keyCues: 'Wichtige Schlüsseldetails',
      commonMistakes: 'Häufige Fehler',
      videosTitle: 'YouTube- & Videolinks',
      addLink: 'Link hinzufügen',
      videoTitlePlaceholder: 'Titel (z. B. Lachlan Giles K-Guard Einstieg)',
      videoUrlPlaceholder: 'YouTube-Link einfügen (unterstützt ?t=90 Zeitstempel)',
      cancel: 'Abbrechen',
      saveVideo: 'Video speichern',
      noVideos: 'Noch keine Videos. Füge einen YouTube-Link (inkl. Zeitstempel) ein, um ihn hier abzuspielen oder in YouTube zu öffnen.',
      playHere: 'Hier abspielen',
      openYouTube: 'In YouTube öffnen',
      photosTitle: 'Offline-Fotos & Skizzen (auf Gerät gespeichert)',
      addPhoto: 'Foto hinzufügen',
      saving: 'Speichere...',
      noPhotos: 'Whiteboard-Notizen fotografieren oder Skizzen anhängen – komprimiert & offline direkt auf deinem Smartphone gespeichert.',
      deleteImageAria: 'Bild löschen',
      youtubeDefaultTitle: 'YouTube-Referenz',
      linkDefaultTitle: 'Referenz-Link',
      beltSuffix: 'Gurt',
    },
    editor: {
      editTitle: 'Knoten bearbeiten',
      addLinkedTitle: 'Verknüpfte Technik / Position',
      createTitle: 'Neuen Knoten erstellen',
      newNodePlaceholderName: 'Neuer Knoten',
      connectionSettings: 'Verbindungs-Einstellungen',
      outgoing: 'Ausgehend',
      incoming: 'Eingehend',
      linkLabelPlaceholder: 'Bezeichnung (optional)',
      linkConditionPlaceholder: 'Auslöser / Gegner-Reaktion',
      nameLabel: 'Name der Position / Technik *',
      namePlaceholder: 'z. B. Coyote Knee Tap, Tripod Sweep, Half-Butterfly...',
      aliasesLabel: 'Aliase / Synonyme (kommagetrennt)',
      aliasesPlaceholder: 'z. B. 411, Honey Hole, Inside Sankaku',
      nodeTypeLabel: 'Knotentyp',
      perspectiveLabel: 'Perspektive',
      modalityLabel: 'Gi / No-Gi',
      bothModality: 'Beides (Gi & No-Gi)',
      giOnly: 'Nur Gi',
      nogiOnly: 'Nur No-Gi',
      beltLabel: 'Gürtelstufe',
      beltOption: (b) => `${b}gurt`,
      masteryLabel: 'Eigenes Level',
      descriptionLabel: 'Kurzbeschreibung',
      descriptionPlaceholder: 'Kurze taktische Zusammenfassung...',
      notesLabel: 'Persönliche Notizen (Coach-Tipps, Anpassungen)',
      notesPlaceholder: 'Eigene Anmerkungen, Sparring-Beobachtungen oder Erinnerungen...',
      cuesLabel: 'Schlüsseldetails (eine Zeile pro Punkt)',
      cuesPlaceholder: 'Ellbogen eng halten\n90-Grad-Winkel schneiden',
      mistakesLabel: 'Häufige Fehler (eine Zeile pro Punkt)',
      mistakesPlaceholder: 'Flach auf dem Rücken liegen\nFernen Underhook ignorieren',
      tagsLabel: 'Tags (kommagetrennt)',
      tagsPlaceholder: 'z. B. half-guard, modern, leg-locks',
      cancel: 'Abbrechen',
      saveChanges: 'Speichern',
      createNode: 'Knoten erstellen',
      defaultCustomDesc: 'Eigener Eintrag.',
    },
    linkModal: {
      title: 'Mit bestehendem Knoten verknüpfen',
      fromToTarget: (name) => `Von ${name} → Ziel`,
      sourceToAnchor: (name) => `Quelle → Zu ${name}`,
      selectTarget: 'Zielknoten auswählen',
      selectSource: 'Quellknoten auswählen',
      searchPlaceholder: 'Knotenname oder Alias suchen...',
      linkCategory: 'Verknüpfungstyp',
      actionLabel: 'Aktionsbezeichnung',
      actionPlaceholder: 'z. B. Triangle ansetzen',
      triggerLabel: 'Auslöser / Reaktion (für Drills)',
      triggerPlaceholder: 'z. B. Gegner stützt ferne Hand ab',
      markAGame: 'Als A-Game-Übergang markieren',
      cancel: 'Abbrechen',
      createLink: 'Verknüpfung erstellen',
    },
    filterSheet: {
      title: 'Filter & 3D-Legende',
      reset: 'Zurücksetzen',
      nodeTypesTitle: 'Knotentypen (Antippen zum Ein-/Ausblenden)',
      perspectiveTitle: 'Perspektive',
      allPerspectives: 'Alle Perspektiven',
      focusDepthTitle: 'Fokus-Tiefe',
      focusDepthValue: (depth) => `${depth}-${depth === 1 ? 'Sprung' : 'Sprünge'} Umgebung`,
      hiddenNodesTitle: 'Ausgeblendete Knoten',
      showingHidden: 'Werden angezeigt',
      hiddenExcluded: 'Ausgeblendet',
      linkLegendTitle: '3D-Übergangs-Legende',
      aGameRouteLegend: 'A-Game / Aktive Route',
    },
    pathFinder: {
      title: 'Routen- & Pfadfinder',
      clearRoute: '3D-Route leeren',
      start: 'Start',
      goal: 'Ziel',
      pickStart: 'Start wählen...',
      pickGoal: 'Ziel wählen...',
      searchStart: 'Startposition oder Technik suchen...',
      searchGoal: 'Zielposition oder Technik suchen...',
      noPath: 'Kein direkter Pfad unter den aktuellen Gi/No-Gi-Filtern gefunden. Stelle den Filter ggf. auf „Alle“.',
      routeTab: (idx, steps) => `Route ${idx} (${steps} Schritte)`,
      lightUp3D: 'In 3D zeigen',
      prev: 'Zurück',
      next: 'Weiter',
      stepOf: (step, total, name) => `Schritt ${step}/${total}: ${name}`,
      nextAction: (label) => `Nächster Schritt: ${label}`,
      presets: {
        sideToBack: 'Side Unten → Rücken',
        mountToHeelHook: 'Mount Unten → Heel Hook',
        standingToRnc: 'Stand → RNC',
        dlrToMount: 'DLR → Mount',
      },
    },
    drill: {
      title: 'Matten-Drill / Quiz',
      drilledBadge: (count) => `${count} gedrillt`,
      positionsAndGuards: 'Positionen & Guards',
      myAGame: 'Mein A-Game',
      notEnoughNodes: 'Nicht genügend passende Knoten mit Übergängen für diesen Filter. Deaktiviere ggf. „Mein A-Game“ oder prüfe die Filter.',
      reactionBadge: 'Reaktions-Konter',
      recallBadge: 'Positions-Abfrage',
      viewIn3D: 'In 3D ansehen',
      opponentReaction: 'Gegner-Reaktion:',
      revealBtn: 'Übergänge & Details aufdecken',
      targetTransitions: (count) => `Mögliche Übergänge (${count})`,
      positionCues: 'Schlüsseldetails',
      updateMastery: (name) => `Level aktualisieren für ${name}`,
      nextRandomDrill: 'Nächster Zufalls-Drill',
      scenarioReaction: (name, cond) =>
        `Du bist in: ${name}. Auslöser: „${cond}“. Was ist dein nächster Übergang oder Konter?`,
      scenarioAllOptions: (name, count) =>
        `Du bist in: ${name}. Nenne mindestens ${count} hochprozentige Übergänge, Angriffe oder Befreiungen von hier.`,
    },
    settings: {
      title: 'Daten, Sprache & Installation',
      languageSection: 'Sprache / Language',
      languageHint: 'Wechselt Oberfläche, Kategorien, Such-Aliase und die BJJ-Enzyklopädie.',
      nodesLocal: 'Knoten lokal',
      transitions: 'Übergänge',
      aGame: 'A-Game',
      installTitle: 'Auf Smartphone installieren (Offline-App)',
      installNow: 'Jetzt installieren',
      installIosLabel: 'iOS Safari:',
      installIosText: 'Teilen antippen → Zum Home-Bildschirm.',
      installAndroidLabel: 'Android Chrome:',
      installAndroidText: 'Browser-Menü öffnen → App installieren.',
      installOfflineNote: 'Alle Änderungen, Notizen und Fotos bleiben offline auf deinem Gerät gespeichert.',
      backupTitle: 'Backup, Wiederherstellung & Teilen',
      fullBackupBtn: 'Komplett-Backup JSON',
      shareAGameBtn: 'Mein A-Game teilen',
      importTitle: 'JSON-Datei importieren',
      merge: 'Zusammenführen',
      replaceAll: 'Alles ersetzen',
      chooseJsonBtn: 'MATGRAPH .json-Datei wählen',
      customTypesTitle: 'Eigene Knotentypen',
      customTypePlaceholder: 'z. B. Griff, Konzept, Dilemma',
      shapePrefix: 'Form:',
      addTypeBtn: 'Typ hinzufügen',
      encyclopediaTitle: 'Standard-Enzyklopädie verwalten',
      mergeDefaultsBtn: 'Neue Standard-Techniken ergänzen (Sicher)',
      unhideAllBtn: (count) => `Alle ausgeblendeten Knoten einblenden (${count})`,
      resetAllBtn: 'Gesamten Graph auf Standard zurücksetzen',
      cancel: 'Abbrechen',
      confirmResetBtn: 'Ja, zurücksetzen',
      statusExportedFull: 'Komplettes JSON-Backup exportiert.',
      statusExportedAGame: 'A-Game-System exportiert.',
      statusImported: (name, mode) =>
        `„${name}“ importiert (${mode === 'merge' ? 'sauber zusammengeführt' : 'Graph ersetzt'}).`,
      statusParseError: 'JSON-Datei konnte nicht gelesen werden.',
      statusCustomTypeAdded: (name) => `Eigener Knotentyp „${name}“ hinzugefügt.`,
      statusMergedDefaults: 'Neue Standard-Techniken geprüft & ergänzt, ohne deine Änderungen zu überschreiben.',
      statusRestoredHidden: (count) => `${count} ausgeblendete Knoten wiederhergestellt.`,
      statusReset: 'Graph auf die Standard-BJJ-Enzyklopädie zurückgesetzt.',
      customTypeDefaultDesc: 'Benutzerdefinierter Knotentyp.',
    },
    mediaViewer: {
      referenceImage: 'Referenzbild',
      openYouTube: 'In YouTube öffnen',
    },
    taxonomy: {
      nodeTypes: {
        position: {
          label: 'Position / Pin',
          shortLabel: 'Position',
          description: 'Hauptpositionen & Pins (Mount, Rücken, Seitenkontrolle, Stand).',
        },
        guard: {
          label: 'Guard',
          shortLabel: 'Guard',
          description: 'Unterlagen mit Bein-Kontrolle (Closed, Half, DLR, SLX, Butterfly).',
        },
        control: {
          label: 'Kontrolle / Verhakung',
          shortLabel: 'Kontrolle',
          description: 'Spezial-Kontrollen (Saddle/411, Front Headlock, Kimura Trap, HQ).',
        },
        takedown: {
          label: 'Wurf / Takedown',
          shortLabel: 'Takedown',
          description: 'Stand-Einstiege, Ringer-Takedowns, Judo-Würfe & Guard Pulls.',
        },
        pass: {
          label: 'Guard Pass',
          shortLabel: 'Pass',
          description: 'Techniken, um die Beine des Gegners in Top-Pins zu passieren.',
        },
        sweep: {
          label: 'Sweep / Umkehrung',
          shortLabel: 'Sweep',
          description: 'Gleichgewichtsbrüche & Umkehrungen von Unten nach Oben.',
        },
        escape: {
          label: 'Befreiung / Recovery',
          shortLabel: 'Befreiung',
          description: 'Pin-Befreiungen, Submission-Abwehr & Guard Retention.',
        },
        submission: {
          label: 'Submission / Aufgabe',
          shortLabel: 'Sub',
          description: 'Aufgabegriffe: Würger, Arm-/Schulterhebel, Beinhebel & Slicer.',
        },
      },
      linkTypes: {
        transition: { label: 'Übergang / Angriff', shortLabel: 'Übergang' },
        counter: { label: 'Bei Abwehr / Konter', shortLabel: 'Konter' },
        chain: { label: 'Kette / Folgeangriff', shortLabel: 'Kette' },
        setup: { label: 'Falle / Setup', shortLabel: 'Setup' },
        escape: { label: 'Befreiung / Recovery', shortLabel: 'Befreiung' },
      },
      proficiency: {
        unseen: 'Neu',
        learning: 'Lernen',
        drilling: 'Drillen',
        sparring: 'Sparring',
        'a-game': 'A-Game',
      },
      perspective: {
        top: { label: 'Oben', badge: 'OBN' },
        bottom: { label: 'Unten', badge: 'UNT' },
        neutral: { label: 'Neutral', badge: 'NTR' },
        offense: { label: 'Angriff', badge: 'ANG' },
        defense: { label: 'Abwehr', badge: 'ABW' },
      },
      belts: {
        white: 'Weiß',
        blue: 'Blau',
        purple: 'Lila',
        brown: 'Braun',
        black: 'Schwarz',
      },
      shapes: {
        sphere: 'Kugel',
        icosahedron: 'Polyeder',
        dodecahedron: 'Dodekaeder',
        octahedron: 'Diamant',
        box: 'Würfel',
        cone: 'Pyramide',
        tetrahedron: 'Tetraeder',
        torus: 'Ring',
      },
    },
  },
};
