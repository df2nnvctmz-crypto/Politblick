export type Lang = 'de' | 'en';

export interface Translation {
  navHome: string; navParliament: string; navMps: string; navMpsSearch: string; navParties: string; navCommittees: string; navPolls: string; navLobbyFinance: string;
  navDatenstories: string; dsKicker: string; dsShows: string; dsNotShows: string; dsSourcesCountTemplate: string; dsMethod: string; dsDownloadCsv: string; dsLiveNoteTemplate: string; dsAsOfTemplate: string; dsListTitle: string; dsListIntro: string; dsGermanOnly: string; dsRead: string; dsAll: string; dsDiscussion: string; dsLiveOnlyTemplate: string; dsPublishedTemplate: string; dsFilterAll: string; dsFilterSeries: string; dsFilterTopic: string; dsFilterSort: string; dsSortNewest: string; dsSortOldest: string; dsSortAz: string; dsSearchPlaceholder: string; dsCountTemplate: string; dsNoMatch: string; searchGroupDatenstories: string; shareLabel: string; shareViaTemplate: string; shareCopy: string; shareCopied: string; shareNative: string; shareWithImage: string; dsTeaserSub: string; dsRegisterEntry: string; dsEvidence: string; metaDatenstoryListDescription: string; dsPartnerWith: string; dsPartnerMoreTemplate: string; menuOpen: string; menuClose: string; menuOverview: string; menuLanguage: string; dsPrev: string; dsNext: string;
  searchPlaceholder: string;
  heroKicker: string; heroTitle: string; heroSub: string; metaHomeTitle: string;
  heroCta: string; heroCta2: string;
  findMpKicker: string; findMpPlaceholder: string; findMpNoResultsTemplate: string; findMpBrowseAll: string;
  searchGroupMps: string; searchGroupBills: string; searchGroupOrgs: string; searchGroupParties: string; searchSeeAllMpsTemplate: string;
  searchGroupCommittees: string; searchGroupBriefings: string; searchSeeAllResultsTemplate: string; searchLoadingOrgs: string;
  resultsTitle: string; resultsHeadingTemplate: string; resultsCountTemplate: string; resultsCountOne: string; resultsPrompt: string; resultsNoneTemplate: string;
  resultsOrgSpendTemplate: string; resultsOrgLinked: string; resultsBriefingTemplate: string; resultsCommitteeMembersTemplate: string; resultsArchivedTemplate: string; metaResultsDescription: string;
  resultsAll: string; resultsShowAllTemplate: string; resultsOrgLinkedShort: string; resultsOrgScopeAll: string; resultsOrgScopeLinked: string;
  resultsFilterButton: string; resultsFilterScope: string; resultsFilterSort: string; resultsFilterTerm: string; resultsFilterParty: string;
  resultsCategory: string;
  resultsSortRelevance: string; resultsSortSpend: string; resultsBillsAll: string; resultsBillsCurrent: string; resultsBillsArchive: string; resultsAllParties: string;
  statMpsLabel: string;
  expectationTitle: string; expectationSub: string;
  featuredKicker: string; readMore: string;
  feedTitle: string; feedSub: string;
  filterParty: string; results: string;
  filterSort: string; sortDefault: string; sortIncome: string; sortSidejobCount: string; sortTies: string;
  filterActorType: string; filterFieldOfInterest: string; filterAllLabel: string;
  filterCountry: string; orgCountryNote: string;
  filterSelectedCountTemplate: string; clearAllFilters: string; filterSearchPlaceholder: string;
  flagsLabel: string; backToSearch: string; backToHome: string; backToDatenstories: string; backToDatenstory: string; dsPartnerArticleTemplate: string; dsPartnerArticleLink: string;
  divergencesHeading: string; divergencesBaseRate: string;
  historyHeading: string; historyBaseRate: string; historyFractionAverage: string;
  historyTopicsLabel: string; historyTopicTemplate: string; historyTermTemplate: string;
  historyNone: string; historyLoading: string; historyInfo: string;
  historyKindOpposed: string; historyKindAbstained: string; historyKindBrokeAbstention: string;
  historyKindOpposedOne: string; historyKindAbstainedOne: string; historyKindBrokeAbstentionOne: string;
  historyKindSplitInfo: string; historyDetailTitle: string; historyDetailSub: string;
  historyDetailVoteTemplate: string; historySeeVotesTab: string;
  historyShowDetail: string; historyHideDetail: string;
  historyShowFiltered: string; historyClearFilter: string; historyNoMatches: string;
  historyCardContext: string; historyCardFirstTerm: string; historyCoverageNote: string;
  sortLoyalty: string; rosterLoyaltyLong: string; rosterLoyaltyRecent: string;
  historyCardHeadline: string; historyCardDetail: string;
  partyDissentTitle: string; partyDissentSub: string; partyCohesion: string;
  partyDividedTitle: string; partyDeviatorsTitle: string;
  partyDissentSummary: string; partyDissentSeeVotes: string; partyShowDetail: string; partyHideDetail: string;
  partyVoteLine: string; partyVoteTally: string; partyVoteNoShow: string;
  partyDeviatorsOnVote: string; partyDeviatorsMore: string;
  statWindowLong: string; statWindowRecent: string;
  partyDissentInfo: string; partyDividedTemplate: string; partyDeviatorTemplate: string;
  sortDivergences: string;
  voteBreakdown: string; voteYes: string; voteNo: string; voteAbstain: string; voteSplit: string;
  flaggedVotes: string; noFlaggedVotes: string; crossrefSub: string;
  allVotes: string; allVotesSearchPlaceholder: string; allVotesCountTemplate: string; pollArchivedBadge: string;
  colMp: string; colDonor: string; colIndustry: string; colAmount: string; colVote: string; colFlag: string;
  flagged: string; footerNote: string; footerSources: string; footerDisclaimer: string; footerIconsSource: string;
  footerFeedbackLabel: string; footerFeedbackEmail: string; footerFeedbackGithub: string;
  disclaimerFeedbackTitle: string; disclaimerFeedbackBody: string;
  tabOverview: string; tabVotes: string; tabLobby: string; tabFinance: string;
  statBillsVoted: string; statAttendance: string; statPartyAlignment: string; statFlags: string;
  reasonPartyLine: string; abstainedFractionLine: string;
  impressumTitle: string; impressumBody: string;
  disclaimerTitle: string; disclaimerBody: string;
  disclaimerTechTitle: string; disclaimerTechBody: string; disclaimerGithubLabel: string;
  datenschutzTitle: string; datenschutzBody: string;
  datenTitle: string; datenIntro: string; datenLicenseNote: string;
  datenUpdatedTemplate: string; datenDownloadLabel: string; datenNoTimestamp: string; datenSourceLabel: string;
  datasets: {
    file: string; name: string; description: string; source: string; sourceUrl: string | null;
    metaKey: 'coreGeneratedAt' | 'sidejobsGeneratedAt' | 'lobbyRegisterGeneratedAt' | 'partyDonationsGeneratedAt' | 'committeesGeneratedAt' | 'hearingsGeneratedAt' | 'voteHistoryGeneratedAt' | null;
  }[];
  rosterLoading: string; rosterUpdated: string; rosterError: string; rosterRetry: string;
  viewOnAbgeordnetenwatch: string; loadingProfile: string; profileNotFound: string;
  noLobbyData: string; noFinanceData: string;
  weekOf: string; noPollsThisWeek: string; pollsLoading: string; pollsError: string; sidejobsError: string;
  pollAccepted: string; pollRejected: string; voteNoShow: string;
  realAgainstPartyTemplate: string; abstainedPartyTemplate: string; loadingPoll: string; pollDetailMissing: string; viewSource: string;
  viewDrucksacheLabel: string; viewDrucksacheTemplate: string;
  partyDonationSourceTemplate: string;
  noMandateVotesYet: string;
  tabSidejobs: string; sidejobOnce: string; sidejobMonthly: string; sidejobAnnual: string; sidejobsSourceNote: string;
  sidejobIncomeLevelPrefix: string;
  sidejobsTotalLabel: string; sidejobsTotalGross: string; sidejobsCountLabel: string; sidejobsCountOfTemplate: string; sidejobsCountOfOne: string;
  sidejobsTotalRecurringTemplate: string; sidejobsTotalOneOffTemplate: string; sidejobsTotalBracketsTemplate: string;
  sidejobsTotalNone: string;
  newsletterKicker: string; newsletterTitle: string; newsletterBody: string; newsletterEmailLabel: string; newsletterPlaceholder: string;
  newsletterSubmit: string; newsletterSending: string; newsletterConsentTemplate: string; newsletterPrivacyLink: string;
  newsletterSuccess: string; newsletterInvalid: string; newsletterError: string; newsletterFallbackLink: string;
  newsletterCompactTitle: string; newsletterCompactBody: string; newsletterJumpLink: string;
  /** Phone versions of the signup card's pitch and button, where the full ones take three lines / don't fit beside the field. */
  newsletterBodyShort: string; newsletterSubmitShort: string;
  newsletterUnsubLink: string; newsletterBackToSubscribe: string; newsletterUnsubLabel: string; newsletterUnsubSubmit: string;
  newsletterUnsubHint: string; newsletterUnsubSuccess: string; newsletterUnsubFallbackLink: string;
  /** The RSS link (src/NewsletterSignup.tsx RssLink): beside the sign-up form, in the footer, and the toast after copying. */
  rssLinkLong: string; rssLinkShort: string; rssCopied: string;
  alignmentTrendRealTemplate: string; photoCredit: string;
  dataAsOfTemplate: string; sidejobsAsOfTemplate: string;
  lobbyAffiliationsTitle: string; lobbyAffiliationsSub: string; lobbyNoAffiliations: string;
  lobbyVotesTitle: string; lobbyDemandLabel: string; lobbyNoVotes: string;
  lobbyAgainstPosition: string; lobbyAgainstFraction: string; lobbyAbstainedFraction: string; lobbyPositionSource: string;
  lobbyNoPositionNote: string; lobbyOrgSpend: string; lobbyOrgStaff: string;
  lobbyRegisterSource: string; lobbyNoContactsNote: string;
  pollLobbyingTitle: string; pollLobbyingCountTemplate: string; pollLobbyingNone: string; pollLobbyingArchived: string;
  pollHearingsTitle: string; pollHearingsSub: string; hearingCommitteeTemplate: string; hearingSharedTemplate: string;
  hearingCountTemplate: string; hearingCountShownAboveTemplate: string; hearingShowStatementsTemplate: string; hearingHideStatements: string;
  hearingSearchPlaceholder: string; hearingAlsoLobbiedTag: string; hearingVoteLinkTemplate: string;
  pollLobbyingFilterLabel: string; pollLobbyingFilterShort: string; pollLobbyingFilterAll: string; pollLobbyingFilterWith: string; pollLobbyingFilterWithout: string; hearingRegisterShort: string; hearingNoStatements: string; pollLobbyingStatementsTemplate: string;
  statementLineTemplate: string; statementLineNoDate: string; drucksacheShortTemplate: string; orgMoreHearingsTitle: string;
  hearingRegisterTag: string; hearingStatementPdf: string; hearingExpertList: string; hearingSourceLink: string;
  hearingMethodNote: string; hearingScopeTemplate: string; hearingScopeNoDate: string; hearingsLoadError: string; orgHearingsTitle: string; orgHearingsSub: string;
  flaggedVotesSearchPlaceholder: string; pollLobbyingSearchPlaceholder: string; searchNoResults: string;
  donationSankeyTitle: string; donationSankeySub: string;
  donationSankeyNoteTemplate: string; donationSankeyExcludedTemplate: string;
  donationSankeyCoverageTemplate: string;
  donationSankeySliderLabelTemplate: string;
  donationTimelineTitle: string; donationTimelineSub: string; donationTimelinePartySub: string;
  donationTimelineAxisMaxTemplate: string; donationTimelineExcludedTemplate: string;
  donationTimelineEmpty: string; donationTimelineQuarterTotalLabel: string; donationTimelineRangeLabelTemplate: string;
  donationTimelineOtherDonorsLabel: string;
  chartExportLabel: string; chartExportCsv: string; chartExportSvg: string; chartExportPng: string;
  exportSourceTemplate: string; exportAsOfTemplate: string;
  exportSrcCore: string; exportSrcSidejobs: string; exportSrcLobby: string; exportSrcDonations: string; exportSrcCommittees: string;
  exportTitleSeats: string; exportTitleNetwork: string; exportTitleTieMatrix: string; exportTitleDonationsByParty: string;
  exportLegendAligned: string; exportLegendDiverged: string; exportLegendUnrated: string;
  exportLegendOrg: string; exportLegendTie: string; exportLegendSelected: string; exportLegendTiedTo: string; exportLegendOtherOrgs: string; exportLegendPartyTie: string; exportSelectedTemplate: string;
  exportCaveatTies: string; exportCaveatAlignment: string; exportCaveatVotes: string; exportSrcHistory: string; exportSortedByTemplate: string; exportLegendOthers: string;
  donationsTitle: string; donationsSub: string; donationsColParty: string;
  donationsColDonor: string; donationsColAmount: string; donationsColDate: string;
  /** Same underlying idea (a donor's summed total), but the two tables scope it differently — the
   * global table sums across every party, the per-party table sums only within that one party —
   * so the header text itself has to say which, not just page context, or the same donor showing
   * two different numbers on two pages reads as a bug rather than two deliberately different
   * questions ("how much did they give in total" vs. "how much did they give to this party"). */
  donationsColDonorTotalAll: string; donationsColDonorTotalPartyTemplate: string;
  donationsAlsoLobbyist: string; donationsAlsoLobbyistFormer: string; donationsSource: string;
  orgInactiveNote: string;
  lobbyAsOfTemplate: string; donationsAsOfTemplate: string;
  crossrefTitle: string; crossrefEmpty: string; colOrg: string; colBill: string;
  topicalTiesTitle: string; topicalTiesSub: string; topicalTiesEmpty: string;
  topicalTieMatchedFieldTemplate: string; topicalTieNote: string; colMatchedField: string;
  topicalSearchPlaceholder: string; topicalNoResults: string;
  lobbyTopicalTitle: string; lobbyTopicalNote: string;
  lobbyIndicatorConflict: string; lobbyIndicatorTopical: string;
  overviewLobbyPreviewTitle: string; overviewLobbyPreviewCountTemplate: string; overviewLobbyPreviewEmpty: string;
  overviewSidejobsPreviewTitle: string; overviewSidejobsPreviewCountTemplate: string; overviewSidejobsPreviewEmpty: string;
  seeAll: string;
  orgsSectionTitle: string; orgsSectionSub: string; orgSearchPlaceholder: string; orgsNoResults: string;
  orgScopeAll: string; orgScopeLinked: string; orgDirectoryLoading: string; orgDirectoryError: string;
  statLobbySpendLabel: string; statLobbySpendValueTemplate: string; statLobbySpendNote: string;
  statRegisterOrgsLabel: string; statTiedMembersLabel: string; statTiedMembersTemplate: string;
  donationsOnlyLobbyistsLabel: string; orgDonatedBadge: string; colOrgDonated: string;
  statDonationsSumYearsNote: string;
  orgDirectoryOnlyNote: string;
  colOrgMembers: string; colOrgVotes: string; backToLobbyFinance: string; backToParties: string;
  orgSpendLabel: string; orgStaffLabel: string; orgFieldsLabel: string;
  orgDescriptionLabel: string; showMoreText: string;
  orgLobbiedBillsTitle: string; orgNoLobbiedBills: string;
  sectorChartTitle: string; sectorChartSub: string; sectorChartMembersTemplate: string; sectorChartOrgsTemplate: string;
  sectorMetricMembers: string; sectorMetricOrgs: string;
  spendChartTitle: string; spendChartSub: string; spendChartNote: string;
  spendScopeAll: string; spendScopeLinked: string;
  spendTotalLabel: string; spendStaffLabel: string; spendDeclaringTemplate: string;
  spendOrgsTemplate: string; spendConcentrationTemplate: string;
  orgAffiliatedMembersTitle: string; orgNoAffiliatedMembers: string;
  orgConflictsTitle: string; orgTopicalTitle: string;
  orgDonorTitle: string; orgDonorNote: string;
  orgFormerOfficialsTitle: string; orgFormerOfficialsNote: string; orgAgenciesTitle: string; orgAgenciesNote: string;
  orgClientsTitle: string; orgClientsNote: string; orgPrivateClientsTemplate: string; orgMandateAmountUnknown: string; orgMandateOfficialsLabel: string;
  orgNotFound: string;
  committeesTitle: string; committeesSub: string; committeeMembersCountLabel: string; committeeTopicsLabel: string;
  backToCommittees: string; committeeNotFound: string; committeesEmpty: string;
  committeeRoleChair: string; committeeRoleActingChair: string; committeeRoleForeperson: string; committeeRoleViceChair: string; committeeRoleSpokesperson: string; committeeRoleAlternate: string;
  profileCommitteesTitle: string;
  committeeMemberSearchPlaceholder: string; committeeLobbyTitle: string; committeeLobbySub: string;
  committeeListSearchPlaceholder: string;
  partyListSub: string;
  pollListSub: string; seeAllPolls: string; seeAllConflicts: string;
  partyLobbySub: string;
  partyLobbyOrgCountTemplate: string; partyLobbyMemberCountTemplate: string;
  partyLobbyTopFieldsLabel: string;
  lobbyOnCommitteeTemplate: string;
  lobbyTabOverview: string; lobbyTabTies: string; lobbyTabOrgs: string;
  tiesTabTitle: string; tiesTabSub: string;
  orgsShownCountTemplate: string;
  lobbyTabDonations: string;
  lobbySectionLabel: string;
  statOrgsReferencedLabel: string; statConflictsLabel: string;
  statTopicalTiesLabel: string; statDonationsSumLabel: string;
  partyDetailFieldsTitle: string; partyDetailOrgsTitle: string;
  partyNotFound: string; partyViewMembers: string;
  partyTabDonations: string; partyDonationsEmpty: string; partyDonationsCountLabel: string; partyDonorsCountLabel: string; donorSearchPlaceholder: string;
  partyVotesEmpty: string;
  scrollHintText: string;
  /** Prefix for a card table's sort chips on phones, where its column headers become a row of chips. */
  sortByLabel: string;
  tieMatrixSub: string; matrixFilteredTemplate: string; matrixClearFilter: string;
  seatsLabel: string;
  networkSub: string; networkToggleCrossParty: string; networkToggleAll: string;
  networkOrgCountTemplate: string; networkViewOrg: string; networkViewParty: string; networkEmpty: string;
  listMoreTemplate: string; listAllTemplate: string; listLess: string; listMoreAria: string; listAllAria: string; showLess: string;
  infoVerflechtung: string; infoAuffaelligkeit: string; infoThemenfeld: string;
  lobbyTiesSubTabNetwork: string; lobbyTiesSubTabByParty: string;
  lobbyOrgsSubTabDistribution: string; lobbyOrgsSubTabFields: string; lobbyOrgsSubTabList: string;
  lobbyTiesSubTabDirect: string; lobbyTiesSubTabTopical: string;
  lobbyDonationsSubTabTotals: string; lobbyDonationsSubTabTimeline: string;
  lobbyDonationsSubTabTopDonors: string; lobbyDonationsSubTabAll: string;
  /** Per-page <title>/<meta description> content, set on every client-side navigation (see the
   * document-head effect in App.tsx) so real browser tabs/bookmarks/history and — critically —
   * the static HTML each page prerenders to (see scripts/prerender.mjs) carry the right title
   * instead of the generic "Politblick" on every single one of the ~1000+ deep-linkable pages. */
  metaHomeDescription: string;
  metaSearchDescription: string;
  metaMpTitleTemplate: string;
  metaMpDescTemplate: string;
  /** Per-member description when exact outside income was disclosed; {amount} is pre-formatted. */
  metaMpDescIncomeTemplate: string; metaMpDescIncomeOneTemplate: string;
  /** Appended to the income description only while the whole text stays under ~155 characters. */
  metaMpDescIncomeSuffix: string;
  /** The Nebentätigkeiten tab (/finanzen) as its own indexed page — see buildMpMetaDescription(). */
  metaMpFinanceTitleTemplate: string; metaMpFinanceDescTemplate: string; metaMpFinanceDescIncomeSuffix: string;
  metaBillDescTemplate: string;
  metaOrgDescTemplate: string;
  metaCommitteeDescTemplate: string;
  metaPartyDescTemplate: string;
  metaPartyDonationsTitleTemplate: string; metaPartyDonationsDescTemplate: string;
  metaImpressumDescription: string;
  metaDatenschutzDescription: string;
  metaDisclaimerDescription: string;

  // ── SITZUNGSWOCHE ────────────────────────────────────────────────────────────────────────
  // The Sitzungswochen-Briefing on the landing page reads as prose, but not a word of it is
  // written or generated at build or run time (see scripts/build-stories.mjs). Every sentence
  // is one of these templates with `{slot}` placeholders filled from numbers in
  // public/data/stories.json — the whole vocabulary of the feature is these keys, kept together
  // so the entire text a reader can ever see fits on one screen and can be checked at a glance.
  // The component picks which template applies from the data (one vote vs. several, some
  // divergence vs. none, …) and never composes free text of its own.
  swSectionTitle: string; swSectionSub: string;
  swWeekRangeTemplate: string;
  swVotes: string; swVotesTopics: string; swVotesOne: string;
  swDivergenceSome: string; swDivergenceOne: string; swDivergenceNone: string;
  swDivergenceSoloSome: string; swDivergenceSoloOne: string;
  swClosest: string; swCohesion: string; swCohesionAll: string; swCohesionExplain: string; swCohesionExplainOne: string;
  swMoneySome: string; swMoneyOne: string; swMoneyNone: string;
  swMoneyRecordMarker: string; swMoneySinceMarker: string; swMoneyMultiMarker: string;
  swYtd: string;
  swAbsence: string; swAbsenceExplain: string;
  swTopicsLabel: string; swVotesLabel: string; swSeeMore: string;
  // Landing-page tile.
  swTileCurrent: string;
  swTileVotes: string; swTileVotesOne: string;
  swTileDivergence: string; swTileDonations: string; swTileDonationsOne: string;
  swTileVoteRatio: string; swTileAcceptedRejected: string; swTileAcceptedOnly: string; swTileRejectedOnly: string;
  swTileClosest: string; swTileClosestMargin: string;
  swTileLegendNote: string; swAllWeeks: string;
  swOverviewVotes: string; swOverviewVotesOne: string;
  swOverviewDivergence: string; swOverviewDivergenceNone: string;
  swOverviewMoney: string; swOverviewMoneyNone: string;
  // Expanded panel — the prose lives here, one lead sentence per chart. Still all templated.
  swShowDetail: string; swHideDetail: string; swGoToBriefing: string;
  swPrev: string; swNext: string; swNotFound: string; swLoading: string;
  metaStoryDescTemplate: string;
  swBlockVotes: string; swBlockCohesion: string; swBlockCohesionSub: string;
  swBlockAbsence: string; swBlockAbsenceSub: string; swBlockMoney: string;
  swColYes: string; swColNo: string; swColAbstain: string; swColNoShow: string;
  swAccepted: string; swRejected: string;
  swPollDivergence: string; swPollLobbying: string;
  swLobbyingLabel: string; swMoreOrgs: string; swShowDetailedView: string;
  swShowAllDonations: string; swShowFewerDonations: string;
  swAlsoGives: string; swMarkerRecord: string; swMarkerSince: string;
  swDonorUnknown: string; swDonationDates: string; swYtdLabel: string;
  // ── Detail-page layout (editorial) ──────────────────────────────────────────────────────
  swMastheadTemplate: string; swThisWeek: string; swBack: string;
  swWeekInNumbers: string; swAsOf: string;
  swStatPollsLong: string; swStatDivergenceLong: string; swStatAbsenceLong: string; swStatDonationsLong: string;
  swBreakDown: string; swCollapse: string;
  swByFraction: string; swVoteOrder: string;
  swLobbyingOf: string; swLobbyingNoneLong: string; swAllOrgs: string; swToBillPage: string;
  swClosestMargin: string;
  swCohesionAxisNote: string; swCohesionRatioLabel: string;
  swAbsenceScaleNote: string;
  swYtdScaleNote: string; swAllDonationsYear: string; swDonationsSummary: string;
}

export const TRANSLATIONS: Record<Lang, Translation> = {
  de: {
    navHome: 'Start', navParliament: 'Parlament', navMps: 'Abgeordnete', navMpsSearch: 'Abgeordnete durchsuchen', navParties: 'Parteien', navCommittees: 'Ausschüsse', navPolls: 'Abstimmungen', navLobbyFinance: 'Lobby & Finanzen',
    navDatenstories: 'Datenstories', dsKicker: 'Datenstory', dsShows: 'Was die Daten zeigen', dsNotShows: 'Was sie nicht zeigen', dsSourcesCountTemplate: 'Quellen ({n} Einträge)', dsMethod: 'Methode', dsDownloadCsv: 'Daten herunterladen (CSV)', dsLiveNoteTemplate: 'Zahlen live aus dem Lobbyregister, Datenstand {date}. Zitate, Zuordnungen und Einordnungen: Stand {asOf}.', dsAsOfTemplate: 'Stand {date}', dsListTitle: 'Datenstories', dsListIntro: 'Ein Befund pro Seite, erzählt mit Diagrammen aus den Daten von Politblick. Die Zahlen aktualisieren sich mit jedem Datenabruf; was nur zu einem Zeitpunkt galt, steht mit Datum da.', dsGermanOnly: '', dsRead: 'Lesen', dsAll: 'Alle Datenstories', dsDiscussion: 'Diskussion zu dieser Datenstory auf {name}', dsLiveOnlyTemplate: 'Alle Zahlen live aus den Daten von Politblick, Datenstand {date}.', dsPublishedTemplate: 'Veröffentlicht am {date}', dsFilterAll: 'Alle', dsFilterSeries: 'Reihe', dsFilterTopic: 'Thema', dsFilterSort: 'Sortierung', dsSortNewest: 'Neueste zuerst', dsSortOldest: 'Älteste zuerst', dsSortAz: 'A–Z', dsSearchPlaceholder: 'Datenstories durchsuchen…', dsCountTemplate: '{n} Datenstories', dsNoMatch: 'Keine Datenstory gefunden.', searchGroupDatenstories: 'Datenstories', shareLabel: 'Teilen', shareViaTemplate: 'Auf {name} teilen', shareCopy: 'Link kopieren', shareCopied: 'Kopiert', shareNative: 'Teilen …', shareWithImage: 'Mit Bild teilen', dsTeaserSub: 'Ein Befund pro Seite, erzählt mit Diagrammen aus den Daten von Politblick. Jede Zahl führt zur Quelle.', dsRegisterEntry: 'Registereintrag', dsEvidence: 'Beleg US-Zuordnung', metaDatenstoryListDescription: 'Datenstories von Politblick: ein Befund pro Seite, mit Live-Diagrammen und Quellen.', dsPartnerWith: 'Gemeinsame Recherche mit', menuOpen: 'Menü öffnen', menuClose: 'Menü schließen', menuOverview: 'Übersicht', menuLanguage: 'Sprache', dsPrev: 'Vorherige Datenstory', dsNext: 'Nächste Datenstory', dsPartnerMoreTemplate: 'Mehr von {name}: {link}',
    searchPlaceholder: 'Abgeordnete, Themen, Gesetze suchen…',
    heroKicker: 'Öffentliche Daten, an einem Ort',
    heroTitle: 'Jede Abstimmung. Jede Verbindung.',
    metaHomeTitle: 'Politblick – Abstimmungen, Nebeneinkünfte und Lobby im Bundestag',
    heroSub: 'Politblick bringt Abstimmungen, Lobbyregister-Einträge und Parteispenden aus öffentlichen Quellen in eine durchsuchbare Ansicht — ohne Login, ohne Cookies.',
    heroCta: 'Abgeordnete durchsuchen', heroCta2: 'Lobby & Finanzen ansehen',
    findMpKicker: 'Wer vertritt dich im Bundestag?',
    findMpPlaceholder: 'Deine Stadt oder dein Wahlkreis…',
    findMpNoResultsTemplate: 'Keine Treffer für „{query}“.',
    findMpBrowseAll: 'Alle Abgeordneten durchsuchen',
    searchGroupMps: 'Abgeordnete', searchGroupBills: 'Gesetze & Abstimmungen', searchGroupOrgs: 'Organisationen', searchGroupParties: 'Parteien',
    searchSeeAllMpsTemplate: 'Alle Abgeordneten für „{query}“ anzeigen',
    searchGroupCommittees: 'Ausschüsse',
    searchGroupBriefings: 'Sitzungswochen-Briefings',
    searchSeeAllResultsTemplate: 'Alle Ergebnisse für „{query}“ anzeigen',
    searchLoadingOrgs: 'Alle Organisationen aus dem Lobbyregister werden geladen …',
    resultsTitle: 'Suche',
    resultsHeadingTemplate: 'Suchergebnisse für „{query}“',
    resultsCountTemplate: '{n} Treffer',
    resultsCountOne: '1 Treffer',
    resultsPrompt: 'Abgeordnete, Abstimmungen, Organisationen aus dem Lobbyregister, Parteien, Ausschüsse und Briefings durchsuchen. Mindestens zwei Zeichen eingeben.',
    resultsNoneTemplate: 'Keine Treffer für „{query}“. Prüfe die Schreibweise oder versuche einen kürzeren Begriff.',
    resultsOrgSpendTemplate: 'Lobbyausgaben: {amount}',
    resultsOrgLinked: 'mit Abgeordneten, Abstimmungen oder Spenden verknüpft',
    resultsAll: 'Alle',
    resultsFilterButton: 'Filter',
    resultsCategory: 'Kategorie',
    resultsFilterScope: 'Anzeigen',
    resultsFilterSort: 'Sortierung',
    resultsFilterTerm: 'Wahlperiode',
    resultsFilterParty: 'Fraktion',
    resultsShowAllTemplate: 'Alle {n} anzeigen',
    resultsOrgLinkedShort: 'Bezug zum Bundestag',
    resultsOrgScopeAll: 'Alle Organisationen',
    resultsOrgScopeLinked: 'Mit Bezug zum Bundestag',
    resultsSortRelevance: 'Beste Übereinstimmung',
    resultsSortSpend: 'Höchste Lobbyausgaben',
    resultsBillsAll: 'Alle',
    resultsBillsCurrent: 'Aktuelle Wahlperiode',
    resultsBillsArchive: 'Archiv 2005–2025',
    resultsAllParties: 'Alle Fraktionen',
    resultsBriefingTemplate: 'Sitzungswochen-Briefing KW {week}',
    resultsCommitteeMembersTemplate: '{n} Mitglieder',
    resultsArchivedTemplate: 'Archiv: {term}',
    metaResultsDescription: 'Durchsuche Abgeordnete, Abstimmungen, Lobbyorganisationen, Parteien und Ausschüsse des Bundestags auf Politblick.',
    statMpsLabel: 'Abgeordnete erfasst',
    expectationTitle: 'Gegen die Erwartung gestimmt',
    expectationSub: 'Abgeordnete, die von der Mehrheitslinie ihrer eigenen Fraktion abgewichen sind — mit Kontext zu Lobbyverflechtungen und Spenden.',
    featuredKicker: 'Im Fokus', readMore: 'Vollständige Analyse lesen',
    feedTitle: 'Aktuelle Abstimmungen', feedSub: 'Kürzlich abgeschlossene Abstimmungen im Bundestag',
    filterParty: 'Partei', results: 'Ergebnisse',
    filterSort: 'Sortierung', sortDefault: 'Standard', sortIncome: 'Nebeneinkünfte (höchste zuerst)', sortSidejobCount: 'Nebentätigkeiten (meiste zuerst)', sortTies: 'Verflechtungen (meiste zuerst)',
    filterActorType: 'Akteurstyp', filterFieldOfInterest: 'Interessengebiet', filterAllLabel: 'Alle',
    filterCountry: 'Land (Sitz)',
    orgCountryNote: 'Land = Sitz laut Lobbyregister, nicht die Herkunft der Eigentümer. Deutsche Tochterfirmen ausländischer Konzerne zählen als Deutschland.',
    filterSelectedCountTemplate: '{n} ausgewählt', clearAllFilters: 'Filter zurücksetzen', filterSearchPlaceholder: 'Suchen…',
    flagsLabel: 'Hinweise', backToSearch: 'Zurück zur Suche', backToHome: 'Zurück zur Startseite', backToDatenstories: 'Zurück zu den Datenstories', backToDatenstory: 'Zurück zur Datenstory', dsPartnerArticleTemplate: 'Artikel bei {name}: {link}', dsPartnerArticleLink: 'Zum Artikel bei {name}',
    divergencesHeading: 'Abweichungen von der Fraktionslinie',
    divergencesBaseRate: '{count} von {total} bewerteten Abstimmungen — Fraktionstreue {pct}%',
    historyHeading: 'Langzeit-Bilanz',
    historyBaseRate: '{count} Abweichungen bei {total} bewerteten Abstimmungen — Fraktionstreue {pct}%',
    historyFractionAverage: 'Die eigene Fraktion kam bei denselben Abstimmungen auf {pct}%.',
    historyTopicsLabel: 'Abweichungen nach Themenfeld',
    historyTopicTemplate: '{topic}: {count} von {total}',
    historyTermTemplate: '{label}: {count} von {total}',
    historyNone: 'Keine früheren Mandate im Bundestag erfasst — die Langzeit-Bilanz beginnt erst mit der zweiten Wahlperiode.',
    historyLoading: 'Langzeit-Daten werden geladen…',
    historyKindOpposed: 'Gegenstimmen',
    historyKindAbstained: 'Enthaltungen',
    historyKindBrokeAbstention: 'Stimmen trotz Enthaltungslinie',
    historyKindOpposedOne: 'Gegenstimme',
    historyKindAbstainedOne: 'Enthaltung',
    historyKindBrokeAbstentionOne: 'Stimme trotz Enthaltungslinie',
    historyKindSplitInfo:
      'Nicht jede Abweichung ist dasselbe. Eine Gegenstimme ist offener Widerspruch: Die Fraktion stimmte mit Ja, das Mitglied mit Nein (oder umgekehrt). Eine Enthaltung ist ein angemeldeter Vorbehalt — sie als Gegenstimme zu zählen, würde mehr behaupten, als tatsächlich passiert ist. Und wenn die Fraktion sich enthielt, das Mitglied aber abstimmte, hat es eine Position bezogen, die die Fraktion gerade nicht einnehmen wollte. Über das gesamte Archiv verteilen sich die Abweichungen etwa 61 / 29 / 10 Prozent auf diese drei Fälle.',
    historyDetailTitle: 'Abweichungen in früheren Wahlperioden',
    historyDetailSub: 'Jede namentliche Abstimmung der abgeschlossenen Wahlperioden, bei der die Stimme von der Mehrheitslinie der eigenen Fraktion abwich — neueste zuerst. Die laufende Wahlperiode ist nicht enthalten.',
    historyDetailVoteTemplate: 'Stimme: {vote} · Fraktionslinie ({party}): {majority}',
    historySeeVotesTab: 'Alle Abweichungen im Detail ansehen →',
    historyShowDetail: 'Alle {count} Abweichungen einzeln anzeigen ▾',
    historyHideDetail: 'Einzelne Abweichungen ausblenden ▴',
    historyShowFiltered: '{count} passende Abweichungen anzeigen ▾',
    historyClearFilter: 'Filter zurücksetzen',
    historyNoMatches: 'Keine Abweichung passt zu dieser Kombination.',
    historyCardContext: 'Langfristig {count} von {total} — Fraktionsschnitt {pct}%',
    historyCardFirstTerm: 'Erste Wahlperiode — keine Langzeit-Bilanz',
    historyCoverageNote: 'Langfristig = namentliche Abstimmungen der abgeschlossenen Wahlperioden {year}, verglichen mit der Mehrheitslinie der eigenen Fraktion. Die laufende Wahlperiode ist darin nicht enthalten.',
    partyDissentTitle: 'Fraktionsdisziplin',
    partyDissentSub: 'Wo diese Fraktion in den abgeschlossenen Wahlperioden {year} uneins war — und wer am häufigsten von der eigenen Mehrheitslinie abwich.',
    partyCohesion: 'Geschlossenheit {pct}% bei {total} abgegebenen Stimmen',
    partyDividedTitle: 'Abstimmungen mit den meisten Abweichungen',
    partyDeviatorsTitle: 'Häufigste Abweichler',
    partyDissentSummary: '{divided} von {total} Abstimmungen waren in der Fraktion umstritten.',
    partyDissentSeeVotes: 'Umstrittene Abstimmungen ansehen →',
    partyVoteLine: 'Mehrheitslinie der Fraktion: {majority}',
    partyVoteTally: '{yes} Ja · {no} Nein · {abstain} Enthaltung',
    partyVoteNoShow: '{count} nicht teilgenommen',
    partyDeviatorsOnVote: 'Wich von der Fraktionslinie ab',
    partyDeviatorsMore: '+{count} weitere',
    statWindowLong: 'Wahlperioden {year}',
    statWindowRecent: 'letzte {count} Abstimmungen',
    partyShowDetail: 'Mehr umstrittene Abstimmungen anzeigen ▾',
    partyHideDetail: 'Weniger anzeigen ▴',
    partyDissentInfo: 'Anteil der Stimmen, die der Mehrheitslinie der eigenen Fraktion folgten. Wichtig zur Einordnung: Bei Gewissensentscheidungen — etwa Ehe für Alle, Organspende oder Stammzellgesetz — heben Fraktionen den Fraktionszwang häufig ausdrücklich auf. Dann gibt es gar keine Linie, von der jemand abweichen könnte, und ein hoher Anteil bedeutet Meinungsvielfalt, nicht Aufsässigkeit. Ob der Zwang im Einzelfall aufgehoben war, verzeichnet keine der Quellen — Politblick trifft dazu deshalb keine Aussage und zeigt nur den gemessenen Anteil.',
    partyDividedTemplate: '{count} von {total} ({pct}%)',
    partyDeviatorTemplate: '{count} Abweichungen',
    sortDivergences: 'Abweichungen (meiste zuerst)',
    historyCardHeadline: 'Fraktionstreue langfristig {pct}% · Fraktion {fracPct}%',
    historyCardDetail: '{count} Abweichungen bei {total} Abstimmungen ({year})',
    sortLoyalty: 'Fraktionstreue (niedrigste zuerst)',
    rosterLoyaltyLong: 'Fraktionstreue {pct}% · {total} Abstimmungen ({year})',
    rosterLoyaltyRecent: 'Fraktionstreue {pct}% · letzte {total} Abstimmungen',
    historyInfo:
      'Namentliche Abstimmungen früherer Wahlperioden, verglichen mit der Mehrheitslinie der Fraktion, der die Person am jeweiligen Abstimmungstag angehörte. Der Fraktionsschnitt daneben ist der entscheidende Vergleichswert: Eine Fraktionstreue von 97% bedeutet etwas völlig anderes, je nachdem ob die Kolleginnen und Kollegen bei 99% oder bei 95% liegen. Eine statistische Beobachtung, keine Unterstellung von Fehlverhalten.',
    voteBreakdown: 'Abstimmungsergebnis nach Partei', voteYes: 'Ja', voteNo: 'Nein', voteAbstain: 'Enthaltung', voteSplit: 'Kein Mehrheitsvotum',
    allVotes: 'Alle Stimmen',
    allVotesSearchPlaceholder: 'Name oder Partei suchen…',
    allVotesCountTemplate: '{n} Abgeordnete, alphabetisch. Auch wer nicht abgestimmt hat, steht in der Liste.',
    pollArchivedBadge: 'Frühere Wahlperiode',
    flaggedVotes: 'Auffällige Stimmen', noFlaggedVotes: 'Keine auffälligen Stimmen bei dieser Abstimmung.', crossrefSub: 'Abgeordnete, die über eine Funktion, Beteiligung oder Zuwendung mit einer Organisation verbunden sind, die zu genau dieser Abstimmung Interessenvertretung angemeldet hat — sowie die veröffentlichten Großspenden an die Parteien.',
    colMp: 'Abgeordnete/r', colDonor: 'Spender', colIndustry: 'Branche', colAmount: 'Betrag', colVote: 'Stimme', colFlag: 'Hinweis',
    flagged: 'Auffällig', footerNote: 'Nur öffentliche Daten. Kein Login, keine Cookies.', footerSources: 'Quellen: Abgeordnetenwatch, Bundestag, Lobbyregister',
    footerIconsSource: 'Icons: Google Material Symbols',
    footerDisclaimer: 'Politblick ist ein privates, nicht-kommerzielles Hobbyprojekt ohne Verbindung zu Parteien, Fraktionen oder staatlichen Stellen.',
    footerFeedbackLabel: 'Fehler oder falsche Daten gefunden?', footerFeedbackEmail: 'Per E-Mail melden', footerFeedbackGithub: 'Auf GitHub melden',
    disclaimerFeedbackTitle: 'Fehler gefunden oder Feedback?',
    disclaimerFeedbackBody: 'Politblick führt Daten aus mehreren automatisierten Quellen zusammen — Übertragungsfehler sind nicht ausgeschlossen. Wenn Ihnen eine falsche Zahl, ein falsch zugeordneter Beleg oder ein technisches Problem auffällt, freuen wir uns über eine Nachricht: per E-Mail für alle, oder als Issue auf GitHub für alle, die technisch versiert sind und ein Problem direkt dokumentieren möchten.',
    tabOverview: 'Übersicht', tabVotes: 'Abstimmungen', tabLobby: 'Lobbyverflechtungen', tabFinance: 'Parteifinanzen',
    statBillsVoted: 'Abstimmungen', statAttendance: 'Anwesenheit', statPartyAlignment: 'Parteitreue', statFlags: 'Hinweise',
    reasonPartyLine: 'Stimmte gegen die Mehrheit der eigenen Fraktion',
    abstainedFractionLine: 'Enthielt sich, während die Mehrheit der eigenen Fraktion abstimmte',
    impressumTitle: 'Impressum',
    impressumBody: 'Angaben gemäß § 5 DDG\n\nPolitblick - Oskar Leenders\nc/o Autorenglück #30896\nAlbert-Einstein-Str. 47\n02977 Hoyerswerda\n\nKontakt:\nTelefon: +49 (0) 179 1678934\nE-Mail: kontakt@politblick.de\n\nVerantwortlich für den Inhalt nach § 18 Abs. 2 MStV:\nOskar Leenders, Anschrift wie oben\n\nPolitblick ist ein privates, nicht-kommerzielles Projekt zur Aggregation öffentlich zugänglicher Daten. Es besteht keine Verbindung zu Parteien, Fraktionen oder staatlichen Stellen.',
    datenschutzTitle: 'Datenschutzerklärung',
    datenschutzBody: '1. Verantwortlicher\n\nPolitblick - Oskar Leenders\nc/o Autorenglück #30896\nAlbert-Einstein-Str. 47\n02977 Hoyerswerda\nTelefon: +49 (0) 179 1678934\nE-Mail: kontakt@politblick.de\n\n2. Hosting\n\nDiese Website wird über GitHub Pages gehostet (GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA). Beim Aufruf der Seite verarbeitet GitHub automatisch sogenannte Server-Logfiles, die Ihr Browser übermittelt (u. a. IP-Adresse, Datum und Uhrzeit der Anfrage, aufgerufene Seite, Referrer-URL, Browsertyp). Diese Verarbeitung erfolgt auf Grundlage unseres berechtigten Interesses an einem sicheren und funktionsfähigen Betrieb der Website sowie zur Abwehr von Angriffen (Art. 6 Abs. 1 lit. f DSGVO). Da hierbei Daten in die USA übermittelt werden, stützt sich dies auf die Zertifizierung von GitHub unter dem EU-U.S. Data Privacy Framework sowie ergänzend auf die Standardvertragsklauseln der Europäischen Kommission (Durchführungsbeschluss (EU) 2021/914). Näheres regelt die Datenschutzerklärung von GitHub: https://docs.github.com/site-policy/privacy-policies/github-privacy-statement\n\n3. Reichweitenmessung (GoatCounter)\n\nPolitblick nutzt den Open-Source-Dienst GoatCounter (https://www.goatcounter.com/), um zu sehen, wie viele Menschen die Seite besuchen. GoatCounter setzt keine Cookies, speichert keine Daten im Local Storage Ihres Browsers und erstellt keine Nutzerprofile. Zur Unterscheidung wiederkehrender Besuche wird serverseitig für maximal 8 Stunden ein anonymer, aus Website, IP-Adresse und Browserkennung gebildeter Hashwert im Arbeitsspeicher gehalten und danach verworfen — er wird nicht in einer Datenbank gespeichert. Erfasst werden ausschließlich aggregierte Statistiken (u. a. Seitenaufrufe, grobe geografische Herkunft, Browser, Bildschirmgröße, Referrer), keine personenbezogenen Einzelprofile. Die Server von GoatCounter stehen bei Hetzner Online GmbH in Finnland und Deutschland, also innerhalb der EU — es findet keine Datenübermittlung in ein Drittland statt. Diese Verarbeitung erfolgt auf Grundlage unseres berechtigten Interesses, die Nutzung der Website nachzuvollziehen (Art. 6 Abs. 1 lit. f DSGVO). Näheres regelt die Datenschutzerklärung von GoatCounter: https://www.goatcounter.com/help/privacy\n\n4. Externe Dienste, die einzelne Seiten nachladen\n\nDie meisten auf Politblick angezeigten Daten (Abgeordnete, Abstimmungen, Nebentätigkeiten, Lobbyregister, Parteispenden) werden nicht live bei Ihrem Seitenaufruf von Drittanbietern geladen, sondern in regelmäßigen Abständen automatisiert aktualisiert und ausschließlich von unserem eigenen Server ausgeliefert.\n\nEine Ausnahme sind Profilbilder von Abgeordneten: Diese werden beim Öffnen eines Abgeordnetenprofils live von Wikidata und Wikimedia Commons (Wikimedia Foundation Inc.) nachgeladen. Dabei wird Ihre IP-Adresse an die Server von Wikidata/Wikimedia übertragen. Die Einbindung dieser Bilder erfolgt auf Grundlage unseres berechtigten Interesses an einer ansprechenden und informativen Darstellung der Abgeordnetenprofile (Art. 6 Abs. 1 lit. f DSGVO). Die Wikimedia Foundation hat ihren Sitz in San Francisco, USA, wodurch auch hierbei eine Datenübermittlung in ein Drittland stattfindet. Auf Inhalt, Umfang und die dabei getroffenen Garantien für diese Übermittlung haben wir keinen Einfluss; es gilt die Datenschutzerklärung der Wikimedia Foundation: https://foundation.wikimedia.org/wiki/Policy:Privacy_policy\n\n5. Newsletter (Sitzungswochen-Briefing)\n\nWenn Sie das Sitzungswochen-Briefing per E-Mail abonnieren, verarbeiten wir Ihre E-Mail-Adresse, um Ihnen den Newsletter zu senden. Weitere Angaben sind nicht erforderlich. Rechtsgrundlage ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO).\n\nDie Anmeldung erfolgt im Double-Opt-in-Verfahren: Sie erhalten zunächst eine E-Mail, in der Sie die Anmeldung bestätigen müssen; erst danach wird Ihre Adresse in die Verteilerliste aufgenommen. Zeitpunkt von Anmeldung und Bestätigung sowie die dabei verwendete IP-Adresse werden protokolliert, um die Einwilligung nachweisen zu können (Art. 6 Abs. 1 lit. c i. V. m. Art. 7 Abs. 1 DSGVO).\n\nFür Anmeldung und Versand nutzen wir Brevo (Brevo GmbH, Köpenicker Straße 126, 10179 Berlin) als Auftragsverarbeiter; ein Vertrag zur Auftragsverarbeitung nach Art. 28 DSGVO ist geschlossen. Das Anmeldeformular auf Politblick lädt keine Skripte, Schriften oder sonstigen Inhalte von Brevo. Ihre Daten werden erst übermittelt, wenn Sie das Formular absenden; Brevo erhält dann Ihre E-Mail-Adresse und, technisch bedingt, Ihre IP-Adresse. Die Daten werden auf Servern in der EU gespeichert (OVH und Google Cloud, Frankreich/Belgien). Brevo setzt Unterauftragsverarbeiter ein, darunter Cloudflare, Inc. (USA) als Netzwerk- und Sicherheitsdienstleister, über den auch das Absenden des Formulars läuft; soweit dabei Daten in die USA übermittelt werden, stützt sich dies auf das EU-U.S. Data Privacy Framework sowie Standardvertragsklauseln. Näheres regelt die Datenschutzerklärung von Brevo: https://www.brevo.com/de/legal/privacypolicy/\n\nWir werten nicht aus, ob oder wann Sie den Newsletter öffnen oder auf Links darin klicken. In Brevo ist eingestellt, dass Öffnungen und Klicks nur bei Kontakten erfasst werden, die dem ausdrücklich zugestimmt haben. Eine solche Zustimmung fragen wir nicht ab, daher werden bei Ihnen keine Öffnungen oder Klicks erfasst. Links in den E-Mails können aus technischen Gründen über Server von Brevo weitergeleitet werden.\n\nSie können Ihre Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen, über den Abmeldelink in jeder Ausgabe, über das Abmeldeformular auf Politblick oder per E-Mail an die oben genannte Kontaktadresse. Ihre E-Mail-Adresse wird dann aus der Verteilerliste gelöscht. Der Nachweis der erteilten Einwilligung kann bis zu drei Jahre aufbewahrt werden, um sie im Streitfall belegen zu können.\n\n6. Speicherdauer\n\nPolitblick selbst speichert die in den Abschnitten 2 bis 4 genannten Daten nicht dauerhaft; für Newsletter-Daten gilt Abschnitt 5. Wie lange GitHub, GoatCounter und die Wikimedia Foundation die bei ihnen jeweils anfallenden Daten aufbewahren, richtet sich nach deren eigenen, oben verlinkten Datenschutzerklärungen.\n\n7. Ihre Rechte\n\nSie haben das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der Verarbeitung Ihrer personenbezogenen Daten sowie ein Recht auf Datenübertragbarkeit und Widerspruch, jeweils im Rahmen der gesetzlichen Vorgaben (Art. 15–21 DSGVO). Sie haben zudem das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren.\n\n8. Kontakt\n\nBei Fragen zum Datenschutz wenden Sie sich bitte an die oben genannte Kontaktadresse.',
    datenTitle: 'Daten herunterladen',
    datenIntro: 'Alle auf Politblick verwendeten Daten werden automatisiert aus öffentlichen Quellen zusammengeführt und als statische JSON-Dateien ausgeliefert — dieselben Dateien, die auch diese Website selbst lädt. Sie stehen hier zum direkten Download bereit, etwa für eigene Auswertungen oder zur Recherche.',
    datenLicenseNote: 'Die Nutzungsbedingungen richten sich nach der jeweiligen Quelle (siehe unten). Politblick übernimmt keine Gewähr für Richtigkeit oder Vollständigkeit der Daten — Details siehe „Hinweis zu den Daten“.',
    datenUpdatedTemplate: 'Zuletzt aktualisiert: {date}', datenDownloadLabel: 'Herunterladen', datenNoTimestamp: 'Zeitstempel nicht verfügbar', datenSourceLabel: 'Quelle:',
    datasets: [
      { file: '/data/roster.json', name: 'Abgeordnete & Fraktionen', description: 'Alle Mitglieder des aktuellen Bundestags mit Fraktion und Wahlkreis.', source: 'abgeordnetenwatch.de (CC0 1.0); bei Ausfall: Deutscher Bundestag (bundestag.de)', sourceUrl: 'https://www.abgeordnetenwatch.de/api/entitaeten/candidacy-mandate', metaKey: 'coreGeneratedAt' },
      { file: '/data/polls.json', name: 'Abstimmungen', description: 'Alle namentlichen Abstimmungen der laufenden Wahlperiode: Titel, Thema, Datum, Ergebnis, verlinkte Drucksachen und eine redaktionelle Kurzbeschreibung.', source: 'abgeordnetenwatch.de (CC0 1.0); bei Ausfall: Deutscher Bundestag (bundestag.de)', sourceUrl: 'https://www.abgeordnetenwatch.de/api/entitaeten/poll', metaKey: 'coreGeneratedAt' },
      { file: '/data/poll-results.json', name: 'Abstimmungsergebnisse', description: 'Das Stimmverhalten jedes einzelnen Abgeordneten zu jeder Abstimmung.', source: 'abgeordnetenwatch.de (CC0 1.0); bei Ausfall: Deutscher Bundestag (bundestag.de)', sourceUrl: 'https://www.abgeordnetenwatch.de/api/entitaeten/vote', metaKey: 'coreGeneratedAt' },
      { file: '/data/sidejobs.json', name: 'Nebeneinkünfte', description: 'Von Abgeordneten gemeldete Nebentätigkeiten und Nebeneinkünfte gemäß den Verhaltensregeln für Mitglieder des Deutschen Bundestages.', source: 'abgeordnetenwatch.de (CC0 1.0); bei Ausfall: Deutscher Bundestag (bundestag.de)', sourceUrl: 'https://www.abgeordnetenwatch.de/api/entitaeten/sidejob', metaKey: 'sidejobsGeneratedAt' },
      { file: '/data/lobby-links.json', name: 'Lobbyregister-Verknüpfungen', description: 'Von Politblick aus dem Lobbyregister des Deutschen Bundestages, den Abstimmungsdaten und den gemeldeten Nebentätigkeiten abgeleitete Verknüpfungen: welche Organisationen zu welchen Gesetzen Interessenvertretung angemeldet haben und welche Abgeordneten dazu Verflechtungen aufweisen.', source: 'Lobbyregister des Deutschen Bundestages, Verknüpfung von Politblick', sourceUrl: 'https://www.lobbyregister.bundestag.de/', metaKey: 'lobbyRegisterGeneratedAt' },
      { file: '/data/lobby-mandates.json', name: 'Lobbyregister: Aufträge und frühere Funktionen', description: 'Je Organisation die Auftraggeber bzw. beauftragten Agenturen mit den gemeldeten Beträgen sowie Personen, die laut Selbstangabe in den letzten fünf Jahren eine Funktion im Bundestag oder in der Bundesregierung hatten. Privatpersonen als Auftraggeber sind nur als Anzahl enthalten.', source: 'Lobbyregister des Deutschen Bundestages', sourceUrl: 'https://www.lobbyregister.bundestag.de/', metaKey: 'lobbyRegisterGeneratedAt' },
      { file: '/data/party-donations.json', name: 'Großspenden an Parteien', description: 'Einzelspenden oberhalb der gesetzlichen Veröffentlichungsschwelle (§ 25 Abs. 3 PartG).', source: 'Veröffentlichung der Bundestagspräsidentin', sourceUrl: 'https://www.bundestag.de/parlament/praesidium/parteienfinanzierung/fundstellen50000', metaKey: 'partyDonationsGeneratedAt' },
      { file: '/data/vote-history.json', name: 'Abstimmungsarchiv (abgeschlossene Wahlperioden)', description: 'Das Stimmverhalten jedes Abgeordneten bei jeder namentlichen Abstimmung der abgeschlossenen Wahlperioden seit 2005. Kompakt kodiert: pro Abstimmung ein Zeichen je Mitglied für die Stimme und eines für die damalige Fraktion. Die laufende Wahlperiode steht in den Dateien oben.', source: 'abgeordnetenwatch.de (CC0 1.0)', sourceUrl: 'https://www.abgeordnetenwatch.de/api/entitaeten/vote', metaKey: 'voteHistoryGeneratedAt' },
      { file: '/data/vote-history-summary.json', name: 'Langzeit-Bilanz je Abgeordnete/r', description: 'Aus dem Archiv abgeleitete Kennzahlen pro Person: Zahl der bewerteten Abstimmungen, Abweichungen von der eigenen Fraktionslinie und der Fraktionsschnitt bei denselben Abstimmungen. Enthält keine Einzelstimmen — nur Summen, damit die Startseite nicht das ganze Archiv laden muss.', source: 'Ableitung von Politblick aus dem Abstimmungsarchiv', sourceUrl: null, metaKey: 'voteHistoryGeneratedAt' },
      { file: '/data/committees.json', name: 'Ausschüsse', description: 'Bundestagsausschüsse und ihre Mitglieder — dient intern dazu, thematische Übereinstimmungen mit einer Ausschusszuständigkeit zu kennzeichnen.', source: 'abgeordnetenwatch.de (CC0 1.0)', sourceUrl: 'https://www.abgeordnetenwatch.de/api/entitaeten/committee', metaKey: 'committeesGeneratedAt' },
      { file: '/data/hearings.json', name: 'Öffentliche Anhörungen', description: 'Öffentliche Anhörungen der Bundestagsausschüsse, die behandelten Drucksachen und die eingereichten schriftlichen Stellungnahmen. Ein Lobbyregister-Eintrag ist nur bei exakt gleichem Namen zugeordnet.', source: 'bundestag.de', sourceUrl: 'https://www.bundestag.de/ausschuesse', metaKey: 'hearingsGeneratedAt' },
    ],
    disclaimerTitle: 'Hinweis zu den Daten',
    disclaimerBody: 'Alle auf Politblick dargestellten Informationen stammen aus öffentlich zugänglichen Quellen (Abgeordnetenwatch, Bundestag-Open-Data, Lobbyregister des Deutschen Bundestages, Veröffentlichungen der Bundestagspräsidentin zu Großspenden) und werden automatisiert zusammengeführt.\n\nWichtig zum Thema Lobbyismus: In Deutschland gibt es kein öffentliches Verzeichnis von Treffen zwischen Interessenvertretern und Abgeordneten. Politblick kann und will daher nicht zeigen, wer sich mit wem getroffen hat. Dargestellt werden ausschließlich Eigenerklärungen — einerseits von Organisationen, die im Lobbyregister angeben, zu welcher Drucksache sie Interessenvertretung betreiben, andererseits von Abgeordneten, die ihre Funktionen, Beteiligungen und Zuwendungen anzeigen müssen. Wo beides dieselbe Abstimmung betrifft, wird das als Überschneidung ausgewiesen.\n\nDas Lobbyregister verzeichnet nicht, ob eine Organisation für oder gegen ein Vorhaben war. Eine Aussage wie "stimmte gegen die Position dieser Organisation" erscheint deshalb nur dort, wo eine belegte Position redaktionell erfasst und mit Quelle hinterlegt wurde. Ansonsten steht das Anliegen im Wortlaut der Organisation, ohne Richtungsangabe.\n\nDie Daten zu Abgeordneten, Abstimmungen und Fraktionstreue werden alle paar Stunden automatisch aktualisiert; Nebeneinkünfte und Parteispenden einmal täglich, das Lobbyregister wöchentlich. Das Archiv abgeschlossener Wahlperioden (2005–2025) ändert sich nicht mehr und wird deshalb nur einmal erhoben. Politblick zeigt also nicht den Stand in Echtzeit, sondern den Stand der letzten automatischen Aktualisierung — den genauen Zeitpunkt sehen Sie am Seitenende.\n\nTrotz sorgfältiger Aufbereitung übernehmen wir keine Gewähr für Richtigkeit, Vollständigkeit oder Aktualität der Angaben. Insbesondere Abweichungen von der Fraktionslinie und als "Verflechtung" gekennzeichnete Verknüpfungen stellen statistische Beobachtungen dar, keine Tatsachenbehauptungen über Absicht oder Fehlverhalten einzelner Personen. Eine Abweichung ist für sich genommen weder ungewöhnlich noch vorwerfbar — sie wird deshalb nie ohne die Zahl der zugrunde liegenden Abstimmungen und den Vergleichswert der eigenen Fraktion gezeigt.\n\nFür verbindliche Aussagen konsultieren Sie bitte die genannten Primärquellen. Politblick übernimmt keine Haftung für Entscheidungen, die auf Basis dieser Daten getroffen werden.',
    disclaimerTechTitle: 'Technische Aufbereitung der Daten',
    disclaimerTechBody: 'Politblick berechnet nichts live beim Aufruf einer Seite. Automatisierte Skripte holen die Rohdaten in den oben genannten Abständen von den Originalquellen, verarbeiten sie zu einem Snapshot, und die Website liest daraus — nicht in Echtzeit von den Quellen selbst.\n\n"Mehrheitslinie einer Fraktion": Für jede Abstimmung wird pro Partei gezählt, wie viele ihrer Abgeordneten mit Ja, Nein oder Enthaltung gestimmt haben; die häufigste Stimme gilt als Mehrheitslinie. Fraktionslose Abgeordnete haben keine Mehrheitslinie, weil sie keiner Fraktion mit gemeinsamer Position angehören.\n\n"Auffällige Stimme" / gegen die Erwartung: Ein Abgeordneter gilt als abweichend, wenn seine Stimme von der Mehrheitslinie der eigenen Fraktion abweicht. Nicht-Abstimmungen und fraktionslose Abgeordnete fließen nicht in diese Auswertung ein.\n\n"Fraktionstreue" (Ausrichtungs-%): Anteil der Abstimmungen, bei denen die Stimme mit der Mehrheitslinie der eigenen Fraktion übereinstimmte. Wo eine Langzeit-Bilanz vorliegt, bezieht sich der Wert auf alle namentlichen Abstimmungen der abgeschlossenen Wahlperioden seit 2005; sonst auf die letzten 10 Abstimmungen. Welcher Zeitraum gilt, steht immer an der Zahl. Nicht-Abstimmungen zählen nicht mit; fraktionslose Abgeordnete werden nicht bewertet.\n\nLangzeit-Bilanz: Das Archiv enthält die abgeschlossenen Wahlperioden 2005–2025. Die laufende Wahlperiode ist darin NICHT enthalten — deren Abstimmungen stehen separat im Abstimmungs-Tab. Rund 63% der aktuellen Abgeordneten hatten schon ein früheres Mandat; für die übrigen gibt es keine Langzeit-Bilanz, was ausdrücklich so ausgewiesen wird und nicht als perfekte Treue gewertet werden darf.\n\nArten der Abweichung: Eine Gegenstimme (Fraktion Ja, Mitglied Nein oder umgekehrt) ist offener Widerspruch. Eine Enthaltung, während die Fraktion sich festlegte, ist ein angemeldeter Vorbehalt — sie wird deshalb getrennt gezählt und nicht als Gegenstimme dargestellt. Stimmt ein Mitglied ab, während die Fraktion sich enthielt, ist das ein dritter Fall. Über das Archiv verteilen sich die Abweichungen etwa 61 / 29 / 10 Prozent auf diese drei.\n\nFraktionsdisziplin: Für eine Fraktion wird gezählt, welcher Anteil aller abgegebenen Stimmen der eigenen Mehrheitslinie folgte. Bei Gewissensentscheidungen heben Fraktionen den Fraktionszwang häufig auf; ob das im Einzelfall geschah, verzeichnet keine Quelle, und Politblick trifft dazu keine Aussage. Ein hoher Abweichungsanteil kann also Meinungsvielfalt statt Aufsässigkeit bedeuten — deshalb steht neben jeder Zahl das vollständige Stimmenverhältnis der Fraktion.\n\nSpenden nach Quartal: Großspenden werden anhand ihres Eingangsdatums in Kalenderquartale einsortiert. Spenden ohne bekanntes Eingangsdatum erscheinen nicht im Zeitverlauf-Diagramm, zählen aber weiterhin zur Gesamtsumme und stehen in der Tabelle.\n\n"Top"-Listen (z. B. größte Spender): Wo eine vollständige Liste unübersichtlich wäre, zeigt Politblick nur die größten Einzelpositionen mit eigener Farbe; alle übrigen werden zu "Weitere" zusammengefasst — aus Summen und Tabellen werden sie dadurch nie entfernt.\n\nDiese Regeln sind fest im Code hinterlegt und werden nicht von Hand für einzelne Abgeordnete oder Parteien angepasst.',
    disclaimerGithubLabel: 'Quellcode auf GitHub ansehen',
    rosterLoading: 'Abgeordnetenliste wird geladen…', rosterUpdated: 'Aktualisiert', rosterError: 'Abgeordnetenliste konnte nicht geladen werden.', rosterRetry: 'Erneut versuchen',
    viewOnAbgeordnetenwatch: 'Vollständiges Profil auf abgeordnetenwatch.de ansehen',
    loadingProfile: 'Profil wird geladen…', profileNotFound: 'Profil nicht gefunden.',
    noLobbyData: 'Für dieses Mitglied sind keine Verflechtungen mit registrierten Interessenvertretungen erfasst.',
    noFinanceData: 'Für dieses Mitglied sind keine Nebeneinkünfte oder Nebentätigkeiten gemeldet.',
    tabSidejobs: 'Nebentätigkeiten', sidejobOnce: 'einmalig', sidejobMonthly: 'monatlich', sidejobAnnual: 'jährlich',
    sidejobsSourceNote: 'Quelle: Angaben gemäß den Verhaltensregeln für Mitglieder des Deutschen Bundestages. Keine Nebeneinkünfte gemeldet bedeutet nicht zwingend, dass keine bestehen — nur, dass keine meldepflichtige Tätigkeit vorliegt.',
    sidejobIncomeLevelPrefix: 'Stufe',
    sidejobsTotalLabel: 'Gesamte Nebeneinkünfte',
    sidejobsTotalGross: 'Summe aller exakt gemeldeten Beträge, wie gemeldet (meist brutto)',
    sidejobsCountLabel: 'Gemeldete Nebeneinkünfte',
    sidejobsCountOfTemplate: 'von {n} Nebentätigkeiten bezahlt',
    sidejobsCountOfOne: 'von 1 Nebentätigkeit bezahlt',
    sidejobsTotalRecurringTemplate: 'davon {amount} als Monats- oder Jahresbetrag gemeldet (monatliche Beträge auf 12 Monate hochgerechnet, auch bei inzwischen beendeten Tätigkeiten)',
    sidejobsTotalOneOffTemplate: 'davon {amount} als Einzelzahlung oder Jahressumme gemeldet',
    sidejobsTotalBracketsTemplate: '{n} Einkünfte nur als Stufe gemeldet — nicht in der Summe enthalten.',
    sidejobsTotalNone: 'Keine bezahlte Nebentätigkeit gemeldet.',
    newsletterKicker: 'Per E-Mail',
    newsletterTitle: 'Sitzungswochen-Briefing',
    newsletterBody: 'Nach jeder Sitzungswoche im Bundestag: die wichtigsten Abstimmungen, wie die Fraktionen gestimmt haben, wer von der eigenen Fraktion abgewichen ist, und neue Großspenden an Parteien. Kurz, sachlich, aus öffentlichen Quellen.',
    newsletterEmailLabel: 'E-Mail-Adresse',
    newsletterPlaceholder: 'name@beispiel.de',
    newsletterSubmit: 'Kostenlos anmelden',
    newsletterBodyShort: 'Nach jeder Sitzungswoche: die wichtigsten Abstimmungen, Abweichler und neue Großspenden.',
    newsletterSubmitShort: 'Anmelden',
    newsletterSending: 'Wird gesendet …',
    newsletterConsentTemplate: 'Deine E-Mail-Adresse wird erst beim Absenden zum Versand an unseren Dienstleister Brevo (Brevo GmbH, Berlin) übermittelt. Du bekommst zuerst eine Bestätigungsmail. Abmelden kannst du dich jederzeit über den Link in jeder Ausgabe. Mehr in der {privacy}.',
    newsletterPrivacyLink: 'Datenschutzerklärung',
    newsletterSuccess: 'Fast geschafft: Bitte bestätige deine Anmeldung über den Link in der Mail, die wir dir gerade geschickt haben. Schau auch im Spam-Ordner nach.',
    newsletterInvalid: 'Das sieht nicht nach einer gültigen E-Mail-Adresse aus. Bitte prüfe deine Eingabe.',
    newsletterError: 'Das hat nicht geklappt. Bitte versuche es in ein paar Minuten noch einmal',
    newsletterFallbackLink: 'oder melde dich direkt bei Brevo an',
    newsletterCompactTitle: 'Abstimmungen jeder Sitzungswoche per E-Mail',
    newsletterCompactBody: 'Das Sitzungswochen-Briefing: die wichtigsten Abstimmungen, Abweichler und neue Großspenden, kurz zusammengefasst.',
    newsletterJumpLink: 'Jede Woche per E-Mail',
    newsletterUnsubLink: 'Schon angemeldet? Hier abmelden',
    newsletterBackToSubscribe: 'Zurück zur Anmeldung',
    newsletterUnsubLabel: 'E-Mail-Adresse zum Abmelden',
    newsletterUnsubSubmit: 'Abmelden',
    newsletterUnsubHint: 'Deine Adresse wird aus der Verteilerliste entfernt. Abmelden kannst du dich auch über den Link am Ende jeder Ausgabe.',
    newsletterUnsubSuccess: 'Du bist abgemeldet. Deine E-Mail-Adresse wurde aus der Verteilerliste entfernt.',
    newsletterUnsubFallbackLink: 'oder melde dich direkt bei Brevo ab',
    rssLinkLong: 'Lieber per RSS? Feed-Link kopieren',
    rssLinkShort: 'RSS-Feed',
    rssCopied: 'Feed-Link kopiert – füge ihn in deinen Feed-Reader ein.',
    alignmentTrendRealTemplate: 'Parteitreue der letzten {n} Abstimmungen',
    photoCredit: 'Foto: Wikimedia Commons',
    dataAsOfTemplate: 'Abgeordnete, Abstimmungen: Stand {date}',
    sidejobsAsOfTemplate: 'Nebentätigkeiten: Stand {date}',
    lobbyAffiliationsTitle: 'Verflechtungen mit registrierten Interessenvertretungen',
    lobbyAffiliationsSub:
      'Organisationen im Lobbyregister des Bundestages, bei denen dieses Mitglied laut eigener Angabe eine Funktion ausübt.',
    lobbyNoAffiliations:
      'Dieses Mitglied übt nach eigenen Angaben keine Funktion bei einer im Lobbyregister eingetragenen Organisation aus.',
    lobbyVotesTitle: 'Abstimmungen mit Bezug zu diesen Organisationen',
    lobbyDemandLabel: 'Erklärtes Anliegen der Organisation',
    lobbyNoVotes:
      'Keine namentliche Abstimmung dieser Wahlperiode betrifft eine Drucksache, zu der eine dieser Organisationen Interessenvertretung angemeldet hat.',
    lobbyAgainstPosition: 'Stimmte gegen die Position dieser Organisation',
    lobbyAgainstFraction: 'Stimmte gegen die Mehrheit der eigenen Fraktion',
    lobbyAbstainedFraction: 'Enthielt sich, während die Mehrheit der eigenen Fraktion abstimmte',
    lobbyPositionSource: 'Beleg der Position',
    lobbyNoPositionNote:
      'Das Lobbyregister verzeichnet, zu welcher Drucksache eine Organisation Interessenvertretung angemeldet hat — nicht, ob sie dafür oder dagegen war. Wo keine belegte Position hinterlegt ist, steht hier das Anliegen im Wortlaut der Organisation; die Bewertung bleibt Ihnen überlassen.',
    lobbyOrgSpend: 'Gemeldete Lobbyausgaben',
    lobbyOrgStaff: 'Beschäftigte in der Interessenvertretung (VZÄ)',
    lobbyRegisterSource: 'Quelle: Lobbyregister des Deutschen Bundestages.',
    lobbyNoContactsNote:
      'Hinweis: In Deutschland gibt es kein öffentliches Verzeichnis von Treffen zwischen Interessenvertretern und Abgeordneten. Alle Angaben hier beruhen auf Eigenerklärungen — der Organisationen im Lobbyregister und der Abgeordneten zu ihren Nebentätigkeiten.',
    pollLobbyingTitle: 'Angemeldete Interessenvertretung zu dieser Abstimmung',
    pollHearingsTitle: 'Öffentliche Anhörung im Ausschuss',
    pollHearingsSub: 'Bevor über einen Gesetzentwurf abgestimmt wird, befragt der zuständige Ausschuss oft Sachverständige. Hier steht, wer dazu eine schriftliche Stellungnahme eingereicht hat.',
    hearingCommitteeTemplate: 'Ausschuss: {committee}',
    hearingSharedTemplate: 'zu Drucksache {numbers}',
    hearingNoStatements: 'Zu dieser Anhörung sind auf bundestag.de (noch) keine schriftlichen Stellungnahmen eingestellt.',
    hearingRegisterTag: 'Im Lobbyregister – zur Seite der Organisation',
    hearingRegisterShort: 'Register',
    hearingShowStatementsTemplate: 'Alle {n} Stellungnahmen anzeigen',
    hearingHideStatements: 'Stellungnahmen ausblenden',
    hearingSearchPlaceholder: 'Name suchen…',
    pollLobbyingFilterLabel: 'Nach Stellungnahme filtern',
    pollLobbyingFilterAll: 'Alle',
    pollLobbyingFilterShort: 'Stellungnahme:',
    pollLobbyingFilterWith: 'Mit',
    pollLobbyingFilterWithout: 'Ohne',
    hearingVoteLinkTemplate: 'Zur Abstimmung: {title}',
    hearingAlsoLobbiedTag: 'Auch angemeldet',
    hearingCountTemplate: '{n} schriftliche Stellungnahmen.',
    hearingCountShownAboveTemplate: '{n} schriftliche Stellungnahmen, {k} davon oben bei den angemeldeten Organisationen.',
    pollLobbyingStatementsTemplate: '{k} davon haben auch eine schriftliche Stellungnahme zur öffentlichen Anhörung eingereicht.',
    statementLineTemplate: 'Stellungnahme zur Anhörung am {date}',
    statementLineNoDate: 'Stellungnahme zur Anhörung',
    drucksacheShortTemplate: 'Drs. {numbers}',
    orgMoreHearingsTitle: 'Weitere Stellungnahmen in Anhörungen',
    hearingStatementPdf: 'Stellungnahme (PDF)',
    hearingExpertList: 'Liste der Sachverständigen (PDF)',
    hearingSourceLink: 'Anhörung auf bundestag.de',
    hearingScopeTemplate: 'Angehört wurde am {date} zur damals vorliegenden Fassung. Was der Ausschuss danach geändert oder eingefügt hat, war nicht Gegenstand der Anhörung – auch dann nicht, wenn hier darüber abgestimmt wurde.',
    hearingScopeNoDate: 'Angehört wurde zur damals vorliegenden Fassung. Was der Ausschuss danach geändert oder eingefügt hat, war nicht Gegenstand der Anhörung – auch dann nicht, wenn hier darüber abgestimmt wurde.',
    hearingMethodNote: 'Namen stehen so da, wie der Bundestag sie veröffentlicht. Eine Stellungnahme zeigt, dass sich jemand geäußert hat – nicht, ob dafür oder dagegen; das steht im verlinkten Dokument. Mit dem Lobbyregister wird nur verknüpft, wenn der Name übereinstimmt – abgesehen von Rechtsform (e. V., GmbH), Satzzeichen und einem angehängten Kürzel wie „(DGB)“. Fehlt die Verknüpfung, kann die Organisation trotzdem registriert sein. Stellungnahmen von Einzelpersonen werden nie der Institution zugerechnet, bei der sie arbeiten.',
    hearingsLoadError: 'Die Anhörungen konnten nicht geladen werden.',
    orgHearingsTitle: 'Stellungnahmen in öffentlichen Anhörungen',
    orgHearingsSub: 'Anhörungen, die nicht schon oben bei einer Abstimmung stehen. Erfasst sind Stellungnahmen, die der Bundestag unter dem Namen dieses Registereintrags veröffentlicht hat (Rechtsform und Kürzel dürfen abweichen); unter anders geschriebenem Namen fehlen sie.',
    pollLobbyingCountTemplate: '{n} Organisationen haben zu den Drucksachen dieser Abstimmung Interessenvertretung angemeldet.',
    pollLobbyingNone: 'Zu den Drucksachen dieser Abstimmung ist keine Interessenvertretung im Register angemeldet.',
    pollLobbyingArchived: 'Für Abstimmungen aus abgeschlossenen Wahlperioden wird keine Interessenvertretung ausgewiesen: Das Lobbyregister besteht erst seit 2022, und die Verknüpfung von Organisationen zu Drucksachen deckt nur die laufende Wahlperiode ab. Dass hier nichts steht, sagt nichts über Lobbyarbeit zu diesem Gesetz aus.',
    flaggedVotesSearchPlaceholder: 'Name oder Partei suchen…', pollLobbyingSearchPlaceholder: 'Organisation suchen…',
    searchNoResults: 'Keine Treffer für diese Suche.',
    donationSankeyTitle: 'Geldfluss der größten Spender',
    donationSankeySub: 'Wer wie viel an welche Partei gespendet hat — Spender, die an mehrere Parteien gespendet haben, verzweigen sich auf mehrere Linien.',
    donationSankeyNoteTemplate: 'Zeigt die {n} größten Einzelspender nach Gesamtsumme — nicht alle Spenden. Parteitotals hier können deshalb niedriger ausfallen als oben.',
    donationSankeyExcludedTemplate: '{n} weitere Spender ({amount} insgesamt) sind hier nicht dargestellt, aber in der Tabelle unten enthalten.',
    donationSankeyCoverageTemplate: '{pct} % der Gesamtsumme',
    donationSankeySliderLabelTemplate: 'Top {n} Spender',
    donationTimelineTitle: 'Großspenden über Zeit', donationTimelineSub: 'Eingegangene Großspenden pro Quartal, gestapelt nach Partei.',
    donationTimelinePartySub: 'Eingegangene Großspenden dieser Partei pro Quartal.',
    donationTimelineAxisMaxTemplate: 'bis {amount} / Quartal',
    donationTimelineExcludedTemplate: '{n} Spende(n) ohne Eingangsdatum sind hier nicht dargestellt, aber in Summe und Tabelle enthalten.',
    donationTimelineEmpty: 'Keine datierten Großspenden für diesen Zeitraum.',
    donationTimelineQuarterTotalLabel: 'Summe:',
    donationTimelineRangeLabelTemplate: 'Zeitraum: {from} – {to}',
    donationTimelineOtherDonorsLabel: 'Weitere Spender',
    chartExportLabel: 'Diagramm herunterladen', chartExportCsv: 'Rohdaten als CSV', chartExportSvg: 'Als SVG herunterladen', chartExportPng: 'Als PNG herunterladen',
    exportSourceTemplate: 'Quelle: {sources}', exportAsOfTemplate: '{source}, Stand {date}',
    exportSrcCore: 'abgeordnetenwatch.de / bundestag.de (Abgeordnete, Abstimmungen)', exportSrcSidejobs: 'abgeordnetenwatch.de / bundestag.de (Nebentätigkeiten)', exportSrcLobby: 'Lobbyregister des Deutschen Bundestages', exportSrcDonations: 'Deutscher Bundestag (Großspenden an Parteien)', exportSrcCommittees: 'abgeordnetenwatch.de (Ausschüsse)',
    exportTitleSeats: 'Sitzverteilung im Bundestag', exportTitleNetwork: 'Organisationen, in denen Abgeordnete eine Funktion ausüben — nach Fraktion', exportTitleTieMatrix: 'Abstimmungen trotz eigener Verflechtung — nach Partei und Themenfeld', exportTitleDonationsByParty: 'Großspenden nach Partei',
    exportLegendAligned: 'Mit der Fraktion gestimmt', exportLegendDiverged: 'Gegen die Fraktion gestimmt', exportLegendUnrated: 'Nicht bewertet (keine Fraktionslinie)',
    exportLegendOrg: 'Organisation', exportLegendTie: 'Abgeordnete:r dieser Fraktion übt dort eine Funktion aus', exportLegendSelected: 'Ausgewählt', exportLegendTiedTo: '{n} Organisationen mit Bezug zu {parties}', exportLegendOtherOrgs: 'Weitere Organisationen (ausgeblendet)', exportLegendPartyTie: '{party}: Abgeordnete:r übt dort eine Funktion aus', exportSelectedTemplate: 'Ausgewählt: {name}',
    exportCaveatTies: 'Grundlage sind Eigenangaben: Abgeordnete melden ihre Funktionen, Organisationen ihre Lobbyarbeit im Lobbyregister. Eine Verflechtung ist eine statistische Beobachtung, keine Aussage über Einfluss oder Absicht.',
    exportCaveatAlignment: 'Fraktionstreue: Die Stimme folgte der Mehrheit der eigenen Fraktion. Bei Gewissensentscheidungen gibt es oft keine Fraktionslinie; Nicht-Abstimmungen zählen nicht. Eine Abweichung ist für sich genommen weder ungewöhnlich noch vorwerfbar.',
    exportCaveatVotes: '„Nicht abgestimmt“ umfasst alle nicht abgegebenen Stimmen, gleich aus welchem Grund (z. B. Krankheit, Mutterschutz, Termine).',
    exportSrcHistory: 'abgeordnetenwatch.de (Abstimmungsarchiv 2005–2025)', exportSortedByTemplate: 'Sortiert nach: {metric}', exportLegendOthers: 'Weitere',
    donationsTitle: 'Großspenden an Parteien',
    donationsSub: 'Einzelspenden über 35.000 € (bis März 2024: über 50.000 €), veröffentlicht von der Bundestagspräsidentin.',
    donationsColParty: 'Partei', donationsColDonor: 'Spender', donationsColAmount: 'Betrag', donationsColDate: 'Eingang',
    donationsColDonorTotalAll: 'Spender insgesamt (alle Parteien)', donationsColDonorTotalPartyTemplate: 'Spender insgesamt bei {party}',
    donationsAlsoLobbyist: 'Auch im Lobbyregister eingetragen',
    donationsAlsoLobbyistFormer: 'Früher im Lobbyregister eingetragen',
    orgInactiveNote: 'Der Eintrag dieser Organisation im Lobbyregister ist beendet. Die hier gezeigten Angaben stammen aus dem letzten Stand des Eintrags.',
    donationsSource: 'Quelle: Veröffentlichungen der Bundestagspräsidentin nach § 25 Abs. 3 PartG.',
    lobbyAsOfTemplate: 'Lobbyregister: Stand {date}',
    donationsAsOfTemplate: 'Parteispenden: Stand {date}',
    crossrefTitle: 'Abstimmung trotz eigener Verflechtung',
    crossrefEmpty: 'Derzeit sind keine solchen Überschneidungen erfasst.',
    colOrg: 'Organisation', colBill: 'Abstimmung',
    topicalTiesTitle: 'Gleiches Themenfeld, keine angemeldete Interessenvertretung zu dieser Abstimmung',
    topicalTiesSub:
      'Diese Organisation hat nicht erklärt, zu dieser Abstimmung Interessenvertretung zu betreiben — sie ist nur im selben Themenfeld tätig. Schwächerer Hinweis als oben: kein Beleg, nur thematische Nähe.',
    topicalTiesEmpty: 'Derzeit sind keine solchen thematischen Überschneidungen erfasst.',
    topicalSearchPlaceholder: 'Abgeordnete/r, Organisation oder Abstimmung suchen…',
    topicalNoResults: 'Keine thematischen Überschneidungen für diese Filter gefunden.',
    topicalTieMatchedFieldTemplate: 'Organisation listet als Interessengebiet: „{field}“',
    topicalTieNote:
      'Diese Verknüpfung beruht nur auf thematischer Nähe: Die Organisation hat kein Interessengebiet angemeldet, das speziell auf diese Drucksache verweist — nur ein allgemeines Interessengebiet, das laut Politblick-Redaktion zum Thema dieser Abstimmung passt. Anders als bei den oben genannten Verflechtungen gibt es hier keinen dokumentierten Bezug zu genau diesem Gesetz.',
    colMatchedField: 'Interessengebiet',
    lobbyTopicalTitle: 'Gleiches Themenfeld (kein dokumentierter Bezug zu dieser Abstimmung)',
    lobbyTopicalNote:
      'Diese Organisationen haben nicht erklärt, zu dieser Abstimmung Interessenvertretung zu betreiben — sie sind nur allgemein im selben Themenfeld tätig, laut ihrem eigenen im Lobbyregister angegebenen Interessengebiet.',
    lobbyIndicatorConflict: 'Eine Organisation, bei der dieses Mitglied eine Funktion ausübt, hat zu dieser Abstimmung Interessenvertretung angemeldet',
    lobbyIndicatorTopical: 'Eine Organisation, bei der dieses Mitglied eine Funktion ausübt, ist im selben Themenfeld tätig (kein dokumentierter Bezug zu dieser Abstimmung)',
    overviewLobbyPreviewTitle: 'Lobbyverflechtungen',
    overviewLobbyPreviewCountTemplate: '{n} Organisationen im Lobbyregister',
    overviewLobbyPreviewEmpty: 'Keine registrierten Interessenvertretungen bekannt',
    overviewSidejobsPreviewTitle: 'Nebentätigkeiten',
    overviewSidejobsPreviewCountTemplate: '{n} gemeldete Nebentätigkeiten',
    overviewSidejobsPreviewEmpty: 'Keine Nebentätigkeiten gemeldet',
    seeAll: 'Alle ansehen',
    orgsSectionTitle: 'Lobbyorganisationen',
    orgsSectionSub: 'Alle aktiven Eintragungen im Lobbyregister. Umschaltbar auf die Organisationen, die mit mindestens einem Abgeordneten, einer Abstimmung oder einer Parteispende verknüpft sind.',
    orgScopeAll: 'Ganzes Register', orgScopeLinked: 'Mit Parlamentsbezug',
    statLobbySpendLabel: 'Gemeldete Lobbyausgaben',
    statLobbySpendValueTemplate: '≈ {n} Mio. €',
    statLobbySpendNote: 'pro Jahr, laut Lobbyregister',
    statRegisterOrgsLabel: 'Organisationen im Lobbyregister',
    statTiedMembersLabel: 'Abgeordnete mit Funktion', statTiedMembersTemplate: '{n} von {total}',
    donationsOnlyLobbyistsLabel: 'Nur Spender im Lobbyregister',
    orgDonatedBadge: 'Parteispende', colOrgDonated: 'Parteispenden',
    statDonationsSumYearsNote: 'über {n} Jahre',
    orgDirectoryLoading: 'Register wird geladen…',
    orgDirectoryError: 'Register konnte nicht geladen werden — es werden nur die verknüpften Organisationen angezeigt.',
    orgDirectoryOnlyNote: 'Zu dieser Organisation liegt auf dieser Seite keine Verknüpfung zu einem Abgeordneten, einer Abstimmung oder einer Parteispende vor. Angezeigt werden die Angaben aus dem Lobbyregister; die vollständige Tätigkeitsbeschreibung steht im Registereintrag.',
    orgSearchPlaceholder: 'Organisation suchen…',
    orgsNoResults: 'Keine Organisationen gefunden.',
    colOrgMembers: 'Verflochtene Abgeordnete', colOrgVotes: 'Abstimmungen mit Interessenvertretung',
    backToLobbyFinance: 'Zurück zu Lobby & Finanzen', backToParties: 'Zurück zu Parteien',
    orgSpendLabel: 'Gemeldete Lobbyausgaben', orgStaffLabel: 'Beschäftigte in der Interessenvertretung (VZÄ)',
    orgFieldsLabel: 'Interessengebiete',
    orgDescriptionLabel: 'Beschreibung der Tätigkeit', showMoreText: 'Mehr anzeigen',
    sectorChartTitle: 'Interessengebiete mit den meisten Verflechtungen',
    sectorChartSub: 'Interessengebiete, gerankt nach der gewählten Kennzahl. Abgeordnete zählen einmal, auch bei mehreren Organisationen im selben Gebiet; Organisationen zählen in jedem Gebiet, das sie selbst angeben.',
    sectorChartMembersTemplate: '{n} Abgeordnete', sectorChartOrgsTemplate: '{n} Organisationen',
    sectorMetricMembers: 'Abgeordnete', sectorMetricOrgs: 'Organisationen',
    spendChartTitle: 'Gemeldete Lobbyausgaben nach Art der Organisation',
    spendChartSub: 'Das Lobbyregister ordnet jeder Organisation genau eine Art zu — nur danach lassen sich die gemeldeten Ausgaben summieren.',
    spendChartNote: 'Das Register verknüpft keinen Euro mit einer Partei, einem Gesetz oder einem Datum. Jede Angabe gilt für das letzte Geschäftsjahr der jeweiligen Organisation, ohne Jahresangabe — eine Auswertung nach Wahlperiode ist damit nicht möglich. Die Spanne entsteht nur dadurch, dass das Register in Stufen von 10.000 € meldet.',
    spendScopeAll: 'Ganzes Register', spendScopeLinked: 'Mit Parlamentsbezug',
    spendTotalLabel: 'Summe gemeldeter Ausgaben', spendStaffLabel: 'Vollzeitstellen für Interessenvertretung',
    spendDeclaringTemplate: '{n} von {total} Organisationen machen eine Angabe',
    spendOrgsTemplate: '{n} Organisationen', spendConcentrationTemplate: 'Auf die {n} größten Melder entfallen {pct} % der Summe.',
    orgLobbiedBillsTitle: 'Abstimmungen mit angemeldeter Interessenvertretung',
    orgNoLobbiedBills: 'Für diese Organisation ist zu keiner namentlichen Abstimmung dieser Wahlperiode Interessenvertretung angemeldet.',
    orgAffiliatedMembersTitle: 'Abgeordnete mit Funktion bei dieser Organisation',
    orgNoAffiliatedMembers: 'Kein Abgeordneter hat eine Funktion bei dieser Organisation angegeben.',
    orgConflictsTitle: 'Abstimmungen von verflochtenen Abgeordneten',
    orgTopicalTitle: 'Abstimmungen im gleichen Themenfeld',
    orgDonorTitle: 'Als Spender an Parteien',
    orgDonorNote: 'Diese Organisation ist unter diesem Namen auch als Großspenderin an Parteien registriert.',
    orgFormerOfficialsTitle: 'Personen mit früheren Funktionen in Bundestag und Bundesregierung',
    orgFormerOfficialsNote: 'Selbstangaben der Organisation im Lobbyregister zu Funktionen der letzten fünf Jahre. Das Register prüft diese Angaben nicht.',
    orgAgenciesTitle: 'Beauftragte Agenturen und Kanzleien',
    orgAgenciesNote: 'Diese Dienstleister betreiben laut Lobbyregister Interessenvertretung im Auftrag dieser Organisation. Betrag: was der Dienstleister nach eigener Angabe im letzten abgeschlossenen Geschäftsjahr erhalten hat.',
    orgClientsTitle: 'Auftraggeber',
    orgClientsNote: 'Für diese Auftraggeber betreibt die Organisation laut Lobbyregister Interessenvertretung. Betrag: nach eigener Angabe im letzten abgeschlossenen Geschäftsjahr erhalten.',
    orgPrivateClientsTemplate: 'Dazu {n} Privatperson(en) als Auftraggeber – hier nicht namentlich genannt.',
    orgMandateAmountUnknown: 'Betrag nicht angegeben',
    orgMandateOfficialsLabel: 'Im Mandat eingesetzt',
    orgNotFound: 'Organisation nicht gefunden.',
    committeesTitle: 'Ausschüsse', committeesSub: 'Alle Ausschüsse und Gremien des Bundestags mit ihrer aktuellen Besetzung.',
    committeeMembersCountLabel: 'Mitglieder', committeeTopicsLabel: 'Themenfelder',
    backToCommittees: 'Zurück zu Ausschüsse', committeeNotFound: 'Ausschuss nicht gefunden.', committeesEmpty: 'Keine Ausschüsse gefunden.',
    committeeRoleChair: 'Vorsitz', committeeRoleActingChair: 'Amt. Vorsitz', committeeRoleForeperson: 'Obmann/Obfrau', committeeRoleViceChair: 'Stellv. Vorsitz', committeeRoleSpokesperson: 'Sprecher:in', committeeRoleAlternate: 'Stellv. Mitglied',
    profileCommitteesTitle: 'Ausschüsse',
    committeeMemberSearchPlaceholder: 'Name oder Partei suchen…',
    committeeLobbyTitle: 'Organisationen mit den meisten Verflechtungen in diesem Ausschuss',
    committeeLobbySub: 'Registrierte Interessenvertretungen, bei denen Mitglieder dieses Ausschusses eine Funktion, Beteiligung oder Zuwendung angegeben haben — gerankt nach Anzahl verflochtener Mitglieder.',
    committeeListSearchPlaceholder: 'Ausschuss oder Themenfeld suchen…',
    partyListSub: 'Jede Fraktion im Bundestag: Sitzverteilung, Lobbyverflechtungen, Großspenden und wie sie bei namentlichen Abstimmungen votiert hat.',
    pollListSub: 'Alle namentlichen Abstimmungen im Bundestag dieser Wahlperiode.', seeAllPolls: 'Alle Abstimmungen ansehen', seeAllConflicts: 'Alle Verflechtungen ansehen',
    partyLobbySub: 'Für jede Partei: die Organisationen, bei denen ihre Abgeordneten laut eigener Angabe eine Funktion ausüben, gruppiert nach deren Interessengebiet.',
    partyLobbyOrgCountTemplate: '{n} Organisationen', partyLobbyMemberCountTemplate: '{n} Abgeordnete mit Funktion',
    partyLobbyTopFieldsLabel: 'Häufigste Interessengebiete',
    lobbyOnCommitteeTemplate: 'Mitglied im zuständigen Ausschuss: {committee}',
    lobbyTabOverview: 'Übersicht', lobbyTabTies: 'Verflechtungen', lobbyTabOrgs: 'Lobbyorganisationen',
    tiesTabTitle: 'Verflechtungen',
    tiesTabSub: 'Wo sich Bundestag und eingetragene Interessenvertretungen berühren: welche Abgeordneten laut eigener Angabe eine Funktion bei einer Organisation ausüben, und bei welchen Abstimmungen sich das mit dem Gegenstand der Abstimmung überschneidet.',
    orgsShownCountTemplate: '{shown} von {total} angezeigt',
    lobbyTabDonations: 'Parteispenden',
    lobbySectionLabel: 'Bereich',
    statOrgsReferencedLabel: 'Verknüpfte Organisationen', statConflictsLabel: 'Abstimmung trotz Verflechtung',
    statTopicalTiesLabel: 'Gleiches Themenfeld', statDonationsSumLabel: 'Großspenden gesamt',
    partyDetailFieldsTitle: 'Alle Interessengebiete', partyDetailOrgsTitle: 'Alle verflochtenen Organisationen',
    partyNotFound: 'Für diese Partei liegen keine Lobbydaten vor.', partyViewMembers: 'Alle Abgeordneten anzeigen',
    partyTabDonations: 'Spenden', partyDonationsEmpty: 'Keine gemeldeten Großspenden für diese Partei.',
    partyDonationsCountLabel: 'Anzahl Großspenden', partyDonorsCountLabel: 'Anzahl Spender',
    donorSearchPlaceholder: 'Spender suchen…',
    partyVotesEmpty: 'Für diese Partei sind noch keine Abstimmungsergebnisse erfasst.',
    weekOf: 'Sitzungswoche', noPollsThisWeek: 'Für die aktuelle Sitzungswoche liegen noch keine namentlichen Abstimmungen vor.',
    pollsLoading: 'Abstimmungen werden geladen…', pollsError: 'Abstimmungsdaten konnten nicht geladen werden.',
    sidejobsError: 'Nebentätigkeiten konnten nicht geladen werden.',
    pollAccepted: 'Angenommen', pollRejected: 'Abgelehnt', voteNoShow: 'Nicht abgestimmt',
    realAgainstPartyTemplate: 'Stimmte gegen die Mehrheit der eigenen Fraktion ({party})',
    abstainedPartyTemplate: 'Enthielt sich, während die Mehrheit der Fraktion ({party}) abstimmte',
    loadingPoll: 'Abstimmung wird geladen…', pollDetailMissing: 'Abstimmung nicht gefunden.', viewSource: 'Quelle ansehen',
    viewDrucksacheLabel: 'Gesetzestext:', viewDrucksacheTemplate: 'Drucksache {number} (PDF)',
    partyDonationSourceTemplate: 'Quelle: Veröffentlichung der Bundestagspräsidentin für {year}',
    noMandateVotesYet: 'Für dieses Mitglied sind noch keine namentlichen Abstimmungen aus der laufenden Wahlperiode erfasst.',
    scrollHintText: 'Wischen für weitere Spalten',
    sortByLabel: 'Sortieren:',
    tieMatrixSub: 'Anzahl der Überschneidungen nach Partei und Themenfeld. Auf eine Zelle klicken, um die Tabelle unten zu filtern.',
    matrixFilteredTemplate: 'Gefiltert: {party} · {topic}',
    matrixClearFilter: 'Filter zurücksetzen',
    seatsLabel: 'Sitze',
    networkSub: 'Jeder Punkt ist eine Organisation, bei der laut eigener Angabe mindestens ein:e Abgeordnete:r eine Funktion ausübt — Linien zeigen, bei welcher Partei. Mauszeiger über einen Punkt zeigt den Namen. Auf eine Partei tippen zum Hervorheben, auf mehrere für Überschneidungen, auf eine Organisation für Details.',
    networkToggleCrossParty: 'Nur parteiübergreifend',
    networkToggleAll: 'Alle anzeigen',
    networkOrgCountTemplate: '{n} Organisationen im Netzwerk',
    networkViewOrg: 'Organisation ansehen', networkViewParty: 'Partei ansehen',
    networkEmpty: 'Für diese Auswahl sind keine Organisationen mit Parteibezug erfasst.',
    listMoreTemplate: '{n} weitere', listAllTemplate: 'Alle {n}', listLess: 'Weniger', listMoreAria: '{n} weitere Einträge anzeigen', listAllAria: 'Alle {n} Einträge anzeigen', showLess: 'Weniger anzeigen',
    infoVerflechtung:
      'Ein:e Abgeordnete:r übt eine Funktion oder Beteiligung bei einer Organisation aus — oder erhielt eine Zuwendung von ihr —, die zu genau dieser Abstimmung Interessenvertretung im Lobbyregister angemeldet hat. Eine statistische Beobachtung, keine Unterstellung von Fehlverhalten.',
    infoAuffaelligkeit:
      'Zählt die Abstimmungen, bei denen ein:e Abgeordnete:r von der Mehrheitslinie der eigenen Fraktion abgewichen ist — immer zusammen mit der Zahl aller bewerteten Abstimmungen, denn eine einzelne Abweichung sagt für sich genommen nichts aus. Eine statistische Beobachtung, keine Unterstellung von Fehlverhalten.',
    infoThemenfeld:
      'Schwächerer Hinweis als eine Verflechtung: Die Organisation hat kein Interessengebiet angemeldet, das speziell auf diese Abstimmung verweist — nur ein allgemeines Interessengebiet, das laut Politblick-Redaktion zum Thema passt. Kein dokumentierter Bezug zu dieser Abstimmung.',
    lobbyTiesSubTabNetwork: 'Netzwerk', lobbyTiesSubTabByParty: 'Nach Partei',
    lobbyOrgsSubTabDistribution: 'Lobbyausgaben', lobbyOrgsSubTabFields: 'Interessengebiete', lobbyOrgsSubTabList: 'Alle Organisationen',
    lobbyTiesSubTabDirect: 'Abstimmung trotz Verflechtung', lobbyTiesSubTabTopical: 'Gleiches Themenfeld',
    lobbyDonationsSubTabTotals: 'Gesamtspenden', lobbyDonationsSubTabTimeline: 'Spenden über Zeit',
    lobbyDonationsSubTabTopDonors: 'Großspender', lobbyDonationsSubTabAll: 'Alle Spenden',
    metaHomeDescription:
      'Politblick zeigt, wie Bundestagsabgeordnete abgestimmt haben, welche Nebeneinkünfte, Lobbykontakte und Parteispenden dahinterstehen — kostenlos, werbefrei und ohne Tracking.',
    metaSearchDescription: 'Alle Bundestagsabgeordneten durchsuchen und filtern — nach Partei, Wahlkreis und mehr.',
    metaMpTitleTemplate: '{name} ({party}): Nebeneinkünfte, Abstimmungen, Lobby – Politblick',
    metaMpDescIncomeTemplate: '{name} ({party}) meldet {amount} Nebeneinkünfte aus {n} bezahlten Tätigkeiten.',
    metaMpDescIncomeOneTemplate: '{name} ({party}) meldet {amount} Nebeneinkünfte aus einer bezahlten Tätigkeit.',
    metaMpDescIncomeSuffix: ' Dazu Abstimmungen und Lobbykontakte im Überblick.',
    metaMpFinanceTitleTemplate: '{name} ({party}): Nebeneinkünfte und Nebentätigkeiten – Politblick',
    metaMpFinanceDescTemplate: 'Gemeldete Nebentätigkeiten von {name} ({party}): Organisationen, Funktionen und Beträge im Überblick.',
    metaMpFinanceDescIncomeSuffix: ' Alle Einträge mit Organisation und Betrag.',
    metaMpDescTemplate: 'Abstimmungen, Nebeneinkünfte und Lobbykontakte von {name} ({party}) im Bundestag.',
    metaBillDescTemplate: 'Wie hat der Bundestag über „{title}“ abgestimmt? Alle Stimmen, aufgeschlüsselt nach Fraktion.',
    metaOrgDescTemplate: 'Lobbyregister-Eintrag, verflochtene Abgeordnete und gemeldete Ausgaben von {name} auf Politblick',
    metaCommitteeDescTemplate: 'Mitglieder und Zuständigkeiten des Ausschusses {name} im Bundestag.',
    metaPartyDescTemplate: 'Sitzverteilung, Abstimmungsverhalten, Lobbyverflechtungen und Großspenden von {party} im Bundestag.',
    metaPartyDonationsTitleTemplate: 'Großspenden an {party} – Politblick',
    metaPartyDonationsDescTemplate: 'Einzelspenden an {party} über 35.000 € (bis März 2024: über 50.000 €), wie von der Bundestagspräsidentin veröffentlicht.',
    metaImpressumDescription: 'Impressum und Kontaktangaben von Politblick.',
    metaDatenschutzDescription: 'Datenschutzerklärung von Politblick — welche Daten anfallen und wie sie verarbeitet werden.',
    metaDisclaimerDescription: 'Woher die Daten auf Politblick stammen und was ihre Grenzen sind.',

    swSectionTitle: 'Sitzungswochen-Briefing',
    swSectionSub: 'Was zuletzt im Bundestag zur Abstimmung stand — zusammengesetzt aus den Abstimmungs- und Spendendaten der jeweiligen Woche. Jede Zahl verlinkt auf die Quelle.',
    swWeekRangeTemplate: '{start} – {end}',
    swVotes: 'Der Bundestag stimmte {n}-mal namentlich ab.',
    swVotesTopics: 'Der Bundestag stimmte {n}-mal namentlich ab, unter anderem zu {topics}.',
    swVotesOne: 'Eine namentliche Abstimmung stand an: {title}.',
    swDivergenceSome: '{n} Stimmen fielen gegen die eigene Fraktionslinie, die meisten davon ({count}) bei {title}.',
    swDivergenceOne: 'Eine Stimme fiel gegen die eigene Fraktionslinie, bei {title}.',
    swDivergenceNone: 'Keine Abgeordneten stimmten gegen ihre Fraktionslinie.',
    swDivergenceSoloSome: '{n} Stimmen fielen gegen die eigene Fraktionslinie.',
    swDivergenceSoloOne: 'Eine Stimme fiel gegen die eigene Fraktionslinie.',
    swClosest: 'Am knappsten fiel {title} aus — {yes}:{no}, {margin} Stimmen Unterschied.',
    swCohesion: 'Am geschlossensten stimmte die {topParty} ({topPct} %), am uneinigsten die {bottomParty} ({bottomPct} %).',
    swCohesionAll: 'Alle Fraktionen stimmten nahezu geschlossen — mindestens {bottomPct} %.',
    swCohesionExplain: 'Gezählt ist der Anteil der abgegebenen Stimmen, die mit der Fraktionsmehrheit gingen — über alle {polls} Abstimmungen der Woche.',
    swCohesionExplainOne: 'Gezählt ist der Anteil der abgegebenen Stimmen, die mit der Fraktionsmehrheit gingen.',
    swMoneySome: '{count} neue Großspenden an Parteien über zusammen {sum} wurden veröffentlicht — die größte {amount} von {donor} an {party}.',
    swMoneyOne: 'Neu veröffentlicht: eine Großspende über {amount} von {donor} an {party}.',
    swMoneyNone: 'Neue Großspenden an Parteien wurden nicht veröffentlicht.',
    swMoneyRecordMarker: ' Das ist die größte je erfasste Spende an {party}.',
    swMoneySinceMarker: ' So viel gab es zuletzt vor {months} Monaten für {party}.',
    swMoneyMultiMarker: ' {donor} bedachte in derselben Woche {n} Parteien.',
    swYtd: 'In der Spenden-Jahresbilanz {year} liegt {fraction} mit {sum} vorn.',
    swAbsence: '{total} Abgeordnete nahmen an mindestens einer Abstimmung nicht teil, die meisten aus der Fraktion {party} ({noShow}).',
    swAbsenceExplain: 'Nur je Fraktion aufgeschlüsselt — für ein einzelnes Fehlen gibt es keinen prüfbaren Grund, und eine Namensliste läse sich als Vorwurf.',
    swTopicsLabel: 'Themen',
    swVotesLabel: 'Abstimmungen',
    swSeeMore: 'Alle Abstimmungen',
    swTileCurrent: 'Aktuell',
    swTileVotes: 'Abstimmungen',
    swTileVotesOne: 'Abstimmung',
    swTileDivergence: 'mal gegen die Fraktionslinie',
    swTileDonations: 'neue Großspenden',
    swTileDonationsOne: 'neue Großspende',
    swTileVoteRatio: 'Stimmenverhältnis je Abstimmung',
    swTileAcceptedRejected: '{a} angenommen · {r} abgelehnt',
    swTileAcceptedOnly: '{a} angenommen',
    swTileRejectedOnly: '{r} abgelehnt',
    swTileClosest: 'Knappste Abstimmung',
    swTileClosestMargin: '{yes}:{no} · {margin} Stimmen Unterschied',
    swTileLegendNote: 'Alle Bänder auf 630 Sitze normiert.',
    swAllWeeks: 'Alle Sitzungswochen',
    swOverviewVotes: '{n} Abstimmungen',
    swOverviewVotesOne: '1 Abstimmung',
    swOverviewDivergence: '{n}-mal gegen die Fraktionslinie',
    swOverviewDivergenceNone: 'keine Abweichung von der Fraktionslinie',
    swOverviewMoney: '{count} neue Großspenden ({sum})',
    swOverviewMoneyNone: 'keine neuen Großspenden',
    swShowDetail: 'Vollständiges Briefing',
    swHideDetail: 'Briefing schließen',
    swGoToBriefing: 'Briefing anzeigen',
    swPrev: 'Vorherige Woche',
    swNext: 'Nächste Woche',
    swNotFound: 'Für diese Sitzungswoche gibt es kein Briefing.',
    swLoading: 'Briefing wird geladen …',
    metaStoryDescTemplate: 'Sitzungswoche {range}: {polls} namentliche Abstimmungen, {donations} neue Parteispenden im Bundestag — mit Fraktionsgeschlossenheit und Abweichlern.',
    swBlockVotes: 'Die Abstimmungen',
    swBlockCohesion: 'Fraktionsgeschlossenheit',
    swBlockCohesionSub: 'Anteil der abgegebenen Stimmen, die mit der Fraktionsmehrheit gingen.',
    swBlockAbsence: 'Abwesenheit',
    swBlockAbsenceSub: 'Nichtteilnahmen je Fraktion. Ohne Namen — für ein Fehlen gibt es keinen prüfbaren Grund.',
    swBlockMoney: 'Neue Parteispenden',
    swColYes: 'Ja',
    swColNo: 'Nein',
    swColAbstain: 'Enthaltung',
    swColNoShow: 'nicht abg.',
    swAccepted: 'angenommen',
    swRejected: 'abgelehnt',
    swPollDivergence: '{n} gegen die Fraktionslinie',
    swPollLobbying: '{n} Organisationen mit gemeldeter Lobbyarbeit',
    swLobbyingLabel: 'Lobbyarbeit gemeldet:',
    swMoreOrgs: 'und {n} weitere',
    swShowDetailedView: 'Detaillierte Ansicht',
    swShowAllDonations: 'Alle {n} Spenden anzeigen',
    swShowFewerDonations: 'Weniger anzeigen',
    swAlsoGives: 'gibt auch an {parties}',
    swMarkerRecord: 'größte je erfasste Spende an {party}',
    swMarkerSince: 'größte an {party} seit {months} Monaten',
    swDonorUnknown: 'Spender nicht angegeben',
    swDonationDates: 'erhalten {received}, veröffentlicht {published}',
    swYtdLabel: 'Jahresstand {year}',
    swMastheadTemplate: 'Nr. {number} · KW {week} · {year}',
    swThisWeek: 'diese Woche',
    swBack: 'Zurück',
    swWeekInNumbers: 'Die Woche in Zahlen',
    swAsOf: 'Alle Zahlen aus öffentlichen Quellen. Stand {date}.',
    swStatPollsLong: 'Namentliche Abstimmungen',
    swStatDivergenceLong: 'Stimmen gegen die eigene Fraktionslinie',
    swStatAbsenceLong: 'Abgeordnete fehlten bei mindestens einer Abstimmung',
    swStatDonationsLong: 'Neue Großspenden',
    swBreakDown: 'Aufschlüsseln',
    swCollapse: 'Schließen',
    swByFraction: 'Nach Fraktion',
    swVoteOrder: 'Reihenfolge: Ja / Nein / Enthaltung / nicht abg.',
    swLobbyingOf: 'Gemeldete Lobbyarbeit · {shown} von {total}',
    swLobbyingNoneLong: 'Keine Organisation hat zu diesem Vorhaben Lobbyarbeit gemeldet.',
    swAllOrgs: 'Alle {n} Organisationen',
    swToBillPage: 'Zur Gesetzesseite',
    swClosestMargin: '{n} Stimmen Unterschied',
    swCohesionAxisNote: 'Skala beginnt bei {lo} %, nicht bei 0 — der Abstand zwischen erster und letzter Fraktion beträgt {spread} Prozentpunkte.',
    swCohesionRatioLabel: 'Stimmen mit der Fraktionsmehrheit',
    swAbsenceScaleNote: 'Gleiche Skala für alle Fraktionen, 0 bis {max}. Nicht größenbereinigt.',
    swYtdScaleNote: 'Nur veröffentlichte Großspenden. Skala relativ zum Jahreshöchstwert.',
    swAllDonationsYear: 'Alle Parteispenden {year}',
    swDonationsSummary: '{n} Spenden · zusammen {sum}',
  },
  en: {
    navHome: 'Home', navParliament: 'Parliament', navMps: 'MPs', navMpsSearch: 'Search MPs', navParties: 'Parties', navCommittees: 'Committees', navPolls: 'Votes', navLobbyFinance: 'Lobby & Finance',
    navDatenstories: 'Data stories', dsKicker: 'Data story', dsShows: 'What the data shows', dsNotShows: 'What it does not show', dsSourcesCountTemplate: 'Sources ({n} entries)', dsMethod: 'Method', dsDownloadCsv: 'Download data (CSV)', dsLiveNoteTemplate: 'Numbers live from the Lobbyregister, data as of {date}. Quotes, attributions and classifications: as of {asOf}.', dsAsOfTemplate: 'As of {date}', dsListTitle: 'Data stories', dsListIntro: 'One finding per page, told with charts built from Politblick data. Numbers update with every data refresh; anything that was only true at one point in time carries its date.', dsGermanOnly: 'This story is only available in German so far.', dsRead: 'Read', dsAll: 'All data stories', dsDiscussion: 'Discuss this data story on {name}', dsLiveOnlyTemplate: 'All numbers live from Politblick’s data, as of {date}.', dsPublishedTemplate: 'Published {date}', dsFilterAll: 'All', dsFilterSeries: 'Series', dsFilterTopic: 'Topic', dsFilterSort: 'Sort', dsSortNewest: 'Newest first', dsSortOldest: 'Oldest first', dsSortAz: 'A–Z', dsSearchPlaceholder: 'Search data stories…', dsCountTemplate: '{n} data stories', dsNoMatch: 'No data story found.', searchGroupDatenstories: 'Data stories', shareLabel: 'Share', shareViaTemplate: 'Share on {name}', shareCopy: 'Copy link', shareCopied: 'Copied', shareNative: 'Share …', shareWithImage: 'Share with picture', dsTeaserSub: 'One finding per page, told with charts from Politblick’s data. Every number leads to its source.', dsRegisterEntry: 'Register entry', dsEvidence: 'US attribution evidence', metaDatenstoryListDescription: 'Politblick data stories: one finding per page, with live charts and sources.', dsPartnerWith: 'Researched together with', menuOpen: 'Open menu', menuClose: 'Close menu', menuOverview: 'Overview', menuLanguage: 'Language', dsPrev: 'Previous data story', dsNext: 'Next data story', dsPartnerMoreTemplate: 'More from {name}: {link}',
    searchPlaceholder: 'Search MPs, topics, bills…',
    heroKicker: 'Public data, one place',
    heroTitle: 'Every vote. Every connection.',
    metaHomeTitle: 'Politblick – votes, outside income and lobbying in the Bundestag',
    heroSub: 'Politblick brings votes, lobbying contacts and campaign donations from a dozen public sources into one searchable view — no login, no cookies.',
    heroCta: 'Search MPs', heroCta2: 'View lobby & finance',
    findMpKicker: 'Who represents you in the Bundestag?',
    findMpPlaceholder: 'Your city or constituency…',
    findMpNoResultsTemplate: 'No matches for “{query}”.',
    findMpBrowseAll: 'Browse all MPs',
    searchGroupMps: 'MPs', searchGroupBills: 'Bills & votes', searchGroupOrgs: 'Organizations', searchGroupParties: 'Parties',
    searchSeeAllMpsTemplate: 'Show all MPs for “{query}”',
    searchGroupCommittees: 'Committees',
    searchGroupBriefings: 'Sitting-week briefings',
    searchSeeAllResultsTemplate: 'Show all results for “{query}”',
    searchLoadingOrgs: 'Loading all organisations from the lobby register …',
    resultsTitle: 'Search',
    resultsHeadingTemplate: 'Search results for “{query}”',
    resultsCountTemplate: '{n} results',
    resultsCountOne: '1 result',
    resultsPrompt: 'Search MPs, votes, organisations from the lobby register, parties, committees and briefings. Enter at least two characters.',
    resultsNoneTemplate: 'No results for “{query}”. Check the spelling or try a shorter term.',
    resultsOrgSpendTemplate: 'Lobbying spend: {amount}',
    resultsOrgLinked: 'linked to MPs, votes or donations',
    resultsAll: 'All',
    resultsFilterButton: 'Filter',
    resultsCategory: 'Category',
    resultsFilterScope: 'Show',
    resultsFilterSort: 'Sort by',
    resultsFilterTerm: 'Term',
    resultsFilterParty: 'Group',
    resultsShowAllTemplate: 'Show all {n}',
    resultsOrgLinkedShort: 'Linked to the Bundestag',
    resultsOrgScopeAll: 'All organisations',
    resultsOrgScopeLinked: 'Linked to the Bundestag',
    resultsSortRelevance: 'Best match',
    resultsSortSpend: 'Highest lobbying spend',
    resultsBillsAll: 'All',
    resultsBillsCurrent: 'Current term',
    resultsBillsArchive: 'Archive 2005–2025',
    resultsAllParties: 'All groups',
    resultsBriefingTemplate: 'Sitting-week briefing, week {week}',
    resultsCommitteeMembersTemplate: '{n} members',
    resultsArchivedTemplate: 'Archive: {term}',
    metaResultsDescription: 'Search Bundestag MPs, votes, lobbying organisations, parties and committees on Politblick.',
    statMpsLabel: 'MPs tracked',
    expectationTitle: 'Voted against expectation',
    expectationSub: 'MPs who broke from their own party’s majority line — with context on lobby ties and donations.',
    featuredKicker: 'In focus', readMore: 'Read the full analysis',
    feedTitle: 'Recent votes', feedSub: 'Recently concluded roll-call votes in the Bundestag',
    filterParty: 'Party', results: 'results',
    filterSort: 'Sort by', sortDefault: 'Default', sortIncome: 'Outside income (highest first)', sortSidejobCount: 'Outside activities (most first)', sortTies: 'Lobby ties (most first)',
    filterActorType: 'Actor type', filterFieldOfInterest: 'Field of interest', filterAllLabel: 'All',
    filterCountry: 'Country (seat)',
    orgCountryNote: 'Country = registered seat per the Lobbyregister, not where the owners are from. German subsidiaries of foreign groups count as Germany.',
    filterSelectedCountTemplate: '{n} selected', clearAllFilters: 'Clear filters', filterSearchPlaceholder: 'Search…',
    flagsLabel: 'flags', backToSearch: 'Back to search', backToHome: 'Back to home', backToDatenstories: 'Back to data stories', backToDatenstory: 'Back to the data story', dsPartnerArticleTemplate: 'Article at {name} (German): {link}', dsPartnerArticleLink: 'Read the article at {name} (German)',
    divergencesHeading: "Votes against their own fraction’s line",
    divergencesBaseRate: '{count} of {total} rated votes — {pct}% aligned with the fraction',
    historyHeading: 'Long-term record',
    historyBaseRate: '{count} divergences across {total} rated votes — {pct}% aligned with the fraction',
    historyFractionAverage: 'Their own fraction averaged {pct}% on the same votes.',
    historyTopicsLabel: 'Divergences by policy area',
    historyTopicTemplate: '{topic}: {count} of {total}',
    historyTermTemplate: '{label}: {count} of {total}',
    historyNone: 'No earlier Bundestag mandate on file — a long-term record only starts with a second term.',
    historyLoading: 'Loading long-term record…',
    historyKindOpposed: 'Opposite votes',
    historyKindAbstained: 'Abstentions',
    historyKindBrokeAbstention: 'Votes where the fraction abstained',
    historyKindOpposedOne: 'Opposite vote',
    historyKindAbstainedOne: 'Abstention',
    historyKindBrokeAbstentionOne: 'Vote where the fraction abstained',
    historyKindSplitInfo:
      "Not every divergence is the same act. An opposite vote is open dissent: the fraction voted yes, the member voted no, or the reverse. An abstention is a registered reservation — counting it as a vote against would claim more than actually happened. And where the fraction abstained but the member voted, they took a position their fraction declined to take. Across the whole archive these split roughly 61 / 29 / 10 per cent.",
    historyDetailTitle: 'Divergences in earlier terms',
    historyDetailSub: 'Every recorded vote of the completed terms where this member departed from their own fraction’s majority line — most recent first. The current term is not included.',
    historyDetailVoteTemplate: 'Vote: {vote} · fraction line ({party}): {majority}',
    historySeeVotesTab: 'See every divergence in detail →',
    historyShowDetail: 'Show all {count} divergences individually ▾',
    historyHideDetail: 'Hide individual divergences ▴',
    historyShowFiltered: 'Show {count} matching divergences ▾',
    historyClearFilter: 'Clear filter',
    historyNoMatches: 'No divergence matches this combination.',
    historyCardContext: 'Long term {count} of {total} — fraction average {pct}%',
    historyCardFirstTerm: 'First term — no long-term record yet',
    historyCoverageNote: 'Long term = recorded votes from the completed terms {year}, measured against the member’s own fraction majority. The current term is not included.',
    partyDissentTitle: 'Fraction discipline',
    partyDissentSub: 'Where this fraction was divided across the completed terms {year} — and who most often departed from its own majority line.',
    partyCohesion: '{pct}% cohesion across {total} votes cast',
    partyDividedTitle: 'Votes with the most divergences',
    partyDeviatorsTitle: 'Most frequent deviators',
    partyDissentSummary: '{divided} of {total} votes divided the fraction.',
    partyDissentSeeVotes: 'See the divided votes →',
    partyVoteLine: 'Fraction majority line: {majority}',
    partyVoteTally: '{yes} yes · {no} no · {abstain} abstained',
    partyVoteNoShow: '{count} did not take part',
    partyDeviatorsOnVote: 'Departed from the fraction line',
    partyDeviatorsMore: '+{count} more',
    statWindowLong: 'terms {year}',
    statWindowRecent: 'last {count} votes',
    partyShowDetail: 'Show more divided votes ▾',
    partyHideDetail: 'Show fewer ▴',
    partyDissentInfo: 'Share of votes that followed the fraction’s own majority line. Important context: on conscience questions — same-sex marriage, organ donation, stem cell law — fractions often explicitly lift the whip. There is then no line to depart from, and a high share means diversity of view rather than indiscipline. Whether the whip was lifted in any given case is recorded by none of the sources, so Politblick makes no claim about it and shows only the measured share.',
    partyDividedTemplate: '{count} of {total} ({pct}%)',
    partyDeviatorTemplate: '{count} divergences',
    sortDivergences: 'Divergences (most first)',
    historyCardHeadline: 'Long-term loyalty {pct}% · fraction {fracPct}%',
    historyCardDetail: '{count} divergences across {total} votes ({year})',
    sortLoyalty: 'Fraction loyalty (lowest first)',
    rosterLoyaltyLong: 'Fraction loyalty {pct}% · {total} votes ({year})',
    rosterLoyaltyRecent: 'Fraction loyalty {pct}% · last {total} votes',
    historyInfo:
      "Recorded votes from earlier terms, compared against the majority line of whichever fraction the member belonged to on the day of each vote. The fraction average beside it is the number that matters: 97% loyalty means something entirely different depending on whether colleagues sat at 99% or at 95%. A statistical observation, not an accusation of wrongdoing.",
    voteBreakdown: 'Vote breakdown by party', voteYes: 'Yes', voteNo: 'No', voteAbstain: 'Abstain', voteSplit: 'No majority',
    allVotes: 'All votes',
    allVotesSearchPlaceholder: 'Search name or party…',
    allVotesCountTemplate: '{n} MPs, alphabetically. Members who did not vote are listed too.',
    pollArchivedBadge: 'Earlier term',
    flaggedVotes: 'Flagged votes', noFlaggedVotes: 'No flagged votes on this poll.', crossrefSub: 'MPs tied by a position, shareholding or donation to an organization that registered lobbying on that very vote — plus the published large donations to the parties.',
    colMp: 'MP', colDonor: 'Donor', colIndustry: 'Industry', colAmount: 'Amount', colVote: 'Vote', colFlag: 'Flag',
    flagged: 'Flagged', footerNote: 'Public data only. No login, no cookies.', footerSources: 'Sources: Abgeordnetenwatch, Bundestag, Lobbyregister',
    footerIconsSource: 'Icons: Google Material Symbols',
    footerDisclaimer: 'Politblick is a private, non-commercial hobby project with no affiliation with any party, parliamentary group, or government body.',
    footerFeedbackLabel: 'Found an error or bad data?', footerFeedbackEmail: 'Report by email', footerFeedbackGithub: 'Report on GitHub',
    disclaimerFeedbackTitle: 'Found an error, or have feedback?',
    disclaimerFeedbackBody: 'Politblick merges data from several automated sources — transcription errors are possible. If you spot a wrong figure, a misattributed record, or a technical problem, we’d appreciate a message: by email for anyone, or as a GitHub issue if you’re technical and want to document the problem directly.',
    tabOverview: 'Overview', tabVotes: 'Voting record', tabLobby: 'Lobby ties', tabFinance: 'Campaign finance',
    statBillsVoted: 'Bills voted', statAttendance: 'Attendance', statPartyAlignment: 'Party alignment', statFlags: 'Flags',
    reasonPartyLine: 'Voted against own party’s majority',
    abstainedFractionLine: 'Abstained while their own fraction’s majority voted',
    impressumTitle: 'Legal notice',
    impressumBody: 'Information per § 5 DDG (German Digital Services Act)\n\nPolitblick - Oskar Leenders\nc/o Autorenglück #30896\nAlbert-Einstein-Str. 47\n02977 Hoyerswerda, Germany\n\nContact:\nPhone: +49 (0) 179 1678934\nEmail: contact@politblick.de\n\nResponsible for content per § 18 (2) MStV (German Interstate Media Treaty):\nOskar Leenders, address as above\n\nPolitblick is a private, non-commercial project that aggregates publicly available data. It has no affiliation with any party, parliamentary group, or government body.',
    datenschutzTitle: 'Privacy policy',
    datenschutzBody: '1. Controller\n\nPolitblick - Oskar Leenders\nc/o Autorenglück #30896\nAlbert-Einstein-Str. 47\n02977 Hoyerswerda, Germany\nPhone: +49 (0) 179 1678934\nEmail: contact@politblick.de\n\n2. Hosting\n\nThis website is hosted via GitHub Pages (GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA). When you access the site, GitHub automatically processes server log files transmitted by your browser (including IP address, date and time of the request, page requested, referrer URL, browser type). This processing is based on our legitimate interest in the secure and functional operation of the website and in defending against attacks (Art. 6(1)(f) GDPR). As this involves transferring data to the US, this is based on GitHub’s certification under the EU-U.S. Data Privacy Framework, supplemented by the European Commission’s Standard Contractual Clauses (Implementing Decision (EU) 2021/914). For details, see GitHub’s privacy statement: https://docs.github.com/site-policy/privacy-policies/github-privacy-statement\n\n3. Visit counting (GoatCounter)\n\nPolitblick uses the open-source service GoatCounter (https://www.goatcounter.com/) to see how many people visit the site. GoatCounter does not use cookies, does not store anything in your browser’s local storage, and does not build user profiles. To distinguish returning visits, it holds an anonymous hash — built from the site, your IP address, and browser identifier — in server memory for at most 8 hours before discarding it; this hash is never written to a database. Only aggregate statistics are collected (e.g. pageviews, approximate geographic location, browser, screen size, referrer) — never individual personal profiles. GoatCounter’s servers are operated by Hetzner Online GmbH in Finland and Germany — within the EU, so no transfer to a third country takes place. This processing is based on our legitimate interest in understanding how the website is used (Art. 6(1)(f) GDPR). For details, see GoatCounter’s privacy policy: https://www.goatcounter.com/help/privacy\n\n4. Third-party services loaded on individual pages\n\nMost of the data shown on Politblick (MPs, votes, outside income, lobby register, party donations) is not fetched live from third parties when you load the page; it is refreshed on a regular automated schedule and served exclusively from our own server.\n\nOne exception is MP portrait photos: these are loaded live from Wikidata and Wikimedia Commons (Wikimedia Foundation Inc.) when you open an MP’s profile. This transmits your IP address to Wikidata/Wikimedia’s servers. Including these images is based on our legitimate interest in an appealing and informative presentation of MP profiles (Art. 6(1)(f) GDPR). The Wikimedia Foundation is based in San Francisco, USA, so this also involves a transfer to a third country. We have no control over the content, scope, or safeguards applied to that transfer; the Wikimedia Foundation’s privacy policy applies: https://foundation.wikimedia.org/wiki/Policy:Privacy_policy\n\n5. Newsletter (sitting-week briefing)\n\nIf you subscribe to the sitting-week briefing by email, we process your email address to send you the newsletter. No other details are required. The legal basis is your consent (Art. 6(1)(a) GDPR).\n\nSubscription uses a double opt-in: you first receive an email in which you must confirm the subscription; only then is your address added to the mailing list. The time of subscription and confirmation and the IP address used are logged so that consent can be demonstrated (Art. 6(1)(c) in conjunction with Art. 7(1) GDPR).\n\nFor sign-up and sending we use Brevo (Brevo GmbH, Köpenicker Straße 126, 10179 Berlin, Germany) as a processor; a data processing agreement under Art. 28 GDPR is in place. The sign-up form on Politblick does not load any scripts, fonts, or other content from Brevo. Your data is only transmitted when you submit the form; Brevo then receives your email address and, for technical reasons, your IP address. The data is stored on servers in the EU (OVH and Google Cloud, France/Belgium). Brevo uses sub-processors, including Cloudflare, Inc. (USA) as network and security provider, through which the form submission also passes; where this involves transfers to the US, they are based on the EU-U.S. Data Privacy Framework and Standard Contractual Clauses. For details, see Brevo’s privacy policy: https://www.brevo.com/legal/privacypolicy/\n\nWe do not analyse whether or when you open the newsletter or click links in it. Brevo is configured to record opens and clicks only for contacts who have explicitly consented to it. We do not ask for such consent, so no opens or clicks are recorded for you. For technical reasons, links in the emails may be redirected via Brevo’s servers.\n\nYou can withdraw your consent at any time with effect for the future, via the unsubscribe link in every issue, the unsubscribe form on Politblick, or by emailing the contact address above. Your email address is then removed from the mailing list. Proof of the consent given may be kept for up to three years so that it can be demonstrated in case of a dispute.\n\n6. Retention\n\nPolitblick itself does not permanently store the data described in sections 2 to 4; newsletter data is covered by section 5. How long GitHub, GoatCounter, and the Wikimedia Foundation retain the data that arises on their own systems is governed by their own privacy policies, linked above.\n\n7. Your rights\n\nYou have the right to access, rectify, erase, and restrict the processing of your personal data, as well as a right to data portability and objection, subject to the applicable legal requirements (Art. 15–21 GDPR). You also have the right to lodge a complaint with a data protection supervisory authority.\n\n8. Contact\n\nFor questions about data protection, please contact the address given above.',
    datenTitle: 'Download the data',
    datenIntro: 'Everything Politblick shows is aggregated automatically from public sources and served as static JSON files — the very same files this site itself loads. They\'re available here for direct download, e.g. for your own analysis or reporting.',
    datenLicenseNote: 'Reuse terms follow each underlying source (see below). Politblick makes no guarantee as to accuracy or completeness — see "Data disclaimer" for details.',
    datenUpdatedTemplate: 'Last updated: {date}', datenDownloadLabel: 'Download', datenNoTimestamp: 'No timestamp available', datenSourceLabel: 'Source:',
    datasets: [
      { file: '/data/roster.json', name: 'MPs & parliamentary groups', description: 'Every current Bundestag member with their parliamentary group and constituency.', source: 'abgeordnetenwatch.de (CC0 1.0); fallback: German Bundestag (bundestag.de)', sourceUrl: 'https://www.abgeordnetenwatch.de/api/entitaeten/candidacy-mandate', metaKey: 'coreGeneratedAt' },
      { file: '/data/polls.json', name: 'Votes', description: 'Every roll-call vote of the current term: title, topic, date, result, linked printed matters, and an editorial plain-language summary.', source: 'abgeordnetenwatch.de (CC0 1.0); fallback: German Bundestag (bundestag.de)', sourceUrl: 'https://www.abgeordnetenwatch.de/api/entitaeten/poll', metaKey: 'coreGeneratedAt' },
      { file: '/data/poll-results.json', name: 'Vote breakdowns', description: 'How every individual MP voted on every roll call.', source: 'abgeordnetenwatch.de (CC0 1.0); fallback: German Bundestag (bundestag.de)', sourceUrl: 'https://www.abgeordnetenwatch.de/api/entitaeten/vote', metaKey: 'coreGeneratedAt' },
      { file: '/data/sidejobs.json', name: 'Outside income', description: 'Disclosed side activities and outside income, per the Bundestag members\' code of conduct.', source: 'abgeordnetenwatch.de (CC0 1.0); fallback: German Bundestag (bundestag.de)', sourceUrl: 'https://www.abgeordnetenwatch.de/api/entitaeten/sidejob', metaKey: 'sidejobsGeneratedAt' },
      { file: '/data/lobby-links.json', name: 'Lobby register cross-references', description: 'Links Politblick derives from the German Bundestag lobby register, the vote data, and disclosed side activities: which organizations declared lobbying on which bills, and which MPs have a tie to them.', source: 'German Bundestag lobby register, cross-referenced by Politblick', sourceUrl: 'https://www.lobbyregister.bundestag.de/', metaKey: 'lobbyRegisterGeneratedAt' },
      { file: '/data/lobby-mandates.json', name: 'Lobby register: mandates and former roles', description: 'Per organization: its clients or hired agencies with the declared amounts, and people who, by the organization’s own statement, held a Bundestag or federal government role in the last five years. Private individuals as clients are included only as a count.', source: 'German Bundestag lobby register', sourceUrl: 'https://www.lobbyregister.bundestag.de/', metaKey: 'lobbyRegisterGeneratedAt' },
      { file: '/data/party-donations.json', name: 'Large party donations', description: 'Individual donations above the statutory disclosure threshold (§ 25 (3) PartG).', source: 'Bundestag President\'s publication', sourceUrl: 'https://www.bundestag.de/parlament/praesidium/parteienfinanzierung/fundstellen50000', metaKey: 'partyDonationsGeneratedAt' },
      { file: '/data/vote-history.json', name: 'Vote archive (completed terms)', description: 'How every member voted in every recorded vote of the completed terms since 2005. Compactly encoded: one character per member for the vote and one for the fraction they sat in at the time. The current term is in the files above.', source: 'abgeordnetenwatch.de (CC0 1.0)', sourceUrl: 'https://www.abgeordnetenwatch.de/api/entitaeten/vote', metaKey: 'voteHistoryGeneratedAt' },
      { file: '/data/vote-history-summary.json', name: 'Long-term record per member', description: 'Aggregates derived from the archive: rated votes, divergences from the member’s own fraction line, and that fraction’s average on the same votes. Carries no individual votes — totals only, so the landing page need not load the whole archive.', source: 'Derived by Politblick from the vote archive', sourceUrl: null, metaKey: 'voteHistoryGeneratedAt' },
      { file: '/data/committees.json', name: 'Committees', description: 'Bundestag committees and their members — used internally to flag topical matches with committee jurisdiction.', source: 'abgeordnetenwatch.de (CC0 1.0)', sourceUrl: 'https://www.abgeordnetenwatch.de/api/entitaeten/committee', metaKey: 'committeesGeneratedAt' },
      { file: '/data/hearings.json', name: 'Public hearings', description: 'Public hearings of Bundestag committees, the printed matters they dealt with and the written statements submitted. A Lobbyregister entry is assigned only on an exact name match.', source: 'bundestag.de', sourceUrl: 'https://www.bundestag.de/ausschuesse', metaKey: 'hearingsGeneratedAt' },
    ],
    disclaimerTitle: 'Data disclaimer',
    disclaimerBody: 'All information shown on Politblick comes from publicly available sources (Abgeordnetenwatch, Bundestag open data, the German Bundestag lobby register, and the President of the Bundestag’s publications of large donations) and is aggregated automatically.\n\nImportant, on lobbying: Germany publishes no register of meetings between lobbyists and MPs. Politblick therefore cannot and does not attempt to show who met whom. What is shown are self-declarations only — by organizations, which state in the lobby register which printed matter they lobby on, and by MPs, who must declare their positions, shareholdings and donations received. Where the two concern the same vote, that is reported as an overlap.\n\nThe lobby register does not record whether an organization was for or against a proposal. A statement such as "voted against this organization’s position" therefore appears only where a sourced position has been recorded editorially. Otherwise the organization’s aim is shown in its own words, with no direction attached.\n\nMP, voting and fraction-loyalty data refresh automatically every few hours; outside income and party donations once daily; the lobby register weekly. The archive of completed terms (2005–2025) no longer changes and is therefore collected once. Politblick therefore does not show a live, real-time state — it shows the state as of the last automatic update, timestamped at the bottom of the page.\n\nDespite careful processing, we make no guarantee as to the accuracy, completeness, or currency of the information. In particular, divergences from a fraction line and links labeled as "ties" represent statistical observations, not factual claims about any individual’s intent or wrongdoing. A single divergence is neither unusual nor blameworthy on its own — which is why it is never shown without the number of votes it is drawn from and the member’s own fraction average for comparison.\n\nFor authoritative information, please consult the primary sources listed. Politblick accepts no liability for decisions made based on this data.',
    disclaimerTechTitle: 'Technical data processing',
    disclaimerTechBody: 'Politblick doesn’t compute anything live when you load a page. Automated scripts fetch the raw data from the original sources at the intervals listed above, process it into a snapshot, and the site reads from that snapshot — not from the sources themselves in real time.\n\n"Party majority": for each vote, Politblick counts how many of a party’s MPs voted yes, no, or abstained; whichever is largest becomes that party’s majority line. Independent MPs (Fraktionslos) have no majority line, since they don’t belong to a fraction with a shared position.\n\n"Flagged vote" / against expectation: an MP counts as diverging when their vote differs from their own fraction’s majority line. Non-votes and independent MPs are excluded from this comparison.\n\n"Fraction loyalty" (%): the share of votes that matched the member’s own fraction majority line. Where a long-term record exists it covers every recorded vote of the completed terms since 2005; otherwise the last 10 votes. The applicable period is always stated next to the number. Non-votes don’t count; independent MPs aren’t rated.\n\nLong-term record: the archive holds the completed terms 2005–2025. The current term is NOT included — those votes are listed separately on the votes tab. About 63% of sitting members held an earlier mandate; for the rest there is no long-term record, which is stated explicitly and must not be read as flawless loyalty.\n\nKinds of divergence: an opposite vote (fraction yes, member no or the reverse) is open dissent. An abstention while the fraction took a side is a registered reservation, counted separately and never presented as a vote against. A member voting where the fraction abstained is a third case. Across the archive these run roughly 61 / 29 / 10 per cent.\n\nFraction discipline: for a fraction, Politblick reports the share of all votes cast that followed its own majority line. On conscience questions fractions often lift the whip; whether that happened in any given case is recorded by no source, and Politblick makes no claim about it. A high divergence share may therefore mean diversity of view rather than indiscipline — which is why the fraction’s full tally is shown beside every such number.\n\nDonations by quarter: large donations are bucketed into calendar quarters by their received date. Donations with no known received date don’t appear in the time-series chart, but are still included in totals and the table.\n\n"Top" lists (e.g. largest donors): where a full list would be unreadable, Politblick shows only the largest individual entries with their own color; everything else is grouped into "other" — it is never dropped from totals or tables.\n\nThese rules are fixed in the code and are never adjusted by hand for a specific MP or party.',
    disclaimerGithubLabel: 'View source on GitHub',
    rosterLoading: 'Loading MP roster…', rosterUpdated: 'Updated', rosterError: 'Could not load the MP roster.', rosterRetry: 'Retry',
    viewOnAbgeordnetenwatch: 'View full profile on abgeordnetenwatch.de',
    loadingProfile: 'Loading profile…', profileNotFound: 'Profile not found.',
    noLobbyData: 'No ties to registered interest groups are on file for this member.',
    noFinanceData: 'No outside income or side activities are reported for this member.',
    tabSidejobs: 'Outside income', sidejobOnce: 'one-time', sidejobMonthly: 'monthly', sidejobAnnual: 'annual',
    sidejobsSourceNote: 'Source: Disclosures under the Bundestag members’ code of conduct. No reported outside income does not necessarily mean none exists — only that no disclosable activity is on file.',
    sidejobIncomeLevelPrefix: 'Level',
    sidejobsTotalLabel: 'Total outside income',
    sidejobsTotalGross: 'sum of all exactly disclosed amounts, as disclosed (mostly gross)',
    sidejobsCountLabel: 'Disclosed paid activities',
    sidejobsCountOfTemplate: 'of {n} outside activities are paid',
    sidejobsCountOfOne: 'of 1 outside activity is paid',
    sidejobsTotalRecurringTemplate: '{amount} of it disclosed as a monthly or yearly rate (monthly rates projected over 12 months, including activities that have since ended)',
    sidejobsTotalOneOffTemplate: '{amount} of it disclosed as a single payment or yearly total',
    sidejobsTotalBracketsTemplate: '{n} incomes disclosed only as a level — not included in the total.',
    sidejobsTotalNone: 'No paid outside activity disclosed.',
    newsletterKicker: 'By email',
    newsletterTitle: 'Sitting-week briefing (in German)',
    newsletterBody: 'After every Bundestag sitting week: the key votes, how the parliamentary groups voted, who broke with their own group, and new large donations to parties. Short, factual, from public sources.',
    newsletterEmailLabel: 'Email address',
    newsletterPlaceholder: 'name@example.com',
    newsletterSubmit: 'Subscribe for free',
    newsletterBodyShort: 'After every sitting week: the key votes, rebels and new large donations.',
    newsletterSubmitShort: 'Subscribe',
    newsletterSending: 'Sending …',
    newsletterConsentTemplate: 'Your email address is only sent to our mailing provider Brevo (Brevo GmbH, Berlin) when you submit. You will first get a confirmation email. You can unsubscribe at any time via the link in every issue. Details in the {privacy}.',
    newsletterPrivacyLink: 'privacy policy',
    newsletterSuccess: 'Almost done: please confirm your subscription via the link in the email we just sent you. Check your spam folder too.',
    newsletterInvalid: 'That does not look like a valid email address. Please check your input.',
    newsletterError: 'That did not work. Please try again in a few minutes',
    newsletterFallbackLink: 'or sign up directly at Brevo',
    newsletterCompactTitle: 'Every sitting week’s votes by email (in German)',
    newsletterCompactBody: 'The sitting-week briefing: the key votes, rebels and new large donations, in short.',
    newsletterJumpLink: 'Every week by email',
    newsletterUnsubLink: 'Already subscribed? Unsubscribe here',
    newsletterBackToSubscribe: 'Back to sign-up',
    newsletterUnsubLabel: 'Email address to unsubscribe',
    newsletterUnsubSubmit: 'Unsubscribe',
    newsletterUnsubHint: 'Your address will be removed from the mailing list. You can also unsubscribe via the link at the end of every issue.',
    newsletterUnsubSuccess: 'You are unsubscribed. Your email address has been removed from the mailing list.',
    newsletterUnsubFallbackLink: 'or unsubscribe directly at Brevo',
    rssLinkLong: 'Prefer RSS? Copy the feed link',
    rssLinkShort: 'RSS feed',
    rssCopied: 'Feed link copied – paste it into your feed reader.',
    alignmentTrendRealTemplate: 'Party alignment over the last {n} votes',
    photoCredit: 'Photo: Wikimedia Commons',
    dataAsOfTemplate: 'MPs, votes: as of {date}',
    sidejobsAsOfTemplate: 'Outside income: as of {date}',
    lobbyAffiliationsTitle: 'Ties to registered interest groups',
    lobbyAffiliationsSub:
      'Organizations in the Bundestag lobby register at which this member has declared holding a position.',
    lobbyNoAffiliations:
      'By their own declarations, this member holds no position at an organization listed in the lobby register.',
    lobbyVotesTitle: 'Votes involving those organizations',
    lobbyDemandLabel: 'The organization’s stated aim',
    lobbyNoVotes:
      'No roll-call vote this term concerns a printed matter that any of these organizations registered lobbying on.',
    lobbyAgainstPosition: 'Voted against this organization’s position',
    lobbyAgainstFraction: 'Voted against their own fraction’s majority',
    lobbyAbstainedFraction: 'Abstained while their own fraction’s majority voted',
    lobbyPositionSource: 'Evidence for this position',
    lobbyNoPositionNote:
      'The lobby register records which printed matter an organization registered lobbying on — not whether it was for or against. Where no sourced position is on file, the organization’s aim is shown in its own words and the judgement is left to you.',
    lobbyOrgSpend: 'Declared lobbying expenditure',
    lobbyOrgStaff: 'Staff engaged in lobbying (FTE)',
    lobbyRegisterSource: 'Source: German Bundestag lobby register.',
    lobbyNoContactsNote:
      'Note: Germany publishes no register of meetings between lobbyists and MPs. Everything shown here rests on self-declarations — by organizations in the lobby register, and by MPs about their outside roles.',
    pollLobbyingTitle: 'Registered lobbying on this vote',
    pollHearingsTitle: 'Public committee hearing',
    pollHearingsSub: 'Before a bill is voted on, the committee in charge often hears outside experts. These are the written statements submitted for that hearing.',
    hearingCommitteeTemplate: 'Committee: {committee}',
    hearingSharedTemplate: 'on printed matter {numbers}',
    hearingNoStatements: 'No written statements have been posted on bundestag.de for this hearing (yet).',
    hearingRegisterTag: 'In the Lobbyregister – open the organisation page',
    hearingRegisterShort: 'Register',
    hearingShowStatementsTemplate: 'Show all {n} statements',
    hearingHideStatements: 'Hide statements',
    hearingSearchPlaceholder: 'Search a name…',
    pollLobbyingFilterLabel: 'Filter by statement',
    pollLobbyingFilterAll: 'All',
    pollLobbyingFilterShort: 'Hearing statement:',
    pollLobbyingFilterWith: 'With',
    pollLobbyingFilterWithout: 'Without',
    hearingVoteLinkTemplate: 'Go to the vote: {title}',
    hearingAlsoLobbiedTag: 'Also registered',
    hearingCountTemplate: '{n} written statements.',
    hearingCountShownAboveTemplate: '{n} written statements, {k} of them shown above with the registered organisations.',
    pollLobbyingStatementsTemplate: '{k} of them also submitted a written statement to the public hearing.',
    statementLineTemplate: 'Statement to the hearing on {date}',
    statementLineNoDate: 'Statement to the hearing',
    drucksacheShortTemplate: 'printed matter {numbers}',
    orgMoreHearingsTitle: 'Further statements in hearings',
    hearingStatementPdf: 'Statement (PDF)',
    hearingExpertList: 'List of experts (PDF)',
    hearingSourceLink: 'Hearing on bundestag.de',
    hearingScopeTemplate: 'The hearing on {date} covered the text as it stood then. Anything the committee changed or added afterwards was not part of it, even if that is what this vote was on.',
    hearingScopeNoDate: 'The hearing covered the text as it stood then. Anything the committee changed or added afterwards was not part of it, even if that is what this vote was on.',
    hearingMethodNote: 'Names appear as the Bundestag publishes them. A statement shows that someone commented, not whether for or against; that is in the linked document. A Lobbyregister link is only made when the name matches, apart from legal form (e. V., GmbH), punctuation and a trailing acronym like "(DGB)". Without one, the organisation may still be registered. Statements by individuals are never attributed to the institution they work for.',
    hearingsLoadError: 'The hearings could not be loaded.',
    orgHearingsTitle: 'Statements in public hearings',
    orgHearingsSub: 'Hearings not already shown above with a vote. Covers statements the Bundestag published under the name of this register entry (legal form and acronym may differ); statements under a differently spelled name are missing.',
    pollLobbyingCountTemplate: '{n} organizations registered lobbying on the printed matters behind this vote.',
    pollLobbyingNone: 'No registered lobbying is on file for the printed matters behind this vote.',
    pollLobbyingArchived: 'Lobbying is not shown for votes from completed terms: the Lobbyregister only exists since 2022, and the organisation-to-bill join covers the current term alone. The absence of entries here says nothing about lobbying on this bill.',
    flaggedVotesSearchPlaceholder: 'Search name or party…', pollLobbyingSearchPlaceholder: 'Search an organization…',
    searchNoResults: 'No matches for this search.',
    donationSankeyTitle: 'Money flow of the largest donors',
    donationSankeySub: 'Who donated how much to which party — donors who gave to more than one party branch across multiple lines.',
    donationSankeyNoteTemplate: 'Shows the {n} largest individual donors by total amount — not every donation. Party totals here can be lower than in the chart above as a result.',
    donationSankeyExcludedTemplate: '{n} further donors ({amount} total) are not shown here, but are included in the table below.',
    donationSankeyCoverageTemplate: '{pct}% of party total',
    donationSankeySliderLabelTemplate: 'Top {n} donors',
    donationTimelineTitle: 'Large donations over time', donationTimelineSub: 'Large donations received per quarter, stacked by party.',
    donationTimelinePartySub: 'Large donations received by this party per quarter.',
    donationTimelineAxisMaxTemplate: 'up to {amount} / quarter',
    donationTimelineExcludedTemplate: '{n} donation(s) without a received date are not shown here, but are included in the total and table.',
    donationTimelineEmpty: 'No dated large donations for this period.',
    donationTimelineQuarterTotalLabel: 'Total:',
    donationTimelineRangeLabelTemplate: 'Time range: {from} – {to}',
    donationTimelineOtherDonorsLabel: 'Other donors',
    chartExportLabel: 'Download chart', chartExportCsv: 'Raw data as CSV', chartExportSvg: 'Download as SVG', chartExportPng: 'Download as PNG',
    exportSourceTemplate: 'Source: {sources}', exportAsOfTemplate: '{source}, as of {date}',
    exportSrcCore: 'abgeordnetenwatch.de / bundestag.de (MPs, votes)', exportSrcSidejobs: 'abgeordnetenwatch.de / bundestag.de (side jobs)', exportSrcLobby: 'Lobby register of the German Bundestag', exportSrcDonations: 'German Bundestag (large party donations)', exportSrcCommittees: 'abgeordnetenwatch.de (committees)',
    exportTitleSeats: 'Seats in the Bundestag', exportTitleNetwork: 'Organizations where MPs hold a role — by parliamentary group', exportTitleTieMatrix: 'Votes despite their own ties — by party and policy area', exportTitleDonationsByParty: 'Large donations by party',
    exportLegendAligned: 'Voted with party', exportLegendDiverged: 'Voted against party', exportLegendUnrated: 'Not rated (no party line)',
    exportLegendOrg: 'Organization', exportLegendTie: 'An MP of this group holds a role there', exportLegendSelected: 'Selected', exportLegendTiedTo: '{n} organizations tied to {parties}', exportLegendOtherOrgs: 'Other organizations (dimmed)', exportLegendPartyTie: '{party}: an MP holds a role there', exportSelectedTemplate: 'Selected: {name}',
    exportCaveatTies: 'Based on self-declarations: MPs report their roles, organizations report their lobbying in the lobby register. A tie is a statistical observation, not a claim of influence or intent.',
    exportCaveatAlignment: 'Party alignment: the vote followed the majority of the MP\'s own group. Free votes often have no party line; votes not cast are not counted. A deviation is in itself neither unusual nor wrong.',
    exportCaveatVotes: '"Did not vote" covers every vote not cast, for whatever reason (e.g. illness, parental leave, other duties).',
    exportSrcHistory: 'abgeordnetenwatch.de (vote archive 2005–2025)', exportSortedByTemplate: 'Sorted by: {metric}', exportLegendOthers: 'Others',
    donationsTitle: 'Large donations to parties',
    donationsSub: 'Single donations above €35,000 (before March 2024: above €50,000), published by the President of the Bundestag.',
    donationsColParty: 'Party', donationsColDonor: 'Donor', donationsColAmount: 'Amount', donationsColDate: 'Received',
    donationsColDonorTotalAll: 'Donor total (all parties)', donationsColDonorTotalPartyTemplate: 'Donor total at {party}',
    donationsAlsoLobbyist: 'Also listed in the lobby register',
    donationsAlsoLobbyistFormer: 'Formerly listed in the lobby register',
    orgInactiveNote: 'This organization’s lobby register entry has ended. The figures shown are from the entry as it last stood.',
    donationsSource: 'Source: Publications by the President of the Bundestag under § 25 (3) PartG.',
    lobbyAsOfTemplate: 'Lobby register: as of {date}',
    donationsAsOfTemplate: 'Party donations: as of {date}',
    crossrefTitle: 'Voted despite their own tie',
    crossrefEmpty: 'No such overlaps are on record at the moment.',
    colOrg: 'Organization', colBill: 'Vote',
    topicalTiesTitle: 'Same policy area, no registered lobbying on this vote',
    topicalTiesSub:
      'This organization did not register lobbying on this specific vote — it is only active in the same policy area. A weaker signal than the table above: no documented link, only topical proximity.',
    topicalTiesEmpty: 'No such topical overlaps are on record at the moment.',
    topicalSearchPlaceholder: 'Search MP, organization, or vote…',
    topicalNoResults: 'No topical overlaps found for these filters.',
    topicalTieMatchedFieldTemplate: 'Organization lists as a field of interest: "{field}"',
    topicalTieNote:
      'This tie rests on topical proximity only: the organization has not registered an interest specific to this printed matter — only a general field of interest that Politblick’s editors judged relevant to this vote’s topic. Unlike the ties listed above, there is no documented link to this specific bill.',
    colMatchedField: 'Field of interest',
    lobbyTopicalTitle: 'Same policy area (no documented link to this vote)',
    lobbyTopicalNote:
      'These organizations did not register lobbying on this specific vote — they are only generally active in the same policy area, per their own field of interest declared in the lobby register.',
    lobbyIndicatorConflict: 'An organization this member holds a role at registered lobbying on this vote',
    lobbyIndicatorTopical: 'An organization this member holds a role at is active in the same policy area (no documented link to this vote)',
    overviewLobbyPreviewTitle: 'Lobby ties',
    overviewLobbyPreviewCountTemplate: '{n} organizations in the lobby register',
    overviewLobbyPreviewEmpty: 'No registered lobby ties on file',
    overviewSidejobsPreviewTitle: 'Outside income',
    overviewSidejobsPreviewCountTemplate: '{n} declared outside activities',
    overviewSidejobsPreviewEmpty: 'No outside income reported',
    seeAll: 'See all',
    orgsSectionTitle: 'Lobby organizations',
    orgsSectionSub: 'Every active entry in the lobby register. Switchable to those tied to at least one MP, one vote, or one party donation.',
    orgScopeAll: 'Whole register', orgScopeLinked: 'Linked to parliament',
    statLobbySpendLabel: 'Declared lobbying spend',
    statLobbySpendValueTemplate: '≈ €{n}M',
    statLobbySpendNote: 'per year, per the lobby register',
    statRegisterOrgsLabel: 'Organizations in the lobby register',
    statTiedMembersLabel: 'MPs holding a role', statTiedMembersTemplate: '{n} of {total}',
    donationsOnlyLobbyistsLabel: 'Only donors in the lobby register',
    orgDonatedBadge: 'Party donation', colOrgDonated: 'Party donations',
    statDonationsSumYearsNote: 'across {n} years',
    orgDirectoryLoading: 'Loading the register…',
    orgDirectoryError: 'The register could not be loaded — showing only the linked organizations.',
    orgDirectoryOnlyNote: 'This site records no tie between this organization and any MP, vote or party donation. What follows is its lobby register entry; the full description of its activity is on the register itself.',
    orgSearchPlaceholder: 'Search an organization…',
    orgsNoResults: 'No organizations found.',
    colOrgMembers: 'Tied MPs', colOrgVotes: 'Votes with registered lobbying',
    backToLobbyFinance: 'Back to Lobby & Finance', backToParties: 'Back to Parties',
    orgSpendLabel: 'Declared lobbying expenditure', orgStaffLabel: 'Staff engaged in lobbying (FTE)',
    orgFieldsLabel: 'Fields of interest',
    orgDescriptionLabel: 'Description of activity', showMoreText: 'Show more',
    sectorChartTitle: 'Fields of interest with the most ties',
    sectorChartSub: 'Fields of interest, ranked by the selected metric. An MP counts once even when tied to several organizations in the same field; an organization counts in every field it declares itself.',
    sectorChartMembersTemplate: '{n} MPs', sectorChartOrgsTemplate: '{n} organizations',
    sectorMetricMembers: 'MPs', sectorMetricOrgs: 'Organizations',
    spendChartTitle: 'Declared lobbying spend by type of organization',
    spendChartSub: 'The register assigns each organization exactly one type — the only grouping the declared figures can be summed over.',
    spendChartNote: 'The register ties no euro to a party, a bill or a date. Each figure covers that organization’s own last financial year with no year recorded, so a breakdown by legislative term is not possible. The range exists only because the register reports in brackets of €10,000.',
    spendScopeAll: 'Whole register', spendScopeLinked: 'Linked to parliament',
    spendTotalLabel: 'Sum of declared expenditure', spendStaffLabel: 'Full-time staff on interest representation',
    spendDeclaringTemplate: '{n} of {total} organizations report a figure',
    spendOrgsTemplate: '{n} organizations', spendConcentrationTemplate: 'The {n} largest declarants account for {pct}% of the total.',
    orgLobbiedBillsTitle: 'Votes with registered lobbying',
    orgNoLobbiedBills: 'This organization has no registered lobbying on file for any roll-call vote this term.',
    orgAffiliatedMembersTitle: 'MPs holding a role at this organization',
    orgNoAffiliatedMembers: 'No MP has declared a role at this organization.',
    orgConflictsTitle: 'Votes by tied MPs',
    orgTopicalTitle: 'Votes in the same policy area',
    orgDonorTitle: 'As a party donor',
    orgDonorNote: 'This organization is also registered under this name as a large donor to parties.',
    orgFormerOfficialsTitle: 'People with former roles in the Bundestag or federal government',
    orgFormerOfficialsNote: 'The organization’s own statements in the Lobbyregister about roles held in the last five years. The register does not check them.',
    orgAgenciesTitle: 'Agencies and law firms hired',
    orgAgenciesNote: 'According to the Lobbyregister, these service providers lobby on behalf of this organization. Amount: what the provider says it received in the last completed financial year.',
    orgClientsTitle: 'Clients',
    orgClientsNote: 'According to the Lobbyregister, this organization lobbies on behalf of these clients. Amount: received in the last completed financial year, as declared.',
    orgPrivateClientsTemplate: 'Plus {n} private individual(s) as clients – not named here.',
    orgMandateAmountUnknown: 'Amount not declared',
    orgMandateOfficialsLabel: 'Assigned to this mandate',
    orgNotFound: 'Organization not found.',
    committeesTitle: 'Committees', committeesSub: 'Every Bundestag committee and body, with its current membership.',
    committeeMembersCountLabel: 'Members', committeeTopicsLabel: 'Topics',
    backToCommittees: 'Back to committees', committeeNotFound: 'Committee not found.', committeesEmpty: 'No committees found.',
    committeeRoleChair: 'Chair', committeeRoleActingChair: 'Acting chair', committeeRoleForeperson: 'Group coordinator', committeeRoleViceChair: 'Vice chair', committeeRoleSpokesperson: 'Spokesperson', committeeRoleAlternate: 'Alternate member',
    profileCommitteesTitle: 'Committees',
    committeeMemberSearchPlaceholder: 'Search name or party…',
    committeeLobbyTitle: 'Organizations with the most ties on this committee',
    committeeLobbySub: 'Registered lobbyists that members of this committee have declared a role, shareholding, or donation from — ranked by number of tied members.',
    committeeListSearchPlaceholder: 'Search a committee or topic…',
    partyListSub: 'Every fraction in the Bundestag: seat count, lobby ties, large donations, and how they voted on roll-call votes.',
    pollListSub: 'Every roll-call vote in the Bundestag this term.', seeAllPolls: 'See all votes', seeAllConflicts: 'See all conflicts',
    partyLobbySub: 'For each party: the organizations its MPs declare holding a role at, grouped by that organization’s own field of interest.',
    partyLobbyOrgCountTemplate: '{n} organizations', partyLobbyMemberCountTemplate: '{n} MPs with a role',
    partyLobbyTopFieldsLabel: 'Most common fields of interest',
    lobbyOnCommitteeTemplate: 'Sits on the responsible committee: {committee}',
    lobbyTabOverview: 'Overview', lobbyTabTies: 'Ties', lobbyTabOrgs: 'Lobby organizations',
    tiesTabTitle: 'Ties',
    tiesTabSub: 'Where the Bundestag and registered interest representatives meet: which MPs declare holding a role at an organization, and which votes overlap with what those organizations lobbied on.',
    orgsShownCountTemplate: '{shown} of {total} shown',
    lobbyTabDonations: 'Party donations',
    lobbySectionLabel: 'Section',
    statOrgsReferencedLabel: 'Linked organizations', statConflictsLabel: 'Voted despite a tie',
    statTopicalTiesLabel: 'Same policy area', statDonationsSumLabel: 'Large donations, total',
    partyDetailFieldsTitle: 'All fields of interest', partyDetailOrgsTitle: 'All tied organizations',
    partyNotFound: 'No lobbying data is on file for this party.', partyViewMembers: 'View all MPs',
    partyTabDonations: 'Donations', partyDonationsEmpty: 'No reported large donations for this party.',
    partyDonationsCountLabel: 'Number of large donations', partyDonorsCountLabel: 'Number of distinct donors',
    donorSearchPlaceholder: 'Search donors…',
    partyVotesEmpty: 'No vote results are on file yet for this party.',
    weekOf: 'Sitting week', noPollsThisWeek: 'No roll-call votes are available yet for the current sitting week.',
    pollsLoading: 'Loading votes…', pollsError: 'Could not load voting data.',
    sidejobsError: 'Could not load outside income data.',
    pollAccepted: 'Accepted', pollRejected: 'Rejected', voteNoShow: 'Did not vote',
    realAgainstPartyTemplate: 'Voted against their own fraction majority ({party})',
    abstainedPartyTemplate: 'Abstained while their own fraction’s majority ({party}) voted',
    loadingPoll: 'Loading vote…', pollDetailMissing: 'Vote not found.', viewSource: 'View source',
    viewDrucksacheLabel: 'Bill text:', viewDrucksacheTemplate: 'Printed matter {number} (PDF)',
    partyDonationSourceTemplate: 'Source: Bundestag President’s publication for {year}',
    noMandateVotesYet: 'No roll-call votes are on file yet for this member in the current term.',
    scrollHintText: 'Swipe for more columns',
    sortByLabel: 'Sort by:',
    tieMatrixSub: 'Count of overlaps by party and policy area. Click a cell to filter the table below.',
    matrixFilteredTemplate: 'Filtered: {party} · {topic}',
    matrixClearFilter: 'Clear filter',
    seatsLabel: 'seats',
    networkSub: 'Each dot is an organization where at least one MP declares holding a role — lines show which party. Hover a dot to see its name. Tap a party to highlight it, tap more than one for overlaps, tap an organization for details.',
    networkToggleCrossParty: 'Cross-party only',
    networkToggleAll: 'Show all',
    networkOrgCountTemplate: '{n} organizations in the network',
    networkViewOrg: 'View organization', networkViewParty: 'View party',
    networkEmpty: 'No organizations with a party tie are on file for this selection.',
    listMoreTemplate: '{n} more', listAllTemplate: 'All {n}', listLess: 'Less', listMoreAria: 'Show {n} more entries', listAllAria: 'Show all {n} entries', showLess: 'Show less',
    infoVerflechtung:
      'An MP holds a role or shareholding at an organization — or received a payment from it — that registered lobbying on the printed matter behind this exact vote. A statistical observation, not an accusation of wrongdoing.',
    infoAuffaelligkeit:
      "Counts the votes where an MP broke from their own fraction’s majority line — always shown against the total number of rated votes, because a single divergence on its own means nothing. A statistical observation, not an accusation of wrongdoing.",
    infoThemenfeld:
      "A weaker signal than a documented tie: the organization hasn't registered lobbying that specifically names this vote — only a general field of interest that Politblick's editors judged to match the topic. No documented link to this particular vote.",
    lobbyTiesSubTabNetwork: 'Network', lobbyTiesSubTabByParty: 'By party',
    lobbyOrgsSubTabDistribution: 'Lobbying spend', lobbyOrgsSubTabFields: 'Fields of interest', lobbyOrgsSubTabList: 'All organizations',
    lobbyTiesSubTabDirect: 'Voted despite a tie', lobbyTiesSubTabTopical: 'Same policy area',
    lobbyDonationsSubTabTotals: 'Total donations', lobbyDonationsSubTabTimeline: 'Donations over time',
    lobbyDonationsSubTabTopDonors: 'Top donors', lobbyDonationsSubTabAll: 'All donations',
    metaHomeDescription:
      'Politblick shows how German Bundestag MPs voted, and what side income, lobby ties, and party donations sit behind it — free, ad-free, and tracking-free.',
    metaSearchDescription: 'Search and filter every Bundestag MP — by party, constituency, and more.',
    metaMpTitleTemplate: '{name} ({party}): Side income, votes, lobbying – Politblick',
    metaMpDescIncomeTemplate: '{name} ({party}) reports {amount} in side income from {n} paid activities.',
    metaMpDescIncomeOneTemplate: '{name} ({party}) reports {amount} in side income from one paid activity.',
    metaMpDescIncomeSuffix: ' Plus votes and lobby ties at a glance.',
    metaMpFinanceTitleTemplate: '{name} ({party}): Side income and outside activities – Politblick',
    metaMpFinanceDescTemplate: 'Declared outside activities of {name} ({party}): organizations, roles, and amounts at a glance.',
    metaMpFinanceDescIncomeSuffix: ' Every entry with organization and amount.',
    metaMpDescTemplate: 'Votes, side income, and lobby ties of {name} ({party}) in the Bundestag.',
    metaBillDescTemplate: 'How did the Bundestag vote on "{title}"? Every vote, broken down by fraction.',
    metaOrgDescTemplate: 'Lobby register entry, tied MPs, and reported spending for {name} on Politblick',
    metaCommitteeDescTemplate: 'Members and responsibilities of the {name} committee in the Bundestag.',
    metaPartyDescTemplate: 'Seat count, voting record, lobby ties, and large donations of {party} in the Bundestag.',
    metaPartyDonationsTitleTemplate: 'Large donations to {party} – Politblick',
    metaPartyDonationsDescTemplate: 'Single donations to {party} above €35,000 (before March 2024: above €50,000), as published by the President of the Bundestag.',
    metaImpressumDescription: 'Legal notice and contact details for Politblick.',
    metaDatenschutzDescription: "Politblick's privacy policy — what data is collected and how it's processed.",
    metaDisclaimerDescription: "Where Politblick's data comes from, and what its limits are.",

    swSectionTitle: 'Sitting-week briefing',
    swSectionSub: 'What the Bundestag last put to a vote — assembled from that week’s roll-call and donation data. Every number links to its source.',
    swWeekRangeTemplate: '{start} – {end}',
    swVotes: 'The Bundestag held {n} roll-call votes.',
    swVotesTopics: 'The Bundestag held {n} roll-call votes, among them on {topics}.',
    swVotesOne: 'One roll-call vote was on the agenda: {title}.',
    swDivergenceSome: '{n} votes went against the member’s own fraction line, most of them ({count}) on {title}.',
    swDivergenceOne: 'One vote went against the member’s own fraction line, on {title}.',
    swDivergenceNone: 'No members voted against their fraction line.',
    swDivergenceSoloSome: '{n} votes went against the member’s own fraction line.',
    swDivergenceSoloOne: 'One vote went against the member’s own fraction line.',
    swClosest: 'The closest was {title} — {yes}:{no}, {margin} votes apart.',
    swCohesion: '{topParty} voted most tightly ({topPct} %), {bottomParty} least ({bottomPct} %).',
    swCohesionAll: 'Every fraction voted almost as one — at least {bottomPct} %.',
    swCohesionExplain: 'The figure is the share of cast votes that went with the fraction majority, across all {polls} votes of the week.',
    swCohesionExplainOne: 'The figure is the share of cast votes that went with the fraction majority.',
    swMoneySome: '{count} new large party donations totalling {sum} were published — the biggest {amount} from {donor} to {party}.',
    swMoneyOne: 'Newly published: one large donation of {amount} from {donor} to {party}.',
    swMoneyNone: 'No new large party donations were published.',
    swMoneyRecordMarker: ' That is the largest donation to {party} on record.',
    swMoneySinceMarker: ' The last donation that size to {party} was {months} months ago.',
    swMoneyMultiMarker: ' {donor} gave to {n} parties in the same week.',
    swYtd: 'In the {year} donation running total, {fraction} is ahead with {sum}.',
    swAbsence: '{total} members missed at least one vote, most from the {party} fraction ({noShow}).',
    swAbsenceExplain: 'Broken down by fraction only — a single absence has no checkable reason, and a list of names would read as an accusation.',
    swTopicsLabel: 'Topics',
    swVotesLabel: 'Votes',
    swSeeMore: 'All votes',
    swTileCurrent: 'Current',
    swTileVotes: 'roll-call votes',
    swTileVotesOne: 'roll-call vote',
    swTileDivergence: 'against the fraction line',
    swTileDonations: 'new large donations',
    swTileDonationsOne: 'new large donation',
    swTileVoteRatio: 'Vote split per vote',
    swTileAcceptedRejected: '{a} accepted · {r} rejected',
    swTileAcceptedOnly: '{a} accepted',
    swTileRejectedOnly: '{r} rejected',
    swTileClosest: 'Closest vote',
    swTileClosestMargin: '{yes}:{no} · {margin} votes apart',
    swTileLegendNote: 'All bands normalised to 630 seats.',
    swAllWeeks: 'All sitting weeks',
    swOverviewVotes: '{n} votes',
    swOverviewVotesOne: '1 vote',
    swOverviewDivergence: '{n} against the fraction line',
    swOverviewDivergenceNone: 'no divergence from the fraction line',
    swOverviewMoney: '{count} new large donations ({sum})',
    swOverviewMoneyNone: 'no new large donations',
    swShowDetail: 'Full briefing',
    swHideDetail: 'Close briefing',
    swGoToBriefing: 'Show briefing',
    swPrev: 'Previous week',
    swNext: 'Next week',
    swNotFound: 'There is no briefing for this sitting week.',
    swLoading: 'Loading briefing …',
    metaStoryDescTemplate: 'Sitting week {range}: {polls} roll-call votes, {donations} newly published party donations in the Bundestag — with fraction cohesion and dissenters.',
    swBlockVotes: 'The votes',
    swBlockCohesion: 'Fraction cohesion',
    swBlockCohesionSub: 'Share of cast votes that went with the fraction majority.',
    swBlockAbsence: 'Absence',
    swBlockAbsenceSub: 'Non-participations by fraction. No names — an absence has no checkable reason.',
    swBlockMoney: 'New party donations',
    swColYes: 'Yes',
    swColNo: 'No',
    swColAbstain: 'Abstain',
    swColNoShow: 'absent',
    swAccepted: 'accepted',
    swRejected: 'rejected',
    swPollDivergence: '{n} against the fraction line',
    swPollLobbying: '{n} organisations reported lobbying',
    swLobbyingLabel: 'Reported lobbying:',
    swMoreOrgs: 'and {n} more',
    swShowDetailedView: 'Detailed view',
    swShowAllDonations: 'Show all {n} donations',
    swShowFewerDonations: 'Show fewer',
    swAlsoGives: 'also gives to {parties}',
    swMarkerRecord: 'largest recorded donation to {party}',
    swMarkerSince: 'largest to {party} in {months} months',
    swDonorUnknown: 'Donor not stated',
    swDonationDates: 'received {received}, published {published}',
    swYtdLabel: 'Year to date {year}',
    swMastheadTemplate: 'No. {number} · Week {week} · {year}',
    swThisWeek: 'this week',
    swBack: 'Back',
    swWeekInNumbers: 'The week in numbers',
    swAsOf: 'All figures from public sources. As of {date}.',
    swStatPollsLong: 'Roll-call votes',
    swStatDivergenceLong: 'Votes against the member’s own fraction line',
    swStatAbsenceLong: 'Members who missed at least one vote',
    swStatDonationsLong: 'New large donations',
    swBreakDown: 'Break down',
    swCollapse: 'Close',
    swByFraction: 'By fraction',
    swVoteOrder: 'Order: yes / no / abstain / absent.',
    swLobbyingOf: 'Reported lobbying · {shown} of {total}',
    swLobbyingNoneLong: 'No organisation reported lobbying on this bill.',
    swAllOrgs: 'All {n} organisations',
    swToBillPage: 'To the bill page',
    swClosestMargin: '{n} votes apart',
    swCohesionAxisNote: 'Scale starts at {lo} %, not 0 — the gap between the tightest and loosest fraction is {spread} percentage points.',
    swCohesionRatioLabel: 'votes with the fraction majority',
    swAbsenceScaleNote: 'Same scale for every fraction, 0 to {max}. Not size-adjusted.',
    swYtdScaleNote: 'Published large donations only. Scale relative to the year’s highest.',
    swAllDonationsYear: 'All {year} party donations',
    swDonationsSummary: '{n} donations · {sum} in total',
  },
};
