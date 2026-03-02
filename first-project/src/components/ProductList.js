var NewComponent = React.createClass({
  render: function() {
    return (

      <section className="score-carousel-container">
        <div style={{position: 'relative', clear: 'both'}}>
          <div className="scroll-button score-carousel-scroll-left" style={{display: 'none'}}>
            <img src="//staticg.sportskeeda.com/skm/assets/arrow-icon-red.svg" height={15} width={10} alt="right-icon" />
          </div>
          <div className="scroll-button score-carousel-scroll-right" style={{display: 'block'}}>
            <img src="//staticg.sportskeeda.com/skm/assets/arrow-icon-red.svg" height={15} width={10} alt="left-icon" />
          </div>
          <div id="keeda_cricket_widget" data-imp-id="widget_sport_carousel">
            <div className="keeda_carousel_tab_menu">
              <div className="keeda_carousel_tab_container">
                <span className="keeda_carousel_tab_item active" onclick="cricketWidgetObject.loadEventData(this)" data-event-slug="featured_v2" data-event-name="featured">
                  Featured
                </span>
                <span className="keeda_carousel_tab_item" onclick="cricketWidgetObject.loadEventData(this)" data-event-slug="india-vs-sri-lanka" data-event-name="IND vs SL">
                  IND vs SL
                </span>
                <span className="keeda_carousel_tab_item" onclick="cricketWidgetObject.loadEventData(this)" data-event-slug="west-indies-vs-south-africa" data-event-name="WI vs SA">
                  WI vs SA
                </span>
                <span className="keeda_carousel_tab_item" onclick="cricketWidgetObject.loadEventData(this)" data-event-slug="tnpl" data-event-name="TNPL 2024">
                  TNPL 2024
                </span>
                <span className="keeda_carousel_tab_item" onclick="cricketWidgetObject.loadEventData(this)" data-event-slug="the-hundred" data-event-name="The Hundred - M 2024">
                  The Hundred - M 2024
                </span>
                <span className="keeda_carousel_tab_item" onclick="cricketWidgetObject.loadEventData(this)" data-event-slug="the-hundred-women" data-event-name="The Hundred - W 2024">
                  The Hundred - W 2024
                </span>
                <span className="keeda_carousel_tab_item" onclick="cricketWidgetObject.loadEventData(this)" data-event-slug="vitality-blast" data-event-name="Vitality Blast">
                  Vitality Blast
                </span>
                <span className="keeda_carousel_tab_item" onclick="cricketWidgetObject.loadEventData(this)" data-event-slug="global-t20-canada" data-event-name="Global T20 Canada">
                  Global T20 Canada
                </span>
              </div>
              <span className="keeda_carousel_all_scores">
                <a href="/cricket/schedule" onclick="triggerScoreCaouselEvent('ALL FIXTURES','Cricket')"> All Fixtures
                  <img height={10} width={6} alt="arrow-icon" src="//staticg.sportskeeda.com/skm/assets/right-arrow-0B65F0.svg" />
                </a>
              </span>
            </div>
            <div className="keeda_widget_loader">
              <img className="spin cricket-ball" src="https://staticg.sportskeeda.com/cricket_widget/cricket_ball.svg" alt="loader" />
            </div>
            <div className="keeda_widget keeda-widget-tab-carousel">
              <div className="keeda_widget_match_listing flex-container">
                <div className="keeda_cricket_single_match_container  " data-event-slug="india-vs-sri-lanka">
                  <div className="keeda_cricket_single_match" id="sri-lanka-vs-india-3rd-odi-07-august-2024">
                    <div className="keeda_cricket_match_list pre" data-match-id="sri-lanka-vs-india-3rd-odi-07-august-2024" data-match-provider-id={78393} data-match-status="pre" data-match-time="2024-08-07T09:00:00+00:00" data-match-description="3rd ODI">
                      <div className="keeda_widget_info cricket">
                        <div className="cricket-match-card-header-secondary-text">
                          <span className="cricket-match-card--match-type">3rd ODI</span>
                          <span>•</span>
                          <span className="cricket-match-card--match-venue">IND vs SL</span>
                        </div>
                      </div>
                      <div className="keeda_widget_match_detail">
                        <div className="keeda_widget_team_group ">
                          <div className="keeda_widget_team " data-team-name="SL">
                            <img src="//staticg.sportskeeda.com/skm/assets/team-logos/cricket/sri-lanka-cricket.png?w=108" width={54} height={38} alt="team-flag" className="keeda_widget_cricket_flag" data-img-params="?w=108" />
                            <span className="keeda_widget_team_name cricket">SL</span>
                            <span className="keeda_widget_score cricket " />
                          </div>
                          <div className="keeda_widget_team " data-team-name="IND">
                            <img src="//staticg.sportskeeda.com/skm/assets/team-logos/cricket/india-national-cricket-team.png?w=108" width={54} height={38} alt="team-flag" className="keeda_widget_cricket_flag" data-img-params="?w=108" />
                            <span className="keeda_widget_team_name cricket">IND</span>
                            <span className="keeda_widget_score cricket " />
                          </div>
                        </div>
                        <div className="match-scorecard-time " id="match-scorecard-time">
                          <span className="match-date"> Tomorrow </span>
                          <span className="match-time"> 02:30 PM </span>
                        </div>
                        <div className="scorecard-countdown-timer  hidden " id="scorecard-countdown-timer">
                          <div className="countdown-timer-title">
                            Starts In
                          </div>
                          <div className="countdown-timer-section">
                            <div className="min-timer">
                              <div className="scorecard-timer-content">59</div>
                              <span className="timer-info">m</span>
                            </div>
                            <span className="double-dot-wrapper">
                              <span className="dot" /><span className="dot" />
                            </span>
                            <div className="sec-timer">
                              <div className="scorecard-timer-content">19</div>
                              <span className="timer-info">s</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="keeda_widget_result_info pre  hidden ">
                      </div>
                    </div>
                    <div className="keeda-cricket-widget--carousel-footer" />
                    <a className="hover-translucent" href="https://www.sportskeeda.com/go/india-vs-sri-lanka/schedule" onclick="cricketWidgetObject.trackFooterClickEvents('Schedule')">
                      <span>Schedule</span>
                      <img src="//staticg.sportskeeda.com/skm/assets/ic-chevron-right.svg" width={16} height={16} alt="ic-right" />
                    </a>
                  </div>
                  <a className="keeda_cricket_match_link" href="/live-cricket-score/sri-lanka-vs-india-3rd-odi-07-august-2024" title="Sri Lanka VS India preview">Sri Lanka vs India preview</a>
                </div>
              </div>
              <div className="keeda_cricket_single_match match-carousel-ad" style={{padding: '3px 0px', margin: '0px', width: '0px', transition: 'width 1s ease-in-out', background: 'transparent'}}>
                <div id="div-gpt-ad-1632146417332-0" style={{minWidth: '0px', minHeight: '100px'}}>
                </div>
              </div>
              <div className="keeda_cricket_single_match_container  " data-event-slug="ecs-bulgaria-t10">
                <div className="keeda_cricket_single_match" id="sofia-stars-vs-afyonkarahisar-shs-match-43-06-august-2024">
                  <div className="keeda_cricket_match_list live" data-match-id="sofia-stars-vs-afyonkarahisar-shs-match-43-06-august-2024" data-match-provider-id={78894} data-match-status="live" data-match-time="2024-08-06T07:30:00+00:00" data-match-description="Match 43">
                    <div className="keeda_widget_info cricket">
                      <div className="cricket-match-card-header-secondary-text">
                        <span className="cricket-match-card--match-type">43rd T10</span>
                        <span>•</span>
                        <span className="cricket-match-card--match-venue">ECS Bulgaria T10</span>
                      </div>
                      <div className="keeda_widget_live_info">LIVE</div>
                    </div>
                    <div className="keeda_widget_match_detail">
                      <div className="keeda_widget_team_group ">
                        <div className="keeda_widget_team " data-team-name="SFS">
                          <img src="https://staticg.sportskeeda.com/skm/assets/team-logos/cricket/sofia-stars.png?w=108" width={54} height={38} alt="team-flag" className="keeda_widget_cricket_flag" data-img-params="?w=108" />
                          <span className="keeda_widget_team_name cricket">SFS</span>
                          <span className="keeda_widget_score cricket">*108/1 (8)</span>
                        </div>
                        <div className="keeda_widget_team " data-team-name="AFK">
                          <img src="https://staticg.sportskeeda.com/skm/assets/team-logos/cricket/afyonkarahisar-shs.png?w=108" width={54} height={38} alt="team-flag" className="keeda_widget_cricket_flag" data-img-params="?w=108" />
                          <span className="keeda_widget_team_name cricket">AFK</span>
                          <span className="keeda_widget_score cricket" />
                        </div>
                      </div>
                      <div className="scorecard-countdown-timer hidden lineups-out" id="scorecard-countdown-timer">
                        <div className="countdown-timer-title hidden">
                          Starts In
                        </div>
                        <div className="countdown-timer-section hidden">
                          <div className="min-timer">
                            <div className="scorecard-timer-content" />
                            <span className="timer-info">m</span>
                          </div>
                          <span className="double-dot-wrapper">
                            <span className="dot" /><span className="dot" />
                          </span>
                          <div className="sec-timer">
                            <div className="scorecard-timer-content" />
                            <span className="timer-info">s</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="keeda_widget_result_info live"><div className="marquee-strip">SFS elected to bat</div></div>
                  </div>
                  <div className="keeda-cricket-widget--carousel-footer">
                    <style dangerouslySetInnerHTML={{__html: "\n.keeda_cricket_single_match .keeda-cricket-widget--carousel-footer {\ngap: 15px;\n}\n" }} />
                    <a className="hover-translucent" href="https://www.sportskeeda.com/go/ecs-bulgaria-t10/points-table" onclick="cricketWidgetObject.trackFooterClickEvents('PointsTable')">
                      <span>Points Table</span>
                      <img src="//staticg.sportskeeda.com/skm/assets/ic-chevron-right.svg" width={16} height={16} alt="ic-right" />
                    </a>
                    <a className="hover-translucent" href="https://www.sportskeeda.com/go/ecs-bulgaria-t10/schedule" onclick="cricketWidgetObject.trackFooterClickEvents('Schedule')">
                      <span>Schedule</span>
                      <img src="//staticg.sportskeeda.com/skm/assets/ic-chevron-right.svg" width={16} height={16} alt="ic-right" />
                    </a>
                  </div>
                  <a className="keeda_cricket_match_link" href="/live-cricket-score/sofia-stars-vs-afyonkarahisar-shs-match-43-06-august-2024" title="Sofia Stars VS Afyonkarahisar SHS live score">Sofia Stars vs Afyonkarahisar SHS live score</a>
                </div>
              </div>
              <div className="keeda_cricket_single_match_container  show-more-matches-margin" data-event-slug="ecs-bulgaria-t10">
                <div className="keeda_cricket_single_match" id="bscu-all-stars-vs-afyonkarahisar-shs-match-38-05-august-2024">
                  <div className="keeda_cricket_match_list post" data-match-id="bscu-all-stars-vs-afyonkarahisar-shs-match-38-05-august-2024" data-match-provider-id={78889} data-match-status="post" data-match-time="2024-08-05T07:30:00+00:00" data-match-description="Match 38">
                    <div className="keeda_widget_info cricket">
                      <div className="cricket-match-card-header-secondary-text">
                        <span className="cricket-match-card--match-type">38th T10</span>
                        <span>•</span>
                        <span className="cricket-match-card--match-venue">ECS Bulgaria T10</span>
                      </div>
                    </div>
                    <div className="keeda_widget_match_detail">
                      <div className="keeda_widget_team_group ">
                        <div className="keeda_widget_team lost" data-team-name="AFK">
                          <img src="https://staticg.sportskeeda.com/skm/assets/team-logos/cricket/afyonkarahisar-shs.png?w=108" width={54} height={38} alt="team-flag" className="keeda_widget_cricket_flag" data-img-params="?w=108" />
                          <span className="keeda_widget_team_name cricket">AFK</span>
                          <span className="keeda_widget_score cricket ">77/10 (10)</span>
                        </div>
                        <div className="keeda_widget_team " data-team-name="BAS">
                          <img src="https://staticg.sportskeeda.com/skm/assets/team-logos/cricket/bscu-all-stars.png?w=108" width={54} height={38} alt="team-flag" className="keeda_widget_cricket_flag" data-img-params="?w=108" />
                          <span className="keeda_widget_team_name cricket">BAS</span>
                          <span className="keeda_widget_score cricket ">81/2 (6.3)</span>
                        </div>
                      </div>
                    </div>
                    <div className="keeda_widget_result_info post ">
                      <div className="marquee-strip">
                        BAS won by <span className="win-margin">8 wickets</span>
                      </div>
                    </div>
                  </div>
                  <div className="keeda-cricket-widget--carousel-footer">
                    <style dangerouslySetInnerHTML={{__html: "\n.keeda_cricket_single_match .keeda-cricket-widget--carousel-footer {\ngap: 15px;\n}\n" }} />
                    <a className="hover-translucent" href="https://www.sportskeeda.com/go/ecs-bulgaria-t10/points-table" onclick="cricketWidgetObject.trackFooterClickEvents('PointsTable')">
                      <span>Points Table</span>
                      <img src="//staticg.sportskeeda.com/skm/assets/ic-chevron-right.svg" width={16} height={16} alt="ic-right" />
                    </a>
                    <a className="hover-translucent" href="https://www.sportskeeda.com/go/ecs-bulgaria-t10/schedule" onclick="cricketWidgetObject.trackFooterClickEvents('Schedule')">
                      <span>Schedule</span>
                      <img src="//staticg.sportskeeda.com/skm/assets/ic-chevron-right.svg" width={16} height={16} alt="ic-right" />
                    </a>
                  </div>
                  <a className="keeda_cricket_match_link" href="/live-cricket-score/bscu-all-stars-vs-afyonkarahisar-shs-match-38-05-august-2024" title="Afyonkarahisar SHS VS BSCU All Stars live score">Afyonkarahisar SHS vs BSCU All Stars live score</a>
                </div>
                <div className="more-matches-count-box" data-event-slug="ecs-bulgaria-t10" onclick="expandMatchCards(this)">
                  <div className="show-more-matches-container">
                    <div className="hidden-matches-count">+4</div>
                    <div className="view-more-label">More</div>
                  </div>
                </div>
                <div className="hidden-match-cards">
                  <div className="hidden-match-card-1" />
                  <div className="hidden-match-card-2" />
                </div>
              </div>
              <div className="keeda_cricket_single_match_container hidden " data-event-slug="ecs-bulgaria-t10">
                <div className="keeda_cricket_single_match" id="sofia-stars-vs-sofia-spartans-match-39-05-august-2024">
                  <div className="keeda_cricket_match_list post" data-match-id="sofia-stars-vs-sofia-spartans-match-39-05-august-2024" data-match-provider-id={78890} data-match-status="post" data-match-time="2024-08-05T09:30:00+00:00" data-match-description="Match 39">
                    <div className="keeda_widget_info cricket">
                      <div className="cricket-match-card-header-secondary-text">
                        <span className="cricket-match-card--match-type">39th T10</span>
                        <span>•</span>
                        <span className="cricket-match-card--match-venue">ECS Bulgaria T10</span>
                      </div>
                    </div>
                    <div className="keeda_widget_match_detail">
                      <div className="keeda_widget_team_group ">
                        <div className="keeda_widget_team " data-team-name="SSP">
                          <img width={54} height={38} alt="team-flag" src="data:image/svg+xml;charset=utf-8,<svg width='100' height='100' xmlns='http://www.w3.org/2000/svg'><rect width='100' height='100' style='fill:rgb(128, 128, 128);'/></svg>" className="keeda_widget_cricket_flag img-with-fallbacks" data-img-fallbacks="https://staticg.sportskeeda.com/skm/assets/team-logos/cricket/sofia-spartans.png|:|:|//staticg.sportskeeda.com/assets/team-default.png" data-img-params="?w=108" />
                          <span className="keeda_widget_team_name cricket">SSP</span>
                          <span className="keeda_widget_score cricket ">124/5 (10)</span>
                        </div>
                        <div className="keeda_widget_team lost" data-team-name="SFS">
                          <img width={54} height={38} alt="team-flag" src="data:image/svg+xml;charset=utf-8,<svg width='100' height='100' xmlns='http://www.w3.org/2000/svg'><rect width='100' height='100' style='fill:rgb(128, 128, 128);'/></svg>" className="keeda_widget_cricket_flag img-with-fallbacks" data-img-fallbacks="https://staticg.sportskeeda.com/skm/assets/team-logos/cricket/sofia-stars.png|:|:|//staticg.sportskeeda.com/assets/team-default.png" data-img-params="?w=108" />
                          <span className="keeda_widget_team_name cricket">SFS</span>
                          <span className="keeda_widget_score cricket ">116/6 (10)</span>
                        </div>
                      </div>
                    </div>
                    <div className="keeda_widget_result_info post ">
                      <div className="marquee-strip">
                        SSP won by <span className="win-margin">8 runs</span>
                      </div>
                    </div>
                  </div>
                  <div className="keeda-cricket-widget--carousel-footer">
                    <style dangerouslySetInnerHTML={{__html: "\n.keeda_cricket_single_match .keeda-cricket-widget--carousel-footer {\ngap: 15px;\n}\n" }} />
                    <a className="hover-translucent" href="https://www.sportskeeda.com/go/ecs-bulgaria-t10/points-table" onclick="cricketWidgetObject.trackFooterClickEvents('PointsTable')">
                      <span>Points Table</span>
                      <img src="//staticg.sportskeeda.com/skm/assets/ic-chevron-right.svg" width={16} height={16} alt="ic-right" />
                    </a>
                    <a className="hover-translucent" href="https://www.sportskeeda.com/go/ecs-bulgaria-t10/schedule" onclick="cricketWidgetObject.trackFooterClickEvents('Schedule')">
                      <span>Schedule</span>
                      <img src="//staticg.sportskeeda.com/skm/assets/ic-chevron-right.svg" width={16} height={16} alt="ic-right" />
                    </a>
                  </div>
                  <a className="keeda_cricket_match_link" href="/live-cricket-score/sofia-stars-vs-sofia-spartans-match-39-05-august-2024" title="Sofia Spartans VS Sofia Stars live score">Sofia Spartans vs Sofia Stars live score</a>
                </div>
              </div>
              <div className="keeda_cricket_single_match_container hidden " data-event-slug="ecs-bulgaria-t10">
                <div className="keeda_cricket_single_match" id="afyonkarahisar-shs-vs-cc-akademik---sofia-match-40-05-august-2024">
                  <div className="keeda_cricket_match_list post" data-match-id="afyonkarahisar-shs-vs-cc-akademik---sofia-match-40-05-august-2024" data-match-provider-id={78891} data-match-status="post" data-match-time="2024-08-05T11:30:00+00:00" data-match-description="Match 40">
                    <div className="keeda_widget_info cricket">
                      <div className="cricket-match-card-header-secondary-text">
                        <span className="cricket-match-card--match-type">40th T10</span>
                        <span>•</span>
                        <span className="cricket-match-card--match-venue">ECS Bulgaria T10</span>
                      </div>
                    </div>
                    <div className="keeda_widget_match_detail">
                      <div className="keeda_widget_team_group ">
                        <div className="keeda_widget_team lost" data-team-name="AFK">
                          <img width={54} height={38} alt="team-flag" src="data:image/svg+xml;charset=utf-8,<svg width='100' height='100' xmlns='http://www.w3.org/2000/svg'><rect width='100' height='100' style='fill:rgb(128, 128, 128);'/></svg>" className="keeda_widget_cricket_flag img-with-fallbacks" data-img-fallbacks="https://staticg.sportskeeda.com/skm/assets/team-logos/cricket/afyonkarahisar-shs.png|:|:|//staticg.sportskeeda.com/assets/team-default.png" data-img-params="?w=108" />
                          <span className="keeda_widget_team_name cricket">AFK</span>
                          <span className="keeda_widget_score cricket ">76/4 (10)</span>
                        </div>
                        <div className="keeda_widget_team " data-team-name="CCAS">
                          <img width={54} height={38} alt="team-flag" src="data:image/svg+xml;charset=utf-8,<svg width='100' height='100' xmlns='http://www.w3.org/2000/svg'><rect width='100' height='100' style='fill:rgb(128, 128, 128);'/></svg>" className="keeda_widget_cricket_flag img-with-fallbacks" data-img-fallbacks="https://staticg.sportskeeda.com/skm/assets/team-logos/cricket/cc-akademik-sofia.png|:|:|//staticg.sportskeeda.com/assets/team-default.png" data-img-params="?w=108" />
                          <span className="keeda_widget_team_name cricket">CCAS</span>
                          <span className="keeda_widget_score cricket ">79/2 (4.5)</span>
                        </div>
                      </div>
                    </div>
                    <div className="keeda_widget_result_info post ">
                      <div className="marquee-strip">
                        CCAS won by <span className="win-margin">8 wickets</span>
                      </div>
                    </div>
                  </div>
                  <div className="keeda-cricket-widget--carousel-footer">
                    <style dangerouslySetInnerHTML={{__html: "\n.keeda_cricket_single_match .keeda-cricket-widget--carousel-footer {\ngap: 15px;\n}\n" }} />
                    <a className="hover-translucent" href="https://www.sportskeeda.com/go/ecs-bulgaria-t10/points-table" onclick="cricketWidgetObject.trackFooterClickEvents('PointsTable')">
                      <span>Points Table</span>
                      <img src="//staticg.sportskeeda.com/skm/assets/ic-chevron-right.svg" width={16} height={16} alt="ic-right" />
                    </a>
                    <a className="hover-translucent" href="https://www.sportskeeda.com/go/ecs-bulgaria-t10/schedule" onclick="cricketWidgetObject.trackFooterClickEvents('Schedule')">
                      <span>Schedule</span>
                      <img src="//staticg.sportskeeda.com/skm/assets/ic-chevron-right.svg" width={16} height={16} alt="ic-right" />
                    </a>
                  </div>
                  <a className="keeda_cricket_match_link" href="/live-cricket-score/afyonkarahisar-shs-vs-cc-akademik---sofia-match-40-05-august-2024" title="Afyonkarahisar SHS VS CC Akademik - Sofia live score">Afyonkarahisar SHS vs CC Akademik - Sofia live score</a>
                </div>
              </div>
              <div className="keeda_cricket_single_match_container hidden " data-event-slug="ecs-bulgaria-t10">
                <div className="keeda_cricket_single_match" id="bscu-all-stars-vs-cc-akademik---sofia-match-41-05-august-2024">
                  <div className="keeda_cricket_match_list post" data-match-id="bscu-all-stars-vs-cc-akademik---sofia-match-41-05-august-2024" data-match-provider-id={78892} data-match-status="post" data-match-time="2024-08-05T13:30:00+00:00" data-match-description="Match 41">
                    <div className="keeda_widget_info cricket">
                      <div className="cricket-match-card-header-secondary-text">
                        <span className="cricket-match-card--match-type">41st T10</span>
                        <span>•</span>
                        <span className="cricket-match-card--match-venue">ECS Bulgaria T10</span>
                      </div>
                    </div>
                    <div className="keeda_widget_match_detail">
                      <div className="keeda_widget_team_group ">
                        <div className="keeda_widget_team " data-team-name="BAS">
                          <img width={54} height={38} alt="team-flag" src="data:image/svg+xml;charset=utf-8,<svg width='100' height='100' xmlns='http://www.w3.org/2000/svg'><rect width='100' height='100' style='fill:rgb(128, 128, 128);'/></svg>" className="keeda_widget_cricket_flag img-with-fallbacks" data-img-fallbacks="https://staticg.sportskeeda.com/skm/assets/team-logos/cricket/bscu-all-stars.png|:|:|//staticg.sportskeeda.com/assets/team-default.png" data-img-params="?w=108" />
                          <span className="keeda_widget_team_name cricket">BAS</span>
                          <span className="keeda_widget_score cricket ">142/3 (10)</span>
                        </div>
                        <div className="keeda_widget_team lost" data-team-name="CCAS">
                          <img width={54} height={38} alt="team-flag" src="data:image/svg+xml;charset=utf-8,<svg width='100' height='100' xmlns='http://www.w3.org/2000/svg'><rect width='100' height='100' style='fill:rgb(128, 128, 128);'/></svg>" className="keeda_widget_cricket_flag img-with-fallbacks" data-img-fallbacks="https://staticg.sportskeeda.com/skm/assets/team-logos/cricket/cc-akademik-sofia.png|:|:|//staticg.sportskeeda.com/assets/team-default.png" data-img-params="?w=108" />
                          <span className="keeda_widget_team_name cricket">CCAS</span>
                          <span className="keeda_widget_score cricket ">125/5 (10)</span>
                        </div>
                      </div>
                    </div>
                    <div className="keeda_widget_result_info post ">
                      <div className="marquee-strip">
                        BAS won by <span className="win-margin">17 runs</span>
                      </div>
                    </div>
                  </div>
                  <div className="keeda-cricket-widget--carousel-footer">
                    <style dangerouslySetInnerHTML={{__html: "\n.keeda_cricket_single_match .keeda-cricket-widget--carousel-footer {\ngap: 15px;\n}\n" }} />
                    <a className="hover-translucent" href="https://www.sportskeeda.com/go/ecs-bulgaria-t10/points-table" onclick="cricketWidgetObject.trackFooterClickEvents('PointsTable')">
                      <span>Points Table</span>
                      <img src="//staticg.sportskeeda.com/skm/assets/ic-chevron-right.svg" width={16} height={16} alt="ic-right" />
                    </a>
                    <a className="hover-translucent" href="https://www.sportskeeda.com/go/ecs-bulgaria-t10/schedule" onclick="cricketWidgetObject.trackFooterClickEvents('Schedule')">
                      <span>Schedule</span>
                      <img src="//staticg.sportskeeda.com/skm/assets/ic-chevron-right.svg" width={16} height={16} alt="ic-right" />
                    </a>
                  </div>
                  <a className="keeda_cricket_match_link" href="/live-cricket-score/bscu-all-stars-vs-cc-akademik---sofia-match-41-05-august-2024" title="BSCU All Stars VS CC Akademik - Sofia live score">BSCU All Stars vs CC Akademik - Sofia live score</a>
                </div>
              </div>
              <div className="keeda_cricket_single_match_container hidden " data-event-slug="ecs-bulgaria-t10">
                <div className="keeda_cricket_single_match" id="bscu-all-stars-vs-sofia-stars-match-42-06-august-2024">
                  <div className="keeda_cricket_match_list post" data-match-id="bscu-all-stars-vs-sofia-stars-match-42-06-august-2024" data-match-provider-id={78893} data-match-status="post" data-match-time="2024-08-06T05:30:00+00:00" data-match-description="Match 42">
                    <div className="keeda_widget_info cricket">
                      <div className="cricket-match-card-header-secondary-text">
                        <span className="cricket-match-card--match-type">42nd T10</span>
                        <span>•</span>
                        <span className="cricket-match-card--match-venue">ECS Bulgaria T10</span>
                      </div>
                    </div>
                    <div className="keeda_widget_match_detail">
                      <div className="keeda_widget_team_group ">
                        <div className="keeda_widget_team lost" data-team-name="BAS">
                          <img width={54} height={38} alt="team-flag" src="data:image/svg+xml;charset=utf-8,<svg width='100' height='100' xmlns='http://www.w3.org/2000/svg'><rect width='100' height='100' style='fill:rgb(128, 128, 128);'/></svg>" className="keeda_widget_cricket_flag img-with-fallbacks" data-img-fallbacks="https://staticg.sportskeeda.com/skm/assets/team-logos/cricket/bscu-all-stars.png|:|:|//staticg.sportskeeda.com/assets/team-default.png" data-img-params="?w=108" />
                          <span className="keeda_widget_team_name cricket">BAS</span>
                          <span className="keeda_widget_score cricket ">94/5 (10)</span>
                        </div>
                        <div className="keeda_widget_team " data-team-name="SFS">
                          <img width={54} height={38} alt="team-flag" src="data:image/svg+xml;charset=utf-8,<svg width='100' height='100' xmlns='http://www.w3.org/2000/svg'><rect width='100' height='100' style='fill:rgb(128, 128, 128);'/></svg>" className="keeda_widget_cricket_flag img-with-fallbacks" data-img-fallbacks="https://staticg.sportskeeda.com/skm/assets/team-logos/cricket/sofia-stars.png|:|:|//staticg.sportskeeda.com/assets/team-default.png" data-img-params="?w=108" />
                          <span className="keeda_widget_team_name cricket">SFS</span>
                          <span className="keeda_widget_score cricket ">95/4 (9.1)</span>
                        </div>
                      </div>
                    </div>
                    <div className="keeda_widget_result_info post ">
                      <div className="marquee-strip">
                        SFS won by <span className="win-margin">6 wickets</span>
                      </div>
                    </div>
                  </div>
                  <div className="keeda-cricket-widget--carousel-footer">
                    <style dangerouslySetInnerHTML={{__html: "\n.keeda_cricket_single_match .keeda-cricket-widget--carousel-footer {\ngap: 15px;\n}\n" }} />
                    <a className="hover-translucent" href="https://www.sportskeeda.com/go/ecs-bulgaria-t10/points-table" onclick="cricketWidgetObject.trackFooterClickEvents('PointsTable')">
                      <span>Points Table</span>
                      <img src="//staticg.sportskeeda.com/skm/assets/ic-chevron-right.svg" width={16} height={16} alt="ic-right" />
                    </a>
                    <a className="hover-translucent" href="https://www.sportskeeda.com/go/ecs-bulgaria-t10/schedule" onclick="cricketWidgetObject.trackFooterClickEvents('Schedule')">
                      <span>Schedule</span>
                      <img src="//staticg.sportskeeda.com/skm/assets/ic-chevron-right.svg" width={16} height={16} alt="ic-right" />
                    </a>
                  </div>
                  <a className="keeda_cricket_match_link" href="/live-cricket-score/bscu-all-stars-vs-sofia-stars-match-42-06-august-2024" title="BSCU All Stars VS Sofia Stars live score">BSCU All Stars vs Sofia Stars live score</a>
                </div>
              </div>
              <div className="keeda_cricket_single_match_container  " data-event-slug="west-indies-vs-south-africa">
                <div className="keeda_cricket_single_match" id="west-indies-vs-south-africa-1st-test-07-august-2024">
                  <div className="keeda_cricket_match_list pre" data-match-id="west-indies-vs-south-africa-1st-test-07-august-2024" data-match-provider-id={77355} data-match-status="pre" data-match-time="2024-08-07T14:00:00+00:00" data-match-description="1st Test">
                    <div className="keeda_widget_info cricket">
                      <div className="cricket-match-card-header-secondary-text">
                        <span className="cricket-match-card--match-type">1st Test</span>
                        <span>•</span>
                        <span className="cricket-match-card--match-venue">WI vs SA 2024</span>
                      </div>
                    </div>
                    <div className="keeda_widget_match_detail">
                      <div className="keeda_widget_team_group ">
                        <div className="keeda_widget_team " data-team-name="WI">
                          <img src="//staticg.sportskeeda.com/skm/assets/team-logos/cricket/west-indies-cricket-team.png?w=108" width={54} height={38} alt="team-flag" className="keeda_widget_cricket_flag" data-img-params="?w=108" />
                          <span className="keeda_widget_team_name cricket">WI</span>
                          <span className="keeda_widget_score cricket " />
                        </div>
                        <div className="keeda_widget_team " data-team-name="SA">
                          <img src="//staticg.sportskeeda.com/skm/assets/team-logos/cricket/south-africa.png?w=108" width={54} height={38} alt="team-flag" className="keeda_widget_cricket_flag" data-img-params="?w=108" />
                          <span className="keeda_widget_team_name cricket">SA</span>
                          <span className="keeda_widget_score cricket " />
                        </div>
                      </div>
                      <div className="match-scorecard-time " id="match-scorecard-time">
                        <span className="match-date"> Tomorrow </span>
                        <span className="match-time"> 07:30 PM </span>
                      </div>
                      <div className="scorecard-countdown-timer  hidden " id="scorecard-countdown-timer">
                        <div className="countdown-timer-title">
                          Starts In
                        </div>
                        <div className="countdown-timer-section">
                          <div className="min-timer">
                            <div className="scorecard-timer-content">59</div>
                            <span className="timer-info">m</span>
                          </div>
                          <span className="double-dot-wrapper">
                            <span className="dot" /><span className="dot" />
                          </span>
                          <div className="sec-timer">
                            <div className="scorecard-timer-content">19</div>
                            <span className="timer-info">s</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="keeda_widget_result_info pre  hidden ">
                    </div>
                  </div>
                  <div className="keeda-cricket-widget--carousel-footer">
                    <style dangerouslySetInnerHTML={{__html: "\n.keeda_cricket_single_match .keeda-cricket-widget--carousel-footer {\ngap: 15px;\n}\n" }} />
                    <a className="hover-translucent" href="https://www.sportskeeda.com/go/west-indies-vs-south-africa/schedule" onclick="cricketWidgetObject.trackFooterClickEvents('Schedule')">
                      <span>Schedule</span>
                      <img src="//staticg.sportskeeda.com/skm/assets/ic-chevron-right.svg" width={16} height={16} alt="ic-right" />
                    </a>
                  </div>
                  <a className="keeda_cricket_match_link" href="/live-cricket-score/west-indies-vs-south-africa-1st-test-07-august-2024" title="West Indies VS South Africa preview">West Indies vs South Africa preview</a>
                </div>
              </div>
              <div className="keeda_cricket_single_match_container  " data-event-slug="the-hundred">
                <div className="keeda_cricket_single_match" id="manchester-originals-men-vs-oval-invincibles-men-18th-match-06-august-2024">
                  <div className="keeda_cricket_match_list pre" data-match-id="manchester-originals-(men)-vs-oval-invincibles-(men)-18th-match-06-august-2024" data-match-provider-id={73556} data-match-status="pre" data-match-time="2024-08-06T14:00:00+00:00" data-match-description="18th Match">
                    <div className="keeda_widget_info cricket">
                      <div className="cricket-match-card-header-secondary-text">
                        <span className="cricket-match-card--match-type">18th Match</span>
                        <span>•</span>
                        <span className="cricket-match-card--match-venue">The Hundred - M 2024</span>
                      </div>
                    </div>
                    <div className="keeda_widget_match_detail">
                      <div className="keeda_widget_team_group ">
                        <div className="keeda_widget_team " data-team-name="MO">
                          <img src="//staticg.sportskeeda.com/skm/assets/team-logos/cricket/manchester-originals-men.png?w=108" width={54} height={38} alt="team-flag" className="keeda_widget_cricket_flag" data-img-params="?w=108" />
                          <span className="keeda_widget_team_name cricket">MO</span>
                          <span className="keeda_widget_score cricket " />
                        </div>
                        <div className="keeda_widget_team " data-team-name="OI">
                          <img src="//staticg.sportskeeda.com/skm/assets/team-logos/cricket/oval-invincibles-men.png?w=108" width={54} height={38} alt="team-flag" className="keeda_widget_cricket_flag" data-img-params="?w=108" />
                          <span className="keeda_widget_team_name cricket">OI</span>
                          <span className="keeda_widget_score cricket " />
                        </div>
                      </div>
                      <div className="match-scorecard-time " id="match-scorecard-time">
                        <span className="match-date"> Today </span>
                        <span className="match-time"> 07:30 PM </span>
                      </div>
                      <div className="scorecard-countdown-timer  hidden " id="scorecard-countdown-timer">
                        <div className="countdown-timer-title">
                          Starts In
                        </div>
                        <div className="countdown-timer-section">
                          <div className="min-timer">
                            <div className="scorecard-timer-content">59</div>
                            <span className="timer-info">m</span>
                          </div>
                          <span className="double-dot-wrapper">
                            <span className="dot" /><span className="dot" />
                          </span>
                          <div className="sec-timer">
                            <div className="scorecard-timer-content">19</div>
                            <span className="timer-info">s</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="keeda_widget_result_info pre  hidden ">
                    </div>
                  </div>
                  <div className="keeda-cricket-widget--carousel-footer">
                    <style dangerouslySetInnerHTML={{__html: "\n.keeda_cricket_single_match .keeda-cricket-widget--carousel-footer {\ngap: 15px;\n}\n" }} />
                    <a className="hover-translucent" href="https://www.sportskeeda.com/go/the-hundred/points-table" onclick="cricketWidgetObject.trackFooterClickEvents('PointsTable')">
                      <span>Points Table</span>
                      <img src="//staticg.sportskeeda.com/skm/assets/ic-chevron-right.svg" width={16} height={16} alt="ic-right" />
                    </a>
                    <a className="hover-translucent" href="https://www.sportskeeda.com/go/the-hundred/schedule" onclick="cricketWidgetObject.trackFooterClickEvents('Schedule')">
                      <span>Schedule</span>
                      <img src="//staticg.sportskeeda.com/skm/assets/ic-chevron-right.svg" width={16} height={16} alt="ic-right" />
                    </a>
                  </div>
                  <a className="keeda_cricket_match_link" href="/live-cricket-score/manchester-originals-(men)-vs-oval-invincibles-(men)-18th-match-06-august-2024" title="Manchester Originals (Men) VS Oval Invincibles (Men) preview">Manchester Originals (Men) vs Oval Invincibles (Men) preview</a>
                </div>
              </div>
              <div className="keeda_cricket_single_match_container  " data-event-slug="the-hundred">
                <div className="keeda_cricket_single_match" id="welsh-fire-men-vs-southern-brave-men-17th-match-05-august-2024">
                  <div className="keeda_cricket_match_list post" data-match-id="welsh-fire-(men)-vs-southern-brave-(men)-17th-match-05-august-2024" data-match-provider-id={73555} data-match-status="post" data-match-time="2024-08-05T17:30:00+00:00" data-match-description="17th Match">
                    <div className="keeda_widget_info cricket">
                      <div className="cricket-match-card-header-secondary-text">
                        <span className="cricket-match-card--match-type">17th Match</span>
                        <span>•</span>
                        <span className="cricket-match-card--match-venue">The Hundred - M 2024</span>
                      </div>
                    </div>
                    <div className="keeda_widget_match_detail">
                      <div className="keeda_widget_team_group ">
                        <div className="keeda_widget_team " data-team-name="SB">
                          <img width={54} height={38} alt="team-flag" src="data:image/svg+xml;charset=utf-8,<svg width='100' height='100' xmlns='http://www.w3.org/2000/svg'><rect width='100' height='100' style='fill:rgb(128, 128, 128);'/></svg>" className="keeda_widget_cricket_flag img-with-fallbacks" data-img-fallbacks="//staticg.sportskeeda.com/skm/assets/team-logos/cricket/southern-brave-men.png|:|:|https://staticg.sportskeeda.com/skm/assets/team-logos/cricket/southern-brave-men.png|:|:|//staticg.sportskeeda.com/assets/team-default.png" data-img-params="?w=108" />
                          <span className="keeda_widget_team_name cricket">SB</span>
                          <span className="keeda_widget_score cricket ">139/5 (100 balls)</span>
                        </div>
                        <div className="keeda_widget_team lost" data-team-name="WF">
                          <img width={54} height={38} alt="team-flag" src="data:image/svg+xml;charset=utf-8,<svg width='100' height='100' xmlns='http://www.w3.org/2000/svg'><rect width='100' height='100' style='fill:rgb(128, 128, 128);'/></svg>" className="keeda_widget_cricket_flag img-with-fallbacks" data-img-fallbacks="//staticg.sportskeeda.com/skm/assets/team-logos/cricket/welsh-fire-men.png|:|:|https://staticg.sportskeeda.com/skm/assets/team-logos/cricket/welsh-fire-men.png|:|:|//staticg.sportskeeda.com/assets/team-default.png" data-img-params="?w=108" />
                          <span className="keeda_widget_team_name cricket">WF</span>
                          <span className="keeda_widget_score cricket ">97/10 (95 balls)</span>
                        </div>
                      </div>
                    </div>
                    <div className="keeda_widget_result_info post ">
                      <div className="marquee-strip">
                        SB won by <span className="win-margin">42 runs</span>
                      </div>
                    </div>
                  </div>
                  <div className="keeda-cricket-widget--carousel-footer">
                    <style dangerouslySetInnerHTML={{__html: "\n.keeda_cricket_single_match .keeda-cricket-widget--carousel-footer {\ngap: 15px;\n}\n" }} />
                    <a className="hover-translucent" href="https://www.sportskeeda.com/go/the-hundred/points-table" onclick="cricketWidgetObject.trackFooterClickEvents('PointsTable')">
                      <span>Points Table</span>
                      <img src="//staticg.sportskeeda.com/skm/assets/ic-chevron-right.svg" width={16} height={16} alt="ic-right" />
                    </a>
                    <a className="hover-translucent" href="https://www.sportskeeda.com/go/the-hundred/schedule" onclick="cricketWidgetObject.trackFooterClickEvents('Schedule')">
                      <span>Schedule</span>
                      <img src="//staticg.sportskeeda.com/skm/assets/ic-chevron-right.svg" width={16} height={16} alt="ic-right" />
                    </a>
                  </div>
                  <a className="keeda_cricket_match_link" href="/live-cricket-score/welsh-fire-(men)-vs-southern-brave-(men)-17th-match-05-august-2024" title="Southern Brave (Men) VS Welsh Fire (Men) live score">Southern Brave (Men) vs Welsh Fire (Men) live score</a>
                </div>
              </div>
              <div className="keeda_cricket_single_match_container  " data-event-slug="the-hundred-women">
                <div className="keeda_cricket_single_match" id="manchester-originals-women-vs-oval-invincibles-women-match-18-06-august-2024">
                  <div className="keeda_cricket_match_list pre" data-match-id="manchester-originals-(women)-vs-oval-invincibles-(women)-match-18-06-august-2024" data-match-provider-id={74445} data-match-status="pre" data-match-time="2024-08-06T10:30:00+00:00" data-match-description="Match 18">
                    <div className="keeda_widget_info cricket">
                      <div className="cricket-match-card-header-secondary-text">
                        <span className="cricket-match-card--match-type">18th Match</span>
                        <span>•</span>
                        <span className="cricket-match-card--match-venue">The Hundred - W 2024</span>
                      </div>
                    </div>
                    <div className="keeda_widget_match_detail">
                      <div className="keeda_widget_team_group ">
                        <div className="keeda_widget_team " data-team-name="MO W">
                          <img width={54} height={38} alt="team-flag" src="data:image/svg+xml;charset=utf-8,<svg width='100' height='100' xmlns='http://www.w3.org/2000/svg'><rect width='100' height='100' style='fill:rgb(128, 128, 128);'/></svg>" className="keeda_widget_cricket_flag img-with-fallbacks" data-img-fallbacks="//staticg.sportskeeda.com/skm/assets/team-logos/cricket/manchester-originals-women.png|:|:|https://staticg.sportskeeda.com/skm/assets/team-logos/cricket/manchester-originals-women.png|:|:|//staticg.sportskeeda.com/assets/team-default.png" data-img-params="?w=108" />
                          <span className="keeda_widget_team_name cricket">MO W</span>
                          <span className="keeda_widget_score cricket " />
                        </div>
                        <div className="keeda_widget_team " data-team-name="OI-W">
                          <img width={54} height={38} alt="team-flag" src="data:image/svg+xml;charset=utf-8,<svg width='100' height='100' xmlns='http://www.w3.org/2000/svg'><rect width='100' height='100' style='fill:rgb(128, 128, 128);'/></svg>" className="keeda_widget_cricket_flag img-with-fallbacks" data-img-fallbacks="//staticg.sportskeeda.com/skm/assets/team-logos/cricket/oval-invincibles-women.png|:|:|https://staticg.sportskeeda.com/skm/assets/team-logos/cricket/oval-invincibles-women.png|:|:|//staticg.sportskeeda.com/assets/team-default.png" data-img-params="?w=108" />
                          <span className="keeda_widget_team_name cricket">OI-W</span>
                          <span className="keeda_widget_score cricket " />
                        </div>
                      </div>
                      <div className="match-scorecard-time " id="match-scorecard-time">
                        <span className="match-date"> Today </span>
                        <span className="match-time"> 04:00 PM </span>
                      </div>
                      <div className="scorecard-countdown-timer  hidden " id="scorecard-countdown-timer">
                        <div className="countdown-timer-title">
                          Starts In
                        </div>
                        <div className="countdown-timer-section">
                          <div className="min-timer">
                            <div className="scorecard-timer-content">29</div>
                            <span className="timer-info">m</span>
                          </div>
                          <span className="double-dot-wrapper">
                            <span className="dot" /><span className="dot" />
                          </span>
                          <div className="sec-timer">
                            <div className="scorecard-timer-content">19</div>
                            <span className="timer-info">s</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="keeda_widget_result_info pre  hidden ">
                    </div>
                  </div>
                  <div className="keeda-cricket-widget--carousel-footer">
                    <style dangerouslySetInnerHTML={{__html: "\n.keeda_cricket_single_match .keeda-cricket-widget--carousel-footer {\ngap: 15px;\n}\n" }} />
                    <a className="hover-translucent" href="https://www.sportskeeda.com/go/the-hundred-women/points-table" onclick="cricketWidgetObject.trackFooterClickEvents('PointsTable')">
                      <span>Points Table</span>
                      <img src="//staticg.sportskeeda.com/skm/assets/ic-chevron-right.svg" width={16} height={16} alt="ic-right" />
                    </a>
                    <a className="hover-translucent" href="https://www.sportskeeda.com/go/the-hundred-women/schedule" onclick="cricketWidgetObject.trackFooterClickEvents('Schedule')">
                      <span>Schedule</span>
                      <img src="//staticg.sportskeeda.com/skm/assets/ic-chevron-right.svg" width={16} height={16} alt="ic-right" />
                    </a>
                  </div>
                  <a className="keeda_cricket_match_link" href="/live-cricket-score/manchester-originals-(women)-vs-oval-invincibles-(women)-match-18-06-august-2024" title="Manchester Originals (Women) VS Oval Invincibles (Women) preview">Manchester Originals (Women) vs Oval Invincibles (Women) preview</a>
                </div>
              </div>
              <div className="keeda_cricket_single_match_container  " data-event-slug="the-hundred-women">
                <div className="keeda_cricket_single_match" id="welsh-fire-women-vs-southern-brave-women-match-17-05-august-2024">
                  <div className="keeda_cricket_match_list post" data-match-id="welsh-fire-(women)-vs-southern-brave-(women)-match-17-05-august-2024" data-match-provider-id={74444} data-match-status="post" data-match-time="2024-08-05T14:00:00+00:00" data-match-description="Match 17">
                    <div className="keeda_widget_info cricket">
                      <div className="cricket-match-card-header-secondary-text">
                        <span className="cricket-match-card--match-type">17th Match</span>
                        <span>•</span>
                        <span className="cricket-match-card--match-venue">The Hundred - W 2024</span>
                      </div>
                    </div>
                    <div className="keeda_widget_match_detail">
                      <div className="keeda_widget_team_group ">
                        <div className="keeda_widget_team lost" data-team-name="SB-W">
                          <img width={54} height={38} alt="team-flag" src="data:image/svg+xml;charset=utf-8,<svg width='100' height='100' xmlns='http://www.w3.org/2000/svg'><rect width='100' height='100' style='fill:rgb(128, 128, 128);'/></svg>" className="keeda_widget_cricket_flag img-with-fallbacks" data-img-fallbacks="//staticg.sportskeeda.com/skm/assets/team-logos/cricket/southern-brave-women.png|:|:|https://staticg.sportskeeda.com/skm/assets/team-logos/cricket/southern-brave-women.png|:|:|//staticg.sportskeeda.com/assets/team-default.png" data-img-params="?w=108" />
                          <span className="keeda_widget_team_name cricket">SB-W</span>
                          <span className="keeda_widget_score cricket ">84/10 (91 balls)</span>
                        </div>
                        <div className="keeda_widget_team " data-team-name="WF W">
                          <img width={54} height={38} alt="team-flag" src="data:image/svg+xml;charset=utf-8,<svg width='100' height='100' xmlns='http://www.w3.org/2000/svg'><rect width='100' height='100' style='fill:rgb(128, 128, 128);'/></svg>" className="keeda_widget_cricket_flag img-with-fallbacks" data-img-fallbacks="//staticg.sportskeeda.com/skm/assets/team-logos/cricket/welsh-fire-women.png|:|:|https://staticg.sportskeeda.com/skm/assets/team-logos/cricket/welsh-fire-women.png|:|:|//staticg.sportskeeda.com/assets/team-default.png" data-img-params="?w=108" />
                          <span className="keeda_widget_team_name cricket">WF W</span>
                          <span className="keeda_widget_score cricket ">88/3 (90 balls)</span>
                        </div>
                      </div>
                    </div>
                    <div className="keeda_widget_result_info post ">
                      <div className="marquee-strip">
                        WF W won by <span className="win-margin">7 wickets</span>
                      </div>
                    </div>
                  </div>
                  <div className="keeda-cricket-widget--carousel-footer">
                    <style dangerouslySetInnerHTML={{__html: "\n.keeda_cricket_single_match .keeda-cricket-widget--carousel-footer {\ngap: 15px;\n}\n" }} />
                    <a className="hover-translucent" href="https://www.sportskeeda.com/go/the-hundred-women/points-table" onclick="cricketWidgetObject.trackFooterClickEvents('PointsTable')">
                      <span>Points Table</span>
                      <img src="//staticg.sportskeeda.com/skm/assets/ic-chevron-right.svg" width={16} height={16} alt="ic-right" />
                    </a>
                    <a className="hover-translucent" href="https://www.sportskeeda.com/go/the-hundred-women/schedule" onclick="cricketWidgetObject.trackFooterClickEvents('Schedule')">
                      <span>Schedule</span>
                      <img src="//staticg.sportskeeda.com/skm/assets/ic-chevron-right.svg" width={16} height={16} alt="ic-right" />
                    </a>
                  </div>
                  <a className="keeda_cricket_match_link" href="/live-cricket-score/welsh-fire-(women)-vs-southern-brave-(women)-match-17-05-august-2024" title="Southern Brave (Women) VS Welsh Fire (Women) live score">Southern Brave (Women) vs Welsh Fire (Women) live score</a>
                </div>
              </div>
              <div className="keeda_cricket_single_match_container  " data-event-slug="global-t20-canada">
                <div className="keeda_cricket_single_match" id="brampton-wolves-vs-bangla-tigers-mississauga-match-20-06-august-2024">
                  <div className="keeda_cricket_match_list pre" data-match-id="brampton-wolves-vs-bangla-tigers-mississauga-match-20-06-august-2024" data-match-provider-id={78372} data-match-status="pre" data-match-time="2024-08-06T15:00:00+00:00" data-match-description="Match 20">
                    <div className="keeda_widget_info cricket">
                      <div className="cricket-match-card-header-secondary-text">
                        <span className="cricket-match-card--match-type">20th T20</span>
                        <span>•</span>
                        <span className="cricket-match-card--match-venue">Global T20 Canada 2024</span>
                      </div>
                    </div>
                    <div className="keeda_widget_match_detail">
                      <div className="keeda_widget_team_group ">
                        <div className="keeda_widget_team " data-team-name="BW">
                          <img width={54} height={38} alt="team-flag" src="data:image/svg+xml;charset=utf-8,<svg width='100' height='100' xmlns='http://www.w3.org/2000/svg'><rect width='100' height='100' style='fill:rgb(128, 128, 128);'/></svg>" className="keeda_widget_cricket_flag img-with-fallbacks" data-img-fallbacks="//staticg.sportskeeda.com/skm/assets/team-logos/cricket/brampton-wolves-cricket-team.png|:|:|https://staticg.sportskeeda.com/skm/assets/team-logos/cricket/brampton-wolves-cricket-team.png|:|:|//staticg.sportskeeda.com/assets/team-default.png" data-img-params="?w=108" />
                          <span className="keeda_widget_team_name cricket">BW</span>
                          <span className="keeda_widget_score cricket " />
                        </div>
                        <div className="keeda_widget_team " data-team-name="MBT">
                          <img width={54} height={38} alt="team-flag" src="data:image/svg+xml;charset=utf-8,<svg width='100' height='100' xmlns='http://www.w3.org/2000/svg'><rect width='100' height='100' style='fill:rgb(128, 128, 128);'/></svg>" className="keeda_widget_cricket_flag img-with-fallbacks" data-img-fallbacks="https://staticg.sportskeeda.com/skm/assets/team-logos/cricket/bangla-tigers-mississauga.png|:|:|//staticg.sportskeeda.com/assets/team-default.png" data-img-params="?w=108" />
                          <span className="keeda_widget_team_name cricket">MBT</span>
                          <span className="keeda_widget_score cricket " />
                        </div>
                      </div>
                      <div className="match-scorecard-time " id="match-scorecard-time">
                        <span className="match-date"> Today </span>
                        <span className="match-time"> 08:30 PM </span>
                      </div>
                      <div className="scorecard-countdown-timer  hidden " id="scorecard-countdown-timer">
                        <div className="countdown-timer-title">
                          Starts In
                        </div>
                        <div className="countdown-timer-section">
                          <div className="min-timer">
                            <div className="scorecard-timer-content">59</div>
                            <span className="timer-info">m</span>
                          </div>
                          <span className="double-dot-wrapper">
                            <span className="dot" /><span className="dot" />
                          </span>
                          <div className="sec-timer">
                            <div className="scorecard-timer-content">19</div>
                            <span className="timer-info">s</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="keeda_widget_result_info pre  hidden ">
                    </div>
                  </div>
                  <div className="keeda-cricket-widget--carousel-footer">
                    <style dangerouslySetInnerHTML={{__html: "\n.keeda_cricket_single_match .keeda-cricket-widget--carousel-footer {\ngap: 15px;\n}\n" }} />
                    <a className="hover-translucent" href="https://www.sportskeeda.com/go/global-t20-canada/points-table" onclick="cricketWidgetObject.trackFooterClickEvents('PointsTable')">
                      <span>Points Table</span>
                      <img src="//staticg.sportskeeda.com/skm/assets/ic-chevron-right.svg" width={16} height={16} alt="ic-right" />
                    </a>
                    <a className="hover-translucent" href="https://www.sportskeeda.com/go/global-t20-canada/schedule" onclick="cricketWidgetObject.trackFooterClickEvents('Schedule')">
                      <span>Schedule</span>
                      <img src="//staticg.sportskeeda.com/skm/assets/ic-chevron-right.svg" width={16} height={16} alt="ic-right" />
                    </a>
                  </div>
                  <a className="keeda_cricket_match_link" href="/live-cricket-score/brampton-wolves-vs-bangla-tigers-mississauga-match-20-06-august-2024" title="Brampton Wolves VS Bangla Tigers Mississauga preview">Brampton Wolves vs Bangla Tigers Mississauga preview</a>
                </div>
              </div>
              <div className="keeda_cricket_single_match_container  show-more-matches-margin" data-event-slug="global-t20-canada">
                <div className="keeda_cricket_single_match" id="surrey-jaguars-vs-bangla-tigers-mississauga-match-18-05-august-2024">
                  <div className="keeda_cricket_match_list post" data-match-id="surrey-jaguars-vs-bangla-tigers-mississauga-match-18-05-august-2024" data-match-provider-id={78370} data-match-status="post" data-match-time="2024-08-05T15:00:00+00:00" data-match-description="Match 18">
                    <div className="keeda_widget_info cricket">
                      <div className="cricket-match-card-header-secondary-text">
                        <span className="cricket-match-card--match-type">18th T20</span>
                        <span>•</span>
                        <span className="cricket-match-card--match-venue">Global T20 Canada 2024</span>
                      </div>
                    </div>
                    <div className="keeda_widget_match_detail">
                      <div className="keeda_widget_team_group ">
                        <div className="keeda_widget_team lost" data-team-name="SJ">
                          <img width={54} height={38} alt="team-flag" src="data:image/svg+xml;charset=utf-8,<svg width='100' height='100' xmlns='http://www.w3.org/2000/svg'><rect width='100' height='100' style='fill:rgb(128, 128, 128);'/></svg>" className="keeda_widget_cricket_flag img-with-fallbacks" data-img-fallbacks="https://staticg.sportskeeda.com/skm/assets/team-logos/cricket/surrey-jaguars.png|:|:|//staticg.sportskeeda.com/assets/team-default.png" data-img-params="?w=108" />
                          <span className="keeda_widget_team_name cricket">SJ</span>
                          <span className="keeda_widget_score cricket ">108/8 (18)</span>
                        </div>
                        <div className="keeda_widget_team " data-team-name="MBT">
                          <img width={54} height={38} alt="team-flag" src="data:image/svg+xml;charset=utf-8,<svg width='100' height='100' xmlns='http://www.w3.org/2000/svg'><rect width='100' height='100' style='fill:rgb(128, 128, 128);'/></svg>" className="keeda_widget_cricket_flag img-with-fallbacks" data-img-fallbacks="https://staticg.sportskeeda.com/skm/assets/team-logos/cricket/bangla-tigers-mississauga.png|:|:|//staticg.sportskeeda.com/assets/team-default.png" data-img-params="?w=108" />
                          <span className="keeda_widget_team_name cricket">MBT</span>
                          <span className="keeda_widget_score cricket ">109/8 (17.3)</span>
                        </div>
                      </div>
                    </div>
                    <div className="keeda_widget_result_info post ">
                      <div className="marquee-strip">
                        MBT won by <span className="win-margin">2 wickets</span>
                      </div>
                    </div>
                  </div>
                  <div className="keeda-cricket-widget--carousel-footer">
                    <style dangerouslySetInnerHTML={{__html: "\n.keeda_cricket_single_match .keeda-cricket-widget--carousel-footer {\ngap: 15px;\n}\n" }} />
                    <a className="hover-translucent" href="https://www.sportskeeda.com/go/global-t20-canada/points-table" onclick="cricketWidgetObject.trackFooterClickEvents('PointsTable')">
                      <span>Points Table</span>
                      <img src="//staticg.sportskeeda.com/skm/assets/ic-chevron-right.svg" width={16} height={16} alt="ic-right" />
                    </a>
                    <a className="hover-translucent" href="https://www.sportskeeda.com/go/global-t20-canada/schedule" onclick="cricketWidgetObject.trackFooterClickEvents('Schedule')">
                      <span>Schedule</span>
                      <img src="//staticg.sportskeeda.com/skm/assets/ic-chevron-right.svg" width={16} height={16} alt="ic-right" />
                    </a>
                  </div>
                  <a className="keeda_cricket_match_link" href="/live-cricket-score/surrey-jaguars-vs-bangla-tigers-mississauga-match-18-05-august-2024" title="Surrey Jaguars VS Bangla Tigers Mississauga live score">Surrey Jaguars vs Bangla Tigers Mississauga live score</a>
                </div>
                <div className="more-matches-count-box" data-event-slug="global-t20-canada" onclick="expandMatchCards(this)">
                  <div className="show-more-matches-container">
                    <div className="hidden-matches-count">+1</div>
                    <div className="view-more-label">More</div>
                  </div>
                </div>
                <div className="hidden-match-cards">
                  <div className="hidden-match-card-1" />
                  <div className="hidden-match-card-2" />
                </div>
              </div>
              <div className="keeda_cricket_single_match_container hidden " data-event-slug="global-t20-canada">
                <div className="keeda_cricket_single_match" id="toronto-nationals-vs-montreal-tigers-match-19-06-august-2024">
                  <div className="keeda_cricket_match_list post" data-match-id="toronto-nationals-vs-montreal-tigers-match-19-06-august-2024" data-match-provider-id={78371} data-match-status="post" data-match-time="2024-08-05T20:00:00+00:00" data-match-description="Match 19">
                    <div className="keeda_widget_info cricket">
                      <div className="cricket-match-card-header-secondary-text">
                        <span className="cricket-match-card--match-type">19th T20</span>
                        <span>•</span>
                        <span className="cricket-match-card--match-venue">Global T20 Canada 2024</span>
                      </div>
                    </div>
                    <div className="keeda_widget_match_detail">
                      <div className="keeda_widget_team_group ">
                        <div className="keeda_widget_team lost" data-team-name="TN">
                          <img width={54} height={38} alt="team-flag" src="data:image/svg+xml;charset=utf-8,<svg width='100' height='100' xmlns='http://www.w3.org/2000/svg'><rect width='100' height='100' style='fill:rgb(128, 128, 128);'/></svg>" className="keeda_widget_cricket_flag img-with-fallbacks" data-img-fallbacks="//staticg.sportskeeda.com/skm/assets/team-logos/cricket/toronto-nationals-cricket-team.png|:|:|https://staticg.sportskeeda.com/skm/assets/team-logos/cricket/toronto-nationals-cricket-team.png|:|:|//staticg.sportskeeda.com/assets/team-default.png" data-img-params="?w=108" />
                          <span className="keeda_widget_team_name cricket">TN</span>
                          <span className="keeda_widget_score cricket ">52/10 (11.1)</span>
                        </div>
                        <div className="keeda_widget_team " data-team-name="MT">
                          <img width={54} height={38} alt="team-flag" src="data:image/svg+xml;charset=utf-8,<svg width='100' height='100' xmlns='http://www.w3.org/2000/svg'><rect width='100' height='100' style='fill:rgb(128, 128, 128);'/></svg>" className="keeda_widget_cricket_flag img-with-fallbacks" data-img-fallbacks="//staticg.sportskeeda.com/skm/assets/team-logos/cricket/montreal-tigers-cricket-team.png|:|:|https://staticg.sportskeeda.com/skm/assets/team-logos/cricket/montreal-tigers-cricket-team.png|:|:|//staticg.sportskeeda.com/assets/team-default.png" data-img-params="?w=108" />
                          <span className="keeda_widget_team_name cricket">MT</span>
                          <span className="keeda_widget_score cricket ">56/3 (11.3)</span>
                        </div>
                      </div>
                    </div>
                    <div className="keeda_widget_result_info post ">
                      <div className="marquee-strip">
                        MT won by <span className="win-margin">7 wickets</span>
                      </div>
                    </div>
                  </div>
                  <div className="keeda-cricket-widget--carousel-footer">
                    <style dangerouslySetInnerHTML={{__html: "\n.keeda_cricket_single_match .keeda-cricket-widget--carousel-footer {\ngap: 15px;\n}\n" }} />
                    <a className="hover-translucent" href="https://www.sportskeeda.com/go/global-t20-canada/points-table" onclick="cricketWidgetObject.trackFooterClickEvents('PointsTable')">
                      <span>Points Table</span>
                      <img src="//staticg.sportskeeda.com/skm/assets/ic-chevron-right.svg" width={16} height={16} alt="ic-right" />
                    </a>
                    <a className="hover-translucent" href="https://www.sportskeeda.com/go/global-t20-canada/schedule" onclick="cricketWidgetObject.trackFooterClickEvents('Schedule')">
                      <span>Schedule</span>
                      <img src="//staticg.sportskeeda.com/skm/assets/ic-chevron-right.svg" width={16} height={16} alt="ic-right" />
                    </a>
                  </div>
                  <a className="keeda_cricket_match_link" href="/live-cricket-score/toronto-nationals-vs-montreal-tigers-match-19-06-august-2024" title="Toronto Nationals VS Montreal Tigers live score">Toronto Nationals vs Montreal Tigers live score</a>
                </div>
              </div>
              <div className="keeda_cricket_single_match_container  " data-event-slug="metro-bank-one-day-cup">
                <div className="keeda_cricket_single_match" id="leicestershire-vs-surrey-group-b-06-august-2024">
                  <div className="keeda_cricket_match_list pre" data-match-id="leicestershire-vs-surrey-group-b-06-august-2024" data-match-provider-id={75039} data-match-status="pre" data-match-time="2024-08-06T10:00:00+00:00" data-match-description="Group B">
                    <div className="keeda_widget_info cricket">
                      <div className="cricket-match-card-header-secondary-text">
                        <span className="cricket-match-card--match-type">Group B</span>
                        <span>•</span>
                        <span className="cricket-match-card--match-venue">Metro Bank One Day</span>
                      </div>
                    </div>
                    <div className="keeda_widget_match_detail">
                      <div className="keeda_widget_team_group ">
                        <div className="keeda_widget_team " data-team-name="LEI">
                          <img width={54} height={38} alt="team-flag" src="data:image/svg+xml;charset=utf-8,<svg width='100' height='100' xmlns='http://www.w3.org/2000/svg'><rect width='100' height='100' style='fill:rgb(128, 128, 128);'/></svg>" className="keeda_widget_cricket_flag img-with-fallbacks" data-img-fallbacks="//staticg.sportskeeda.com/skm/assets/team-logos/cricket/leicestershire-cricket.png|:|:|https://staticg.sportskeeda.com/skm/assets/team-logos/cricket/leicestershire-cricket.png|:|:|//staticg.sportskeeda.com/assets/team-default.png" data-img-params="?w=108" />
                          <span className="keeda_widget_team_name cricket">LEI</span>
                          <span className="keeda_widget_score cricket " />
                        </div>
                        <div className="keeda_widget_team " data-team-name="SUR">
                          <img width={54} height={38} alt="team-flag" src="data:image/svg+xml;charset=utf-8,<svg width='100' height='100' xmlns='http://www.w3.org/2000/svg'><rect width='100' height='100' style='fill:rgb(128, 128, 128);'/></svg>" className="keeda_widget_cricket_flag img-with-fallbacks" data-img-fallbacks="//staticg.sportskeeda.com/skm/assets/team-logos/cricket/surrey-brown-caps.png|:|:|https://staticg.sportskeeda.com/skm/assets/team-logos/cricket/surrey-brown-caps.png|:|:|//staticg.sportskeeda.com/assets/team-default.png" data-img-params="?w=108" />
                          <span className="keeda_widget_team_name cricket">SUR</span>
                          <span className="keeda_widget_score cricket " />
                        </div>
                      </div>
                      <div className="match-scorecard-time " id="match-scorecard-time">
                        <span className="match-date"> Today </span>
                        <span className="match-time"> 03:30 PM </span>
                      </div>
                      <div className="scorecard-countdown-timer  hidden " id="scorecard-countdown-timer">
                        <div className="countdown-timer-title">
                          Starts In
                        </div>
                        <div className="countdown-timer-section">
                          <div className="min-timer">
                            <div className="scorecard-timer-content">59</div>
                            <span className="timer-info">m</span>
                          </div>
                          <span className="double-dot-wrapper">
                            <span className="dot" /><span className="dot" />
                          </span>
                          <div className="sec-timer">
                            <div className="scorecard-timer-content">19</div>
                            <span className="timer-info">s</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="keeda_widget_result_info pre  hidden ">
                    </div>
                  </div>
                  <div className="keeda-cricket-widget--carousel-footer">
                    <style dangerouslySetInnerHTML={{__html: "\n.keeda_cricket_single_match .keeda-cricket-widget--carousel-footer {\ngap: 15px;\n}\n" }} />
                    <a className="hover-translucent" href="https://www.sportskeeda.com/go/metro-bank-one-day-cup/points-table" onclick="cricketWidgetObject.trackFooterClickEvents('PointsTable')">
                      <span>Points Table</span>
                      <img src="//staticg.sportskeeda.com/skm/assets/ic-chevron-right.svg" width={16} height={16} alt="ic-right" />
                    </a>
                    <a className="hover-translucent" href="https://www.sportskeeda.com/go/metro-bank-one-day-cup/schedule" onclick="cricketWidgetObject.trackFooterClickEvents('Schedule')">
                      <span>Schedule</span>
                      <img src="//staticg.sportskeeda.com/skm/assets/ic-chevron-right.svg" width={16} height={16} alt="ic-right" />
                    </a>
                  </div>
                  <a className="keeda_cricket_match_link" href="/live-cricket-score/leicestershire-vs-surrey-group-b-06-august-2024" title="Leicestershire VS Surrey preview">Leicestershire vs Surrey preview</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }
});