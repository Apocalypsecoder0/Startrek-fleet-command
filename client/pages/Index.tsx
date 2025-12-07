import { useState } from "react";
import { StarTrekTitleMenu } from "@/components/StarTrekTitleMenu";
import { SplashScreen } from "@/components/SplashScreen";
import { StarTrekAudioProvider } from "@/components/audio/StarTrekAudioSystem";
import { GameDashboard } from "@/components/sections/GameDashboard";
import { EnhancedStarTrekNav } from "@/components/EnhancedStarTrekNav";
import { AppFooter, DetailedCredits } from "@/components/ui/AppFooter";
import { Button } from "@/components/ui/button";

// Core game components
import { FleetCommand } from "@/components/sections/FleetCommand";
import { StarshipDatabase } from "@/components/sections/StarshipDatabase";
import { GalacticMap } from "@/components/sections/GalacticMap";
import { Missions } from "@/components/sections/Missions";
import { Crew } from "@/components/sections/Crew";
import { Engineering } from "@/components/sections/Engineering";
import { Sensors } from "@/components/sections/Sensors";
import { CombatSystem } from "@/components/sections/CombatSystem";
import { Communications } from "@/components/sections/Communications";
import StoryProlog from "@/components/sections/StoryProlog";

interface StarfleetOfficer {
  id: string;
  username: string;
  name: string;
  rank: string;
  division:
    | "Command"
    | "Operations"
    | "Sciences"
    | "Medical"
    | "Engineering"
    | "Security";
  ship: string;
  clearance_level: number;
  service_record: string[];
  commendations: string[];
  avatar?: string;
}

export default function Index() {
  const [showSplash, setShowSplash] = useState(false);
  const [currentUser, setCurrentUser] = useState<StarfleetOfficer | undefined>({
    id: "demo-001",
    username: "demo",
    name: "Jean-Luc Picard",
    rank: "Captain",
    division: "Command",
    ship: "USS Enterprise NCC-1701-D",
    clearance_level: 10,
    service_record: [
      "Academy Graduate 2327",
      "First Officer USS Stargazer",
      "Captain USS Enterprise",
    ],
    commendations: ["Starfleet Medal of Honor", "Grankite Order of Tactics"],
  });
  const [showProlog, setShowProlog] = useState(false);
  const [hasSeenProlog, setHasSeenProlog] = useState(false);
  const [showDetailedCredits, setShowDetailedCredits] = useState(false);
  const [currentView, setCurrentView] = useState<"command" | "game">("command");
  const [currentSection, setCurrentSection] = useState("overview");

  const handleSplashComplete = () => {
    setShowSplash(false);
  };

  const handleLogin = (officer: StarfleetOfficer) => {
    setCurrentUser(officer);
  };

  const handleLogout = () => {
    setCurrentUser(undefined);
    setShowProlog(false);
    setHasSeenProlog(false);
  };

  const handleNewGame = () => {
    setShowProlog(true);
  };

  const handlePrologComplete = () => {
    setShowProlog(false);
    setHasSeenProlog(true);
  };

  const handleSkipProlog = () => {
    setShowProlog(false);
    setHasSeenProlog(true);
  };

  const renderCommandInterface = () => {
    switch (currentSection) {
      case "fleet":
        return <FleetCommand />;
      case "starships":
        return <StarshipDatabase />;
      case "galactic-map":
        return <GalacticMap />;
      case "missions":
        return <Missions />;
      case "crew":
        return <Crew />;
      case "engineering":
        return <Engineering />;
      case "sensors":
        return <Sensors />;
      case "combat":
        return <CombatSystem />;
      case "communications":
        return <Communications />;
      default:
        return (
          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-trek-panel border border-trek-accent rounded p-6">
                <h3 className="text-trek-gold text-xl font-bold mb-4">
                  Fleet Command
                </h3>
                <p className="text-trek-text/80 mb-4">
                  Manage your fleet operations and strategic deployments.
                </p>
                <Button
                  onClick={() => setCurrentSection("fleet")}
                  className="bg-trek-blue hover:bg-trek-blue/80 text-trek-dark"
                >
                  Access Fleet Command
                </Button>
              </div>

              <div className="bg-trek-panel border border-trek-accent rounded p-6">
                <h3 className="text-trek-gold text-xl font-bold mb-4">
                  Starship Database
                </h3>
                <p className="text-trek-text/80 mb-4">
                  Browse and manage your starship fleet configurations.
                </p>
                <Button
                  onClick={() => setCurrentSection("starships")}
                  className="bg-trek-blue hover:bg-trek-blue/80 text-trek-dark"
                >
                  View Starships
                </Button>
              </div>

              <div className="bg-trek-panel border border-trek-accent rounded p-6">
                <h3 className="text-trek-gold text-xl font-bold mb-4">
                  Galactic Map
                </h3>
                <p className="text-trek-text/80 mb-4">
                  Explore star systems and plan your next mission.
                </p>
                <Button
                  onClick={() => setCurrentSection("galactic-map")}
                  className="bg-trek-blue hover:bg-trek-blue/80 text-trek-dark"
                >
                  Open Star Charts
                </Button>
              </div>

              <div className="bg-trek-panel border border-trek-accent rounded p-6">
                <h3 className="text-trek-gold text-xl font-bold mb-4">
                  Mission Operations
                </h3>
                <p className="text-trek-text/80 mb-4">
                  Review active missions and available assignments.
                </p>
                <Button
                  onClick={() => setCurrentSection("missions")}
                  className="bg-trek-blue hover:bg-trek-blue/80 text-trek-dark"
                >
                  Mission Briefing
                </Button>
              </div>

              <div className="bg-trek-panel border border-trek-accent rounded p-6">
                <h3 className="text-trek-gold text-xl font-bold mb-4">
                  Crew Management
                </h3>
                <p className="text-trek-text/80 mb-4">
                  Manage crew assignments and personnel records.
                </p>
                <Button
                  onClick={() => setCurrentSection("crew")}
                  className="bg-trek-blue hover:bg-trek-blue/80 text-trek-dark"
                >
                  Crew Roster
                </Button>
              </div>

              <div className="bg-trek-panel border border-trek-accent rounded p-6">
                <h3 className="text-trek-gold text-xl font-bold mb-4">
                  Engineering
                </h3>
                <p className="text-trek-text/80 mb-4">
                  Monitor ship systems and engineering status.
                </p>
                <Button
                  onClick={() => setCurrentSection("engineering")}
                  className="bg-trek-blue hover:bg-trek-blue/80 text-trek-dark"
                >
                  Engineering Bay
                </Button>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <StarTrekAudioProvider>
      <div className="min-h-screen bg-trek-dark text-trek-text pb-16">
        {showSplash ? (
          <SplashScreen onComplete={handleSplashComplete} />
        ) : showProlog ? (
          <StoryProlog
            onComplete={handlePrologComplete}
            onSkip={handleSkipProlog}
          />
        ) : (
          <>
            <StarTrekTitleMenu
              onLogin={handleLogin}
              onLogout={handleLogout}
              currentUser={currentUser}
              onNewGame={handleNewGame}
              hasSeenProlog={hasSeenProlog}
            />

            {currentUser ? (
              <div>
                {/* View Toggle */}
                <div className="bg-trek-panel border-b border-trek-accent p-4">
                  <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Button
                        variant={
                          currentView === "command" ? "default" : "outline"
                        }
                        onClick={() => setCurrentView("command")}
                        className="bg-trek-blue hover:bg-trek-blue/80 text-trek-dark"
                      >
                        Command Interface
                      </Button>
                      <Button
                        variant={currentView === "game" ? "default" : "outline"}
                        onClick={() => setCurrentView("game")}
                        className="bg-trek-gold hover:bg-trek-gold/80 text-trek-dark"
                      >
                        Game Dashboard
                      </Button>
                      {currentView === "command" &&
                        currentSection !== "overview" && (
                          <Button
                            variant="outline"
                            onClick={() => setCurrentSection("overview")}
                            className="border-trek-accent text-trek-text hover:bg-trek-accent"
                          >
                            Back to Overview
                          </Button>
                        )}
                    </div>
                    <div className="text-trek-text/70 text-sm">
                      Welcome, {currentUser.rank} {currentUser.name}
                    </div>
                  </div>
                </div>

                {/* Navigation */}
                {currentView === "command" && (
                  <EnhancedStarTrekNav
                    activeSection={currentSection}
                    onSectionChange={setCurrentSection}
                  />
                )}

                {/* Content Area */}
                {currentView === "command" ? (
                  renderCommandInterface()
                ) : (
                  <GameDashboard currentUser={currentUser} />
                )}
              </div>
            ) : (
              <div className="flex items-center justify-center min-h-[80vh]">
                <div className="max-w-md mx-auto p-8 bg-trek-panel border border-trek-accent rounded">
                  <h2 className="text-2xl font-bold text-trek-gold mb-4 text-center">
                    STARFLEET ACCESS REQUIRED
                  </h2>
                  <p className="text-trek-text/80 text-center mb-6">
                    Please log in with your Starfleet credentials to access the
                    command systems.
                  </p>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-trek-blue/20 border-2 border-trek-blue rounded-full flex items-center justify-center mx-auto mb-4">
                      <div className="w-8 h-8 bg-trek-blue rounded-full animate-pulse"></div>
                    </div>
                    <p className="text-sm text-trek-text/70">
                      Authorization Level: Starfleet Personnel Only
                    </p>
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {/* App Footer - Always visible except during splash and prolog */}
        {!showSplash && !showProlog && (
          <div
            className="cursor-pointer"
            onClick={() => setShowDetailedCredits(true)}
            title="Click for detailed credits"
          >
            <AppFooter />
          </div>
        )}

        {/* Detailed Credits Modal */}
        <DetailedCredits
          isOpen={showDetailedCredits}
          onClose={() => setShowDetailedCredits(false)}
        />
      </div>
    </StarTrekAudioProvider>
  );
}
