import { AdminStandingsHandlers } from "@admin/admin-competition/admin-standings/mocks/admin-standings-handler";
import { AdminDashboardLiveStatusHandlers } from "@admin/admin-dashboard/admin-dashboard-live-status/mocks/admin-dashboard-live-status-handler";
import { AdminDashboardMatchOverviewHandlers } from "@admin/admin-dashboard/admin-dashboard-match-overview/mocks/admin-dashboard-match-overview-handler";
import { AdminDashboardMatchStatsHandlers } from "@admin/admin-dashboard/admin-dashboard-match-stats/mocks/admin-dashboard-match-stats-handler";
import { AdminDashboardRatingDistributionHandlers } from "@admin/admin-dashboard/admin-dashboard-rating-distribution/mocks/admin-dashboard-rating-distribution-handler";
import { AdminDashboardRatingTrendHandlers } from "@admin/admin-dashboard/admin-dashboard-rating-trend/mocks/admin-dashboard-rating-trend-handler";
import { AdminDashboardRetentionHandlers } from "@admin/admin-dashboard/admin-dashboard-retention/mocks/admin-dashboard-retention-handler";
import { AdminDashboardUserCountHandlers } from "@admin/admin-dashboard/admin-dashboard-user-count/mocks/admin-dashboard-user-count-handler";
import { AdminDashboardUserLoginTypeHandlers } from "@admin/admin-dashboard/admin-dashboard-user-login-type/mocks/admin-dashboard-user-login-type-handler";
import { AdminDashboardUserSettingsHandlers } from "@admin/admin-dashboard/admin-dashboard-user-settings/mocks/admin-dashboard-user-settings-handler";
import { AdminMatchLineupHandlers } from "@admin/admin-match/admin-match-lineup/mocks/admin-match-lineup-handler";
import { AdminMatchLineupSubstitutionHandlers } from "@admin/admin-match/admin-match-lineup/mocks/admin-match-lineup-substitution-handler";
import { AdminMatchHandlers } from "@admin/admin-match/mocks/admin-match-handler";
import { AdminTeamCountryCountHandlers } from "@admin/admin-team/admin-team-country-count/mocks/admin-team-country-count-handler";
import { AdminUserPopularPlayersHandlers } from "@admin/admin-user/admin-user-popular-players/mocks/admin-user-popular-players-handler";

import { AuthInfoProfileCardHandlers } from "@auth/auth-info/auth-info-profile-card/mocks/auth-info-profile-card-handler";
import { TransferMarketHandlers } from "@auth/auth-info/auth-info-quick-links/transfer-market/mocks/transfer-market-handler";
import { UserRankingHandlers } from "@auth/auth-info/auth-info-quick-links/user-ranking/mocks/user-ranking-handler";
import { ViewingCheckHandlers } from "@auth/auth-info/auth-info-quick-links/viewing-check/mocks/viewing-check-handler";
import { AuthInfoSettingsHandlers } from "@auth/auth-info/auth-info-settings/mocks/auth-info-settings-handler";

import { DashboardFixturesHandlers } from "@dashboard/dashboard-fixtures/mocks/dashboard-fixtures-handler";
import { DashboardTopPlayersHandlers } from "@dashboard/dashboard-top-players/mocks/dashboard-top-players-handler";

import { MatchInfoHandlers } from "@matches/matches-history/matches-history-players-rating/mocks/match-info-handler";
import { MatchesHistoryPlayersRatingHandlers } from "@matches/matches-history/matches-history-players-rating/mocks/matches-history-players-rating-handler";
import { MatchesHistoryHandlers } from "@matches/matches-history/mocks/matches-history-handler";
import { matchesLastestPlayerRatingHandlers } from "@matches/matches-lastest/matches-lastest-player-rating/mocks/matches-lastest-player-rating-handler";
import { MatchesLastestHandlers } from "@matches/matches-lastest/mocks/matches-lastest-handler";

import { PlayersDBHandlers } from "@players/players-db/mocks/players-db-handler";
import { PlayersRatingRotatorHandlers } from "@players/players-rating-rotator/mocks/player-rating-rotator-handlers";
import { PlayerStatsHandlers } from "@players/players-stats/mocks/player-stats-handler";
import { PlayerRatingTrendHandlers } from "@players/players-stats/players-stats-trend/mocks/player-rating-trend-handler";

export const handlers = [
  ...AdminDashboardLiveStatusHandlers,
  ...AdminDashboardMatchOverviewHandlers,
  ...AdminDashboardMatchStatsHandlers,
  ...AdminDashboardRatingDistributionHandlers,
  ...AdminDashboardRatingTrendHandlers,
  ...AdminDashboardRetentionHandlers,
  ...AdminTeamCountryCountHandlers,
  ...AdminDashboardUserCountHandlers,
  ...AdminDashboardUserLoginTypeHandlers,
  ...AdminDashboardUserSettingsHandlers,
  ...AdminMatchLineupHandlers,
  ...AdminMatchLineupSubstitutionHandlers,
  ...AdminMatchHandlers,
  ...AdminStandingsHandlers,
  ...AdminUserPopularPlayersHandlers,
  ...DashboardFixturesHandlers,
  ...DashboardTopPlayersHandlers,
  ...AuthInfoProfileCardHandlers,
  ...AuthInfoSettingsHandlers,
  ...TransferMarketHandlers,
  ...UserRankingHandlers,
  ...ViewingCheckHandlers,
  ...MatchesHistoryHandlers,
  ...MatchesHistoryPlayersRatingHandlers,
  ...MatchInfoHandlers,
  ...MatchesLastestHandlers,
  ...matchesLastestPlayerRatingHandlers,
  ...PlayersDBHandlers,
  ...PlayersRatingRotatorHandlers,
  ...PlayerStatsHandlers,
  ...PlayerRatingTrendHandlers,
];
